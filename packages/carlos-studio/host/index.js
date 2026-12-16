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

/** @typedef {string | Blob | null} SnapshotContent */
/** @typedef {{ path: string, content: SnapshotContent }} SnapshotFile */
/** @typedef {"person" | "carlos" | "tool"} StepAuthor */
/** @typedef {{ author?: StepAuthor, task?: string, summary?: unknown }} StepMeta */
/** @typedef {{ id: number, label: string, author: StepAuthor, task: string | null, summary: unknown, time: number, before: SnapshotFile[], after: SnapshotFile[] }} HistoryStep */
/** @typedef {null | { kind: "string", text: string } | { kind: "blob", type: string, base64: string }} SerializedContent */
/** @typedef {{ path: string, content: SerializedContent }} SerializedFile */
/** @typedef {{ id: number, label: string, author: StepAuthor, task: string | null, summary: unknown, time: number, before: SerializedFile[], after: SerializedFile[] }} SerializedStep */

/** @type {HistoryStep[]} */
const past = [];
/** @type {HistoryStep[]} */
const future = [];
let lastStepId = 0;

const STEP_AUTHORS = ["person", "carlos", "tool"];

/** @param {unknown} value @returns {value is Record<string, unknown>} */
const plainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/** @param {unknown} raw @returns {{ author: StepAuthor, task: string | null, summary: unknown }} */
const stepMetaOf = (raw) => {
  if (raw === undefined) return { author: "person", task: null, summary: null };
  if (!plainObject(raw)) throw new Error("snapshot: meta must be an object");
  const meta = /** @type {StepMeta} */ (raw);
  const author = String(meta.author ?? "person");
  if (!STEP_AUTHORS.includes(author))
    throw new Error(`snapshot: author must be "person", "carlos" or "tool" (got "${author}")`);
  const task = meta.task ?? null;
  if (task !== null && typeof task !== "string") throw new Error("snapshot: task must be a string");
  return { author: /** @type {StepAuthor} */ (author), task, summary: meta.summary ?? null };
};

/** Whether there is a step to undo. */
export const canUndo = signal(false);

/** Whether there is a step to redo. */
export const canRedo = signal(false);

const publishHistory = () => {
  canUndo.value = past.length > 0;
  canRedo.value = future.length > 0;
};

/** @param {readonly string[]} paths @returns {Promise<SnapshotFile[]>} */
const capture = async (paths) => {
  /** @type {SnapshotFile[]} */
  const out = [];
  for (const path of paths) out.push({ path, content: await files.readBlob(path) });
  return out;
};

/** @param {readonly SnapshotFile[]} snapshots */
const restore = async (snapshots) => {
  for (const snapshot of snapshots) {
    if (snapshot.content === null) await files.delete(snapshot.path);
    else await files.write(snapshot.path, snapshot.content);
  }
};

/**
 * Run `fn` with the paths' contents recorded before and after it, as one undo
 * step named `label`. A failed `fn` records no step. `meta` names who made the
 * step, the task it belongs to and what changed in the person's terms.
 * @template Result
 * @param {readonly string[]} paths
 * @param {string} label
 * @param {() => Result | Promise<Result>} fn
 * @param {StepMeta} [meta]
 * @returns {Promise<Result>}
 */
export const snapshot = async (paths, label, fn, meta) => {
  const details = stepMetaOf(meta);
  const before = await capture(paths);
  const result = await fn();
  const after = await capture(paths);
  lastStepId += 1;
  past.push({
    id: lastStepId,
    label,
    author: details.author,
    task: details.task,
    summary: details.summary,
    time: Date.now(),
    before,
    after,
  });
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

/**
 * The undo steps, oldest first: id, label, who made it, task and summary.
 * @returns {Array<{ id: number, label: string, author: StepAuthor, task: string | null, summary: unknown, time: number }>}
 */
export const steps = () => past.map((step) => ({
  id: step.id,
  label: step.label,
  author: step.author,
  task: step.task,
  summary: step.summary,
  time: step.time,
}));

/**
 * Undo every step with an id at least `id`, newest first, and answer how many
 * steps were undone.
 * @param {number} id
 * @returns {Promise<number>}
 */
export const undoSince = async (id) => {
  if (typeof id !== "number" || !Number.isFinite(id)) throw new Error("undoSince: id must be a number");
  let count = 0;
  while (past.length > 0) {
    const step = past[past.length - 1];
    if (step.id < id) break;
    past.pop();
    await restore(step.before);
    future.push(step);
    count += 1;
  }
  if (count > 0) publishHistory();
  return count;
};

/** @param {HistoryStep} step @returns {Set<string>} */
const pathsOfStep = (step) => new Set([...step.before, ...step.after].map((file) => file.path));

/**
 * Undo every step of `task`, newest first, and answer how many were undone.
 * Refuses when a later step by another author touches the same files.
 * @param {string} task
 * @returns {Promise<number>}
 */
export const undoTask = async (task) => {
  if (typeof task !== "string" || task.length === 0) throw new Error("undoTask: task must be a non-empty string");
  const positions = [];
  for (let index = 0; index < past.length; index += 1) {
    if (past[index].task === task) positions.push(index);
  }
  if (!positions.length) return 0;
  for (const position of positions) {
    const step = past[position];
    const touched = pathsOfStep(step);
    for (let later = position + 1; later < past.length; later += 1) {
      const other = past[later];
      if (other.task === task) continue;
      if (other.author === step.author) continue;
      const otherPaths = pathsOfStep(other);
      const conflict = [...touched].find((path) => otherPaths.has(path));
      if (conflict !== undefined) {
        throw new Error(
          `undoTask: cannot undo task "${task}": ${other.author}'s later step "${other.label}" (#${other.id}) touches "${conflict}"`,
        );
      }
    }
  }
  let count = 0;
  for (let index = past.length - 1; index >= 0; index -= 1) {
    if (past[index].task !== task) continue;
    const [step] = past.splice(index, 1);
    await restore(step.before);
    future.push(step);
    count += 1;
  }
  publishHistory();
  return count;
};

/** Forget every step. */
export const clearHistory = () => {
  past.length = 0;
  future.length = 0;
  lastStepId = 0;
  publishHistory();
};

/** @param {Uint8Array} bytes @returns {string} */
const bytesToBase64 = (bytes) => {
  let binary = "";
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
};

/** @param {string} value @returns {Uint8Array} */
const base64ToBytes = (value) => {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
};

/** @param {SnapshotContent} content @returns {Promise<SerializedContent>} */
const serializeContent = async (content) => {
  if (content === null) return null;
  if (typeof content === "string") return { kind: "string", text: content };
  const bytes = new Uint8Array(await content.arrayBuffer());
  return { kind: "blob", type: content.type || "", base64: bytesToBase64(bytes) };
};

/** @param {unknown} raw @param {string} path @returns {SnapshotContent} */
const deserializeContent = (raw, path) => {
  if (raw === null || raw === undefined) return null;
  if (!plainObject(raw)) throw new Error(`loadHistory: "${path}" has an invalid content entry`);
  if (raw.kind === "string" && typeof raw.text === "string") return raw.text;
  if (raw.kind === "blob" && typeof raw.base64 === "string") {
    const bytes = base64ToBytes(raw.base64);
    return new Blob([/** @type {BlobPart} */ (bytes)], { type: typeof raw.type === "string" ? raw.type : "" });
  }
  throw new Error(`loadHistory: "${path}" has an unknown content entry`);
};

/** @param {SnapshotFile[]} filesList @returns {Promise<SerializedFile[]>} */
const serializeFiles = async (filesList) => {
  /** @type {SerializedFile[]} */
  const out = [];
  for (const file of filesList) out.push({ path: file.path, content: await serializeContent(file.content) });
  return out;
};

/** @param {HistoryStep} step @returns {Promise<SerializedStep>} */
const serializeStep = async (step) => ({
  id: step.id,
  label: step.label,
  author: step.author,
  task: step.task,
  summary: step.summary,
  time: step.time,
  before: await serializeFiles(step.before),
  after: await serializeFiles(step.after),
});

/** @param {unknown} raw @param {string} path @returns {SnapshotFile[]} */
const deserializeFiles = (raw, path) => {
  if (!Array.isArray(raw)) throw new Error(`loadHistory: "${path}" has a step without before/after files`);
  return raw.map((entry) => {
    if (!plainObject(entry) || typeof entry.path !== "string")
      throw new Error(`loadHistory: "${path}" has a file without a path`);
    return { path: entry.path, content: deserializeContent(entry.content, path) };
  });
};

/** @param {unknown} raw @param {string} path @returns {HistoryStep} */
const deserializeStep = (raw, path) => {
  if (!plainObject(raw)) throw new Error(`loadHistory: "${path}" has an invalid step`);
  const id = Number(raw.id);
  if (!Number.isFinite(id)) throw new Error(`loadHistory: "${path}" has a step without an id`);
  const author = STEP_AUTHORS.includes(String(raw.author)) ? /** @type {StepAuthor} */ (String(raw.author)) : "person";
  return {
    id,
    label: typeof raw.label === "string" ? raw.label : "",
    author,
    task: typeof raw.task === "string" ? raw.task : null,
    summary: raw.summary ?? null,
    time: typeof raw.time === "number" && Number.isFinite(raw.time) ? raw.time : 0,
    before: deserializeFiles(raw.before, path),
    after: deserializeFiles(raw.after, path),
  };
};

/**
 * Write the history (steps with their before/after contents, Blobs as base64)
 * to a file the app chose, so it survives a reload.
 * @param {string} path
 * @returns {Promise<void>}
 */
export const saveHistory = async (path) => {
  if (typeof path !== "string" || path.length === 0) throw new Error("saveHistory: path must be a non-empty string");
  /** @type {SerializedStep[]} */
  const pastSteps = [];
  for (const step of past) pastSteps.push(await serializeStep(step));
  /** @type {SerializedStep[]} */
  const futureSteps = [];
  for (const step of future) futureSteps.push(await serializeStep(step));
  await files.write(path, JSON.stringify({ version: 1, lastStepId, past: pastSteps, future: futureSteps }, null, 2));
};

/**
 * Read the history saved at `path`, replacing the current one, and answer how
 * many steps (past and future) it held.
 * @param {string} path
 * @returns {Promise<number>}
 */
export const loadHistory = async (path) => {
  if (typeof path !== "string" || path.length === 0) throw new Error("loadHistory: path must be a non-empty string");
  const text = await files.read(path);
  if (text === null) {
    clearHistory();
    return 0;
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`loadHistory: "${path}" is not valid JSON`);
  }
  if (!plainObject(parsed) || !Array.isArray(parsed.past) || !Array.isArray(parsed.future))
    throw new Error(`loadHistory: "${path}" is not a history file`);
  const pastSteps = parsed.past.map((step) => deserializeStep(step, path));
  const futureSteps = parsed.future.map((step) => deserializeStep(step, path));
  past.length = 0;
  future.length = 0;
  past.push(...pastSteps);
  future.push(...futureSteps);
  const highest = Math.max(0, ...pastSteps.map((step) => step.id), ...futureSteps.map((step) => step.id));
  lastStepId = typeof parsed.lastStepId === "number" && Number.isFinite(parsed.lastStepId) && parsed.lastStepId >= highest
    ? parsed.lastStepId
    : highest;
  publishHistory();
  return pastSteps.length + futureSteps.length;
};

/** The undo stack over `files`, with step metadata and optional persistence. */
export const history = {
  snapshot,
  undo,
  redo,
  canUndo,
  canRedo,
  labels,
  clear: clearHistory,
  steps,
  undoSince,
  undoTask,
  saveHistory,
  loadHistory,
};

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
