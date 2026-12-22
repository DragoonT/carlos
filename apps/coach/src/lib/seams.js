/**
 * Coach's host: the delivery unit over the records in `Documents/Coach`, with
 * each take's sound in `Music/Coach` so the system media library can see it.
 *
 * When carlOS serves API level 6 and granted `files:documents` and
 * `files:music`, both folders are the person's own, through `carlosFiles`
 * (`files.read`, `files.write`, `files.list`, `files.stat`, `files.remove`).
 * A take's sound is then queued with `library.transcribe` and the words come
 * back from the library. Otherwise (a tab, or a refused permission) the app
 * keeps both folders in its `file` model, seeds a demo, and synthesises a recorded
 * take's transcript in the page.
 */

import { whenCarlos } from "@carlos/host";
import { carryOver } from "@carlos/host/carry-over";
import { configureHost } from "@carlos/studio/host/index.js";
import { carlosFiles, granted, objectOf, servedLevel, textOf } from "@carlos/studio/host/carlos.js";
import { ModelFilesBackend, fileRow } from "@carlos/studio/host/model-files.js";
import { registerAddresses } from "@carlos/studio/uri.js";
import deliveryUnit from "@carlos/studio/units/delivery.js";
import { configureDelivery } from "@carlos/studio/units/delivery/seams.js";
import file from "../models/file.js";
import { seedDemo, timedWords } from "./store.js";

/** The app's records folder, relative to the home. */
export const RECORD_ROOT = "Documents/Coach";
/** The folder the takes' sound lives in, so the library sees it. */
export const AUDIO_ROOT = "Music/Coach";
const LEVEL = 6;

registerAddresses(deliveryUnit.addresses ?? {});

/** @typedef {{ can: (name: string) => boolean, ready: Promise<unknown>, request: (method: string, args?: unknown[]) => Promise<unknown>, on: (name: string, fn: (value: unknown) => void) => () => void }} Carlos */
/** @typedef {{ word: string, start: number, end: number, confidence?: number | null }} Word */

/** @type {{ ready: Promise<void> } | null} */
let state = null;

/** @param {number} ms */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** @param {unknown} value */
const wordsOf = (value) => {
  const record = objectOf(value);
  /** @type {unknown[]} */
  let raw = [];
  if (Array.isArray(record["words"])) raw = record["words"];
  else if (Array.isArray(record["segments"]))
    for (const segment of record["segments"]) {
      const words = objectOf(segment)["words"];
      if (Array.isArray(words)) raw.push(...words);
    }
   else if (Array.isArray(value)) raw = value;
  /** @type {Word[]} */
  const words = [];
  for (const item of raw) {
    const word = objectOf(item);
    const text = textOf(word["word"]) || textOf(word["text"]);
    const start = Number(word["start"]);
    const end = Number(word["end"]);
    if (text.trim().length === 0 || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    const confidence = typeof word["confidence"] === "number" ? Number(word["confidence"]) : undefined;
    words.push({ word: text, start: start / 1000, end: end / 1000, ...(confidence === undefined ? {} : { confidence }) });
  }
  return words;
};

/**
 * The live seams over carlOS's library: queue the take's sound, then read its
 * words back. The library hashes a file by its content, so the take's own hash
 * is the item's; the item is looked up anyway in case the scan has not landed.
 * @param {Carlos} carlos
 */
const liveSeams = (carlos) => {
  /** @param {string} path */
  const item = async (path) => {
    try {
      const value = await carlos.request("library.get", [{ path }]);
      return value === null ? null : objectOf(value);
    } catch {
      return null;
    }
  };

  return {
    /** @param {{ hash: string, take: import("@carlos/studio/units/delivery/types.ts").Take }} request */
    transcribe: async ({ hash, take }) => {
      let found = null;
      for (let attempt = 0; attempt < 6 && found === null; attempt += 1) {
        found = await item(take.audioPath || take.audioUri);
        if (found === null) await delay(250);
      }
      const realHash = found === null ? hash : textOf(found["hash"]) || hash;
      try {
        const answer = objectOf(await carlos.request("library.transcribe", [{ hash: realHash }]));
        return { id: textOf(answer["id"]), hash: realHash, reason: textOf(answer["reason"]) };
      } catch (error) {
        return { hash: realHash, reason: error instanceof Error ? error.message : String(error) };
      }
    },
    /** @param {string} hash */
    transcript: async (hash) => {
      try {
        const value = objectOf(await carlos.request("library.transcript", [{ hash }]));
        const words = wordsOf(value);
        return { text: textOf(value["text"]) || words.map((word) => word.word).join(" "), words, language: textOf(value["language"]) };
      } catch {
        return null;
      }
    },
    item,
    /** @param {(value: unknown) => void} fn */
    hear: (fn) => carlos.on("library.transcribe", fn),
  };
};

const demoSeams = () => {
  /** @type {Map<string, { text: string, words: Word[], language: string, duration: number }>} */
  const transcripts = new Map();
  /** @type {Set<(value: unknown) => void>} */
  const listeners = new Set();
  let sequence = 0;
  return {
    /** @param {{ hash: string, take: import("@carlos/studio/units/delivery/types.ts").Take }} request */
    transcribe: async ({ hash, take }) => {
      const id = `demo_${++sequence}`;
      const { words, duration } = timedWords(take?.script || "This is a practice take.");
      transcripts.set(hash, { text: words.map((word) => word.word).join(" "), words, language: "en", duration });
      setTimeout(() => {
        for (const fn of [...listeners]) fn({ id, hash, state: "done", pct: 100 });
      }, 60);
      return { id, hash };
    },
    /** @param {string} hash */
    transcript: async (hash) => transcripts.get(hash) ?? null,
    item: async () => null,
    /** @param {(value: unknown) => void} fn */
    hear: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
};

/** The files Coach keeps itself, starting with what an earlier version left, else the demo. */
export const ownFiles = () =>
  new ModelFilesBackend({
    prepare: async (files) => {
      await carryOver({ database: "coach", store: "files", model: file, toRow: fileRow });
      await seedDemo(files, { recordRoot: RECORD_ROOT, audioRoot: AUDIO_ROOT });
    },
  });

/** @returns {Promise<void>} */
const connect = async () => {
  const backend = ownFiles();
  configureHost({ files: backend, root: RECORD_ROOT, config: { title: "Coach", folders: [RECORD_ROOT] } });

  const carlos = /** @type {Carlos | null} */ (/** @type {unknown} */ (await whenCarlos()));
  const live = carlos !== null
    && (await servedLevel(carlos)) >= LEVEL
    && granted(carlos, "files:documents")
    && granted(carlos, "files:music");

  if (!live) {
    configureDelivery({ root: RECORD_ROOT, audioRoot: AUDIO_ROOT, ...demoSeams() });
    return;
  }

  const files = carlosFiles(/** @type {Carlos} */ (carlos));
  configureHost({ files, root: RECORD_ROOT, config: { title: "Coach", folders: [RECORD_ROOT] } });
  configureDelivery({ root: RECORD_ROOT, audioRoot: AUDIO_ROOT, ...liveSeams(/** @type {Carlos} */ (carlos)) });
};

/** Configure Coach's host once and seed the demo. @returns {Promise<void>} */
export const connectCoach = () => {
  if (state !== null) return state.ready;
  state = { ready: Promise.resolve() };
  state.ready = connect();
  return state.ready;
};
