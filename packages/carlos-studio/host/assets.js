/**
 * Studio's asset helpers: object URLs for project media, the library's kind
 * and mime vocabulary, the drag payload views share, list filtering and the
 * browser-side thumbnail and metadata helpers.
 */

import { files, toolConfig } from "./index.js";
import { fileUriToPath } from "../uri.js";

/** @import { MediaItem } from "../types.ts" */

/* The media vocabulary, ported from `@lightstart/library`'s `lib/mime.ts` (MIT). */
const MIME_BY_EXT = {
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif",
  gif: "image/gif", svg: "image/svg+xml", mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime",
  m4v: "video/x-m4v", mkv: "video/x-matroska", wav: "audio/wav", mp3: "audio/mpeg", aac: "audio/aac",
  ogg: "audio/ogg", flac: "audio/flac", m4a: "audio/mp4", opus: "audio/opus",
};

/** @param {string} ext @param {string} [fallback] */
export const guessMime = (ext, fallback) => /** @type {Record<string, string>} */ (MIME_BY_EXT)[ext] || fallback || "application/octet-stream";

/** @param {string} ext @returns {"image" | "video" | "audio" | "other"} */
export const kindForExt = (ext) => {
  if (["png", "jpg", "jpeg", "webp", "avif", "gif", "svg"].includes(ext)) return "image";
  if (["mp4", "webm", "mov", "m4v", "mkv"].includes(ext)) return "video";
  if (["wav", "mp3", "aac", "ogg", "flac", "m4a", "opus"].includes(ext)) return "audio";
  return "other";
};

const KIND_ICON = { image: "image", video: "film", audio: "audio-lines", other: "file" };

/** @param {unknown} kind */
export const iconForKind = (kind) => /** @type {Record<string, string>} */ (KIND_ICON)[String(kind)] || "file";

const PASSTHROUGH = /^(https?:|blob:|data:)/i;
const CACHE_LIMIT = 300;

/** @type {Map<string, string>} */
const cache = new Map();
/** @type {Map<string, Promise<string>>} */
const inflight = new Map();
/** @type {WeakSet<Promise<string>>} */
const stale = new WeakSet();

/** @param {string} url */
const revoke = (url) => {
  try {
    URL.revokeObjectURL(url);
  } catch {}
};

const evict = () => {
  while (cache.size > CACHE_LIMIT) {
    const [oldest, url] = /** @type {[string, string]} */ (cache.entries().next().value);
    cache.delete(oldest);
    revoke(url);
  }
};

/** The tool config's root, the folder Studio's files live under. */
export const mediaRoot = () => {
  const root = toolConfig("studio").root;
  return typeof root === "string" ? root : "";
};

/**
 * @param {string} uri
 * @returns {Promise<Blob | null>}
 */
const readBlob = async (uri) => {
  try {
    return await files.readBlob(fileUriToPath(uri, mediaRoot()));
  } catch {
    return null;
  }
};

/**
 * @param {string} uri
 * @returns {Promise<string>}
 */
const readUrl = async (uri) => {
  const blob = await readBlob(uri);
  if (!blob || typeof URL.createObjectURL !== "function") return "";
  return URL.createObjectURL(blob);
};

/**
 * A displayable URL for a file uri, or "" when it cannot be read. An http(s),
 * blob or data address answers itself. Async.
 * @param {string | null | undefined} uri
 * @returns {Promise<string>}
 */
export const assetUrl = async (uri) => {
  if (!uri) return "";
  if (PASSTHROUGH.test(uri)) return uri;
  const hit = cache.get(uri);
  if (hit) {
    cache.delete(uri);
    cache.set(uri, hit);
    return hit;
  }
  let pending = inflight.get(uri);
  if (!pending) {
    pending = readUrl(uri);
    inflight.set(uri, pending);
  }
  const url = await pending;
  if (inflight.get(uri) === pending) inflight.delete(uri);
  if (stale.has(pending)) {
    if (url) revoke(url);
    return assetUrl(uri);
  }
  if (!url) return "";
  const settled = cache.get(uri);
  if (settled) return settled;
  cache.set(uri, url);
  evict();
  return url;
};

/**
 * Resolve several file uris at once; unreadable ones are left out. Async.
 * @param {Iterable<string> | null | undefined} uris
 * @returns {Promise<Record<string, string>>}
 */
export const assetUrls = async (uris) => {
  /** @type {Record<string, string>} */
  const out = {};
  await Promise.all([...new Set(uris || [])].map(async (uri) => {
    const url = await assetUrl(uri);
    if (url) out[uri] = url;
  }));
  return out;
};

/** Drop one address from the cache and revoke its URL. */
export const revokeAssetUrl = (/** @type {string} */ uri) => {
  const pending = inflight.get(uri);
  if (pending) stale.add(pending);
  inflight.delete(uri);
  const url = cache.get(uri);
  if (!url) return;
  cache.delete(uri);
  revoke(url);
};

/** Drop every cached address and revoke its URL. */
export const revokeAll = () => {
  for (const url of cache.values()) revoke(url);
  for (const pending of inflight.values()) stale.add(pending);
  cache.clear();
  inflight.clear();
};

/** @param {string} uri */
const cachedAssetUrl = (uri) => cache.get(uri) || "";

export const ASSET_DRAG_TYPE = "application/x-lightstart-asset";

/**
 * @param {DataTransfer | null | undefined} dataTransfer
 * @param {Record<string, unknown> | Record<string, unknown>[]} items
 * @param {string} [type]
 */
export const setAssetDrag = (dataTransfer, items, type = ASSET_DRAG_TYPE) => {
  if (!dataTransfer) return;
  dataTransfer.setData(type, JSON.stringify(Array.isArray(items) ? items : [items]));
  dataTransfer.effectAllowed = "copy";
};

/**
 * @param {DataTransfer | null | undefined} dataTransfer
 * @param {string} [type]
 * @returns {boolean}
 */
export const hasAssetDrag = (dataTransfer, type = ASSET_DRAG_TYPE) =>
  Array.from(dataTransfer?.types || []).includes(type);

/**
 * @param {DataTransfer | null | undefined} dataTransfer
 * @param {string} [type]
 * @returns {Record<string, unknown>[] | null} null when the transfer carries no assets
 */
export const readAssetDrag = (dataTransfer, type = ASSET_DRAG_TYPE) => {
  const raw = dataTransfer?.getData(type);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    const items = (Array.isArray(parsed) ? parsed : [parsed]).filter(
      (it) => it && typeof it === "object" && typeof (/** @type {Record<string, unknown>} */ (it)).uri === "string",
    );
    return items.length ? /** @type {Record<string, unknown>[]} */ (items) : null;
  } catch {
    return null;
  }
};

/**
 * @param {unknown} value
 * @returns {Record<string, unknown>}
 */
const record = (value) =>
  value && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {};

/**
 * @param {MediaItem} a
 * @returns {Record<string, unknown>}
 */
const asRecord = (a) => /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (a));

/**
 * Every string worth matching a query against, including the transcript body.
 * @param {MediaItem} a
 * @returns {string}
 */
const haystack = (a) => {
  const sourceMeta = record(a.sourceMeta);
  const source = record(asRecord(a).source);
  const generation = record(asRecord(a).generation);
  const author = a.author;
  const authorName = typeof author === "string" ? author : record(author).name;
  return [
    a.title, a.name, a.searchQuery, a.location, a.ext, a.uri,
    Array.isArray(a.tags) ? a.tags.join(" ") : "",
    authorName, sourceMeta.platform, sourceMeta.url, source.platform,
    a.projectName, asRecord(a).searchText, asRecord(a).body,
    generation.prompt, generation.model,
  ].filter((value) => value !== undefined && value !== null && value !== "").map(String).join(" ").toLowerCase();
};

/**
 * How an asset came to exist, for the origin filter.
 * @param {MediaItem} a
 * @returns {"generated" | "derived" | "imported"}
 */
export const originOf = (a) => {
  const derivedVia = asRecord(a).derivedVia;
  const generation = asRecord(a).generation;
  const derivedFrom = Array.isArray(asRecord(a).derivedFrom) ? /** @type {unknown[]} */ (asRecord(a).derivedFrom) : [];
  if (derivedVia === "generate" || (generation !== undefined && generation !== null)) return "generated";
  if (derivedVia || derivedFrom.length) return "derived";
  return "imported";
};

/**
 * `kind` is a chip, so it hides disabled rows; `acceptKinds` is what the
 * caller can take, so it keeps them. A disabled row is searched by its
 * project name only.
 *
 * @param {MediaItem[] | null | undefined} assets
 * @param {{ kind?: string, query?: string, origin?: string, source?: string, acceptKinds?: string[], hasTranscript?: boolean, referenceSet?: string }} [opts]
 * @returns {MediaItem[]}
 */
export const filterAssets = (assets, opts = {}) => {
  const { kind = "all", query = "", origin = "all", source = "all", acceptKinds = [], hasTranscript, referenceSet } = opts;
  const q = String(query || "").trim().toLowerCase();
  const accepts = Array.isArray(acceptKinds) ? acceptKinds : [];
  const rows = Array.isArray(assets) ? assets : [];
  return rows.filter((a) => {
    if (kind && kind !== "all" && (a.disabled || a.kind !== kind)) return false;
    if (source && source !== "all" && a.source !== source) return false;
    if (accepts.length && !a.disabled && !accepts.includes(/** @type {string} */ (a.kind))) return false;
    if (origin && origin !== "all" && originOf(a) !== origin) return false;
    if (hasTranscript && !asRecord(a).transcript) return false;
    const referenceSets = Array.isArray(asRecord(a).referenceSets) ? /** @type {unknown[]} */ (asRecord(a).referenceSets) : [];
    if (referenceSet && !referenceSets.includes(referenceSet)) return false;
    if (!q) return true;
    if (a.disabled) return String(a.projectName || "").toLowerCase().includes(q);
    return haystack(a).includes(q);
  });
};

/**
 * @param {MediaItem} item
 * @returns {string | null}
 */
const previewUriOf = (item) => {
  if (item?.kind === "image") return item.uri || null;
  const poster = item?.poster ?? record(asRecord(item).companions).poster;
  if (poster && typeof poster === "object" && "uri" in poster) {
    const uri = record(poster).uri;
    return typeof uri === "string" ? uri : null;
  }
  if (typeof poster === "string") return poster;
  return null;
};

/**
 * Loads run from the end of the list so that, past the cache's capacity, the
 * rows at the top are the ones that keep a thumbnail. Async.
 *
 * @param {MediaItem[] | null | undefined} items
 * @param {{ concurrency?: number, onProgress?: () => void }} [opts]
 * @returns {Promise<Record<string, string>>} map of asset uri to object URL
 */
export const loadThumbs = async (items, { concurrency = 6, onProgress } = {}) => {
  const wanted = [];
  for (const item of items || []) {
    if (!item?.uri || item.disabled) continue;
    const previewUri = previewUriOf(item);
    if (previewUri) wanted.push({ uri: item.uri, previewUri });
  }

  const queue = [...new Set(wanted.map((w) => w.previewUri))].reverse();
  let cursor = 0;
  const worker = async () => {
    for (;;) {
      const previewUri = queue[cursor++];
      if (!previewUri) return;
      await assetUrl(previewUri);
      onProgress?.();
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));

  /** @type {Record<string, string>} */
  const out = {};
  for (const { uri, previewUri } of wanted) {
    const url = PASSTHROUGH.test(previewUri) ? previewUri : cachedAssetUrl(previewUri);
    if (url) out[uri] = url;
  }
  return out;
};

/**
 * @param {Blob} blob
 * @returns {Promise<{ width: number, height: number, loopMs: number, frameCount: number } | null>}
 */
const probeGif = async (blob) => {
  if (typeof ImageDecoder === "undefined") return null;
  const decoder = new ImageDecoder({ data: await blob.arrayBuffer(), type: "image/gif" });
  const clampFrameMs = (/** @type {number | null | undefined} */ us) => {
    const ms = (us ?? 100000) / 1000;
    return ms < 20 ? 100 : ms;
  };
  try {
    await decoder.tracks.ready;
    await decoder.completed;
    const track = decoder.tracks.selectedTrack;
    const frameCount = track?.frameCount || 1;
    let loopMs = 0;
    let width = 0;
    let height = 0;
    for (let i = 0; i < frameCount; i++) {
      const { image } = await decoder.decode({ frameIndex: i });
      width = image.displayWidth || image.codedWidth;
      height = image.displayHeight || image.codedHeight;
      loopMs += clampFrameMs(image.duration);
      image.close();
    }
    return { width, height, loopMs: frameCount > 1 ? Math.round(loopMs) : 0, frameCount };
  } finally {
    try {
      decoder.close();
    } catch {}
  }
};

/**
 * Duration (ms) and dimensions of a media blob. In node, without a document
 * or `createImageBitmap`, it answers `{}`.
 *
 * @param {Blob} blob
 * @param {string} kind
 * @returns {Promise<{ duration?: number, width?: number, height?: number }>}
 */
export const probeMediaMetadata = async (blob, kind) => {
  if (kind !== "video" && kind !== "audio" && kind !== "image") return {};
  if (typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return {};
  const url = URL.createObjectURL(blob);
  try {
    if (kind === "image" && blob.type === "image/gif" && typeof ImageDecoder !== "undefined")
      try {
        const gif = await probeGif(blob);
        if (gif) {
          return gif.frameCount > 1
            ? { width: gif.width, height: gif.height, duration: gif.loopMs }
            : { width: gif.width, height: gif.height };
        }
      } catch {}
    if (kind === "image") {
      if (typeof createImageBitmap !== "function") return {};
      const bitmap = await createImageBitmap(blob);
      const out = { width: bitmap.width || undefined, height: bitmap.height || undefined };
      bitmap.close();
      return out;
    }
    if (typeof document === "undefined") return {};
    if (kind === "video" && typeof HTMLVideoElement === "undefined") return {};
    const el = document.createElement(kind === "video" ? "video" : "audio");
    el.preload = "metadata";
    el.src = url;
    await new Promise((resolve, reject) => {
      el.onloadedmetadata = () => resolve(undefined);
      el.onerror = () => reject(new Error("media load failed"));
      setTimeout(() => reject(new Error("media load timeout")), 10000);
    });
    /** @type {{ duration?: number, width?: number, height?: number }} */
    const out = {};
    if (Number.isFinite(el.duration) && el.duration > 0) out.duration = Math.round(el.duration * 1000);
    const video = /** @type {HTMLVideoElement} */ (el);
    if (kind === "video" && video.videoWidth) {
      out.width = video.videoWidth;
      out.height = video.videoHeight;
    }
    return out;
  } catch {
    return {};
  } finally {
    URL.revokeObjectURL(url);
  }
};
