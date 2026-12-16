/** @import { Timeline } from "../types.ts" */
import { projectAssetUri } from "../timeline/ops.js";
import { volumeCurve } from "../lib/volume-curve.js";

const TARGET_SAMPLE_RATE = 48000;
const TARGET_CHANNELS = 2;

/**
 * @param {string} slug
 * @param {string} src
 */
export const resolveSourceUri = (slug, src) =>
  src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));

/**
 * Read a clip source the way frames do: a library address on the app origin,
 * an http(s) or root-relative URL by fetch, else a project asset through fs.
 * @param {{ slug: string, src: string, fs: any }} args
 * @returns {Promise<Blob | null>}
 */
export const readSourceBlob = async ({ slug, src, fs }) => {
  if (!src) return null;
  const library = /^\/library\/([a-f0-9]+)$/i.exec(src);
  if (library) {
    const res = await fetch(`/.carlos/media/${library[1]}`).catch(() => null);
    if (res?.ok) return await res.blob();
  }
  if (/^https?:\/\//.test(src) || src.startsWith("/")) {
    const res = await fetch(src).catch(() => null);
    return res?.ok ? await res.blob() : null;
  }
  return (await fs?.readFileAsBlob?.(resolveSourceUri(slug, src))) ?? null;
};

/**
 * Decode an audio asset Blob into an AudioBuffer. Uses a one-shot AudioContext.
 * @param {Blob} blob
 * @returns {Promise<AudioBuffer | null>}
 */
const decodeBlob = async (blob) => {
  const ab = await blob.arrayBuffer();
  const ctx = new AudioContext();
  try { return await ctx.decodeAudioData(ab); }
  finally { try { ctx.close(); } catch {} }
};

/**
 * The gain of a curve at `ms` into the clip, linear between points.
 * @param {Array<{ atMs: number, gain: number }>} points
 * @param {number} ms
 */
const curveGainAt = (points, ms) => {
  if (!points.length) return 1;
  if (ms <= points[0].atMs) return points[0].gain;
  for (let i = 1; i < points.length; i++) {
    const next = points[i];
    if (ms <= next.atMs) {
      const prev = points[i - 1];
      const span = next.atMs - prev.atMs;
      if (span <= 0) return next.gain;
      return prev.gain + (next.gain - prev.gain) * ((ms - prev.atMs) / span);
    }
  }
  return points[points.length - 1].gain;
};

/**
 * Schedule a segment's volume curve together with its fades on its gain node.
 * @param {AudioParam} param
 * @param {Array<{ atMs: number, gain: number }>} curve
 * @param {{ startSec: number, durationMs: number, fadeInMs: number, fadeOutMs: number }} timing
 */
const scheduleGain = (param, curve, { startSec, durationMs, fadeInMs, fadeOutMs }) => {
  const times = new Set([0, durationMs]);
  for (const point of curve) if (point.atMs > 0 && point.atMs < durationMs) times.add(point.atMs);
  if (fadeInMs > 0 && fadeInMs < durationMs) times.add(fadeInMs);
  const fadeOutStart = durationMs - fadeOutMs;
  if (fadeOutMs > 0 && fadeOutStart > 0 && fadeOutStart < durationMs) times.add(fadeOutStart);
  const sorted = [...times].filter((t) => Number.isFinite(t)).sort((a, b) => a - b);
  const gainAt = (ms) => {
    let gain = curveGainAt(curve, ms);
    if (fadeInMs > 0 && ms < fadeInMs) gain *= Math.max(0, ms) / fadeInMs;
    if (fadeOutMs > 0 && ms > fadeOutStart) {
      const left = Math.min(fadeOutMs, durationMs - fadeOutStart);
      gain *= left > 0 ? Math.max(0, (durationMs - ms) / left) : 0;
    }
    return gain;
  };
  param.setValueAtTime(gainAt(sorted[0] ?? 0), startSec + (sorted[0] ?? 0) / 1000);
  for (const ms of sorted.slice(1))
    param.linearRampToValueAtTime(gainAt(ms), startSec + ms / 1000);
};

/**
 * Mix all audio-bearing segments (audio layers and video layers with sound)
 * into a single AudioBuffer at TARGET_SAMPLE_RATE / TARGET_CHANNELS.
 * Returns null if there's no audio or all segments fail to load.
 *
 * @param {{ slug: string, timeline: Timeline, fs: any }} args
 * @returns {Promise<AudioBuffer | null>}
 */
export const mixdownAudio = async ({ slug, timeline, fs }) => {
  const hiddenGroupIds = new Set(
    (timeline.layers || []).filter((l) => l.type === "group" && l.hidden).map((l) => l.id),
  );
  const segments = (timeline.layers || []).filter((l) => {
    if (l.type !== "audio" && l.type !== "video") return false;
    if (!l.src || l.muted || l.hidden) return false;
    if (/** @type {any} */ (l).audioDetached || /** @type {any} */ (l).muteAudio || /** @type {any} */ (l).audioMuted) return false;
    if (l.parentId && hiddenGroupIds.has(l.parentId)) return false;
    return true;
  });
  if (!segments.length) return null;

  const decoded = [];
  for (const seg of segments) {
    try {
      const blob = await readSourceBlob({ slug, src: seg.src, fs });
      if (!blob || blob.size === 0) continue;
      let buf = null;
      try {
        buf = await decodeBlob(blob);
      } catch (e) {
        if (seg.type === "audio") console.warn(`[studio/audio] failed to decode ${seg.src}:`, e);
      }
      if (buf) decoded.push({ seg, buf });
    } catch (e) {
      if (seg.type === "audio") console.warn(`[studio/audio] failed to decode ${seg.src}:`, e);
    }
  }
  if (!decoded.length) return null;

  const durationSec = timeline.meta.duration / 1000;
  const offline = new OfflineAudioContext(TARGET_CHANNELS, Math.ceil(durationSec * TARGET_SAMPLE_RATE), TARGET_SAMPLE_RATE);

  for (const { seg, buf } of decoded) {
    const source = offline.createBufferSource();
    source.buffer = buf;
    const gainNode = offline.createGain();

    const startSec = (seg.start || 0) / 1000;
    const inMs = seg.in || 0;
    const outMs = seg.out ?? ((seg.type === "video" && seg.duration != null) ? inMs + seg.duration : buf.duration * 1000 + inMs);
    const segDurationMs = Math.max(0, outMs - inMs);
    if (segDurationMs <= 0) continue;
    const fadeInMs = seg.type === "audio" ? (seg.fadeIn || 0) : (/** @type {any} */ (seg).fadeIn || 0);
    const fadeOutMs = seg.type === "audio" ? (seg.fadeOut || 0) : (/** @type {any} */ (seg).fadeOut || 0);

    scheduleGain(gainNode.gain, volumeCurve(seg), { startSec, durationMs: segDurationMs, fadeInMs, fadeOutMs });

    source.connect(gainNode).connect(offline.destination);
    source.start(startSec, inMs / 1000, segDurationMs / 1000);
  }

  return await offline.startRendering();
};

/**
 * Stream an AudioBuffer through a WebCodecs AudioEncoder.
 * Splits the buffer into 1024-frame chunks and emits `AudioData` per chunk.
 *
 * @param {AudioBuffer} buffer
 * @param {AudioEncoder} encoder
 */
export const encodeAudioBuffer = async (buffer, encoder) => {
  const FRAMES_PER_CHUNK = 1024;
  const channels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const channelData = [];
  for (let c = 0; c < channels; c++) channelData.push(buffer.getChannelData(c));

  const totalFrames = buffer.length;
  for (let offset = 0; offset < totalFrames; offset += FRAMES_PER_CHUNK) {
    const chunkFrames = Math.min(FRAMES_PER_CHUNK, totalFrames - offset);
    const interleaved = new Float32Array(chunkFrames * channels);
    for (let f = 0; f < chunkFrames; f++)
      for (let c = 0; c < channels; c++)
        interleaved[f * channels + c] = channelData[c][offset + f];

    const timestampUs = Math.round((offset / sampleRate) * 1_000_000);
    const data = new AudioData({
      format: "f32",
      sampleRate,
      numberOfFrames: chunkFrames,
      numberOfChannels: channels,
      timestamp: timestampUs,
      data: interleaved,
    });
    encoder.encode(data);
    data.close();
  }
};

export const AUDIO_TARGET_SAMPLE_RATE = TARGET_SAMPLE_RATE;
export const AUDIO_TARGET_CHANNELS = TARGET_CHANNELS;
