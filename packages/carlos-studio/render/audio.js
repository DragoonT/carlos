/** @import { Timeline } from "../types.ts" */
import { projectAssetUri } from "../timeline/ops.js";

const TARGET_SAMPLE_RATE = 48000;
const TARGET_CHANNELS = 2;

/**
 * @param {string} slug
 * @param {string} src
 */
const resolveAudioUri = (slug, src) =>
  src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));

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
 * Mix all audio segments into a single AudioBuffer at TARGET_SAMPLE_RATE / TARGET_CHANNELS.
 * Returns null if there's no audio or all segments fail to load.
 *
 * @param {{ slug: string, timeline: Timeline, fs: any }} args
 * @returns {Promise<AudioBuffer | null>}
 */
export const mixdownAudio = async ({ slug, timeline, fs }) => {
  const segments = (timeline.layers || []).filter((l) => l.type === "audio");
  if (!segments.length) return null;

  const hiddenGroupIds = new Set(
    (timeline.layers || []).filter((l) => l.type === "group" && l.hidden).map((l) => l.id),
  );

  const decoded = [];
  for (const seg of segments) {
    if (!seg.src) continue;
    if (seg.muted) continue;
    if (seg.parentId && hiddenGroupIds.has(seg.parentId)) continue;
    try {
      const blob = await fs.readFileAsBlob?.(resolveAudioUri(slug, seg.src));
      if (!blob || blob.size === 0) continue;
      const buf = await decodeBlob(blob);
      if (buf) decoded.push({ seg, buf });
    } catch (e) {
      console.warn(`[studio/audio] failed to decode ${seg.src}:`, e);
    }
  }
  if (!decoded.length) return null;

  const durationSec = timeline.meta.duration / 1000;
  const offline = new OfflineAudioContext(TARGET_CHANNELS, Math.ceil(durationSec * TARGET_SAMPLE_RATE), TARGET_SAMPLE_RATE);

  for (const { seg, buf } of decoded) {
    const source = offline.createBufferSource();
    source.buffer = buf;
    const gainNode = offline.createGain();
    const baseGain = seg.gain ?? 1;

    const startSec = (seg.start || 0) / 1000;
    const inSec = (seg.in || 0) / 1000;
    const segDurationSec = ((seg.out ?? (buf.duration * 1000 + (seg.in || 0))) - (seg.in || 0)) / 1000;
    const fadeInSec = (seg.fadeIn || 0) / 1000;
    const fadeOutSec = (seg.fadeOut || 0) / 1000;

    if (fadeInSec > 0) {
      gainNode.gain.setValueAtTime(0, startSec);
      gainNode.gain.linearRampToValueAtTime(baseGain, startSec + fadeInSec);
    } else
      gainNode.gain.setValueAtTime(baseGain, startSec);

    if (fadeOutSec > 0) {
      gainNode.gain.setValueAtTime(baseGain, startSec + segDurationSec - fadeOutSec);
      gainNode.gain.linearRampToValueAtTime(0, startSec + segDurationSec);
    }

    source.connect(gainNode).connect(offline.destination);
    source.start(startSec, inSec, segDurationSec);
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
