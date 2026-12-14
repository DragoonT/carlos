/**
 * Audio's files in the `studio/0.1` format: a `project.json` with `kind: "audio"` and a
 * `timeline.json` whose meta has the duration and, when known, the sample rate, whose
 * layers are the core's `audio` clips, and whose `extensions["carlos:audio"]` carries
 * Audio's own fields, the cuts and the noise reduction. Reading accepts a timeline where
 * those fields sit at the top level too; writing uses the extension. Anything else the
 * files carry is preserved.
 *
 * The module also holds the sound's pure parts: merging cuts, making them from selected
 * words or filler words, the surviving spans, the render plan and the WAV encoder. They
 * are node-safe so the app and its tests can use them without a page.
 */

import { FORMAT } from "./validate-core.js";

/** The extension key Audio's own fields live under. */
export const AUDIO_EXTENSION = "carlos:audio";

/** @typedef {{ start: number, end: number }} Cut */
/** @typedef {{ on: boolean, strength: number }} Noise */
/** @typedef {{ id: string, src: string, start: number, duration: number, trimStart?: number, gain: number, fadeIn?: number, fadeOut?: number, extensions?: Record<string, unknown> }} Clip */
/** @typedef {{ text: string, start: number, end: number, filler?: boolean }} Word */
/** @typedef {{ slug: string, name: string, duration: number, sampleRate?: number, clips: Clip[], cuts: Cut[], noise: Noise, created: number, updated: number, project?: Record<string, unknown>, timeline?: Record<string, unknown> }} Audio */
/** @typedef {{ clipId: string, src: string, outputStart: number, duration: number, sourceStart: number }} PlanSegment */

/** The words Audio marks as fillers, in English and Portuguese (lower case, no punctuation). */
export const FILLERS = Object.freeze(["um", "uh", "é", "tipo", "né"]);

/** @param {unknown} value @returns {value is number} */
const number = (value) => typeof value === "number" && Number.isFinite(value);

/** @param {unknown} value @returns {value is Record<string, unknown>} */
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/** A copy of a record, or an empty one. @param {unknown} value @returns {Record<string, unknown>} */
const recordOf = (value) => (isRecord(value) ? { ...value } : {});

/** A non-negative number, else `fallback`. @param {unknown} value @param {number} fallback */
const positive = (value, fallback) => (number(value) && value >= 0 ? value : fallback);

/**
 * The letter of a word, without punctuation and in lower case, for the filler check.
 * @param {string} text
 * @returns {string}
 */
export const wordKey = (text) => text.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/**
 * Whether a word is one Audio offers to remove.
 * @param {string} text
 * @returns {boolean}
 */
export const isFiller = (text) => FILLERS.includes(wordKey(text));

/**
 * The indexes of the words that are fillers.
 * @param {Word[]} words
 * @returns {number[]}
 */
export const fillerIndexes = (words) => words.map((word, index) => (isFiller(word.text) ? index : -1)).filter((index) => index >= 0);

/**
 * Merge cuts that overlap or touch, so the render plan never sees two cuts over one span.
 * Invalid cuts (a negative start, an end not after the start) are dropped.
 * @param {Cut[]} cuts
 * @returns {Cut[]}
 */
export const mergeCuts = (cuts) => {
  const valid = cuts
    .filter((cut) => number(cut.start) && number(cut.end) && cut.start >= 0 && cut.end > cut.start)
    .map((cut) => ({ start: cut.start, end: cut.end }))
    .sort((left, right) => left.start - right.start);
  /** @type {Cut[]} */
  const out = [];
  for (const cut of valid) {
    const last = out[out.length - 1];
    if (last !== undefined && cut.start <= last.end) last.end = Math.max(last.end, cut.end);
    else out.push(cut);
  }
  return out;
};

/**
 * The cuts a selection of whole words makes: one cut per run of neighbouring selected
 * words, from the first word's start to the last word's end.
 * @param {Word[]} words
 * @param {number[]} indexes
 * @returns {Cut[]}
 */
export const cutsFromSelection = (words, indexes) => {
  const selected = [...new Set(indexes)]
    .filter((index) => Number.isInteger(index) && index >= 0 && index < words.length)
    .sort((left, right) => left - right);
  /** @type {Cut[]} */
  const cuts = [];
  let previous = -2;
  for (const index of selected) {
    const word = words[index];
    const last = cuts[cuts.length - 1];
    if (last !== undefined && index === previous + 1) last.end = Math.max(last.end, word.end);
    else cuts.push({ start: word.start, end: word.end });
    previous = index;
  }
  return mergeCuts(cuts);
};

/**
 * Add the given cuts to a project's cuts, merged.
 * @param {Cut[]} current
 * @param {Cut[]} added
 * @returns {Cut[]}
 */
export const withCuts = (current, added) => mergeCuts([...current, ...added]);

/**
 * The parts of a span that no cut removes.
 * @param {number} from
 * @param {number} to
 * @param {Cut[]} cuts
 * @returns {Array<{ start: number, end: number }>}
 */
export const survivingRanges = (from, to, cuts) => {
  /** @type {Array<{ start: number, end: number }>} */
  const out = [];
  let at = from;
  for (const cut of mergeCuts(cuts)) {
    const start = Math.max(cut.start, from);
    const end = Math.min(cut.end, to);
    if (end <= at) continue;
    if (start >= to) break;
    if (start > at) out.push({ start: at, end: start });
    at = Math.max(at, end);
  }
  if (at < to) out.push({ start: at, end: to });
  return out;
};

/**
 * The timeline left when the cuts are removed.
 * @param {number} duration
 * @param {Cut[]} cuts
 * @returns {number}
 */
export const effectiveDuration = (duration, cuts) => {
  let left = Math.max(0, duration);
  for (const cut of mergeCuts(cuts)) {
    const start = Math.max(0, Math.min(cut.start, duration));
    const end = Math.max(0, Math.min(cut.end, duration));
    left -= Math.max(0, end - start);
  }
  return Math.max(0, left);
};

/**
 * What a render plays: each clip's span without the cuts, laid end to end in clip order.
 * `outputStart` is the compressed output position, `sourceStart` the position in the clip's
 * own source, and `duration` the segment's length, all in ms.
 * @param {Clip[]} clips
 * @param {Cut[]} cuts
 * @returns {PlanSegment[]}
 */
export const renderPlan = (clips, cuts) => {
  const merged = mergeCuts(cuts);
  /** @type {Array<{ clip: Clip, start: number, end: number }>} */
  const runs = [];
  for (const clip of [...clips].sort((left, right) => left.start - right.start)) {
    const from = clip.start;
    const to = clip.start + clip.duration;
    for (const range of survivingRanges(from, to, merged)) runs.push({ clip, start: range.start, end: range.end });
  }
  /** @type {PlanSegment[]} */
  const plan = [];
  let output = 0;
  for (const run of runs) {
    const length = run.end - run.start;
    if (length <= 0) continue;
    const offset = run.clip.trimStart ?? 0;
    plan.push({ clipId: run.clip.id, src: run.clip.src, outputStart: output, duration: length, sourceStart: offset + (run.start - run.clip.start) });
    output += length;
  }
  return plan;
};

/**
 * A clip's layer as the format writes it.
 * @param {Clip} clip
 * @returns {Record<string, unknown>}
 */
export const layerOfClip = (clip) => {
  const extras = recordOf(clip.extensions);
  return {
    id: clip.id,
    type: "audio",
    src: clip.src,
    start: positive(clip.start, 0),
    duration: Math.max(1, positive(clip.duration, 1)),
    ...(number(clip.trimStart) ? { trimStart: clip.trimStart } : {}),
    gain: number(clip.gain) ? clip.gain : 1,
    ...(number(clip.fadeIn) && clip.fadeIn > 0 ? { fadeIn: clip.fadeIn } : {}),
    ...(number(clip.fadeOut) && clip.fadeOut > 0 ? { fadeOut: clip.fadeOut } : {}),
    ...(Object.keys(extras).length > 0 ? { extensions: extras } : {}),
  };
};

/**
 * The clip a layer carries, or null when it is not an audio layer.
 * @param {unknown} layer
 * @returns {Clip | null}
 */
export const clipOfLayer = (layer) => {
  if (!isRecord(layer) || layer.type !== "audio" || typeof layer.src !== "string") return null;
  const extras = recordOf(layer.extensions);
  for (const [key, value] of Object.entries(layer)) {
    if (["id", "type", "src", "start", "duration", "trimStart", "gain", "fadeIn", "fadeOut", "in", "out", "extensions"].includes(key)) continue;
    extras[key] = value;
  }
  return {
    id: typeof layer.id === "string" ? layer.id : "clip-1",
    src: layer.src,
    start: positive(layer.start, 0),
    duration: number(layer.duration) && layer.duration > 0 ? layer.duration : Math.max(1, Number(layer.out ?? 0) - Number(layer.in ?? 0)),
    ...(number(layer.trimStart) ? { trimStart: layer.trimStart } : {}),
    gain: number(layer.gain) ? layer.gain : 1,
    ...(number(layer.fadeIn) ? { fadeIn: layer.fadeIn } : {}),
    ...(number(layer.fadeOut) ? { fadeOut: layer.fadeOut } : {}),
    ...(Object.keys(extras).length > 0 ? { extensions: extras } : {}),
  };
};

/** The defaults Audio gives a project's noise reduction. @returns {Noise} */
export const defaultNoise = () => ({ on: false, strength: 0.5 });

/**
 * The project's `project.json`, with any other project fields kept.
 * @param {Audio} audio
 * @returns {Record<string, unknown>}
 */
export const projectOf = (audio) => {
  const extras = recordOf(audio.project);
  delete extras["kind"];
  return {
    ...extras,
    version: FORMAT,
    slug: audio.slug,
    name: audio.name,
    kind: "audio",
    createdAt: new Date(audio.created).toISOString(),
    updatedAt: new Date(audio.updated).toISOString(),
  };
};

/**
 * The project's `timeline.json`: the duration and sample rate in meta, one audio layer per
 * clip, and the cuts and noise reduction under `extensions["carlos:audio"]`.
 * @param {Audio} audio
 * @returns {Record<string, unknown>}
 */
export const timelineOf = (audio) => {
  const extras = recordOf(audio.timeline);
  const meta = { duration: Math.max(1, audio.duration), ...(number(audio.sampleRate) && audio.sampleRate > 0 ? { sampleRate: audio.sampleRate } : {}) };
  const oldExtensions = recordOf(extras["extensions"]);
  delete extras["extensions"];
  delete extras["format"];
  delete extras["meta"];
  delete extras["layers"];
  delete extras["cuts"];
  delete extras["noise"];
  delete oldExtensions[AUDIO_EXTENSION];
  const extensions = { ...oldExtensions, [AUDIO_EXTENSION]: { cuts: mergeCuts(audio.cuts), noise: { on: audio.noise.on, strength: audio.noise.strength } } };
  return {
    ...extras,
    format: FORMAT,
    meta,
    layers: audio.clips.map(layerOfClip),
    extensions,
  };
};

/**
 * Read a project's `project.json` and `timeline.json`.
 * @param {string} slug
 * @param {unknown} project
 * @param {unknown} timeline
 * @returns {Audio}
 */
export const audioOf = (slug, project, timeline) => {
  const projectRecord = recordOf(project);
  const scene = recordOf(timeline);
  const meta = recordOf(scene["meta"]);
  const extensions = recordOf(scene["extensions"]);
  const extension = recordOf(extensions[AUDIO_EXTENSION]);
  const cutsValue = extension["cuts"] !== undefined ? extension["cuts"] : scene["cuts"];
  const noiseValue = extension["noise"] !== undefined ? extension["noise"] : scene["noise"];
  /** @type {Cut[]} */
  const cuts = [];
  if (Array.isArray(cutsValue)) {
    for (const value of cutsValue) {
      if (!isRecord(value)) continue;
      const start = Number(value["start"]);
      const end = Number(value["end"]);
      if (number(start) && number(end) && start >= 0 && end > start) cuts.push({ start, end });
    }
  }
  const noise = recordOf(noiseValue);
  const layers = Array.isArray(scene["layers"]) ? scene["layers"] : [];
  /** @type {Clip[]} */
  const clips = [];
  for (const layer of layers) {
    const clip = clipOfLayer(layer);
    if (clip !== null) clips.push(clip);
  }
  const projectExtras = { ...projectRecord };
  for (const key of ["version", "slug", "name", "kind", "createdAt", "updatedAt"]) delete projectExtras[key];
  const timelineExtras = { ...scene };
  for (const key of ["format", "meta", "layers", "cuts", "noise"]) delete timelineExtras[key];
  if (isRecord(timelineExtras["extensions"])) {
    const rest = recordOf(timelineExtras["extensions"]);
    delete rest[AUDIO_EXTENSION];
    if (Object.keys(rest).length > 0) timelineExtras["extensions"] = rest;
    else delete timelineExtras["extensions"];
  }
  return {
    slug,
    name: typeof projectRecord["name"] === "string" && projectRecord["name"].length > 0 ? projectRecord["name"] : slug,
    duration: number(meta["duration"]) && meta["duration"] > 0 ? meta["duration"] : clips.reduce((end, clip) => Math.max(end, clip.start + clip.duration), 1),
    ...(number(meta["sampleRate"]) && meta["sampleRate"] > 0 ? { sampleRate: meta["sampleRate"] } : {}),
    clips,
    cuts: mergeCuts(cuts),
    noise: { on: noise["on"] === true, strength: number(noise["strength"]) ? Math.min(1, Math.max(0, noise["strength"])) : 0.5 },
    created: typeof projectRecord["createdAt"] === "string" ? Date.parse(projectRecord["createdAt"]) || Date.now() : Date.now(),
    updated: typeof projectRecord["updatedAt"] === "string" ? Date.parse(projectRecord["updatedAt"]) || Date.now() : Date.now(),
    project: projectExtras,
    timeline: timelineExtras,
  };
};

/**
 * Encode mono float samples as a 16-bit PCM WAV: a 44-byte header and two bytes a sample.
 * @param {Float32Array} samples
 * @param {number} sampleRate
 * @returns {Uint8Array}
 */
export const encodeWav = (samples, sampleRate) => {
  const rate = Math.max(1, Math.round(sampleRate));
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);
  /** @param {number} offset @param {string} text */
  const ascii = (offset, text) => {
    for (let index = 0; index < text.length; index += 1) view.setUint8(offset + index, text.charCodeAt(index));
  };
  ascii(0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  ascii(36, "data");
  view.setUint32(40, dataBytes, true);
  for (let index = 0; index < samples.length; index += 1) {
    const value = Math.max(-1, Math.min(1, samples[index]));
    view.setInt16(44 + index * 2, value < 0 ? value * 0x8000 : value * 0x7fff, true);
  }
  return new Uint8Array(buffer);
};
