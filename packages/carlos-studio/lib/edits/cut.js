/**
 * Cutting spans from a timeline: clips inside the span go, crossing clips are
 * trimmed or split with their source offsets kept, later clips ripple left,
 * and captions pages are trimmed with the same ranges.
 */

/** @import { Timeline } from "../../types.ts" */
/** @import { Transcript, EditableLayer, TimeRange } from "./shared.js" */

import {
  asTimeline,
  asTranscript,
  cloneLayer,
  isFiniteNumber,
  layerSpanMs,
  layerSpeed,
  layersOf,
  mergeTimeRanges,
  requireClip,
  requireFinite,
  requireNonNegative,
  timelineDuration,
  uniqueId,
  usedIdsOf,
} from "./shared.js";

/** @param {EditableLayer} orig @param {EditableLayer} next @param {number} removedOffsetMs */
const applyStartTrim = (orig, next, removedOffsetMs) => {
  const speed = layerSpeed(orig);
  const inMs = Number(orig.in) || 0;
  if (orig.type === "audio") {
    next.in = inMs + removedOffsetMs * speed;
    if (orig.out == null) next.out = Number(next.in) + layerSpanMs(next) * speed;
  } else if (orig.type === "video" || orig.in != null || orig.out != null) {
    next.in = inMs + removedOffsetMs * speed;
  }
};

/** @param {EditableLayer} orig @param {EditableLayer} next @param {number} newSpanMs */
const applyEndTrim = (orig, next, newSpanMs) => {
  const speed = layerSpeed(orig);
  const inMs = Number(orig.in) || 0;
  if (orig.type === "audio") {
    next.in = inMs;
    next.out = inMs + newSpanMs * speed;
  } else if (orig.out != null) {
    next.out = inMs + newSpanMs * speed;
  }
};

/** @param {EditableLayer} layer @param {number} cutStart @param {number} cutEnd @param {number} length @param {Set<string>} used */
const trimCaptionsForCut = (layer, cutStart, cutEnd, length, used) => {
  const oldStart = Number(layer.start) || 0;
  const oldSpan = layerSpanMs(layer);
  const oldEnd = oldStart + oldSpan;
  const newStart = oldStart < cutStart ? oldStart : oldStart < cutEnd ? cutStart : oldStart - length;
  const newEnd = oldEnd <= cutStart ? oldEnd : oldEnd <= cutEnd ? cutStart : oldEnd - length;
  if (newEnd <= newStart) return [];
  const pages = Array.isArray(layer.pages) ? layer.pages : [];
  /** @type {EditableLayer["pages"]} */
  const keptPages = [];
  for (const page of pages) {
    /** @type {typeof page.words} */
    const keptWords = [];
    for (const word of page.words || []) {
      const wordStart = oldStart + word.start;
      const wordEnd = oldStart + word.end;
      if (wordEnd > cutStart && wordStart < cutEnd) continue;
      const shiftedStart = wordStart >= cutEnd ? wordStart - length : wordStart;
      const shiftedEnd = wordEnd >= cutEnd ? wordEnd - length : wordEnd;
      keptWords.push({ ...word, start: shiftedStart - newStart, end: shiftedEnd - newStart });
    }
    if (!keptWords.length) continue;
    keptPages.push({
      ...page,
      start: keptWords[0].start,
      end: keptWords[keptWords.length - 1].end,
      words: keptWords,
    });
  }
  if (!keptPages.length) return [];
  const next = cloneLayer(layer);
  next.id = layer.id || uniqueId(used, "captions");
  next.start = newStart;
  next.duration = newEnd - newStart;
  next.pages = keptPages;
  if (next.source) next.source = { ...next.source, windowMs: newEnd - newStart };
  return [next];
};

/**
 * @param {Timeline} timeline
 * @param {number} cutStart
 * @param {number} cutEnd
 * @returns {EditableLayer[]}
 */
const transformLayers = (timeline, cutStart, cutEnd) => {
  const length = cutEnd - cutStart;
  const base = /** @type {Timeline} */ (structuredClone(timeline));
  const used = usedIdsOf(base);
  /** @type {EditableLayer[]} */
  const out = [];
  for (const layer of layersOf(base)) {
    const type = String(layer.type || "");
    if (type === "group") {
      out.push(layer);
      continue;
    }
    const start = Number(layer.start) || 0;
    const span = layerSpanMs(layer);
    const end = start + span;
    if (end <= cutStart) {
      out.push(layer);
      continue;
    }
    if (start >= cutEnd) {
      out.push({ ...layer, start: start - length });
      continue;
    }
    if (start >= cutStart && end <= cutEnd) continue;
    if (type === "captions") {
      out.push(...trimCaptionsForCut(layer, cutStart, cutEnd, length, used));
      continue;
    }
    if (start < cutStart && end > cutEnd) {
      const leftSpan = cutStart - start;
      const rightSpan = end - cutEnd;
      const orig = cloneLayer(layer);
      const left = cloneLayer(layer);
      left.duration = leftSpan;
      applyEndTrim(orig, left, leftSpan);
      const right = cloneLayer(layer);
      right.id = uniqueId(used, String(layer.id || "clip"));
      right.start = cutStart;
      right.duration = rightSpan;
      applyStartTrim(orig, right, cutEnd - start);
      out.push(left, right);
      continue;
    }
    if (start < cutStart && end <= cutEnd) {
      const leftSpan = cutStart - start;
      if (leftSpan <= 0) continue;
      const left = cloneLayer(layer);
      left.duration = leftSpan;
      applyEndTrim(layer, left, leftSpan);
      out.push(left);
      continue;
    }
    if (start >= cutStart && start < cutEnd && end > cutEnd) {
      const rightSpan = end - cutEnd;
      if (rightSpan <= 0) continue;
      const right = cloneLayer(layer);
      right.start = cutStart;
      right.duration = rightSpan;
      applyStartTrim(layer, right, cutEnd - start);
      out.push(right);
      continue;
    }
    out.push(layer);
  }
  return out;
};

/**
 * Remove a span of time from every layer and ripple what follows left.
 * Captions clips keep one clip and have their pages trimmed with the same
 * range instead of being split.
 * @param {Timeline} timeline
 * @param {{ startMs: number, endMs: number }} range
 * @returns {{ timeline: Timeline, summary: { removedMs: number, before: number, after: number } }}
 */
export const cutRange = (timeline, range) => {
  const source = asTimeline(timeline, "cutRange");
  if (!range || typeof range !== "object") throw new Error("cutRange: range must have startMs and endMs");
  const startMs = requireNonNegative("cutRange", range.startMs, "startMs");
  const endMs = requireFinite("cutRange", range.endMs, "endMs");
  if (endMs <= startMs) throw new Error("cutRange: endMs must be greater than startMs");
  const before = timelineDuration(source);
  if (before <= 0) throw new Error("cutRange: the timeline has no duration to cut");
  if (startMs >= before) throw new Error(`cutRange: startMs (${startMs}) must be before the timeline's end (${before})`);
  const cutEnd = Math.min(endMs, before);
  const length = cutEnd - startMs;
  if (length <= 0) throw new Error("cutRange: the range is empty inside the timeline");

  const base = /** @type {Timeline} */ (structuredClone(source));
  base.layers = /** @type {Timeline["layers"]} */ (transformLayers(base, startMs, cutEnd));
  const after = Math.max(0, before - length);
  base.meta = { ...base.meta, duration: after };
  if (Array.isArray(base.markers)) {
    base.markers = base.markers
      .filter((marker) => !(marker.ms >= startMs && marker.ms < cutEnd))
      .map((marker) => (marker.ms >= cutEnd ? { ...marker, ms: marker.ms - length } : marker));
  }
  return { timeline: base, summary: { removedMs: length, before, after } };
};

/**
 * @param {Transcript} transcript
 * @param {EditableLayer} clip
 * @param {number[]} indexes
 * @returns {TimeRange[]}
 */
const rangesForIndexes = (transcript, clip, indexes) => {
  const clipStart = Number(clip.start) || 0;
  if (!isFiniteNumber(clipStart)) throw new Error("wordsToRanges: clip must have a numeric start");
  const inMs = Number(clip.in) || 0;
  const speed = layerSpeed(clip);
  const selected = [...new Set(indexes.filter((index) => Number.isInteger(index) && index >= 0 && index < transcript.words.length))]
    .sort((a, b) => a - b);
  /** @type {Array<{ startMs: number, endMs: number, index: number }>} */
  const ranges = [];
  let previous = -2;
  for (const index of selected) {
    const word = transcript.words[index];
    let start = clipStart + (word.start * 1000 - inMs) / speed;
    let end = clipStart + (word.end * 1000 - inMs) / speed;
    if (end <= 0) continue;
    start = Math.round(Math.max(0, start));
    end = Math.round(end);
    if (end <= start) continue;
    const last = ranges[ranges.length - 1];
    if (last && (index === previous + 1 || start <= last.endMs)) last.endMs = Math.max(last.endMs, end);
    else ranges.push({ startMs: start, endMs: end, index });
    previous = index;
  }
  return ranges.map(({ startMs, endMs }) => ({ startMs, endMs }));
};

/**
 * Map word indexes of a clip's transcript to ranges on the timeline.
 * Indexes are inclusive; the transcript is in seconds relative to the clip's
 * source and is mapped through the clip's start and source in-point.
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {object} clip
 * @param {{ from: number, to: number }} range
 * @returns {Array<{ startMs: number, endMs: number }>}
 */
export const wordsToRanges = (transcript, clip, range) => {
  const source = asTranscript(transcript, "wordsToRanges");
  if (!clip || typeof clip !== "object") throw new Error("wordsToRanges: clip must be an object with a start");
  if (!range || typeof range !== "object") throw new Error("wordsToRanges: range must have from and to");
  const count = source.words.length;
  if (!Number.isInteger(range.from) || !Number.isInteger(range.to))
    throw new Error("wordsToRanges: from and to must be integer word indexes");
  if (range.from < 0 || range.to < 0 || range.from >= count || range.to >= count)
    throw new Error(`wordsToRanges: word indexes must be between 0 and ${Math.max(0, count - 1)}`);
  if (range.from > range.to) throw new Error("wordsToRanges: from must not be after to");
  const clipLike = /** @type {EditableLayer} */ (/** @type {unknown} */ (clip));
  /** @type {number[]} */
  const indexes = [];
  for (let index = range.from; index <= range.to; index += 1) indexes.push(index);
  return rangesForIndexes(source, clipLike, indexes);
};

/**
 * Apply a set of timeline ranges right-to-left so earlier coordinates stay valid.
 * @param {Timeline} timeline
 * @param {Array<{ startMs: number, endMs: number }>} ranges
 */
export const applyCutRanges = (timeline, ranges) => {
  const before = timelineDuration(timeline);
  const merged = mergeTimeRanges(ranges);
  let next = timeline;
  let removedMs = 0;
  for (let index = merged.length - 1; index >= 0; index -= 1) {
    const result = cutRange(next, merged[index]);
    next = result.timeline;
    removedMs += result.summary.removedMs;
  }
  return { timeline: next, summary: { removedMs, before, after: timelineDuration(next) } };
};

/**
 * Cut a run of transcript words from the clip and the whole timeline; every
 * captions layer's pages are trimmed with the same cut ranges.
 * @param {Timeline} timeline
 * @param {{ clipId: string, transcript: { words: Array<{ text: string, start: number, end: number }> }, from: number, to: number }} options
 */
export const cutWords = (timeline, options) => {
  const source = asTimeline(timeline, "cutWords");
  if (!options || typeof options !== "object") throw new Error("cutWords: options must include clipId, transcript, from and to");
  const clip = requireClip(source, options.clipId, "cutWords");
  const transcript = asTranscript(options.transcript, "cutWords");
  const ranges = wordsToRanges(transcript, clip, { from: options.from, to: options.to });
  if (!ranges.length) throw new Error("cutWords: no transcript words in that range fall inside the clip");
  const result = applyCutRanges(source, ranges);
  const words = transcript.words.slice(options.from, options.to + 1).map((word) => word.text);
  return { timeline: result.timeline, summary: { ...result.summary, words } };
};
