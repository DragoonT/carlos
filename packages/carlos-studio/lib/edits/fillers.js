/**
 * Filler-word detection and removal from a transcript and its timeline.
 */

/** @import { Timeline } from "../../types.ts" */
import {
  asTimeline,
  asTranscript,
  mergeTimeRanges,
  requireClip,
  timelineDuration,
} from "./shared.js";
import { applyCutRanges, wordsToRanges } from "./cut.js";

const EN_FILLERS = new Set(["um", "uh", "erm", "hmm"]);
const PT_FILLERS = new Set(["hã", "ahn", "é", "né", "tipo"]);

/** @param {string} text @returns {string} */
const fillerToken = (text) => text.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/** @param {unknown} raw @param {string} fn @returns {"en" | "pt"} */
const languageOf = (raw, fn) => {
  const value = raw === undefined || raw === null ? "en" : String(raw).toLocaleLowerCase();
  if (value.startsWith("pt")) return "pt";
  if (value.startsWith("en")) return "en";
  throw new Error(`${fn}: language "${String(raw)}" is not supported (use "en" or "pt")`);
};

/** @param {string} token @param {"en" | "pt"} language */
const isFillerToken = (token, language) =>
  language === "pt" ? PT_FILLERS.has(token) : EN_FILLERS.has(token);

/**
 * The indexes of filler words in a transcript. English covers um, uh, erm,
 * hmm and the phrase "you know"; Portuguese covers hã, ahn, é, né and tipo
 * when the whole punctuation-stripped word matches.
 * @param {{ words: Array<{ text: string, start: number, end: number }> }} transcript
 * @param {{ language?: string }} [options]
 * @returns {number[]}
 */
export const findFillers = (transcript, options = {}) => {
  const source = asTranscript(transcript, "findFillers");
  if (!options || typeof options !== "object") throw new Error("findFillers: options must include language");
  const language = languageOf(options.language, "findFillers");
  /** @type {number[]} */
  const indexes = [];
  const tokens = source.words.map((word) => fillerToken(word.text));
  for (let index = 0; index < tokens.length; index += 1) {
    if (isFillerToken(tokens[index], language)) {
      indexes.push(index);
      continue;
    }
    if (language === "en" && tokens[index] === "you" && tokens[index + 1] === "know") {
      indexes.push(index, index + 1);
      index += 1;
    }
  }
  return indexes;
};

/**
 * Cut every filler word in the clip's transcript, merging runs of adjacent
 * filler words and touching ranges.
 * @param {Timeline} timeline
 * @param {{ clipId: string, transcript: { words: Array<{ text: string, start: number, end: number }> }, language?: string }} options
 */
export const removeFillers = (timeline, options) => {
  const source = asTimeline(timeline, "removeFillers");
  if (!options || typeof options !== "object")
    throw new Error("removeFillers: options must include clipId, transcript and language");
  const clip = requireClip(source, options.clipId, "removeFillers");
  const transcript = asTranscript(options.transcript, "removeFillers");
  const indexes = findFillers(transcript, { language: options.language });
  const before = timelineDuration(source);
  if (!indexes.length) {
    return {
      timeline: /** @type {Timeline} */ (structuredClone(source)),
      summary: { removedMs: 0, before, after: before, words: [], removed: [], indexes: [] },
    };
  }
  /** @type {Array<{ startMs: number, endMs: number }>} */
  const ranges = [];
  let runStart = indexes[0];
  let runEnd = indexes[0];
  /** @param {number} from @param {number} to */
  const addRun = (from, to) => {
    const run = wordsToRanges(transcript, clip, { from, to });
    ranges.push(...run);
  };
  for (let position = 1; position < indexes.length; position += 1) {
    const index = indexes[position];
    if (index === runEnd + 1) {
      runEnd = index;
      continue;
    }
    addRun(runStart, runEnd);
    runStart = index;
    runEnd = index;
  }
  addRun(runStart, runEnd);
  const merged = mergeTimeRanges(ranges);
  if (!merged.length) {
    return {
      timeline: /** @type {Timeline} */ (structuredClone(source)),
      summary: { removedMs: 0, before, after: before, words: [], removed: [], indexes: [] },
    };
  }
  const result = applyCutRanges(source, merged);
  const words = indexes.map((index) => transcript.words[index].text);
  return {
    timeline: result.timeline,
    summary: { ...result.summary, words, removed: words, indexes },
  };
};
