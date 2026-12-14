/**
 * Studio's host adapter: the names Studio's controllers used to import from
 * Light's `@lightstart/admin`, implemented here over a `FilesBackend` the app
 * supplies. Nothing in this package imports the admin.
 *
 * Ported from Light's `@lightstart/admin` (MIT):
 * - `files` and the `changed` signal: `files.ts`
 * - the undo stack: `history.ts`
 * - the dialogs and their `activeDialog` signal: `dialogs.ts`
 * - `adminConfig`, `adminTitle`, `toolConfig`, notifications: `state.ts`
 * - the path checks: `paths.ts`
 */

import { signal } from "@lightstart/light/signals";
import { toasts } from "@lightstart/components/feedback/toasts.js";

/** @import { ActiveDialog, AdminNotification, AdminNotificationKind, AdminPageConfig, DialogKind, FileEntry, FilesBackend, StudioLibrary, TranscodeAudio } from "./types.ts" */

/** The folder names an admin path may never touch, whatever folder it is in. */
const FORBIDDEN_SEGMENTS = [".git", "node_modules", ".light", ".deployed"];

/** @param {string} path @returns {string | null} */
const pathProblem = (path) => {
  if (path === "") return "a path needs a name";
  if (path.startsWith("/")) return "a path is relative to the project, not absolute";
  if (path.includes("\\")) return "a path uses forward slashes";
  if (/[\u0000-\u001f\u007f]/.test(path)) return "a path carries a control character";
  const segments = path.split("/");
  for (const segment of segments) {
    if (segment === "") return "a path has no empty segment";
    if (segment === "." || segment === "..") return "a path does not walk with . or ..";
    if (segment.startsWith(".")) return `a path does not enter the dotfile "${segment}"`;
    if (FORBIDDEN_SEGMENTS.includes(segment)) return `a path does not enter "${segment}"`;
  }
  return null;
};

/** @param {string} path */
const assertPath = (path) => {
  const problem = pathProblem(path);
  if (problem !== null) throw new Error(`The Studio path "${path}" is not allowed: ${problem}`);
};

/** Every write or delete through the adapter. */
export const changed = signal(0);

const bump = () => {
  changed.value += 1;
};

/** @type {FilesBackend | null} */
let backend = null;

/** @param {string} path @returns {FilesBackend} */
const backendOf = (path) => {
  if (backend === null) throw new Error(`No files backend is configured, so "${path}" cannot be read`);
  return backend;
};

/** Use another backend; carlOS's `files.*` or a memory one for tests. */
export const configureFiles = (/** @type {FilesBackend} */ next) => {
  backend = next;
};

/** The files Studio reads and writes; each method validates its path first. */
export const files = {
  changed,

  /** @param {string} path */
  async read(path) {
    assertPath(path);
    return await backendOf(path).read(path);
  },

  /** @param {string} path */
  async readBlob(path) {
    assertPath(path);
    return await backendOf(path).readBlob(path);
  },

  /** @param {string} path @param {string | Blob} content */
  async write(path, content) {
    assertPath(path);
    await backendOf(path).write(path, content);
    bump();
  },

  /** @param {string} path */
  async delete(path) {
    assertPath(path);
    await backendOf(path).delete(path);
    bump();
  },

  /** @param {string} dir @returns {Promise<FileEntry[]>} */
  async list(dir) {
    assertPath(dir);
    return await backendOf(dir).list(dir);
  },

  /** @param {string} path */
  async exists(path) {
    assertPath(path);
    return await backendOf(path).exists(path);
  },
};

/** A no-op: the host has loaded its session by the time the app runs. */
export const ensureSession = async () => {};

/** A no-op: the host fills `adminConfig` through `configureHost`. */
export const loadAdminSession = async () => {};

/** The loaded page state, or null until `configureHost` fills it. */
export const adminConfig = signal(/** @type {AdminPageConfig | null} */ (null));

/** The title the page draws. */
export const adminTitle = signal("Studio");

/** One tool's settings from the loaded state; `{}` before it loads. */
export const toolConfig = (/** @type {string} */ name) => adminConfig.value?.tools[name] ?? {};

/** @type {StudioLibrary | null} */
let libraryBackend = null;

/** The library the app supplied, or null when it has none. */
export const getLibrary = () => libraryBackend;

/** @type {TranscodeAudio | null} */
let transcodeBackend = null;

/** The AAC transcoder the app supplied, or null when it has none (a tab falls back to ffmpeg.wasm). */
export const getTranscode = () => transcodeBackend;

/** @type {unknown} */
let socialBackend = null;

/** The social controller the app supplied, or null when Social is not installed. */
export const getSocial = () => socialBackend;

/**
 * The options `configureHost` takes: a files backend, Studio's root, the folder
 * under it that holds the projects (`media` by default, `Projects` on carlOS, so
 * a project is `Videos/Projects/<slug>`), the page config, and optionally the
 * library and social controller.
 * @typedef {{
 *   files?: FilesBackend,
 *   root?: string,
 *   media?: string,
 *   config?: Partial<AdminPageConfig>,
 *   library?: StudioLibrary | null,
 *   social?: unknown,
 *   transcode?: TranscodeAudio | null,
 * }} HostOptions
 */

/** Configure the host once when the app starts, or again in a test. */
export const configureHost = (/** @type {HostOptions} */ options) => {
  if (options.files !== undefined) configureFiles(options.files);
  if (options.library !== undefined) libraryBackend = options.library;
  if (options.social !== undefined) socialBackend = options.social;
  if (options.transcode !== undefined) transcodeBackend = options.transcode;
  const root = typeof options.root === "string" ? options.root : "";
  const given = options.config ?? {};
  const media = typeof options.media === "string" && options.media.length > 0 ? { media: options.media } : {};
  const tools = { ...(given.tools ?? {}), ...(root === "" ? {} : { studio: { ...(given.tools?.studio ?? {}), root, ...media } }) };
  const folders = given.folders ?? (root === "" ? [] : [root]);
  const title = given.title ?? adminTitle.value;
  adminConfig.value = { title, folders, tools, serverTools: given.serverTools ?? [] };
  adminTitle.value = title;
};

/** @type {Array<{ label: string, before: Array<{ path: string, content: string | Blob | null }>, after: Array<{ path: string, content: string | Blob | null }> }>} */
const past = [];
/** @type {typeof past} */
const future = [];

/** Whether there is a step to undo. */
export const canUndo = signal(false);

/** Whether there is a step to redo. */
export const canRedo = signal(false);

const publishHistory = () => {
  canUndo.value = past.length > 0;
  canRedo.value = future.length > 0;
};

/** @param {readonly string[]} paths */
const capture = async (paths) => {
  /** @type {Array<{ path: string, content: string | Blob | null }>} */
  const out = [];
  for (const path of paths) out.push({ path, content: await files.readBlob(path) });
  return out;
};

/** @param {readonly { path: string, content: string | Blob | null }[]} snapshots */
const restore = async (snapshots) => {
  for (const snapshot of snapshots) {
    if (snapshot.content === null) await files.delete(snapshot.path);
    else await files.write(snapshot.path, snapshot.content);
  }
};

/**
 * Run `fn` with the paths' contents recorded before and after it, as one undo
 * step named `label`. A failed `fn` records no step.
 * @template Result
 * @param {readonly string[]} paths
 * @param {string} label
 * @param {() => Result | Promise<Result>} fn
 * @returns {Promise<Result>}
 */
export const snapshot = async (paths, label, fn) => {
  const before = await capture(paths);
  const result = await fn();
  const after = await capture(paths);
  past.push({ label, before, after });
  future.length = 0;
  publishHistory();
  return result;
};

/** Write the last step's recorded contents back; false when there is nothing to undo. */
export const undo = async () => {
  const step = past.pop();
  if (step === undefined) return false;
  await restore(step.before);
  future.push(step);
  publishHistory();
  return true;
};

/** Write back what the last undone step left; false when there is nothing to redo. */
export const redo = async () => {
  const step = future.pop();
  if (step === undefined) return false;
  await restore(step.after);
  past.push(step);
  publishHistory();
  return true;
};

/** The undo steps' labels, oldest first. */
export const labels = () => past.map((step) => step.label);

/** Forget every step. */
export const clearHistory = () => {
  past.length = 0;
  future.length = 0;
  publishHistory();
};

/** The undo stack over `files`. */
export const history = { snapshot, undo, redo, canUndo, canRedo, labels, clear: clearHistory };

/** What the shell draws; null when nothing asks. */
export const activeDialog = signal(/** @type {ActiveDialog | null} */ (null));

/** @param {unknown} answer */
const settle = (answer) => {
  const dialog = activeDialog.value;
  if (dialog === null) return;
  activeDialog.value = null;
  if (dialog.kind === "confirm") dialog.resolve(typeof answer === "boolean" ? answer : false);
  else dialog.resolve(typeof answer === "string" ? answer : null);
};

/** Show `text` as a toast. @param {string} text @param {{ kind?: DialogKind }} [options] */
export const message = (text, options = {}) => {
  const variant = options.kind === "warning" ? "warning" : options.kind === "error" ? "error" : "info";
  toasts.show({ message: text, variant });
};

/** Ask for a yes or no, drawn by the app's shell. @param {string} text @param {{ confirmLabel?: string, danger?: boolean }} [options] */
export const confirm = (text, options = {}) => {
  const previous = activeDialog.value;
  if (previous !== null) settle(false);
  return new Promise((resolve) => {
    activeDialog.value = { kind: "confirm", text, confirmLabel: options.confirmLabel ?? "Confirm", danger: options.danger === true, resolve };
  });
};

/** Ask for a line of text, drawn by the app's shell; null when cancelled. @param {string} text @param {{ value?: string, placeholder?: string }} [options] */
export const prompt = (text, options = {}) => {
  const previous = activeDialog.value;
  if (previous !== null) settle(null);
  return new Promise((resolve) => {
    activeDialog.value = { kind: "prompt", text, value: options.value ?? "", placeholder: options.placeholder ?? "", resolve };
  });
};

/** The notifications a page may list, oldest first. */
export const notifications = signal(/** @type {readonly AdminNotification[]} */ ([]));

let lastNotification = 0;

/** Add one notification; answers its id. @param {{ title: string, body?: string, kind?: AdminNotificationKind }} entry */
export const notify = (entry) => {
  lastNotification += 1;
  const id = `n${String(lastNotification)}`;
  notifications.value = [...notifications.value, { id, title: entry.title, ...(entry.body === undefined ? {} : { body: entry.body }), ...(entry.kind === undefined ? {} : { kind: entry.kind }), at: Date.now() }];
  return id;
};

/** Take every notification away. */
export const clearNotifications = () => {
  notifications.value = [];
};

/** Answer the open dialog and close it. */
export const settleDialog = settle;

/** Change the open prompt's text as its input changes. @param {string} value */
export const setPromptValue = (value) => {
  const dialog = activeDialog.value;
  if (dialog === null || dialog.kind !== "prompt") return;
  activeDialog.value = { ...dialog, value };
};

/** What a tool calls for a toast, a confirmation, a prompt and a notification. */
export const dialogs = { message, confirm, prompt, notify, activeDialog, settle, setPromptValue };
