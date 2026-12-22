/**
 * Coach's demo workspace and the transcript timing its demo takes use.
 *
 * When carlOS grants `files:documents` and `files:music`, `seams.js` writes the
 * person's `Documents/Coach` records and their `Music/Coach` sound through
 * carlOS's files. Outside carlOS, or when a permission is refused, the app
 * keeps both under its `file` model and seeds a demo: two takes with synthetic
 * transcripts, their sound synthesised in the page, and one script.
 */
import { encodeWav } from "@carlos/studio/format/audio.js";
import { computeMetrics } from "@carlos/studio/units/delivery/lib/metrics.js";
import { alignScript } from "@carlos/studio/units/delivery/lib/alignment.js";
import { byId } from "@carlos/studio/units/delivery/drills/index.js";

/**
 * Time words from a script, so the demo and a demo recording have a transcript
 * with real word times. `gaps` adds a pause after the word at that index.
 * @param {string} text
 * @param {{ start?: number, gaps?: Record<number, number> }} [options]
 * @returns {{ words: Array<{ word: string, start: number, end: number, confidence: number }>, duration: number }}
 */
export const timedWords = (text, { start = 0.3, gaps = {} } = {}) => {
  const tokens = String(text || "").split(/\s+/).filter(Boolean);
  /** @type {Array<{ word: string, start: number, end: number, confidence: number }>} */
  const words = [];
  let at = start;
  tokens.forEach((token, index) => {
    const dur = Math.max(0.12, Math.min(0.6, token.length * 0.055));
    words.push({ word: token, start: +at.toFixed(2), end: +(at + dur).toFixed(2), confidence: 0.9 });
    at += dur + 0.11 + (gaps[index] ?? 0);
  });
  return { words, duration: +at.toFixed(2) };
};

/**
 * A short WAV for a transcript: a quiet floor and one tone per word, so the
 * demo takes have sound without downloading anything.
 * @param {Array<{ word: string, start: number, end: number }>} words
 * @param {number} duration
 * @returns {Uint8Array}
 */
const synthesizeWav = (words, duration) => {
  const rate = 8000;
  const frames = Math.max(1, Math.ceil(duration * rate));
  const samples = new Float32Array(frames);
  for (let index = 0; index < frames; index += 1) samples[index] = Math.sin(index * 12.9898) * 0.004;
  words.forEach((word, order) => {
    const from = Math.floor(word.start * rate);
    const to = Math.min(frames, Math.floor(word.end * rate));
    const frequency = 165 + (order % 12) * 9;
    for (let index = from; index < to; index += 1) samples[index] += Math.sin((2 * Math.PI * frequency * index) / rate) * 0.16;
  });
  return encodeWav(samples, rate);
};

/** A deterministic set of peaks for a demo take. @param {string} id @returns {number[]} */
const demoPeaks = (id) =>
  Array.from({ length: 48 }, (_, index) => {
    const seed = id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return Math.max(0.08, Math.round((Math.abs(Math.sin((index + 1) * (seed % 7 + 1) * 0.7)) * 1000) / 1000));
  });

/** @param {number} days @returns {string} */
const dayOffset = (days) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString();
};

/**
 * Write the demo records under the roots when the workspace is empty: one
 * script and two analyzed takes with synthetic words and sound.
 * @param {{ write: (path: string, content: string | Blob) => Promise<void>, list: (dir: string) => Promise<unknown[]> }} backend
 * @param {{ recordRoot: string, audioRoot: string }} roots
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, { recordRoot, audioRoot }) => {
  const existing = await backend.list(`${recordRoot}/takes`);
  if (existing.length > 0) return;

  const script = {
    id: "script_paraty",
    title: "Paraty, in one breath",
    category: "talking-head",
    script:
      "Here is why Paraty beats Buzios for a weekend and it is not close. The old town is car free, so you hear the ocean instead of traffic. Dinner for two ran me ninety reais, not three hundred. The catch is the drive.",
    targetDurationSec: 20,
    notes: "Sell it with specifics, not adjectives.",
    createdAt: dayOffset(-9),
    updatedAt: dayOffset(-9),
  };
  await backend.write(`${recordRoot}/scripts/${script.id}.json`, JSON.stringify(script, null, 2));

  const place = byId["talking-head-place"];
  const hook = byId["hook-cold-open"];

  /** @param {{ id: string, drill: typeof place, script: string, text: string, gaps?: Record<number, number>, daysAgo: number }} spec */
  const take = ({ id, drill, script, text, gaps, daysAgo }) => {
    const { words, duration } = timedWords(text, { gaps });
    const metrics = computeMetrics(words, duration);
    const alignment = alignScript(script, words);
    return {
      id,
      drillId: drill.id,
      category: drill.category,
      drillTitle: drill.title,
      script,
      audioPath: `${audioRoot}/takes/${id}.wav`,
      audioUri: `file:///${audioRoot}/takes/${id}.wav`,
      audioHash: id.replace(/[^a-z0-9]/gi, "").padEnd(24, "0").slice(0, 24),
      ext: "wav",
      durationSec: +duration.toFixed(2),
      language: "en",
      transcript: words.map((word) => word.word).join(" "),
      words,
      peaks: demoPeaks(id),
      metrics,
      alignment,
      feedback: null,
      source: "mic",
      status: "analyzed",
      createdAt: dayOffset(-daysAgo),
      updatedAt: dayOffset(-daysAgo),
      __wav: synthesizeWav(words, duration),
    };
  };

  const paraty = "Here is why Paraty beats Buzios for a weekend and it is not close. The old town is car free so you hear the ocean instead of traffic.";
  const first = take({
    id: "take_paraty_weekend",
    drill: place,
    script: paraty,
    text: "um Here is why Paraty beats Buzios for a weekend and it is not close. The old town is car free so you know you hear the ocean instead of traffic.",
    gaps: { 12: 0.9 },
    daysAgo: 1,
  });
  const second = take({
    id: "take_cold_open",
    drill: hook,
    script: hook.script,
    text: hook.script,
    daysAgo: 3,
  });

  for (const record of [first, second]) {
    const { __wav: wav, ...data } = record;
    await backend.write(`${recordRoot}/takes/${record.id}.json`, JSON.stringify(data, null, 2));
    await backend.write(`${audioRoot}/takes/${record.id}.wav`, new Blob([/** @type {ArrayBuffer} */ (wav.buffer)], { type: "audio/wav" }));
  }
};
