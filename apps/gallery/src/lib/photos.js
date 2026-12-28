/**
 * @file The Gallery app's pure parts, kept outside the views and the controller so they can be
 * tested under node: a photo's day and time as the app writes them, its size and file size, the
 * day groups the grid draws, the route a photo's name makes and the name its route carries, and the
 * batches thumbnails are asked for in.
 */

/** @import { PhotoRow } from "../models/photo.js" */

/** @typedef {PhotoRow & { name: string, takenAt: number, width: number, height: number, camera: string, bytes: number, title?: string, kind?: "image" | "video", duration?: number, hash?: string, url?: string, tags?: string[], inLibrary?: boolean }} PhotoEntry */

/** The most names one `photos.thumbs` call may carry, and the most hashes one `library.thumbs`. */
export const THUMB_BATCH = 60;

/**
 * The poster a `library.thumbs` answer gives each hash, keyed by hash, skipping anything malformed.
 * @param {unknown} answer
 * @returns {Map<string, string>}
 */
export const posterMap = (answer) => {
  const posters = new Map();
  if (answer === null || typeof answer !== "object") return posters;
  const list = /** @type {{ thumbs?: unknown }} */ (answer).thumbs;
  if (!Array.isArray(list)) return posters;
  for (const entry of list) {
    if (entry === null || typeof entry !== "object") continue;
    const record = /** @type {{ hash?: unknown, data?: unknown }} */ (entry);
    if (typeof record.hash === "string" && record.hash.length > 0 && typeof record.data === "string" && record.data.length > 0)
      posters.set(record.hash, record.data);
  }
  return posters;
};

/**
 * The path, relative to the home, of a file in Pictures, as `library.get` finds it.
 * @param {string} name
 * @returns {string}
 */
export const picturePath = (name) => "Pictures/" + name;

/** @param {number} value */
const pad = (value) => String(value).padStart(2, "0");

/**
 * The midnight starting the day `ms` falls in, in local time.
 * @param {number} ms
 * @returns {number}
 */
export const dayStart = (ms) => {
  const then = new Date(ms);
  return new Date(then.getFullYear(), then.getMonth(), then.getDate()).getTime();
};

/** @param {number} ms @returns {string} */
const longDay = (ms) => new Date(ms).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

/** @param {number} offset @returns {string} */
const dayWord = (offset) => (offset === 0 ? "Today" : offset === -1 ? "Yesterday" : "");

/**
 * A photo's day as the grid's heading: "Today", "Yesterday", or the weekday and date.
 * @param {number} ms
 * @param {number} [now]
 * @returns {string}
 */
export const dayLabel = (ms, now = Date.now()) => {
  const current = new Date(now);
  const today = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
  const day = dayStart(ms);
  const offset = Math.round((day - today) / 86400000);
  return offset === 0 || offset === -1 ? dayWord(offset) : longDay(ms);
};

/**
 * A photo's time as `HH:MM`, or "" when its date is invalid.
 * @param {number} ms
 * @returns {string}
 */
export const timeLabel = (ms) => {
  const then = new Date(ms);
  if (Number.isNaN(then.getTime())) return "";
  return pad(then.getHours()) + ":" + pad(then.getMinutes());
};

/**
 * A photo's whole date, as the Info sheet writes it.
 * @param {number} ms
 * @returns {string}
 */
export const fullDate = (ms) => {
  const then = new Date(ms);
  if (Number.isNaN(then.getTime())) return "";
  return longDay(ms) + ", " + timeLabel(ms);
};

/**
 * A duration in milliseconds as `M:SS`, or `H:MM:SS` from an hour on.
 * @param {unknown} ms
 * @returns {string}
 */
export const durationLabel = (ms) => {
  const total = typeof ms === "number" && Number.isFinite(ms) && ms > 0 ? Math.round(ms / 1000) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return hours > 0 ? String(hours) + ":" + pad(minutes) + ":" + pad(seconds) : String(minutes) + ":" + pad(seconds);
};

/**
 * A file's size in megabytes with one decimal, as text.
 * @param {unknown} bytes
 * @returns {string}
 */
export const megabytes = (bytes) => (typeof bytes === "number" && Number.isFinite(bytes) ? (bytes / (1024 * 1024)).toFixed(1) : "0.0");

/**
 * A photo's pixel size as text.
 * @param {PhotoEntry} photo
 * @returns {string}
 */
export const sizeText = (photo) => String(photo.width) + " × " + String(photo.height);

/**
 * The line under the viewer's day: the camera that took the photo and its size, or just the size.
 * @param {PhotoEntry} photo
 * @returns {string}
 */
export const photoCaption = (photo) => {
  const camera = typeof photo.camera === "string" ? photo.camera : "";
  const size = sizeText(photo);
  return camera.length > 0 ? camera + " · " + size : size;
};

/**
 * Keep `value` between `low` and `high`.
 * @param {number} value
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
export const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

/**
 * Where Gallery opens one photo: its route, with the file name encoded.
 * @param {string} name
 * @returns {string}
 */
export const photoRoute = (name) => "/photo/" + encodeURIComponent(name);

/**
 * A media URL without its query (`?status`, `?convert`): where a player POSTs to open it.
 * @param {string} url
 * @returns {string}
 */
export const mediaUrlOf = (url) => {
  const at = url.indexOf("?");
  return at < 0 ? url : url.slice(0, at);
};

/**
 * The file name a `/photo/:name` route carries, decoded; the text as it is when it is not
 * well-formed.
 * @param {string} param
 * @returns {string}
 */
export const nameFromParam = (param) => {
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
};

/**
 * Split `names` into batches of at most `size`, so each `photos.thumbs` call stays within the API's
 * limit.
 * @param {string[]} names
 * @param {number} [size]
 * @returns {string[][]}
 */
export const batchNames = (names, size = THUMB_BATCH) => {
  const width = Math.max(1, Math.min(size, THUMB_BATCH));
  const batches = [];
  for (let index = 0; index < names.length; index += width) batches.push(names.slice(index, index + width));
  return batches;
};

/**
 * @typedef {{ hash: string, kind: "image" | "video" | "audio", name: string, title: string, tags: string[], width?: number, height?: number, duration?: number, size: number, added: number, url: string }} LibraryItem
 */

/** The largest page `library.list` answers. */
export const LIBRARY_PAGE = 200;

const LIBRARY_MAX_PAGES = 1000;

/** @typedef {(method: string, args?: unknown[]) => Promise<unknown>} Request */

/**
 * Whether an answer is a library item Gallery knows.
 * @param {unknown} value
 * @returns {value is LibraryItem}
 */
export const isItem = (value) => {
  if (value === null || typeof value !== "object") return false;
  const item = /** @type {Record<string, unknown>} */ (value);
  return typeof item["hash"] === "string" && typeof item["name"] === "string" && (item["kind"] === "image" || item["kind"] === "video" || item["kind"] === "audio");
};

/**
 * Every image and video in the library: each kind paged by 200 at the same time, repeated hashes
 * dropped and newest first by `added`. A first page's failure throws; a later page's failure, a
 * malformed answer or a page with nothing new ends that kind's read. Without a usable `total` the
 * pages go on until one brings nothing new.
 * @param {Request} request
 * @returns {Promise<LibraryItem[]>}
 */
export const readLibrary = async (request) => {
  /** @param {"image" | "video"} kind @returns {Promise<LibraryItem[]>} */
  const readKind = async (kind) => {
    /** @type {Map<string, LibraryItem>} */
    const found = new Map();
    for (let page = 0; page < LIBRARY_MAX_PAGES; page += 1) {
      const offset = page * LIBRARY_PAGE;
      /** @type {unknown} */
      let answer;
      try {
        answer = await request("library.list", [{ kind, offset, limit: LIBRARY_PAGE }]);
      } catch (error) {
        if (page === 0) throw error;
        break;
      }
      if (answer === null || typeof answer !== "object") break;
      const record = /** @type {{ items?: unknown, total?: unknown }} */ (answer);
      if (!Array.isArray(record.items)) break;
      let added = 0;
      for (const value of record.items) {
        if (!isItem(value) || found.has(value.hash)) continue;
        found.set(value.hash, value);
        added += 1;
      }
      if (added === 0) break;
      if (typeof record.total === "number" && offset + LIBRARY_PAGE >= record.total) break;
    }
    return [...found.values()];
  };
  const [images, videos] = await Promise.all([readKind("image"), readKind("video")]);
  /** @type {Map<string, LibraryItem>} */
  const merged = new Map();
  for (const item of [...images, ...videos]) if (!merged.has(item.hash)) merged.set(item.hash, item);
  /** @param {LibraryItem} item @returns {number} */
  const addedOf = (item) => (typeof item.added === "number" && Number.isFinite(item.added) ? item.added : 0);
  return [...merged.values()].sort((a, b) => addedOf(b) - addedOf(a));
};

/**
 * A library item as the grid draws it: its own name, title, tags, hash and address, an image
 * keeping the date and camera its Pictures row has. A sound has no place in Gallery.
 * @param {LibraryItem} item
 * @param {PhotoEntry | undefined} row
 * @returns {PhotoEntry | null}
 */
export const gridEntry = (item, row) => {
  if (item.kind !== "image" && item.kind !== "video") return null;
  return {
    id: item.name,
    name: item.name,
    kind: item.kind,
    title: item.title || item.name,
    takenAt: item.kind === "video" ? item.added : row?.takenAt ?? item.added,
    width: item.width ?? row?.width ?? 0,
    height: item.height ?? row?.height ?? 0,
    camera: row?.camera ?? "",
    bytes: item.size,
    duration: item.duration ?? 0,
    hash: item.hash,
    url: item.url ?? "",
    tags: Array.isArray(item.tags) ? item.tags : [],
    inLibrary: true,
  };
};

/**
 * The library's items (a search's matches included) as grid entries, skipping sounds.
 * @param {LibraryItem[]} items
 * @param {PhotoEntry[]} rows
 * @returns {PhotoEntry[]}
 */
export const gridEntries = (items, rows) => {
  const byName = new Map(rows.map((row) => [row.name, row]));
  const entries = [];
  for (const item of items) {
    const entry = gridEntry(item, byName.get(item.name));
    if (entry !== null) entries.push(entry);
  }
  return entries;
};

/**
 * @typedef {{ day: number, label: string, photos: PhotoEntry[] }} PhotoDay
 */

/**
 * The photos newest first, gathered into the days their headings name.
 * @param {PhotoEntry[]} photos
 * @param {number} [now]
 * @returns {PhotoDay[]}
 */
export const groupByDay = (photos, now = Date.now()) => {
  /** @type {PhotoDay[]} */
  const groups = [];
  for (const photo of photos) {
    const day = dayStart(photo.takenAt);
    let group = groups[groups.length - 1];
    if (group === undefined || group.day !== day) {
      group = { day, label: dayLabel(photo.takenAt, now), photos: [] };
      groups.push(group);
    }
    group.photos.push(photo);
  }
  return groups;
};
