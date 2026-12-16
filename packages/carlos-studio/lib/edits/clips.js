/**
 * Clip-level timeline edits: split at a time, trim a clip's edges, move a
 * clip, add a text layer, and reframe the stage.
 */

/** @import { Timeline } from "../../types.ts" */
/** @import { EditableLayer } from "./shared.js" */

import { contentEndMs, splitLayer } from "../../timeline/ops.js";
import { CLIP_TYPES } from "../../clips/index.js";
import { FORMATS } from "../formats.js";
import {
  asTimeline,
  cloneLayer,
  layerSpanMs,
  layerSpeed,
  layersOf,
  requireClip,
  requireFinite,
  requireNonNegative,
  timelineDuration,
  uniqueId,
  usedIdsOf,
} from "./shared.js";

/** @param {EditableLayer} layer @param {number} atMs @param {Set<string>} used @returns {EditableLayer[] | null} */
const splitCaptionsAt = (layer, atMs, used) => {
  const start = Number(layer.start) || 0;
  const span = layerSpanMs(layer);
  const offset = atMs - start;
  if (offset <= 0 || offset >= span) return null;
  const pages = Array.isArray(layer.pages) ? layer.pages : [];
  /** @type {EditableLayer["pages"]} */
  const leftPages = [];
  /** @type {EditableLayer["pages"]} */
  const rightPages = [];
  for (const page of pages) {
    /** @type {typeof page.words} */
    const leftWords = [];
    /** @type {typeof page.words} */
    const rightWords = [];
    for (const word of page.words || []) {
      if (word.start < offset) leftWords.push({ ...word, end: Math.min(word.end, offset) });
      if (word.end > offset) rightWords.push({ ...word, start: Math.max(0, word.start - offset), end: word.end - offset });
    }
    if (leftWords.length) leftPages.push({ ...page, start: leftWords[0].start, end: leftWords[leftWords.length - 1].end, words: leftWords });
    if (rightWords.length) rightPages.push({ ...page, start: rightWords[0].start, end: rightWords[rightWords.length - 1].end, words: rightWords });
  }
  if (!leftPages.length || !rightPages.length) return null;
  const left = cloneLayer(layer);
  left.duration = offset;
  left.pages = leftPages;
  const right = cloneLayer(layer);
  right.id = uniqueId(used, String(layer.id || "captions"));
  right.start = atMs;
  right.duration = span - offset;
  right.pages = rightPages;
  if (right.source) right.source = { ...right.source, inMs: (Number(right.source.inMs) || 0) + offset, windowMs: span - offset };
  return [left, right];
};

/**
 * Split every layer crossing `atMs` in two, keeping both halves playing the
 * same source frames.
 * @param {Timeline} timeline
 * @param {{ atMs: number }} options
 */
export const splitAt = (timeline, options) => {
  const source = asTimeline(timeline, "splitAt");
  if (!options || typeof options !== "object") throw new Error("splitAt: options must include atMs");
  const atMs = requireNonNegative("splitAt", options.atMs, "atMs");
  const before = timelineDuration(source);
  let next = /** @type {Timeline} */ (structuredClone(source));
  const used = usedIdsOf(next);
  /** @type {Array<{ clipId: string, newClipId: string }>} */
  const clips = [];
  for (const layer of layersOf(source)) {
    const type = String(layer.type || "");
    if (type === "group") continue;
    const start = Number(layer.start) || 0;
    const span = layerSpanMs(layer);
    if (!(atMs > start && atMs < start + span)) continue;
    if (type === "captions") {
      const halves = splitCaptionsAt(layer, atMs, used);
      if (!halves) continue;
      const [left, right] = halves;
      const id = String(layer.id);
      next = {
        ...next,
        layers: /** @type {Timeline["layers"]} */ (next.layers.flatMap((item) => item.id === id
          ? [/** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (left)), /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (right))]
          : [item])),
      };
      clips.push({ clipId: id, newClipId: String(right.id) });
      continue;
    }
    const result = splitLayer(next, String(layer.id), atMs);
    if (!result.newId) continue;
    next = result.timeline;
    used.add(result.newId);
    clips.push({ clipId: String(layer.id), newClipId: result.newId });
  }
  if (!clips.length) throw new Error(`splitAt: no clip crosses ${atMs} ms`);
  return {
    timeline: next,
    summary: { atMs, before, after: timelineDuration(next), clips },
  };
};

/** @param {EditableLayer} layer @param {number} oldStart @param {number} newStart @param {number} newEnd @param {number} oldIn */
const trimSourceOffsets = (layer, oldStart, newStart, newEnd, oldIn) => {
  const speed = layerSpeed(layer);
  const startDelta = newStart - oldStart;
  if (layer.type === "audio") {
    layer.in = oldIn + startDelta * speed;
    layer.out = oldIn + (newEnd - oldStart) * speed;
  } else if (layer.type === "video" || layer.in != null || layer.out != null) {
    if (startDelta !== 0 || layer.in != null) layer.in = oldIn + startDelta * speed;
    if (layer.out != null) layer.out = oldIn + (newEnd - oldStart) * speed;
  }
};

/** @param {EditableLayer} layer @param {number} offset @param {number} newSpan @returns {EditableLayer | null} */
const trimCaptions = (layer, offset, newSpan) => {
  const pages = Array.isArray(layer.pages) ? layer.pages : [];
  /** @type {EditableLayer["pages"]} */
  const keptPages = [];
  for (const page of pages) {
    /** @type {typeof page.words} */
    const words = [];
    for (const word of page.words || []) {
      if (word.end <= offset || word.start >= offset + newSpan) continue;
      words.push({
        ...word,
        start: Math.max(0, word.start - offset),
        end: Math.min(newSpan, word.end - offset),
      });
    }
    if (!words.length) continue;
    keptPages.push({ ...page, start: words[0].start, end: words[words.length - 1].end, words });
  }
  if (!keptPages.length) return null;
  const next = cloneLayer(layer);
  next.pages = keptPages;
  if (next.source) next.source = { ...next.source, windowMs: newSpan };
  return next;
};

/**
 * Trim a clip's start and/or end to new timeline boundaries, keeping its
 * source in/out points right.
 * @param {Timeline} timeline
 * @param {{ clipId: string, startMs?: number, endMs?: number }} options
 */
export const trimClip = (timeline, options) => {
  const source = asTimeline(timeline, "trimClip");
  if (!options || typeof options !== "object") throw new Error("trimClip: options must include clipId and startMs or endMs");
  const clip = requireClip(source, options.clipId, "trimClip");
  if (options.startMs === undefined && options.endMs === undefined)
    throw new Error("trimClip: give startMs, endMs, or both");
  const oldStart = Number(clip.start) || 0;
  const oldSpan = layerSpanMs(clip);
  const oldEnd = oldStart + oldSpan;
  const newStart = options.startMs === undefined ? oldStart : requireFinite("trimClip", options.startMs, "startMs");
  const newEnd = options.endMs === undefined ? oldEnd : requireFinite("trimClip", options.endMs, "endMs");
  if (newStart < oldStart || newStart >= oldEnd)
    throw new Error(`trimClip: startMs (${newStart}) must be within the clip (${oldStart}..${oldEnd})`);
  if (newEnd <= oldStart || newEnd > oldEnd)
    throw new Error(`trimClip: endMs (${newEnd}) must be within the clip (${oldStart}..${oldEnd})`);
  if (newEnd <= newStart) throw new Error("trimClip: endMs must be greater than startMs");
  const newSpan = newEnd - newStart;
  const before = timelineDuration(source);
  const next = /** @type {Timeline} */ (structuredClone(source));
  const oldIn = Number(clip.in) || 0;
  /** @type {Timeline["layers"][number] | null} */
  let replacement = null;
  if (clip.type === "captions") {
    const trimmed = trimCaptions(clip, newStart - oldStart, newSpan);
    if (trimmed) {
      trimmed.start = newStart;
      trimmed.duration = newSpan;
      replacement = /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (trimmed));
    }
    next.layers = next.layers.filter((layer) => layer.id !== clip.id || replacement !== null)
      .map((layer) => (layer.id === clip.id && replacement ? replacement : layer));
  } else {
    const updated = cloneLayer(clip);
    updated.start = newStart;
    updated.duration = newSpan;
    trimSourceOffsets(updated, oldStart, newStart, newEnd, oldIn);
    replacement = /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (updated));
    next.layers = next.layers.map((layer) => (layer.id === clip.id ? /** @type {Timeline["layers"][number]} */ (replacement) : layer));
  }
  const contentEnd = contentEndMs(next);
  next.meta = { ...next.meta, duration: contentEnd || before };
  return {
    timeline: next,
    summary: {
      clipId: String(clip.id),
      before,
      after: timelineDuration(next),
      startMs: newStart,
      endMs: newEnd,
    },
  };
};

/**
 * Move a clip to a new start time, optionally into a group layer.
 * @param {Timeline} timeline
 * @param {{ clipId: string, toMs: number, layerId?: string }} options
 */
export const moveClip = (timeline, options) => {
  const source = asTimeline(timeline, "moveClip");
  if (!options || typeof options !== "object") throw new Error("moveClip: options must include clipId and toMs");
  const clip = requireClip(source, options.clipId, "moveClip");
  const toMs = requireNonNegative("moveClip", options.toMs, "toMs");
  /** @type {string | undefined} */
  let parentId;
  if (options.layerId !== undefined) {
    if (typeof options.layerId !== "string" || options.layerId.length === 0)
      throw new Error("moveClip: layerId must be a non-empty string");
    const target = layersOf(source).find((layer) => layer.id === options.layerId);
    if (!target) throw new Error(`moveClip: no layer with id "${options.layerId}"`);
    if (target.type !== "group") throw new Error(`moveClip: layer "${options.layerId}" is not a group layer`);
    parentId = options.layerId;
  }
  const before = timelineDuration(source);
  const fromMs = Number(clip.start) || 0;
  const next = /** @type {Timeline} */ (structuredClone(source));
  const updated = cloneLayer(clip);
  updated.start = toMs;
  if (parentId !== undefined) updated.parentId = parentId;
  next.layers = next.layers.map((layer) => (layer.id === clip.id ? /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (updated)) : layer));
  const contentEnd = contentEndMs(next);
  next.meta = { ...next.meta, duration: Math.max(before, contentEnd) };
  return {
    timeline: next,
    summary: {
      clipId: String(clip.id),
      fromMs,
      toMs,
      layerId: parentId ?? null,
      before,
      after: timelineDuration(next),
    },
  };
};

/**
 * Add a text layer at a time for a length.
 * @param {Timeline} timeline
 * @param {{ text: string, atMs: number, lengthMs: number }} options
 */
export const addText = (timeline, options) => {
  const source = asTimeline(timeline, "addText");
  if (!options || typeof options !== "object") throw new Error("addText: options must include text, atMs and lengthMs");
  if (typeof options.text !== "string" || options.text.trim().length === 0)
    throw new Error("addText: text must be a non-empty string");
  const atMs = requireNonNegative("addText", options.atMs, "atMs");
  const lengthMs = requireFinite("addText", options.lengthMs, "lengthMs");
  if (lengthMs <= 0) throw new Error("addText: lengthMs must be greater than zero");
  const before = timelineDuration(source);
  const next = /** @type {Timeline} */ (structuredClone(source));
  const used = usedIdsOf(next);
  const id = uniqueId(used, "text");
  const defaults = CLIP_TYPES.text.defaults();
  const layer = /** @type {EditableLayer} */ ({
    ...defaults,
    id,
    start: atMs,
    duration: lengthMs,
    text: options.text,
  });
  next.layers = [...next.layers, /** @type {Timeline["layers"][number]} */ (/** @type {unknown} */ (layer))];
  next.meta = { ...next.meta, duration: Math.max(before, atMs + lengthMs) };
  return {
    timeline: next,
    summary: {
      clipId: id,
      text: options.text,
      atMs,
      lengthMs,
      before,
      after: timelineDuration(next),
    },
  };
};

/**
 * Change the stage's format (9:16, 1:1 or 16:9). Layer boxes are normalized
 * fractions of the stage, so they stay proportional as the existing format
 * picker does.
 * @param {Timeline} timeline
 * @param {{ format: "9:16" | "1:1" | "16:9" }} options
 */
export const reframe = (timeline, options) => {
  const source = asTimeline(timeline, "reframe");
  if (!options || typeof options !== "object") throw new Error("reframe: options must include format");
  const format = String(options.format || "");
  const target = FORMATS.find((entry) => entry.hint === format && entry.kinds.includes("video"));
  if (!target || !["9:16", "1:1", "16:9"].includes(format))
    throw new Error(`reframe: unknown format "${format}" (use "9:16", "1:1" or "16:9")`);
  const fromWidth = Number(source.meta.width) || 0;
  const fromHeight = Number(source.meta.height) || 0;
  const before = timelineDuration(source);
  const next = /** @type {Timeline} */ (structuredClone(source));
  next.meta = { ...next.meta, width: target.w, height: target.h };
  return {
    timeline: next,
    summary: {
      format,
      width: target.w,
      height: target.h,
      from: { width: fromWidth, height: fromHeight },
      to: { width: target.w, height: target.h },
      before,
      after: timelineDuration(next),
    },
  };
};
