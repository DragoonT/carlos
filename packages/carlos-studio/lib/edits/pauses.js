/**
 * Finding pauses between transcript words and tightening long ones by cutting
 * the middle of each gap.
 */

/** @import { Timeline } from "../../types.ts" */

import {
  asTimeline,
  asTranscript,
  layerSpeed,
  requireClip,
  requireNonNegative,
  timelineDuration,
} from "./shared.js";
import { applyCutRanges } from "./cut.js";

/** @typedef {{ startMs: number, endMs: number, gapMs: number, beforeIndex: number, afterIndex: number, before: string, after: string, atMs: number }} TranscriptPause */

/**
 * Gaps between consecutive transcript words longer than `longerThanMs`.
 * Times are source milliseconds (transcript seconds × 1000).
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {{ longerThanMs: number }} options
 * @returns {TranscriptPause[]}
 */
export const findPauses = (transcript, options) => {
  const source = asTranscript(transcript, "findPauses");
  if (!options || typeof options !== "object") throw new Error("findPauses: options must include longerThanMs");
  const longerThanMs = requireNonNegative("findPauses", options.longerThanMs, "longerThanMs");
  /** @type {TranscriptPause[]} */
  const pauses = [];
  for (let index = 0; index < source.words.length - 1; index += 1) {
    const before = source.words[index];
    const after = source.words[index + 1];
    const startMs = Math.round(before.end * 1000);
    const endMs = Math.round(after.start * 1000);
    const gapMs = endMs - startMs;
    if (gapMs <= longerThanMs) continue;
    pauses.push({
      startMs,
      endMs,
      gapMs,
      beforeIndex: index,
      afterIndex: index + 1,
      before: before.text,
      after: after.text,
      atMs: startMs,
    });
  }
  return pauses;
};

/**
 * Shorten every gap longer than `longerThanMs` in the clip to `keepMs` by
 * cutting the middle of the gap. The summary names each pause before the cut.
 * @param {Timeline} timeline
 * @param {{ clipId: string, transcript: { words: Array<{ text: string, start: number, end: number }> }, longerThanMs: number, keepMs: number }} options
 */
export const tightenPauses = (timeline, options) => {
  const source = asTimeline(timeline, "tightenPauses");
  if (!options || typeof options !== "object")
    throw new Error("tightenPauses: options must include clipId, transcript, longerThanMs and keepMs");
  const clip = requireClip(source, options.clipId, "tightenPauses");
  const transcript = asTranscript(options.transcript, "tightenPauses");
  const longerThanMs = requireNonNegative("tightenPauses", options.longerThanMs, "longerThanMs");
  const keepMs = requireNonNegative("tightenPauses", options.keepMs, "keepMs");
  if (keepMs > longerThanMs) throw new Error("tightenPauses: keepMs must not be longer than longerThanMs");
  const before = timelineDuration(source);
  const clipStart = Number(clip.start) || 0;
  const inMs = Number(clip.in) || 0;
  const speed = layerSpeed(clip);
  const pauses = findPauses(transcript, { longerThanMs });
  /** @type {Array<{ startMs: number, endMs: number, at: number, beforeMs: number, afterMs: number, beforeWord: string, afterWord: string }>} */
  const cuts = [];
  /** @type {Array<Record<string, unknown>>} */
  const listed = [];
  for (const pause of pauses) {
    const gapStart = clipStart + (pause.startMs - inMs) / speed;
    const gapEnd = clipStart + (pause.endMs - inMs) / speed;
    if (gapEnd <= 0) continue;
    const clampedStart = Math.max(0, gapStart);
    const gapMs = gapEnd - clampedStart;
    if (gapMs <= longerThanMs) continue;
    const cutStart = Math.round(clampedStart + keepMs / 2);
    const cutEnd = Math.round(gapEnd - keepMs / 2);
    if (cutEnd <= cutStart) continue;
    const at = Math.round(clampedStart);
    cuts.push({ startMs: cutStart, endMs: cutEnd, at, beforeMs: Math.round(gapMs), afterMs: keepMs, beforeWord: pause.before, afterWord: pause.after });
    listed.push({
      at,
      beforeMs: Math.round(gapMs),
      afterMs: keepMs,
      before: pause.before,
      after: pause.after,
      beforeWord: pause.before,
      afterWord: pause.after,
      words: { before: pause.before, after: pause.after },
    });
  }
  if (!cuts.length) {
    return {
      timeline: /** @type {Timeline} */ (structuredClone(source)),
      summary: { removedMs: 0, before, after: before, pauses: [] },
    };
  }
  const result = applyCutRanges(source, cuts);
  return {
    timeline: result.timeline,
    summary: { ...result.summary, pauses: listed },
  };
};
