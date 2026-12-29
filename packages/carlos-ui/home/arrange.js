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

/** How many apps the dock holds. */
export const DOCK_SIZE = 4;

/**
 * One change to an arrangement. Where an item goes is said by its neighbour (`before` or `after`
 * an item on a page), as a page of its own at the end (`page: "new"`), or as a place in the dock
 * (`dock`, from 0); with none of them it goes to the end of the last page. `from: "dock"` says the
 * one meant is the one in the dock, since an app may be both there and on a page.
 * @typedef {{
 *   do: "add" | "move" | "remove" | "resize",
 *   id: string,
 *   size?: TileSize,
 *   before?: string,
 *   after?: string,
 *   page?: "new",
 *   dock?: number,
 *   from?: "dock",
 * }} HomeChange
 */

const CHANGES = Object.freeze(["add", "move", "remove", "resize"]);

/**
 * Read a change that came from outside (a home package), or null when it is not one: an unknown
 * verb, an invalid id, a size nobody has, more than one place, a dock place out of range, or a
 * live tile or a folder sent to the dock.
 * @param {unknown} value
 * @returns {HomeChange | null}
 */
export const readChange = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const raw = /** @type {Record<string, unknown>} */ (value);
  if (typeof raw.do !== "string" || !CHANGES.includes(raw.do) || typeof raw.id !== "string" || !ITEM_ID.test(raw.id)) return null;
  /** @type {HomeChange} */
  const change = { do: /** @type {HomeChange["do"]} */ (raw.do), id: raw.id };
  if (raw.size !== undefined) {
    if (!isSize(raw.size)) return null;
    change.size = raw.size;
  }
  if (change.do === "resize" && change.size === undefined) return null;
  let places = 0;
  for (const side of /** @type {const} */ (["before", "after"])) {
    const other = raw[side];
    if (other === undefined) continue;
    if (typeof other !== "string" || !ITEM_ID.test(other) || other === change.id) return null;
    change[side] = other;
    places += 1;
  }
  if (raw.page !== undefined) {
    if (raw.page !== "new") return null;
    change.page = "new";
    places += 1;
  }
  if (raw.dock !== undefined) {
    if (typeof raw.dock !== "number" || !Number.isInteger(raw.dock) || raw.dock < 0 || raw.dock >= DOCK_SIZE || !APP_ID.test(change.id)) return null;
    change.dock = raw.dock;
    places += 1;
  }
  if (places > 1) return null;
  if (raw.from !== undefined) {
    if (raw.from !== "dock") return null;
    change.from = "dock";
  }
  return change;
};

/**
 * The arrangement after a change, or the same object when the change does nothing: adding what is
 * there, moving or removing what is not, a neighbour nobody has.
 * @param {Arrangement} arrangement
 * @param {HomeChange} change
 * @returns {Arrangement}
 */
export const changeArrangement = (arrangement, change) => {
  const { id } = change;
  const pages = arrangement.pages.map((page) => [...page]);
  let dock = [...arrangement.dock];
  const at = pages.findIndex((page) => page.some((item) => item.id === id));
  const index = at < 0 ? -1 : pages[at].findIndex((item) => item.id === id);
  const done = () => {
    const next = { version: /** @type {const} */ (1), pages: pages.filter((page) => page.length > 0), dock };
    return JSON.stringify(next) === JSON.stringify({ version: 1, pages: arrangement.pages.filter((page) => page.length > 0), dock: arrangement.dock }) ? arrangement : next;
  };

  if (change.do === "resize") {
    if (index < 0 || change.size === undefined) return arrangement;
    pages[at][index] = { id, size: change.size };
    return done();
  }
  if (change.do === "remove") {
    if (change.from === "dock") dock = dock.filter((entry) => entry !== id);
    else if (index >= 0) pages[at].splice(index, 1);
    return done();
  }

  const fromDock = change.from === "dock";
  if (change.do === "move" && (fromDock ? !dock.includes(id) : index < 0)) return arrangement;
  if (change.do === "add" && (change.dock === undefined ? index >= 0 : dock.includes(id))) return arrangement;

  if (change.dock !== undefined) {
    const had = dock.indexOf(id);
    if (had >= 0) dock.splice(had, 1);
    /** @type {string | null} */
    let out = null;
    if (dock.length >= DOCK_SIZE) out = dock.splice(change.dock, 1)[0];
    dock.splice(Math.min(change.dock, dock.length), 0, id);
    // The app that gave its place up takes the one the other left, so nothing disappears.
    if (change.do === "move" && !fromDock && index >= 0) {
      const known = out === null || pages.some((page) => page.some((item) => item.id === out));
      pages[at].splice(index, 1, ...(known || out === null ? [] : [{ id: out }]));
    } else if (out !== null && !pages.some((page) => page.some((item) => item.id === out))) (pages.at(-1) ?? pages[pages.push([]) - 1]).push({ id: out });
    return done();
  }

  /** @type {HomeItem} */
  const item = index >= 0 ? pages[at][index] : { id };
  if (change.size !== undefined && change.do === "add") item.size = change.size;
  const neighbour = change.before ?? change.after;
  if (neighbour !== undefined && !pages.some((page) => page.some((other) => other.id === neighbour))) return arrangement;
  if (index >= 0) pages[at].splice(index, 1);
  if (fromDock) dock = dock.filter((entry) => entry !== id);
  if (neighbour !== undefined) {
    const page = /** @type {HomeItem[]} */ (pages.find((candidate) => candidate.some((other) => other.id === neighbour)));
    page.splice(page.findIndex((other) => other.id === neighbour) + (change.before === undefined ? 1 : 0), 0, item);
  } else if (change.page === "new") pages.push([item]);
  else (pages.at(-1) ?? pages[pages.push([]) - 1]).push(item);
  return done();
};

/**
 * The pages after a change, with what no longer fits its page moved to the front of the next one,
 * so a tile put on a full page pushes the last ones on, as a book's lines do.
 * @template T
 * @param {readonly T[][]} pages
 * @param {(items: T[]) => boolean} fits
 * @returns {T[][]}
 */
export const settlePages = (pages, fits) => {
  /** @type {T[][]} */
  const out = [];
  /** @type {T[]} */
  let carried = [];
  for (let at = 0; at < pages.length || carried.length > 0; at += 1) {
    const page = [...carried, ...(pages[at] ?? [])];
    carried = [];
    while (page.length > 1 && !fits(page)) carried.unshift(/** @type {T} */ (page.pop()));
    if (page.length > 0) out.push(page);
  }
  return out;
};

/**
 * The size after this one among those an item may take, back to the first after the last.
 * @param {readonly TileSize[]} sizes
 * @param {TileSize} size
 * @returns {TileSize}
 */
export const nextSize = (sizes, size) => sizes[(sizes.indexOf(size) + 1) % sizes.length] ?? size;
