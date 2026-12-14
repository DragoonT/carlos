/**
 * @file Carousel's seam to carlOS. A carousel folder lives in `Pictures/Carousels` through
 * `files.*` when carlOS serves API level 6 and granted `files:pictures`; elsewhere the app keeps
 * the demo in memory. The picker is `media.pick`, and a designed card opens Image with
 * `apps.open`. Both fall back to the demo and to a note in a tab.
 */

import { whenCarlos } from "@carlos/host";
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { demoCarousel, demoPhotos } from "../demo.js";
import { filesRepo, memoryRepo, ROOT } from "./repo.js";

/** @import { LibrarySource } from "./carousels.js" */
/** @import { Repo } from "./repo.js" */
/** @import { FilesBackend } from "@carlos/studio/host/types.ts" */

/**
 * @typedef {{
 *   present: boolean,
 *   ready: Promise<unknown>,
 *   can: (name: string) => boolean,
 *   request: (method: string, args?: unknown[]) => Promise<unknown>,
 * }} Carlos
 */

const LEVEL = 6;

/** @type {{ repo: Repo, live: boolean, carlos: Carlos | null, ready: Promise<void> } | null} */
let state = null;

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
  const memory = memoryRepo(demoCarousel());
  const carlos = /** @type {Carlos | null} */ (/** @type {unknown} */ (await whenCarlos()));
  if (carlos !== null && (await served(carlos)) >= LEVEL && can(carlos, "files:pictures")) {
    state = { repo: filesRepo(carlos), live: true, carlos, ready: Promise.resolve() };
    return;
  }
  state = { repo: memory, live: false, carlos, ready: Promise.resolve() };
};

/** The connected seam; answers once. */
export const connectHost = async () => {
  if (state === null) {
    state = { repo: memoryRepo(demoCarousel()), live: false, carlos: null, ready: Promise.resolve() };
    state.ready = connect();
  }
  await state.ready;
  return /** @type {{ repo: Repo, live: boolean, carlos: Carlos | null }} */ (state);
};

/** The demo library item as a slide source. @param {{ library: string, url: string, name: string, kind: "image", ext: string }} photo @returns {LibrarySource} */
const sourceOf = (photo) => ({ library: photo.library, url: photo.url, name: photo.name, kind: photo.kind, ext: photo.ext });

/**
 * Ask the system's media picker for images and videos; the demo photos in a tab.
 * @returns {Promise<LibrarySource[]>}
 */
export const pickMedia = async () => {
  const connected = await connectHost();
  if (connected.carlos !== null)
    try {
      const answer = objectOf(await connected.carlos.request("media.pick", [{ kinds: ["image", "video"], multiple: true, max: 20 }]));
      const items = Array.isArray(answer["items"]) ? answer["items"] : [];
      const picked = items.map((value) => {
        const item = objectOf(value);
        const name = typeof item["name"] === "string" ? item["name"] : "asset";
        const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "bin";
        return /** @type {LibrarySource} */ ({
          library: typeof item["hash"] === "string" ? item["hash"] : name,
          ...(typeof item["url"] === "string" ? { url: item["url"] } : {}),
          name,
          kind: item["kind"] === "video" ? "video" : "image",
          ext,
          ...(typeof item["width"] === "number" ? { width: item["width"] } : {}),
          ...(typeof item["height"] === "number" ? { height: item["height"] } : {}),
        });
      });
      if (picked.length > 0 || connected.live) return picked;
    } catch {}
  return demoPhotos.map(sourceOf);
};

/**
 * Open Image on a designed card. Answers false when carlOS cannot open it, so the view shows a
 * note instead of claiming a card was made.
 * @param {string} [route]
 * @returns {Promise<boolean>}
 */
export const openImage = async (route = "") => {
  const connected = await connectHost();
  if (connected.carlos === null) return false;
  try {
    await connected.carlos.request("apps.open", route.length > 0 ? ["image", route] : ["image"]);
    return true;
  } catch {
    return false;
  }
};

/** The folder carousels live under, for a caller that shows it. */
export const carouselRoot = () => ROOT;

/**
 * A `FilesBackend` over carlOS's `files.*`, for the template flow when it
 * writes Image projects beside the carousel.
 * @param {Carlos} carlos
 * @returns {FilesBackend}
 */
const filesBackend = (carlos) => ({
  async read(path) {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "text" }]));
      return typeof answer["text"] === "string" ? answer["text"] : null;
    } catch {
      return null;
    }
  },
  async readBlob(path) {
    try {
      const answer = objectOf(await carlos.request("files.read", [{ path, as: "bytes" }]));
      const data = typeof answer["data"] === "string" ? answer["data"] : "";
      if (data === "") return null;
      const text = atob(data);
      const bytes = new Uint8Array(text.length);
      for (let index = 0; index < text.length; index += 1) bytes[index] = text.charCodeAt(index);
      return new Blob([/** @type {ArrayBuffer} */ (bytes.buffer)]);
    } catch {
      return null;
    }
  },
  async write(path, content) {
    if (typeof content === "string") await carlos.request("files.write", [{ path, text: content }]);
    else await carlos.request("files.write", [{ path, data: btoa(String.fromCharCode(...new Uint8Array(await content.arrayBuffer()))) }]);
  },
  async delete(path) {
    await carlos.request("files.remove", [path]);
  },
  async list(dir) {
    const answer = objectOf(await carlos.request("files.list", [dir]));
    const entries = Array.isArray(answer["entries"]) ? answer["entries"] : [];
    return entries.map((value) => {
      const entry = objectOf(value);
      const name = typeof entry["name"] === "string" ? entry["name"] : "";
      return { path: `${dir}/${name}`, name, kind: entry["kind"] === "folder" ? "dir" : "file", size: 0, modified: 0 };
    });
  },
  async exists(path) {
    try {
      return (await carlos.request("files.stat", [{ path }])) !== null;
    } catch {
      return false;
    }
  },
});

/**
 * The files and folders the template flow writes through: carlOS's files
 * when live, a memory backend in a tab.
 * @returns {Promise<{ fs: FilesBackend, root: string, media: string }>}
 */
export const templateFiles = async () => {
  const connected = await connectHost();
  const fs = connected.live && connected.carlos !== null ? filesBackend(connected.carlos) : new MemoryFilesBackend();
  return { fs: /** @type {FilesBackend} */ (fs), root: "Pictures", media: "Projects" };
};
