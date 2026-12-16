/**
 * Shared validation and small pure helpers for Video's timeline edits.
 */

/** @import { Timeline, Layer, KeyframeEntry, CaptionPage, CaptionWord } from "../../types.ts" */

import { contentEndMs } from "../../timeline/ops.js";

/** @typedef {{ text: string, start: number, end: number, filler?: boolean, [k: string]: unknown }} TranscriptWord */
/** @typedef {{ words: TranscriptWord[] }} Transcript */
/** @typedef {{ id?: string, type?: string, name?: string, start?: number, duration?: number, in?: number, out?: number, speed?: number, gain?: number, volume?: number, parentId?: string, keyframes?: KeyframeEntry[], pages?: CaptionPage[], source?: { hash?: string, inMs?: number, windowMs?: number } | null, [k: string]: unknown }} EditableLayer */
/** @typedef {{ startMs: number, endMs: number }} TimeRange */

/** @param {unknown} value @returns {value is Record<string, unknown>} */
export const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/** @param {unknown} value @returns {value is number} */
export const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);

/** @param {unknown} timeline @param {string} fn @returns {Timeline} */
export const asTimeline = (timeline, fn) => {
  if (!isRecord(timeline) || !Array.isArray(timeline.layers))
    throw new Error(`${fn}: timeline must be an object with a layers array`);
  return /** @type {Timeline} */ (/** @type {unknown} */ (timeline));
};

/** @param {unknown} transcript @param {string} fn @returns {Transcript} */
export const asTranscript = (transcript, fn) => {
  if (!isRecord(transcript) || !Array.isArray(transcript.words))
    throw new Error(`${fn}: transcript must be an object with a words array`);
  transcript.words.forEach((raw, index) => {
    if (!isRecord(raw) || typeof raw.text !== "string" || !isFiniteNumber(raw.start) || !isFiniteNumber(raw.end))
      throw new Error(`${fn}: transcript.words[${index}] must have text, start and end`);
  });
  return /** @type {Transcript} */ (transcript);
};

/** @param {Timeline} timeline @returns {number} */
export const timelineDuration = (timeline) => {
  const duration = timeline.meta && typeof timeline.meta.duration === "number" ? timeline.meta.duration : NaN;
  if (Number.isFinite(duration) && duration >= 0) return duration;
  return contentEndMs(timeline);
};

/** @param {EditableLayer} layer @returns {number} */
export const layerSpanMs = (layer) => {
  const type = String(layer.type || "");
  if (type === "audio") {
    const inMs = Number.isFinite(Number(layer.in)) ? Number(layer.in) : 0;
    if (layer.out != null && Number.isFinite(Number(layer.out))) return Math.max(0, Number(layer.out) - inMs);
    if (Number.isFinite(Number(layer.duration))) return Math.max(0, Number(layer.duration));
    return 0;
  }
  if (Number.isFinite(Number(layer.duration))) return Math.max(0, Number(layer.duration));
  if (layer.out != null) return Math.max(0, Number(layer.out) - (Number(layer.in) || 0));
  return 0;
};

/** @param {EditableLayer} layer @returns {number} */
export const layerSpeed = (layer) => {
  const speed = Number(layer.speed);
  return Number.isFinite(speed) && speed > 0 ? speed : 1;
};

/** @param {Timeline} timeline @returns {EditableLayer[]} */
export const layersOf = (timeline) => /** @type {EditableLayer[]} */ (timeline.layers);

/** @param {Timeline} timeline @param {unknown} clipId @param {string} fn @returns {EditableLayer} */
export const requireClip = (timeline, clipId, fn) => {
  if (typeof clipId !== "string" || clipId.length === 0) throw new Error(`${fn}: clipId must be a non-empty string`);
  const clip = layersOf(timeline).find((layer) => layer.id === clipId);
  if (!clip) throw new Error(`${fn}: no clip with id "${clipId}"`);
  return clip;
};

/** @param {Set<string>} used @param {string} base @returns {string} */
export const uniqueId = (used, base) => {
  const stem = base.replace(/-+$/, "") || "clip";
  let index = 2;
  let id = `${stem}-${index}`;
  while (used.has(id)) {
    index += 1;
    id = `${stem}-${index}`;
  }
  used.add(id);
  return id;
};

/** @param {Timeline} timeline @returns {Set<string>} */
export const usedIdsOf = (timeline) =>
  new Set(layersOf(timeline).map((layer) => String(layer.id || "")));

/** @param {EditableLayer} layer @param {string} prop @param {Array<{ t: number, value: number, easing?: string }>} channel @returns {KeyframeEntry[]} */
export const withKeyframeChannel = (layer, prop, channel) => {
  const existing = Array.isArray(layer.keyframes) ? layer.keyframes : [];
  return [...existing.filter((entry) => entry.prop !== prop), { prop, channel }];
};

/** @param {string} text @returns {string} */
export const wordToken = (text) =>
  text.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^\p{L}\p{N}]+/gu, "");

/** @param {string} fn @param {unknown} value @returns {string} */
export const requireString = (fn, value) => {
  if (typeof value !== "string" || value.length === 0) throw new Error(`${fn}: expected a non-empty string`);
  return value;
};

/** @param {string} fn @param {unknown} value @param {string} name @returns {number} */
export const requireFinite = (fn, value, name) => {
  if (!isFiniteNumber(value)) throw new Error(`${fn}: ${name} must be a finite number`);
  return value;
};

/** @param {string} fn @param {unknown} value @param {string} name @returns {number} */
export const requireNonNegative = (fn, value, name) => {
  const number = requireFinite(fn, value, name);
  if (number < 0) throw new Error(`${fn}: ${name} must be zero or more`);
  return number;
};

/** @param {TimeRange[]} ranges @returns {TimeRange[]} */
export const mergeTimeRanges = (ranges) => {
  const sorted = ranges
    .filter((range) => isFiniteNumber(range.startMs) && isFiniteNumber(range.endMs) && range.endMs > range.startMs)
    .map((range) => ({ startMs: range.startMs, endMs: range.endMs }))
    .sort((a, b) => a.startMs - b.startMs);
  /** @type {TimeRange[]} */
  const out = [];
  for (const range of sorted) {
    const last = out[out.length - 1];
    if (last && range.startMs <= last.endMs) last.endMs = Math.max(last.endMs, range.endMs);
    else out.push(range);
  }
  return out;
};

/** @param {unknown} page @returns {CaptionPage} */
export const asCaptionPage = (page) => /** @type {CaptionPage} */ (page);

/** @param {unknown} word @returns {CaptionWord} */
export const asCaptionWord = (word) => /** @type {CaptionWord} */ (word);

/** @param {EditableLayer} layer @returns {EditableLayer} */
export const cloneLayer = (layer) => /** @type {EditableLayer} */ (structuredClone(layer));

/** @param {EditableLayer} layer @returns {Layer} */
export const asLayer = (layer) => /** @type {Layer} */ (/** @type {unknown} */ (layer));
