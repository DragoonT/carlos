/**
 * @file The library's pure parts: telling a web page apart, grouping history by local day,
 * trimming the visit log to ninety days and five thousand rows, what a search matches and what a
 * clear removes. Nothing here touches a controller or the page.
 */

/** How long a visit is kept. */
export const VISIT_TTL_MS = 90 * 24 * 60 * 60 * 1000;

/** The most visits the log holds. */
export const MAX_VISITS = 5000;

/** @typedef {{ id?: string, url: string, title: string, host: string, at: number }} VisitLike */
/** @typedef {{ id?: string, url: string, title: string, host: string, at: number, readLater: boolean, read: boolean }} BookmarkLike */
/** @typedef {{ key: string, kind: "today" | "yesterday" | "date", at: number, rows: VisitLike[] }} DayGroup */

/** @param {number} value @returns {string} */
const pad = (value) => String(value).padStart(2, "0");

/**
 * A local date as "YYYY-MM-DD".
 * @param {number} now
 * @returns {string}
 */
export const dayKey = (now) => {
  const date = new Date(now);
  return String(date.getFullYear()) + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
};

/**
 * Whether an address is a page the browser loaded from the web.
 * @param {string} url
 * @returns {boolean}
 */
export const isWebUrl = (url) => typeof url === "string" && /^https?:\/\//i.test(url);

/**
 * Rows newest first, with the id breaking ties.
 * @template {{ id?: string, at: number }} T
 * @param {readonly T[]} rows
 * @returns {T[]}
 */
export const sortNewest = (rows) =>
  [...rows].sort((left, right) => right.at - left.at || String(right.id ?? "").localeCompare(String(left.id ?? "")));

/**
 * The rows a visit write removes: the expired ones and the oldest over the row limit.
 * @template {{ at: number }} T
 * @param {readonly T[]} rows
 * @param {number} now
 * @param {number} [limit]
 * @returns {T[]}
 */
export const trimVisits = (rows, now, limit = MAX_VISITS) => {
  const cutoff = now - VISIT_TTL_MS;
  const fresh = sortNewest(rows.filter((row) => row.at >= cutoff));
  const keep = new Set(fresh.slice(0, limit));
  return rows.filter((row) => !keep.has(row));
};

/**
 * The history rows a clear removes, from a moment to now, or all of them when it is zero.
 * @template {{ at: number }} T
 * @param {readonly T[]} rows
 * @param {number} sinceMs
 * @returns {T[]}
 */
export const visitsToClear = (rows, sinceMs) =>
  sinceMs <= 0 ? [...rows] : rows.filter((row) => row.at >= sinceMs);

/**
 * History rows grouped by local day, newest day first, with Today and Yesterday named.
 * @param {readonly VisitLike[]} rows
 * @param {number} now
 * @returns {DayGroup[]}
 */
export const groupByDay = (rows, now) => {
  const today = dayKey(now);
  const yesterdayDate = new Date(now);
  yesterdayDate.setHours(0, 0, 0, 0);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = dayKey(yesterdayDate.getTime());
  /** @type {Map<string, DayGroup>} */
  const groups = new Map();
  for (const row of sortNewest(rows)) {
    const key = dayKey(row.at);
    let group = groups.get(key);
    if (group === undefined) {
      const kind = key === today ? "today" : key === yesterday ? "yesterday" : "date";
      group = { key, kind, at: row.at, rows: [] };
      groups.set(key, group);
    }
    group.rows.push(row);
  }
  return [...groups.values()];
};

/**
 * The rows whose title, host or address holds the words typed, in their order; all rows for empty
 * words.
 * @template {{ url: string, title: string, host: string }} T
 * @param {readonly T[]} rows
 * @param {string} text
 * @returns {T[]}
 */
export const searchRows = (rows, text) => {
  const needle = String(text ?? "").trim().toLowerCase();
  if (needle.length === 0) return [...rows];
  return rows.filter((row) =>
    [row.title, row.host, row.url].some((value) => String(value ?? "").toLowerCase().includes(needle)),
  );
};
