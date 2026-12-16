/**
 * @file The browser's library: the pages visited, bookmarks and pages saved to read later, kept in
 * the device store's `visit` and `bookmark` models and followed with `liveRows`. Opening a page
 * adds a visit that is trimmed to ninety days and five thousand rows; bookmarking and saving for
 * later edit or add one bookmark row; searching, grouping and clearing use `lib/library.js`.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed } from "@lightstart/light/signals";
import { hostOf } from "../lib/browser.js";
import { isWebUrl, searchRows, sortNewest, trimVisits, visitsToClear } from "../lib/library.js";
import bookmark from "../models/bookmark.js";
import visit from "../models/visit.js";

/** @import { BookmarkRow } from "../models/bookmark.js" */
/** @import { VisitRow } from "../models/visit.js" */

/** @typedef {{ url: string, title: string, pageTitle?: string, private?: boolean }} VisitTab */

/** @param {string} host @returns {string} */
const bareHost = (host) => host.replace(/^www\./, "");

/** @param {string} url @returns {string} */
const hostOfUrl = (url) => bareHost(hostOf(url));

class Library extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<VisitRow>} */
  visitRows = /** @type {import("@lightstart/light/model/binder").LiveRows<VisitRow>} */ (/** @type {unknown} */ (liveRows(this, visit, () => ({}))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<BookmarkRow>} */
  bookmarkRows = /** @type {import("@lightstart/light/model/binder").LiveRows<BookmarkRow>} */ (/** @type {unknown} */ (liveRows(this, bookmark, () => ({}))));

  /** Every visit, newest first. @type {import("@lightstart/light/signals").Computed<VisitRow[]>} */
  visits = computed(() => sortNewest(this.visitRows.value));
  /** The person's bookmarked sites, newest first, without the read later pages. @type {import("@lightstart/light/signals").Computed<BookmarkRow[]>} */
  bookmarks = computed(() => sortNewest(this.bookmarkRows.value.filter((row) => !row.readLater)));
  /** The pages saved to read later, newest first. @type {import("@lightstart/light/signals").Computed<BookmarkRow[]>} */
  readLater = computed(() => sortNewest(this.bookmarkRows.value.filter((row) => row.readLater)));

  constructor() {
    super("library");
  }

  connected() {
    void this._trimVisits().catch(() => {});
    return null;
  }

  /**
   * Notes that a tab loaded a web page, unless it is a private tab.
   * @param {VisitTab} tab
   * @param {string} url
   * @returns {Promise<void>}
   */
  async recordVisit(tab, url) {
    if (tab.private === true || !isWebUrl(url)) return;
    const host = hostOfUrl(url);
    const title = String(tab.pageTitle ?? tab.title ?? "").trim() || host;
    try {
      await visit.add({ url, title, host, at: Date.now() });
      await this._trimVisits();
    } catch {}
  }

  /**
   * Gives a page's latest visit its title once the page reports one.
   * @param {string} url
   * @param {string} title
   * @returns {Promise<void>}
   */
  async titled(url, title) {
    const clean = String(title ?? "").trim();
    if (!isWebUrl(url) || clean.length === 0) return;
    try {
      const rows = /** @type {VisitRow[]} */ (await visit.getAll({ where: { url } }));
      const latest = sortNewest(rows)[0];
      if (latest !== undefined && latest.title !== clean) await visit.edit(latest.id, { title: clean });
    } catch {}
  }

  /** @returns {Promise<void>} */
  async _trimVisits() {
    const rows = /** @type {VisitRow[]} */ (await visit.getAll({}));
    for (const row of trimVisits(rows, Date.now())) await visit.remove(row.id);
  }

  /**
   * The bookmark row for an address, or null.
   * @param {string} url
   * @returns {Promise<BookmarkRow | null>}
   */
  async _bookmarkFor(url) {
    const rows = /** @type {BookmarkRow[]} */ (await bookmark.getAll({ where: { url } }));
    return rows[0] ?? null;
  }

  /**
   * Whether an address is already one of the person's bookmarked sites.
   * @param {string} url
   * @returns {BookmarkRow | null}
   */
  findBookmark(url) {
    return this.bookmarks.value.find((row) => row.url === url) ?? null;
  }

  /**
   * Saves a tab as one of the person's sites.
   * @param {VisitTab | null} tab
   * @returns {Promise<void>}
   */
  async addBookmark(tab) {
    const url = tab === null ? "" : tab.url;
    if (tab === null || !isWebUrl(url)) return;
    const host = hostOfUrl(url);
    const title = String(tab.pageTitle ?? tab.title ?? "").trim() || host;
    const row = await this._bookmarkFor(url);
    try {
      if (row !== null) await bookmark.edit(row.id, { title, host, readLater: false, read: false, at: Date.now() });
      else await bookmark.add({ url, title, host, at: Date.now(), readLater: false, read: false });
    } catch {}
  }

  /**
   * Saves a tab to read later.
   * @param {VisitTab | null} tab
   * @returns {Promise<void>}
   */
  async addReadLater(tab) {
    const url = tab === null ? "" : tab.url;
    if (tab === null || !isWebUrl(url)) return;
    const host = hostOfUrl(url);
    const title = String(tab.pageTitle ?? tab.title ?? "").trim() || host;
    const row = await this._bookmarkFor(url);
    try {
      if (row !== null) await bookmark.edit(row.id, { title, host, readLater: true, read: false, at: Date.now() });
      else await bookmark.add({ url, title, host, at: Date.now(), readLater: true, read: false });
    } catch {}
  }

  /**
   * Removes a bookmark or read later row.
   * @param {string} id
   * @returns {Promise<void>}
   */
  async remove(id) {
    try {
      await bookmark.remove(id);
    } catch {}
  }

  /**
   * Marks a read later row as read.
   * @param {string} id
   * @returns {Promise<void>}
   */
  async markRead(id) {
    try {
      await bookmark.edit(id, { read: true });
    } catch {}
  }

  /**
   * Finds rows in the history, bookmarks and read later lists whose title, host or address holds
   * the words typed.
   * @param {string} text
   * @returns {{ visits: VisitRow[], bookmarks: BookmarkRow[], readLater: BookmarkRow[] }}
   */
  search(text) {
    return {
      visits: searchRows(this.visits.value, text),
      bookmarks: searchRows(this.bookmarks.value, text),
      readLater: searchRows(this.readLater.value, text),
    };
  }

  /**
   * Clears the visits from a moment to now, or all of them when it is zero.
   * @param {number} sinceMs
   * @returns {Promise<void>}
   */
  async clearHistory(sinceMs) {
    try {
      const rows = /** @type {VisitRow[]} */ (await visit.getAll({}));
      for (const row of visitsToClear(rows, sinceMs)) await visit.remove(row.id);
    } catch {}
  }
}

export default new Library();
