/**
 * @file Audio's seam to carlOS. A project folder lives in `Music/Projects` through `files.*` when
 * carlOS serves API level 6 and granted `files:music`; elsewhere the app keeps the demo in memory.
 * The picker is `media.pick`, transcription is `library.transcribe` with its event, and the
 * library answers a file's item by its path.
 */

import { whenCarlos } from "@carlos/host";
import { event } from "@lightstart/light/signals";
import { relay } from "@lightstart/rpc";
import { demoSeed } from "../demo.js";
import { filesRepo, memoryRepo } from "./repo.js";
import { ROOT as MUSIC_ROOT } from "./audio.js";

/** @import { Repo } from "./repo.js" */
/** @import { Word } from "@carlos/studio/format/audio.js" */

/**
 * @typedef {{
 *   present: boolean,
 *   ready: Promise<unknown>,
 *   can: (name: string) => boolean,
 *   request: (method: string, args?: unknown[]) => Promise<unknown>,
 *   port?: import("@lightstart/rpc").Port,
 * }} Carlos
 */

const LEVEL = 6;

/** @type {{ repo: Repo, live: boolean, carlos: Carlos | null, demo: Record<string, unknown> | null, ready: Promise<void> } | null} */
let state = null;

/** The `library.transcribe` occurrences carlOS relays. @type {import("@lightstart/light/signals").Emitter<unknown>} */
const transcribeEvent = event();

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Carlos} carlos @returns {Promise<number>} */
const served = async (carlos) => {
  try {
    const info = objectOf(await carlos.ready);
    return typeof info["served"] === "number" ? info["served"] : 0;
  } catch {
    return 0;
  }
};

/** @param {Carlos} carlos @param {string} name @returns {boolean} */
const can = (carlos, name) => {
  try {
    return carlos.can(name);
  } catch {
    return false;
  }
};

/** @returns {Promise<void>} */
const connect = async () => {
  const demo = await demoSeed();
  const memory = memoryRepo(demo.audio, demo.source, demo.words);
  const carlos = /** @type {Carlos | null} */ (/** @type {unknown} */ (await whenCarlos()));
  if (carlos !== null && (await served(carlos)) >= LEVEL && can(carlos, "files:music")) {
    state = { repo: filesRepo(carlos), live: true, carlos, demo: demo.item, ready: Promise.resolve() };
    if (carlos.port !== undefined) relay(carlos.port, { "library.transcribe": transcribeEvent });
    return;
  }
  state = { repo: memory, live: false, carlos, demo: demo.item, ready: Promise.resolve() };
};

/** The connected seam; answers once. */
export const connectHost = async () => {
  if (state === null) {
    const demo = await demoSeed();
    state = { repo: memoryRepo(demo.audio, demo.source, demo.words), live: false, carlos: null, demo: demo.item, ready: Promise.resolve() };
    state.ready = connect();
  }
  await state.ready;
  return /** @type {{ repo: Repo, live: boolean, carlos: Carlos | null, demo: Record<string, unknown> | null }} */ (state);
};

/**
 * Ask the system's media picker for sounds and videos; the demo item in a tab.
 * @returns {Promise<Array<Record<string, unknown>>>}
 */
export const pickMedia = async () => {
  const connected = await connectHost();
  if (connected.carlos !== null)
    try {
      const answer = objectOf(await connected.carlos.request("media.pick", [{ kinds: ["audio", "video"], multiple: true, max: 20 }]));
      const items = Array.isArray(answer["items"]) ? answer["items"] : [];
      if (items.length > 0 || connected.live) return items.map((value) => objectOf(value));
    } catch {}
  return connected.demo === null ? [] : [{ ...connected.demo }];
};

/** The folder projects live under, for a caller that shows it. */
export const musicRoot = () => MUSIC_ROOT;

/**
 * The library item a file under the home is, or null.
 * @param {string} path
 * @returns {Promise<Record<string, unknown> | null>}
 */
export const itemByPath = async (path) => {
  const connected = await connectHost();
  if (connected.carlos === null) return null;
  try {
    const value = await connected.carlos.request("library.get", [{ path }]);
    return value === null ? null : objectOf(value);
  } catch {
    return null;
  }
};

/**
 * An item's transcript JSON, or null.
 * @param {string} hash
 * @returns {Promise<Record<string, unknown> | null>}
 */
export const transcriptOf = async (hash) => {
  const connected = await connectHost();
  if (connected.carlos === null) return null;
  try {
    const value = await connected.carlos.request("library.transcript", [{ hash }]);
    return value === null ? null : objectOf(value);
  } catch {
    return null;
  }
};

/**
 * Queue a library item's sound for transcription, answering its job id.
 * @param {string} hash
 * @returns {Promise<string | null>}
 */
export const transcribe = async (hash) => {
  const connected = await connectHost();
  if (connected.carlos === null) return null;
  try {
    const answer = objectOf(await connected.carlos.request("library.transcribe", [{ hash }]));
    return typeof answer["id"] === "string" ? answer["id"] : null;
  } catch {
    return null;
  }
};

/**
 * Hear each transcription job's progress.
 * @param {(value: unknown) => void} fn
 * @returns {() => void}
 */
export const hearTranscribe = (fn) => transcribeEvent.on(fn);

/** The words a transcript JSON carries, however the transcriber wrote them. @param {unknown} value @returns {Word[]} */
export const wordsOf = (value) => {
  const record = objectOf(value);
  /** @type {unknown[]} */
  let raw = [];
  if (Array.isArray(record["words"])) raw = record["words"];
  else if (Array.isArray(record["segments"])) {
    for (const segment of record["segments"]) {
      const words = objectOf(segment)["words"];
      if (Array.isArray(words)) raw.push(...words);
    }
  } else if (Array.isArray(value)) raw = value;
  /** @type {Word[]} */
  const words = [];
  for (const item of raw) {
    const word = objectOf(item);
    const text = typeof word["text"] === "string" ? word["text"] : typeof word["word"] === "string" ? word["word"] : "";
    if (text.trim().length === 0) continue;
    const start = Number(word["start"]);
    const end = Number(word["end"]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
    words.push({ text, start, end });
  }
  return words;
};

