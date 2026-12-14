/**
 * Coach's fallback workspace, kept in this origin.
 *
 * When carlOS grants `files:documents` and `files:music`, `seams.js` writes the
 * person's `Documents/Coach` records and their `Music/Coach` sound through
 * carlOS's files. Outside carlOS, or when a permission is refused, the app
 * keeps both under IndexedDB and seeds a demo: two takes with synthetic
 * transcripts, their sound synthesised in the page, and one script.
 */
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { encodeWav } from "@carlos/studio/format/audio.js";
import { computeMetrics } from "@carlos/studio/units/delivery/lib/metrics.js";
import { alignScript } from "@carlos/studio/units/delivery/lib/alignment.js";
import { byId } from "@carlos/studio/units/delivery/drills/index.js";

const DB_NAME = "coach";
const STORE = "files";
const VERSION = 1;

/** @param {IDBRequest} request @returns {Promise<any>} */
const answer = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

class IndexedDbBackend {
  /** @param {string} name */
  constructor(name) {
    this.name = name;
  }

  /** @type {Promise<IDBDatabase> | null} */
  #db = null;

  /** @returns {Promise<IDBDatabase>} */
  #database() {
    this.#db ??= new Promise((resolve, reject) => {
      const request = indexedDB.open(this.name, VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return this.#db;
  }

  /** @template T @param {(store: IDBObjectStore) => IDBRequest<T>} run @returns {Promise<T>} */
  async #use(run) {
    const db = await this.#database();
    return await answer(run(db.transaction(STORE, "readonly").objectStore(STORE)));
  }

  /** @param {string} path @returns {Promise<string | null>} */
  async read(path) {
    const value = await this.#use((store) => store.get(path));
    if (value === undefined) return null;
    return typeof value === "string" ? value : await value.text();
  }

  /** @param {string} path @returns {Promise<Blob | null>} */
  async readBlob(path) {
    const value = await this.#use((store) => store.get(path));
    if (value === undefined) return null;
    return typeof value === "string" ? new Blob([value]) : value;
  }

  /** @param {string} path @param {string | Blob} content */
  async write(path, content) {
    const db = await this.#database();
    await answer(db.transaction(STORE, "readwrite").objectStore(STORE).put(content, path));
  }

  /** @param {string} path */
  async delete(path) {
    const db = await this.#database();
    const prefix = `${path.replace(/\/+$/, "")}/`;
    const keys = await answer(db.transaction(STORE, "readonly").objectStore(STORE).getAllKeys());
    const tx = db.transaction(STORE, "readwrite");
    for (const key of keys) if (typeof key === "string" && (key === path || key.startsWith(prefix))) tx.objectStore(STORE).delete(key);
    await new Promise((resolve) => { tx.oncomplete = () => resolve(undefined); tx.onerror = () => resolve(undefined); });
  }

  /** @param {string} dir @returns {Promise<Array<import("@carlos/studio/host/types.ts").FileEntry>>} */
  async list(dir) {
    const base = dir.replace(/\/+$/, "");
    const prefix = base === "" ? "" : `${base}/`;
    const keys = await this.#use((store) => store.getAllKeys());
    /** @type {Set<string>} */
    const names = new Set();
    for (const key of keys) {
      if (typeof key !== "string" || !key.startsWith(prefix)) continue;
      const rest = key.slice(prefix.length);
      const slash = rest.indexOf("/");
      if (rest !== "") names.add(slash < 0 ? rest : rest.slice(0, slash));
    }
    /** @type {Array<import("@carlos/studio/host/types.ts").FileEntry>} */
    const out = [];
    for (const name of [...names].sort()) {
      const path = base === "" ? name : `${base}/${name}`;
      const blob = await this.readBlob(path);
      out.push({ path, name, kind: blob === null ? "dir" : "file", size: blob?.size ?? 0, modified: 0 });
    }
    return out;
  }

  /** @param {string} path */
  async exists(path) {
    const value = await this.#use((store) => store.get(path));
    if (value !== undefined) return true;
    const keys = await this.#use((store) => store.getAllKeys());
    const prefix = `${path.replace(/\/+$/, "")}/`;
    return keys.some((key) => typeof key === "string" && key.startsWith(prefix));
  }
}

/** The backend Coach writes to: IndexedDB when the page has it, memory otherwise. */
export const createBackend = () => (typeof indexedDB === "undefined" ? new MemoryFilesBackend() : new IndexedDbBackend(DB_NAME));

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
