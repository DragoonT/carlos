/**
 * Video's host: Studio's `configureHost` over carlOS's files and library.
 *
 * When carlOS serves API level 6 and granted `files:videos`, projects are the
 * person's own folder `Videos/Projects`: `files.read`, `files.write`,
 * `files.stat`, `files.list`, `files.createFolder`, `files.remove` and
 * `files.rename` are wrapped as the `FilesBackend` Studio reads. The library is
 * `library.list` and `media.pick`. Outside carlOS (a tab), or when those are
 * absent or refused, every seam falls back to the in-memory backend seeded with
 * the demo project (`store.js`) and the small memory library.
 */

import { whenCarlos } from "@carlos/host";
import { event, signal } from "@lightstart/light/signals";
import { relay } from "@lightstart/rpc";
import { configureHost, getLibrary } from "@carlos/studio/host/index.js";
import { configureCapture } from "@carlos/studio/snippets/capture.js";
import studioDoc from "@carlos/studio/controllers/doc.js";
import { MemoryFilesBackend, MemoryLibrary } from "@carlos/studio/host/memory.js";
import { guessMime, kindForExt } from "@carlos/studio/host/assets.js";
import { seedDemo } from "./store.js";

/** Studio's root is the person's Videos folder; its projects are in `Videos/Projects/<slug>`. */
export const ROOT = "Videos";
export const MEDIA = "Projects";
const LEVEL = 6;

/** @typedef {{ can: (name: string) => boolean, ready: Promise<unknown>, request: (method: string, args?: unknown[]) => Promise<unknown>, port: import("@lightstart/rpc").Port }} Carlos */

/** @type {{ ready: Promise<void>, pick: (() => Promise<Array<{ uri: string, kind: string, ext: string, name: string }>>) | null } | null} */
let state = null;

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {string} */
const textOf = (value) => (typeof value === "string" ? value : "");

/** @typedef {{ id: string, path: string, audio: string, startedAt: number, seconds: number, state: string, reason?: string }} CaptureState */

/** What Video's recorder sheet reads: whether it is open, the sound chosen, the capture state, a failure, why capture is unavailable, and a request in flight. */
export const recorder = {
  open: signal(false),
  audio: signal("none"),
  state: signal(/** @type {CaptureState | null} */ (null)),
  error: signal(""),
  unavailable: signal(""),
  busy: signal(false),
};

/** The carlOS client while its capture API is there. @type {Carlos | null} */
let captureCarlos = null;

/** The `capture.state` occurrences carlOS relays, heard on its own port beside `whenCarlos`'s. @type {import("@lightstart/light/signals").Emitter<unknown>} */
const captureEvent = event();
captureEvent.on((value) => {
  recorder.state.value = value === null ? null : /** @type {CaptureState} */ (objectOf(value));
});

/** @param {unknown} caught @returns {string} */
const messageOf = (caught) => (caught instanceof Error ? caught.message : String(caught));

/** The API level carlOS serves, or 0. @param {Carlos} carlos @returns {Promise<number>} */
const served = async (carlos) => {
  try {
    const info = objectOf(await carlos.ready);
    const level = info["served"];
    return typeof level === "number" ? level : 0;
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

/** @param {string} name @returns {string} */
const extOf = (name) => /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "bin";

/** @param {Uint8Array} bytes @returns {string} */
const base64Of = (bytes) => {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
};

/** @param {string} value @returns {Uint8Array} */
const bytesOf = (value) => {
  const text = atob(value);
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index += 1) bytes[index] = text.charCodeAt(index);
  return bytes;
};

/**
 * A `FilesBackend` over carlOS's `files.*`.
 * @param {Carlos} carlos
 * @returns {import("@carlos/studio/host/types.ts").FilesBackend}
 */
const carlosFiles = (carlos) => ({
  /** @param {string} path */
  async read(path) {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "text" }]));
      return typeof answer["text"] === "string" ? answer["text"] : null;
    } catch {
      return null;
    }
  },
  /** @param {string} path */
  async readBlob(path) {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "bytes" }]));
      const data = textOf(answer["data"]);
      if (data === "") return null;
      const bytes = bytesOf(data);
      return new Blob([/** @type {ArrayBuffer} */ (bytes.buffer)], { type: guessMime(extOf(path)) });
    } catch {
      return null;
    }
  },
  /** @param {string} path @param {string | Blob} content */
  async write(path, content) {
    if (typeof content === "string") await carlos.request("files.write", [{ path, text: content }]);
    else await carlos.request("files.write", [{ path, data: base64Of(new Uint8Array(await content.arrayBuffer())) }]);
  },
  /** @param {string} path */
  async delete(path) {
    await carlos.request("files.remove", [path]);
  },
  /** @param {string} dir @returns {Promise<import("@carlos/studio/host/types.ts").FileEntry[]>} */
  async list(dir) {
    const answer = objectOf(await carlos.request("files.list", [dir]));
    const entries = Array.isArray(answer["entries"]) ? answer["entries"] : [];
    return entries.map((value) => {
      const entry = objectOf(value);
      const name = textOf(entry["name"]);
      const folder = entry["kind"] === "folder";
      return {
        path: `${dir.replace(/\/+$/, "")}/${name}`,
        name,
        kind: folder ? /** @type {"dir"} */ ("dir") : /** @type {"file"} */ ("file"),
        size: typeof entry["size"] === "number" ? entry["size"] : 0,
        modified: typeof entry["modified"] === "number" ? entry["modified"] : 0,
      };
    });
  },
  /** @param {string} path */
  async exists(path) {
    try {
      return (await carlos.request("files.stat", [{ path }])) !== null;
    } catch {
      return false;
    }
  },
});

/**
 * The library Studio reads, over `library.list` and `media.pick`, with the
 * memory library's project-local assets beside it.
 * @param {Carlos | null} carlos
 * @param {boolean} live
 * @param {import("@carlos/studio/host/types.ts").FilesBackend} backend
 * @returns {{ library: import("@carlos/studio/host/types.ts").StudioLibrary, pick: (() => Promise<Array<{ uri: string, kind: string, ext: string, name: string }>>) }}
 */
const libraryFor = (carlos, live, backend) => {
  const memory = new MemoryLibrary(/** @type {MemoryFilesBackend} */ (backend), ROOT);
  /** @type {Map<string, string>} */
  const hashes = new Map();

  /** @param {string} uri @returns {string | null} */
  const hashOfUri = (uri) => {
    const known = hashes.get(uri);
    if (known !== undefined) return known;
    const fromMemory = memory.libraryHashFromUri(uri);
    if (fromMemory !== null) return fromMemory;
    const match = /\/library\/([a-f0-9]+)\b/i.exec(uri) ?? /\/media\/_library\/([a-f0-9]+)\b/i.exec(uri);
    return match ? match[1] : null;
  };

  /** @returns {Promise<import("@carlos/studio/host/types.ts").LibraryItem[]>} */
  const systemItems = async () => {
    if (carlos === null || !live) return [];
    try {
      const answer = objectOf(await carlos.request("library.list", [{ limit: 200 }]));
      const items = Array.isArray(answer["items"]) ? answer["items"] : [];
      return items.map((value) => {
        const item = objectOf(value);
        const hash = textOf(item["hash"]);
        const url = textOf(item["url"]);
        const name = textOf(item["name"]) || textOf(item["title"]) || hash;
        const ext = extOf(name);
        hashes.set(url, hash);
        return {
          uri: url,
          hash,
          name,
          title: textOf(item["title"]) || name,
          kind: textOf(item["kind"]) || kindForExt(ext),
          ext,
          size: typeof item["size"] === "number" ? item["size"] : 0,
          mimeType: textOf(item["mime"]) || guessMime(ext),
          ...(typeof item["width"] === "number" ? { width: item["width"] } : {}),
          ...(typeof item["height"] === "number" ? { height: item["height"] } : {}),
          ...(typeof item["duration"] === "number" ? { duration: item["duration"] } : {}),
        };
      });
    } catch {
      return [];
    }
  };

  /** Copy a picked system asset into the project's media so the project keeps its own bytes. */
  const copyIntoProject = async (/** @type {Record<string, unknown>} */ item) => {
    const url = textOf(item["url"]);
    const name = textOf(item["name"]) || textOf(item["title"]) || "asset";
    if (url === "") return null;
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const ext = extOf(name);
      const file = new File([blob], name.includes(".") ? name : `${name}.${ext}`, { type: blob.type || guessMime(ext) });
      const uri = await memory.importToLibrary(file);
      return { uri, kind: kindForExt(ext), ext, name };
    } catch {
      return null;
    }
  };

  const library = {
    importToLibrary: (/** @type {Blob & { name?: string }} */ file) => memory.importToLibrary(file),
    removeFromLibrary: (/** @type {string} */ hashOrUri) => memory.removeFromLibrary(hashOrUri),
    async mediaItems() {
      const [system, local] = await Promise.all([systemItems(), memory.mediaItems()]);
      return [...system, ...local];
    },
    libraryHashFromUri: hashOfUri,
    async readTranscript(/** @type {string} */ hashOrUri) {
      const hash = hashOfUri(hashOrUri) ?? hashOrUri;
      if (carlos !== null && live && can(carlos, "library:all")) {
        try {
          const answer = await carlos.request("library.transcript", [{ hash }]);
          if (answer !== null && typeof answer === "object") return answer;
        } catch {
          // fall through to the memory library
        }
      }
      return await memory.readTranscript(hashOrUri);
    },
    importerFor: () => null,
    runImporter: async () => null,
  };

  const pick = async () => {
    if (carlos === null || !live) return [];
    try {
      const answer = objectOf(await carlos.request("media.pick", [{ kinds: ["image", "video", "audio"] }]));
      const items = Array.isArray(answer["items"]) ? answer["items"] : [];
      /** @type {Array<{ uri: string, kind: string, ext: string, name: string }>} */
      const out = [];
      for (const value of items) {
        const copied = await copyIntoProject(objectOf(value));
        if (copied !== null) out.push(copied);
      }
      return out;
    } catch {
      return [];
    }
  };

  return { library, pick };
};

/**
 * Read the current recording from carlOS, when the sheet opens or after a start.
 * @returns {Promise<void>}
 */
const refreshCaptureState = async () => {
  if (captureCarlos === null) return;
  try {
    const value = await captureCarlos.request("capture.state", []);
    recorder.state.value = value === null ? null : /** @type {CaptureState} */ (objectOf(value));
  } catch {
    // no state yet; the sheet stays idle
  }
};

/** Open the recorder sheet; the tile's one side effect. */
export const openRecorder = () => {
  recorder.error.value = "";
  recorder.state.value = null;
  recorder.open.value = true;
  if (recorder.unavailable.value === "") void refreshCaptureState();
};

/** Close the recorder sheet without touching a running recording. */
export const closeRecorder = () => {
  recorder.open.value = false;
};

/** Start a recording with the sound the sheet chose, through `capture.start`. @returns {Promise<void>} */
export const startScreenRecording = async () => {
  if (captureCarlos === null || recorder.unavailable.value !== "" || recorder.busy.value) return;
  recorder.error.value = "";
  recorder.busy.value = true;
  try {
    await captureCarlos.request("capture.start", [{ audio: recorder.audio.value }]);
    await refreshCaptureState();
  } catch (caught) {
    recorder.error.value = messageOf(caught);
  } finally {
    recorder.busy.value = false;
  }
};

/**
 * Stop the recording, then read its file through `files.read` and add it to the
 * open project as a clip, as Studio's own screen recorder does.
 * @param {string} path @param {number} seconds
 * @returns {Promise<void>}
 */
const addRecordingToProject = async (path, seconds) => {
  if (path === "" || captureCarlos === null) throw new Error("the recording was not written");
  const answer = objectOf(await captureCarlos.request("files.read", [{ path, as: "bytes" }]));
  const data = textOf(answer["data"]);
  if (data === "") throw new Error("the recording came back empty");
  const bytes = bytesOf(data);
  const ext = extOf(path);
  const blob = new Blob([/** @type {ArrayBuffer} */ (bytes.buffer)], { type: guessMime(ext) });
  await studioDoc.addRecording({ blob, durationMs: Math.max(1, Math.round(seconds * 1000)), ext });
};

/** Stop the recording through `capture.stop` and add its clip to the open project. @returns {Promise<void>} */
export const stopScreenRecording = async () => {
  if (captureCarlos === null || recorder.busy.value) return;
  recorder.error.value = "";
  recorder.busy.value = true;
  try {
    const answer = objectOf(await captureCarlos.request("capture.stop", []));
    const path = textOf(answer["path"]);
    const seconds = typeof answer["seconds"] === "number" ? answer["seconds"] : Number(answer["seconds"]) || 0;
    await addRecordingToProject(path, seconds);
    recorder.state.value = null;
    recorder.open.value = false;
  } catch (caught) {
    recorder.error.value = messageOf(caught);
  } finally {
    recorder.busy.value = false;
  }
};

/**
 * Configure Studio's host at once over memory, then seed it and, when carlOS
 * offers its files, replace the backend. Answers when the demo is seeded, so
 * the app starts only once a project can be read.
 * @returns {Promise<void>}
 */
const connect = async () => {
  const memory = new MemoryFilesBackend();
  const seed = libraryFor(null, false, memory);
  configureHost({ files: memory, root: ROOT, media: MEDIA, config: { title: "Video", folders: [ROOT] }, library: seed.library });
  await seedDemo(memory, ROOT);

  const carlos = /** @type {Carlos | null} */ (/** @type {unknown} */ (await whenCarlos()));
  configureCapture({ openScreenRecorder: openRecorder });
  if (carlos === null) {
    recorder.unavailable.value = "Screen recording needs carlOS.";
    return;
  }
  const level = await served(carlos);
  if (level < LEVEL) {
    recorder.unavailable.value = "Screen recording needs carlOS API level 6.";
  } else {
    recorder.unavailable.value = "";
    captureCarlos = carlos;
    relay(carlos.port, { "capture.state": captureEvent });
    void refreshCaptureState();
  }
  if (level < LEVEL || !can(carlos, "files:videos")) return;
  const backend = carlosFiles(carlos);
  const live = libraryFor(carlos, true, backend);
  configureHost({ files: backend, root: ROOT, media: MEDIA, config: { title: "Video", folders: [ROOT] }, library: live.library });
  if (state !== null) state.pick = live.pick;
};

/** Configure Studio's host once; answers when the demo is seeded. @returns {Promise<void>} */
export const connectVideo = () => {
  if (state !== null) return state.ready;
  state = { ready: Promise.resolve(), pick: null };
  state.ready = connect();
  return state.ready;
};

/**
 * Ask the system's media picker and copy what is picked into the open project.
 * Empty outside carlOS or when it has no picker.
 * @returns {Promise<Array<{ uri: string, kind: string, ext: string, name: string }>>}
 */
export const pickLibrary = async () => {
  await connectVideo();
  return state?.pick === null || state === null ? [] : await state.pick();
};

/** The library Studio currently reads, for a caller that needs it directly. */
export const currentLibrary = () => getLibrary();
