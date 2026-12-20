/**
 * @file The Browser's saved tabs as pure data: a runtime tab as the `tab` model's row, the rows
 * back as tabs (sorted, with the active one picked, private and non-web rows dropped), and what
 * changed between two lists of rows so the controller writes only the differences.
 */

/** @import { BrowserTab } from "../controllers/browser.js" */

import { WEB_PARTITION, clampZoom } from "./browser.js";

/**
 * A tab row without its write time, as the helpers compare and build them.
 * @typedef {{
 *   id: string,
 *   order: number,
 *   active: boolean,
 *   url: string,
 *   title: string,
 *   pageTitle: string,
 *   iconUrl: string,
 *   zoom: number,
 *   history: string[],
 *   historyAt: number,
 * }} TabSnapshot
 */

/**
 * A tab row as the model keeps it.
 * @typedef {TabSnapshot & { updatedAt: number }} TabRecord
 */

/** @param {unknown} value @param {number} fallback @returns {number} */
const numberOr = (value, fallback) => (typeof value === "number" && Number.isFinite(value) ? value : fallback);

/** @param {unknown} value @returns {string} */
const stringOr = (value) => (typeof value === "string" ? value : "");

/** @param {unknown} value @returns {string[]} */
const historyOf = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === "string") : []);

/**
 * Whether a saved address is one the Browser opens again: a web page or the blank page.
 * @param {string} url
 * @returns {boolean}
 */
export const isRestorableUrl = (url) => url === "about:blank" || /^https?:\/\//i.test(url);

/**
 * A row as its saved fields, without its write time and with the types the model expects.
 * @param {Record<string, unknown>} row
 * @returns {TabSnapshot}
 */
export const rowSnapshot = (row) => ({
  id: String(row["id"] ?? ""),
  order: numberOr(row["order"], 0),
  active: row["active"] === true,
  url: stringOr(row["url"]),
  title: stringOr(row["title"]),
  pageTitle: stringOr(row["pageTitle"]),
  iconUrl: stringOr(row["iconUrl"]),
  zoom: clampZoom(numberOr(row["zoom"], 1)),
  history: historyOf(row["history"]),
  historyAt: numberOr(row["historyAt"], -1),
});

/**
 * A runtime tab as the row the model keeps; the runtime fields (token, loading, attached, blocked
 * and the partition) are not part of it.
 * @param {BrowserTab} tab
 * @param {{ id: string, order: number, active: boolean, now: number }} place
 * @returns {TabRecord}
 */
export const tabToRow = (tab, place) => ({
  id: place.id,
  order: place.order,
  active: place.active,
  url: stringOr(tab.url),
  title: stringOr(tab.title),
  pageTitle: stringOr(tab.pageTitle),
  iconUrl: stringOr(tab.iconUrl),
  zoom: clampZoom(tab.zoom),
  history: historyOf(tab.history),
  historyAt: numberOr(tab.historyAt, -1),
  updatedAt: place.now,
});

/**
 * The rows a restore rebuilds, sorted by their order, the active row picked (else the first), a
 * private row dropped defensively and a row whose address is neither http(s) nor about:blank left out.
 * @param {readonly Record<string, unknown>[]} rows
 * @returns {{ tabs: TabSnapshot[], activeId: string }}
 */
export const rowsToTabs = (rows) => {
  /** @type {TabSnapshot[]} */
  const kept = [];
  for (const row of rows) {
    if (row === null || typeof row !== "object") continue;
    if (row["private"] === true) continue;
    const partition = row["partition"];
    if (typeof partition === "string" && partition.length > 0 && partition !== WEB_PARTITION) continue;
    const snapshot = rowSnapshot(row);
    if (snapshot.id.length === 0 || !isRestorableUrl(snapshot.url)) continue;
    const historyAt = snapshot.history.length === 0 ? -1 : Math.min(snapshot.history.length - 1, Math.max(-1, snapshot.historyAt));
    kept.push({ ...snapshot, historyAt });
  }
  kept.sort((left, right) => left.order - right.order || left.id.localeCompare(right.id));
  const active = kept.find((row) => row.active) ?? kept[0];
  return {
    tabs: kept.map((row) => ({ ...row, active: active !== undefined && row.id === active.id })),
    activeId: active?.id ?? "",
  };
};

/**
 * What changed between two lists of tab rows: rows to add, rows to edit and ids to remove. The write
 * time alone does not count as a change, and a reorder changes each moved row's order.
 * @template {Record<string, unknown>} T
 * @param {readonly T[]} before
 * @param {readonly T[]} after
 * @returns {{ added: T[], edited: T[], removed: string[] }}
 */
export const tabChanges = (before, after) => {
  /** @type {Map<string, string>} */
  const beforeById = new Map();
  for (const row of before) {
    const snapshot = rowSnapshot(row);
    beforeById.set(snapshot.id, JSON.stringify(snapshot));
  }
  /** @type {T[]} */
  const added = [];
  /** @type {T[]} */
  const edited = [];
  const seen = new Set();
  for (const row of after) {
    const snapshot = rowSnapshot(row);
    seen.add(snapshot.id);
    const old = beforeById.get(snapshot.id);
    if (old === undefined) added.push(row);
    else if (old !== JSON.stringify(snapshot)) edited.push(row);
  }
  const removed = [...beforeById.keys()].filter((id) => !seen.has(id));
  return { added, edited, removed };
};
