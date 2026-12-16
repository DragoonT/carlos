/**
 * Music ducking and clip volume, written to the clip's `volume` keyframe
 * channel (ms relative to clip start, absolute linear value).
 */

/** @import { Timeline } from "../../types.ts" */
/** @import { TimeRange } from "./shared.js" */

import {
  asTimeline,
  asTranscript,
  cloneLayer,
  layerSpanMs,
  layerSpeed,
  requireClip,
  requireFinite,
  requireNonNegative,
  timelineDuration,
  withKeyframeChannel,
} from "./shared.js";

/** @param {number} db @returns {number} */
const linearFromDb = (db) => 10 ** (db / 20);

/**
 * Lower a music clip under the voice's spoken words with volume keyframes:
 * words closer than 400 ms become one span; the music ramps down just before
 * a span, stays lowered through it, and ramps back up after it.
 * @param {Timeline} timeline
 * @param {{ musicClipId: string, voiceClipId: string, transcript: { words: Array<{ text: string, start: number, end: number }> }, db: number, rampMs?: number }} options
 */
export const duckUnderVoice = (timeline, options) => {
  const source = asTimeline(timeline, "duckUnderVoice");
  if (!options || typeof options !== "object")
    throw new Error("duckUnderVoice: options must include musicClipId, voiceClipId, transcript and db");
  const music = requireClip(source, options.musicClipId, "duckUnderVoice");
  const voice = requireClip(source, options.voiceClipId, "duckUnderVoice");
  const transcript = asTranscript(options.transcript, "duckUnderVoice");
  const db = requireFinite("duckUnderVoice", options.db, "db");
  const rampMs = requireNonNegative("duckUnderVoice", options.rampMs === undefined ? 150 : options.rampMs, "rampMs");
  const before = timelineDuration(source);

  const voiceStart = Number(voice.start) || 0;
  const voiceIn = Number(voice.in) || 0;
  const voiceSpeed = layerSpeed(voice);
  /** @type {TimeRange[]} */
  const wordSpans = [];
  for (const word of transcript.words) {
    const start = voiceStart + (word.start * 1000 - voiceIn) / voiceSpeed;
    const end = voiceStart + (word.end * 1000 - voiceIn) / voiceSpeed;
    if (end <= 0) continue;
    const from = Math.max(0, start);
    if (end > from) wordSpans.push({ startMs: from, endMs: end });
  }
  wordSpans.sort((a, b) => a.startMs - b.startMs);
  /** @type {TimeRange[]} */
  const spans = [];
  for (const span of wordSpans) {
    const last = spans[spans.length - 1];
    if (last && span.startMs - last.endMs < 400) last.endMs = Math.max(last.endMs, span.endMs);
    else spans.push({ ...span });
  }

  const musicStart = Number(music.start) || 0;
  const musicSpan = layerSpanMs(music);
  const ducked = linearFromDb(-Math.abs(db));
  const base = 1;
  /** @type {Map<number, number>} */
  const points = new Map();
  if (musicSpan > 0) {
    points.set(0, base);
    points.set(Math.round(musicSpan), base);
  }
  /** @type {TimeRange[]} */
  const duckedSpans = [];
  for (const span of spans) {
    const start = Math.max(span.startMs, musicStart);
    const end = Math.min(span.endMs, musicStart + musicSpan);
    if (end <= start) continue;
    const localStart = start - musicStart;
    const localEnd = end - musicStart;
    duckedSpans.push({ startMs: Math.round(localStart + musicStart), endMs: Math.round(localEnd + musicStart) });
    if (localStart <= 0) {
      points.set(0, ducked);
    } else {
      points.set(Math.round(Math.max(0, localStart - rampMs)), base);
      points.set(Math.round(localStart), ducked);
    }
    if (localEnd >= musicSpan) {
      points.set(Math.round(musicSpan), ducked);
    } else {
      points.set(Math.round(localEnd), ducked);
      points.set(Math.round(Math.min(musicSpan, localEnd + rampMs)), base);
    }
  }
  const channel = [...points.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([t, value]) => ({ t, value }));
  const next = /** @type {Timeline} */ (structuredClone(source));
  const index = next.layers.findIndex((layer) => layer.id === music.id);
  if (index >= 0) {
    const layer = cloneLayer(music);
    layer.keyframes = withKeyframeChannel(layer, "volume", channel);
    next.layers = next.layers.map((item, i) => (i === index ? /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (layer)) : item));
  }
  return {
    timeline: next,
    summary: {
      before,
      after: timelineDuration(next),
      spans: duckedSpans,
      db,
      gain: ducked,
      keyframes: channel.length,
    },
  };
};

/**
 * Set a clip's volume from decibels: a constant `volume` keyframe channel and,
 * for audio layers, the `gain` field the mixer reads.
 * @param {Timeline} timeline
 * @param {{ clipId: string, db: number }} options
 */
export const setVolume = (timeline, options) => {
  const source = asTimeline(timeline, "setVolume");
  if (!options || typeof options !== "object") throw new Error("setVolume: options must include clipId and db");
  const clip = requireClip(source, options.clipId, "setVolume");
  const db = requireFinite("setVolume", options.db, "db");
  const gain = linearFromDb(db);
  const span = layerSpanMs(clip);
  const channel = span > 0
    ? [{ t: 0, value: gain }, { t: Math.round(span), value: gain }]
    : [{ t: 0, value: gain }];
  const next = /** @type {Timeline} */ (structuredClone(source));
  const updated = cloneLayer(clip);
  updated.keyframes = withKeyframeChannel(updated, "volume", channel);
  if (updated.type === "audio") updated.gain = gain;
  next.layers = next.layers.map((layer) => (layer.id === clip.id ? /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (updated)) : layer));
  const before = Number(clip.gain ?? clip.volume ?? 1);
  return {
    timeline: next,
    summary: { clipId: String(clip.id || options.clipId), db, gain, before, after: gain },
  };
};
