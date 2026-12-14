/**
 * @file Audio's pure UI helpers over the format's own functions: slugs, rows, the time a
 * duration reads as, the peaks a waveform draws, and whether a word lies in a cut. The format
 * (`@carlos/studio/format/audio.js`) owns the files, the cuts, the fillers, the render plan and
 * the WAV writer; they are re-exported here so the app imports one place.
 */

import { effectiveDuration } from "@carlos/studio/format/audio.js";

export {
  AUDIO_EXTENSION,
  audioOf,
  clipOfLayer,
  cutsFromSelection,
  defaultNoise,
  effectiveDuration,
  encodeWav,
  fillerIndexes,
  FILLERS,
  isFiller,
  layerOfClip,
  mergeCuts,
  projectOf,
  renderPlan,
  survivingRanges,
  timelineOf,
  withCuts,
  wordKey,
} from "@carlos/studio/format/audio.js";

/** @import { Audio, Clip, Cut, Word } from "@carlos/studio/format/audio.js" */

/** The folder Audio's projects live under, relative to the home. */
export const ROOT = "Music/Projects";

/** @param {string} value @returns {string} */
export const slugify = (value) => {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return slug.length > 0 ? slug : "audio";
};

/**
 * A slug not already in `taken`, numbered from 2 when it repeats.
 * @param {string} name
 * @param {Iterable<string>} taken
 * @returns {string}
 */
export const uniqueSlug = (name, taken) => {
  const base = slugify(name);
  const used = new Set(taken);
  if (!used.has(base)) return base;
  let index = 2;
  while (used.has(base + "-" + String(index))) index += 1;
  return base + "-" + String(index);
};

/** @param {string} name @param {Partial<Audio>} [extra] @returns {Audio} */
export const newAudio = (name, extra = {}) => {
  const now = Date.now();
  return {
    slug: slugify(name),
    name: name.trim() || "Audio",
    duration: 1,
    clips: [],
    cuts: [],
    noise: { on: false, strength: 0.5 },
    created: now,
    updated: now,
    ...extra,
  };
};

/** The project's own file path for a clip source. @param {string} src @returns {string} */
export const sourcePathOf = (src) => {
  const file = /^file:\/\/\/(.*)$/.exec(src);
  if (file !== null) return file[1];
  const path = /^\/(.*)$/.exec(src);
  if (path !== null) return path[1];
  return src;
};

/** A clip source for a file under a project. @param {string} slug @param {string} name @returns {string} */
export const sourceOf = (slug, name) => "file:///" + ROOT + "/" + slug + "/" + name;

/** The path a render is written under. @param {string} slug @param {string} name */
export const renderPathOf = (slug, name) => ROOT + "/" + slug + "/renders/" + name;

/** The day a render folder is named for. @param {Date} [date] @returns {string} */
export const renderDate = (date = new Date()) =>
  String(date.getFullYear()) + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");

/** The time a render is named for. @param {Date} [date] @returns {string} */
export const renderTime = (date = new Date()) =>
  String(date.getHours()).padStart(2, "0") + String(date.getMinutes()).padStart(2, "0") + String(date.getSeconds()).padStart(2, "0");

/**
 * A duration as minutes and seconds with a tenth: `0:03.4`, `12:05.0`.
 * @param {number} ms
 * @returns {string}
 */
export const formatTime = (ms) => {
  const total = Math.max(0, ms) / 1000;
  const minutes = Math.floor(total / 60);
  const seconds = total - minutes * 60;
  return String(minutes) + ":" + seconds.toFixed(1).padStart(4, "0");
};

/**
 * A project's row in the list.
 * @param {Audio} audio
 * @returns {{ slug: string, name: string, duration: number, source: number, cuts: number, updated: number }}
 */
export const summaryOf = (audio) => ({
  slug: audio.slug,
  name: audio.name,
  duration: effectiveDuration(audio.duration, audio.cuts),
  source: audio.duration,
  cuts: audio.cuts.length,
  updated: audio.updated,
});

/** The first clip's gain as a percentage of 100. @param {Clip | null | undefined} clip @returns {number} */
export const gainPercent = (clip) => Math.round(Math.min(2, Math.max(0, clip?.gain ?? 1)) * 100);

/**
 * The peaks a waveform draws: for each of `count` buckets, the loudest absolute sample in it,
 * 0 to 1.
 * @param {AudioBuffer} buffer
 * @param {number} count
 * @returns {number[]}
 */
export const peaksOf = (buffer, count) => {
  const size = Math.max(1, Math.floor(count));
  const data = buffer.getChannelData(0);
  const bucket = Math.max(1, Math.floor(data.length / size));
  /** @type {number[]} */
  const peaks = [];
  for (let index = 0; index < size; index += 1) {
    const from = index * bucket;
    const to = Math.min(data.length, from + bucket);
    let peak = 0;
    for (let at = from; at < to; at += 1) peak = Math.max(peak, Math.abs(data[at]));
    peaks.push(Math.min(1, peak));
  }
  return peaks;
};

/**
 * A position in the source as the position a render plays it at, after the cuts before it.
 * @param {number} ms
 * @param {Cut[]} cuts
 * @returns {number}
 */
export const sourceToOutput = (ms, cuts) => {
  let removed = 0;
  for (const cut of cuts) {
    if (ms >= cut.end) removed += cut.end - cut.start;
    else if (ms > cut.start) removed += ms - cut.start;
  }
  return Math.max(0, ms - removed);
};

/**
 * Whether a word's middle lies in a cut, so its text is shown struck through.
 * @param {Word} word
 * @param {Cut[]} cuts
 * @returns {boolean}
 */
export const wordIsCut = (word, cuts) => {
  const middle = (word.start + word.end) / 2;
  return cuts.some((cut) => middle >= cut.start && middle < cut.end);
};

/**
 * A word as a clickable token: its text with surrounding spaces kept for reading.
 * @param {Word} word
 * @returns {string}
 */
export const wordText = (word) => word.text;
