/**
 * @file Carousel's seam to carlOS. A carousel folder lives in `Pictures/Carousels` through
 * `files.*` when carlOS serves API level 6 and granted `files:pictures`; elsewhere the app keeps
 * the demo in memory. The picker is `media.pick`, and a designed card opens Image with
 * `apps.open`. Both fall back to the demo and to a note in a tab.
 */

import { whenCarlos } from "@carlos/host";
import { demoCarousel, demoPhotos } from "../demo.js";
import { filesRepo, memoryRepo, ROOT } from "./repo.js";

/** @import { LibrarySource } from "./carousels.js" */
/** @import { Repo } from "./repo.js" */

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
