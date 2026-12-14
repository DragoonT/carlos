/**
 * The delivery unit's host seams. Records live under a root folder the host
 * names (`Documents/Coach` on carlOS) through the package's `files` adapter;
 * the takes' audio lives beside them under the host's audio root
 * (`Music/Coach`, so the system library can see and transcribe it), and
 * transcription is the host's: a request for a sound, the words back, and the
 * progress it reports while it runs. Without a host the unit answers "not
 * available".
 */

/** @import { Word } from "./types.ts" */

/** A transcription the host answered: a job that will report, or why not. */
/** @typedef {{ id?: string, hash?: string, reason?: string }} TranscribeAnswer */
/** @typedef {{ text: string, words: Word[], language?: string | null }} TakeTranscript */

/** @type {string} */
let recordRoot = "Documents/Coach";
/** @type {string} */
let audioRoot = "Music/Coach";

/** @type {(request: { hash: string, take: import("./types.ts").Take }) => Promise<TranscribeAnswer>} */
let transcribeSound = async () => ({ reason: "Transcription is not available here." });
/** @type {(hash: string) => Promise<TakeTranscript | null>} */
let readTranscript = async () => null;
/** @type {(path: string) => Promise<Record<string, unknown> | null>} */
let itemForPath = async () => null;
/** @type {(fn: (value: unknown) => void) => () => void} */
let hearJobs = () => () => {};

/**
 * Fill the seams once, when the app starts. `root` is where the takes and
 * scripts live; `audioRoot` is where their sound is written so the library
 * can transcribe it. The transcription callbacks are the host's.
 * @param {{
 *   root?: string,
 *   audioRoot?: string,
 *   transcribe?: (request: { hash: string, take: import("./types.ts").Take }) => Promise<TranscribeAnswer>,
 *   transcript?: (hash: string) => Promise<TakeTranscript | null>,
 *   item?: (path: string) => Promise<Record<string, unknown> | null>,
 *   hear?: (fn: (value: unknown) => void) => () => void,
 * }} seams
 */
export const configureDelivery = ({ root, audioRoot: audio, transcribe, transcript, item, hear } = {}) => {
  if (typeof root === "string" && root.length > 0) recordRoot = root;
  if (typeof audio === "string" && audio.length > 0) audioRoot = audio;
  if (transcribe !== undefined) transcribeSound = transcribe;
  if (transcript !== undefined) readTranscript = transcript;
  if (item !== undefined) itemForPath = item;
  if (hear !== undefined) hearJobs = hear;
};

/** The folder the takes and scripts live under. */
export const recordsRoot = () => recordRoot;

/** The folder the takes' audio lives under, relative to the home. */
export const audioRootPath = () => audioRoot;

/** @param {{ hash: string, take: import("./types.ts").Take }} request */
export const transcribeTake = (request) => transcribeSound(request);

/** @param {string} hash */
export const transcriptOfHash = (hash) => readTranscript(hash);

/** @param {string} path */
export const libraryItemAt = (path) => itemForPath(path);

/** @param {(value: unknown) => void} fn */
export const hearTranscribe = (fn) => hearJobs(fn);
