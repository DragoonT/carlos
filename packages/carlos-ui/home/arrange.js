/**
 * @file The rules of the homes' one arrangement (docs/homes.md): the sizes a tile may take, reading
 * a saved arrangement back clean, and cutting pages the screen can show. Pure: no DOM and nothing
 * from the shell.
 */

/** @typedef {"small" | "wide" | "large" | "full" | "strip"} TileSize */
/** @typedef {{ id: string, size?: TileSize }} HomeItem */
/** @typedef {{ version: 1, pages: HomeItem[][], dock: string[] }} Arrangement */

/** Each tile size in columns of the four-column grid and steps of the half-unit grid. */
export const SIZES = Object.freeze({
  small: Object.freeze({ cols: 1, steps: 2 }),
  wide: Object.freeze({ cols: 2, steps: 2 }),
  large: Object.freeze({ cols: 2, steps: 4 }),
  full: Object.freeze({ cols: 4, steps: 4 }),
  strip: Object.freeze({ cols: 4, steps: 1 }),
});

const ITEM_ID = /^(?:tile:|folder:)?[a-z0-9-]{1,40}$/;
const APP_ID = /^[a-z0-9-]{1,40}$/;

/**
 * @param {unknown} value
 * @returns {value is TileSize}
 */
const isSize = (value) => typeof value === "string" && Object.hasOwn(SIZES, value);

/**
 * Read a saved arrangement, or null when it is not one: an object with version 1 and an array of
 * pages. Items with an invalid id are dropped, duplicates across all pages keep the first, an
 * unknown size is dropped but its item stays, and empty pages are dropped. The dock keeps at most
 * four distinct plain app ids.
 * @param {unknown} value
 * @returns {Arrangement | null}
 */
export const readArrangement = (value) => {
  try {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const record = /** @type {Record<string, unknown>} */ (value);
    if (record.version !== 1 || !Array.isArray(record.pages)) return null;
    /** @type {Set<string>} */
    const seen = new Set();
    /** @type {HomeItem[][]} */
    const pages = [];
    for (const page of record.pages) {
      if (!Array.isArray(page)) continue;
      /** @type {HomeItem[]} */
      const items = [];
      for (const raw of page) {
        if (typeof raw !== "object" || raw === null || Array.isArray(raw)) continue;
        const item = /** @type {Record<string, unknown>} */ (raw);
        const id = item.id;
        if (typeof id !== "string" || !ITEM_ID.test(id) || seen.has(id)) continue;
        seen.add(id);
        /** @type {HomeItem} */
        const clean = { id };
        const size = item.size;
        if (isSize(size)) clean.size = size;
        items.push(clean);
      }
      if (items.length > 0) pages.push(items);
    }
    /** @type {string[]} */
    const dock = [];
    /** @type {Set<string>} */
    const dockSeen = new Set();
    if (Array.isArray(record.dock)) {
      for (const raw of record.dock) {
        if (dock.length >= 4) break;
        if (typeof raw !== "string" || !APP_ID.test(raw) || dockSeen.has(raw)) continue;
        dockSeen.add(raw);
        dock.push(raw);
      }
    }
    return { version: 1, pages, dock };
  } catch {
    return null;
  }
};

/**
 * Cut each page, in order, into as many pages as it takes so `fits` holds for each one. An item
 * that does not fit even alone gets a page of its own. Nothing is dropped; empty pages are dropped
 * and the result always has at least one page.
 * @template T
 * @param {readonly T[][]} pages
 * @param {(items: T[]) => boolean} fits
 * @returns {T[][]}
 */
export const pourPages = (pages, fits) => {
  /** @type {T[][]} */
  const out = [];
  for (const page of pages) {
    if (page.length === 0) continue;
    /** @type {T[]} */
    let current = [];
    for (const item of page) {
      const next = [...current, item];
      if (fits(next)) {
        current = next;
        continue;
      }
      if (current.length > 0) out.push(current);
      if (fits([item])) current = [item];
      else {
        out.push([item]);
        current = [];
      }
    }
    if (current.length > 0) out.push(current);
  }
  return out.length > 0 ? out : [[]];
};
