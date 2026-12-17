/**
 * Filmstrips for the timeline's `studio-tl-filmstrip`: a dozen frames per
 * video source, decoded once and shared by every clip over that file. Frames
 * come from mediabunny's decoder when it can read the container, else from a
 * <video> element seeked frame by frame. The newest twelve sources stay
 * cached; at most four decodes run at once; a source whose first frame takes
 * longer than the budget, or that fails, caches null so the timeline never
 * waits on it twice. Where the frames sit in the source is `lib/filmstrip.js`.
 */
import { resolveProjectAssetUri } from "../../timeline/ops.js";
import { STRIP_HEIGHT, frameTimes } from "../../lib/filmstrip.js";
import { fetchLibraryBlob } from "../../render/library-media.js";

/** @import { Filmstrip } from "../../types.ts" */

const CACHE_MAX = 12;
const CONCURRENCY = 4;
const FIRST_FRAME_BUDGET_MS = 1500;

/** @type {Map<string, Promise<Filmstrip | null>>} */
const cache = new Map();
let running = 0;
/** @type {Array<() => void>} */
const waiting = [];

const acquire = () => new Promise((resolve) => {
  const go = () => { running++; resolve(undefined); };
  if (running < CONCURRENCY) go();
  else waiting.push(go);
});

const release = () => {
  running--;
  waiting.shift()?.();
};

/**
 * @template T
 * @param {Promise<T>} promise @param {number} ms
 * @returns {Promise<T>}
 */
const withBudget = (promise, ms) => Promise.race([
  promise,
  new Promise((_, reject) => setTimeout(() => reject(new Error("filmstrip: first frame over budget")), ms)),
]);

/**
 * @param {CanvasImageSource} source @param {number} width @param {number} height
 */
const thumbCanvas = (source, width, height) => {
  const scale = STRIP_HEIGHT / Math.max(1, height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = STRIP_HEIGHT;
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
};

/**
 * @param {Blob} blob
 * @returns {Promise<Filmstrip | null>}
 */
const decodeWithMediabunny = async (blob) => {
  const { createDecodedVideoSource } = await import("../../render/decoded-video.js");
  const source = await createDecodedVideoSource(blob);
  if (!source) return null;
  try {
    const durationMs = Math.round(source.duration * 1000);
    const times = frameTimes(durationMs);
    const first = await withBudget(source.frameAt("filmstrip", times[0]), FIRST_FRAME_BUDGET_MS);
    if (!first) return null;
    const width = source.width || first.width;
    const height = source.height || first.height;
    const frames = [thumbCanvas(first, width, height)];
    for (const ms of times.slice(1)) {
      const frame = await source.frameAt("filmstrip", ms);
      frames.push(thumbCanvas(frame || first, width, height));
    }
    return { frames, durationMs, width: frames[0].width, height: STRIP_HEIGHT };
  } finally {
    source.dispose();
  }
};

/**
 * @param {Blob} blob
 * @returns {Promise<Filmstrip | null>}
 */
const decodeWithVideoElement = async (blob) => {
  const { createVideoSource, awaitFrameAt, disposeVideoSource } = await import("../../render/video-sources.js");
  const entry = await withBudget(createVideoSource(blob), FIRST_FRAME_BUDGET_MS);
  try {
    const durationMs = Math.round((entry.duration || 0) * 1000);
    /** @type {HTMLCanvasElement[]} */
    const frames = [];
    for (const ms of frameTimes(durationMs)) {
      await awaitFrameAt(entry, ms);
      frames.push(thumbCanvas(entry.videoEl, entry.width, entry.height));
    }
    return { frames, durationMs, width: frames[0]?.width || 0, height: STRIP_HEIGHT };
  } finally {
    disposeVideoSource(/** @type {any} */ (entry));
  }
};

/**
 * @param {{ readFileAsBlob?: (uri: string) => Promise<Blob | null> } | null | undefined} fs
 * @param {string} slug @param {string} src
 * @returns {Promise<Filmstrip | null>}
 */
const load = async (fs, slug, src) => {
  const blob = (await fetchLibraryBlob(src)) ?? (await fs?.readFileAsBlob?.(resolveProjectAssetUri(slug, src)));
  if (!blob) return null;
  await acquire();
  try {
    return (await decodeWithMediabunny(blob)) ?? (await decodeWithVideoElement(blob));
  } catch (e) {
    console.warn("[studio] filmstrip unavailable:", e instanceof Error ? e.message : e);
    return null;
  } finally {
    release();
  }
};

/**
 * The strip for one source of one project, decoded on first ask and shared
 * afterwards; `null` once the source proved unreadable.
 * @param {{ readFileAsBlob?: (uri: string) => Promise<Blob | null> } | null | undefined} fs
 * @param {string} slug @param {string} src
 */
export const filmstripFor = (fs, slug, src) => {
  const key = `${slug}:${src}`;
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  const promise = load(fs, slug, src);
  cache.set(key, promise);
  while (cache.size > CACHE_MAX) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    cache.delete(oldest);
  }
  return promise;
};

/** @param {string} slug @param {string} src */
export const invalidateFilmstrip = (slug, src) => {
  cache.delete(`${slug}:${src}`);
};
