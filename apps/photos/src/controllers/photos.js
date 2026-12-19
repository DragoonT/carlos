/**
 * @file Photos: the pictures as the `photo` model's rows, and, where carlOS serves the media
 * library (level 6), a view over it: the images and videos it holds, a search over titles, tags and
 * transcripts, and an item's title and tags. The grid still draws Photos' own cells and the viewer
 * still opens a photo's route; a level 5 carlOS keeps today's app, with no search, tags or videos.
 * `photos.scan` keeps the rows in step with Pictures; `photos.thumbs`, `photos.view` and
 * `photos.delete` are the app's other calls, and `library.scan`, `library.list`, `library.get`,
 * `library.search`, `library.thumbs` and `library.update` are the library's.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { whenCarlos } from "@carlos/host";
import photo from "../models/photo.js";
import { batchNames, gridEntries, mediaUrlOf, picturePath, posterMap, THUMB_BATCH } from "../lib/photos.js";

/** @import { PhotoEntry } from "../lib/photos.js" */
/** @typedef {{ request: (method: string, args?: unknown) => Promise<unknown>, ready: Promise<unknown>, can: (name: string) => boolean, on: (name: string, fn: (value: unknown) => void) => () => void }} Carlos */
/** @typedef {{ hash: string, kind: "image" | "video" | "audio", name: string, title: string, tags: string[], width?: number, height?: number, duration?: number, size: number, added: number, url: string }} LibraryItem */
/** @typedef {PhotoEntry & { kind: "image" | "video", title: string, duration: number, hash: string, url: string, tags: string[], inLibrary: boolean }} GridEntry */

/** Whether this item is one Photos draws. @param {unknown} value @returns {value is LibraryItem} */
const isItem = (value) => {
  if (value === null || typeof value !== "object") return false;
  const item = /** @type {Record<string, unknown>} */ (value);
  return typeof item["hash"] === "string" && typeof item["name"] === "string" && (item["kind"] === "image" || item["kind"] === "video" || item["kind"] === "audio");
};

class Photos extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<PhotoEntry>} */
  rows = /** @type {import("@lightstart/light/model/binder").LiveRows<PhotoEntry>} */ (/** @type {unknown} */ (liveRows(this, photo, () => ({ order: [{ field: "takenAt", direction: "desc" }, { field: "name", direction: "asc" }] }))));
  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  thumbs = signal(/** @type {Map<string, string>} */ (new Map()));
  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  posters = signal(/** @type {Map<string, string>} */ (new Map()));
  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  views = signal(/** @type {Map<string, string>} */ (new Map()));
  /** @type {import("@lightstart/light/signals").Signal<LibraryItem[]>} */
  libraryItems = signal(/** @type {LibraryItem[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<LibraryItem[] | null>} */
  searchResults = signal(/** @type {LibraryItem[] | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  query = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  libraryMode = signal(false);
  /** The player each video's media route reported: "page" or "native", by name. @type {import("@lightstart/light/signals").Signal<Map<string, "page" | "native">>} */
  videoPlayers = signal(/** @type {Map<string, "page" | "native">} */ (new Map()));
  /** The native player's answer for a video opened in it: "opening", "playing" or "missing", by name. @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  nativePlayers = signal(/** @type {Map<string, string>} */ (new Map()));
  ready = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);
  /** The grid's entries: the rows at level 5, the library's images and videos (or its matches) at level 6. */
  entries = computed(() => this._entries());

  /** @type {Carlos | null} */
  _carlos = null;
  /** @type {string[]} */
  _thumbQueue = [];
  /** @type {Set<string>} */
  _queuedThumbs = new Set();
  /** @type {Set<string>} */
  _loadingThumbs = new Set();
  /** @type {string[]} */
  _posterQueue = [];
  /** @type {Set<string>} */
  _queuedPosters = new Set();
  /** @type {Set<string>} */
  _loadingPosters = new Set();
  /** @type {Map<string, Promise<string>>} */
  _viewPromises = new Map();
  /** @type {ReturnType<typeof setTimeout> | null} */
  _flushTimer = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _posterTimer = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _searchTimer = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _changedTimer = null;
  /** The last video the viewer asked to open, so a status answer after leaving does nothing. */
  _videoRequest = 0;


  constructor() {
    super("photos");
  }

  connected() {
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    this.$own(() => {
      if (this._flushTimer !== null) clearTimeout(this._flushTimer);
      this._flushTimer = null;
      if (this._posterTimer !== null) clearTimeout(this._posterTimer);
      this._posterTimer = null;
      if (this._searchTimer !== null) clearTimeout(this._searchTimer);
      this._searchTimer = null;
      if (this._changedTimer !== null) clearTimeout(this._changedTimer);
      this._changedTimer = null;
    });
    return (async () => {
      const carlos = await this.host();
      if (carlos !== null)
        try {
          await carlos.ready;
        } catch {}
      if (carlos !== null) this.libraryMode.value = this._libraryServed(carlos);
      // The library tells when it changes, a new video's duration found in the background too:
      // the list is read again, once for a burst.
      if (carlos !== null) this.$own(carlos.on("library.changed", () => this._libraryChanged()));
      await this.refresh();
      this.ready.value = true;
    })();
  }

  /**
   * Whether the library is there to read: at level 6 a system app holds `library:all`, and the
   * stand-in answers it in a tab. A level 5 carlOS has neither, so Photos stays as it was.
   * @param {Carlos} carlos
   * @returns {boolean}
   */
  _libraryServed(carlos) {
    const dev = typeof globalThis !== "undefined" && Reflect.get(globalThis, "__dev") !== undefined;
    return dev || carlos.can("library:all");
  }

  _libraryChanged() {
    if (!this.libraryMode.value) return;
    if (this._changedTimer !== null) clearTimeout(this._changedTimer);
    this._changedTimer = setTimeout(() => {
      this._changedTimer = null;
      void this._readLibrary();
    }, 500);
  }

  /** The library's items, read again without a scan. */
  async _readLibrary() {
    const carlos = await this.host();
    if (carlos === null) return;
    try {
      const answer = await carlos.request("library.list", [{ limit: 200 }]);
      const record = answer !== null && typeof answer === "object" ? /** @type {{ items?: unknown }} */ (answer) : {};
      if (Array.isArray(record.items)) this.libraryItems.value = record.items.filter(isItem);
    } catch {}
  }

  async refresh() {
    const carlos = await this.host();
    if (carlos !== null) {
      if (this.libraryMode.value) {
        try {
          await carlos.request("photos.scan", []);
        } catch {}
        try {
          await carlos.request("library.scan", []);
        } catch {}
        try {
          const answer = await carlos.request("library.list", [{ limit: 200 }]);
          const record = answer !== null && typeof answer === "object" ? /** @type {{ items?: unknown }} */ (answer) : {};
          const items = Array.isArray(record.items) ? record.items.filter(isItem) : [];
          this.libraryItems.value = items;
        } catch {
          // A carlOS that does not answer the library after all: today's Photos.
          this.libraryMode.value = false;
        }
      } else
        try {
          await carlos.request("photos.scan", []);
        } catch {}
    }
    await this.rows.refresh();
  }

  /**
   * The library item whose hash `hash` names, in the grid's current items.
   * @param {string} hash
   * @returns {LibraryItem | null}
   */
  itemForHash(hash) {
    const source = this.searchResults.value ?? this.libraryItems.value;
    return source.find((item) => item.hash === hash) ?? null;
  }

  /**
   * The library's one item for a file under the home, asked by its path.
   * @param {string} path
   * @returns {Promise<LibraryItem | null>}
   */
  async itemForPath(path) {
    if (path.length === 0) return null;
    const carlos = await this.host();
    if (carlos === null) return null;
    try {
      const answer = await carlos.request("library.get", [{ path }]);
      return isItem(answer) ? answer : null;
    } catch {
      return null;
    }
  }

  /**
   * The library's item for a photo's file name, asked by its path under Pictures.
   * @param {string} name
   * @returns {Promise<LibraryItem | null>}
   */
  itemForName(name) {
    return this.itemForPath(picturePath(name));
  }

  /** Search the library over titles, tags and transcripts after a short pause in typing. @param {string} value */
  setQuery(value) {
    this.query.value = value;
    if (this._searchTimer !== null) clearTimeout(this._searchTimer);
    this._searchTimer = null;
    const text = value.trim();
    if (text.length === 0 || !this.libraryMode.value) {
      this.searchResults.value = null;
      return;
    }
    this._searchTimer = setTimeout(() => {
      this._searchTimer = null;
      void this._search(text);
    }, 180);
  }

  /** @param {string} text */
  async _search(text) {
    const carlos = await this.host();
    if (carlos === null) return;
    try {
      const answer = await carlos.request("library.search", [{ query: text, limit: 200 }]);
      if (this.query.value.trim() !== text) return;
      this.searchResults.value = Array.isArray(answer) ? answer.filter(isItem) : [];
    } catch {
      if (this.query.value.trim() === text) this.searchResults.value = [];
    }
  }

  /**
   * Set a library item's title or tags, answering the item after the edit.
   * @param {string} hash
   * @param {{ title?: string, tags?: string[] }} fields
   */
  async updateItem(hash, fields) {
    const carlos = await this.host();
    if (carlos === null) throw new Error("no carlOS");
    const answer = await carlos.request("library.update", [{ hash, ...fields }]);
    if (isItem(answer)) this._replaceItem(answer);
    return answer;
  }

  /** @param {LibraryItem} item */
  _replaceItem(item) {
    /** @param {LibraryItem[] | null} list @returns {LibraryItem[] | null} */
    const swap = (list) => (list === null ? null : list.map((entry) => (entry.hash === item.hash ? { ...entry, ...item } : entry)));
    this.libraryItems.value = swap(this.libraryItems.value) ?? [];
    if (this.searchResults.value !== null) this.searchResults.value = swap(this.searchResults.value);
  }

  /**
   * The grid's entries for the current mode: the photo rows as they are, or the library's images
   * and videos (the search's matches when it has some), the images keeping their row's date.
   * @returns {PhotoEntry[]}
   */
  _entries() {
    if (!this.libraryMode.value)
      return this.rows.value.map((row) => ({
        ...row,
        kind: "image",
        title: row.name,
        duration: 0,
        hash: "",
        url: "",
        tags: [],
        inLibrary: false,
      }));
    return gridEntries(this.searchResults.value ?? this.libraryItems.value, this.rows.value);
  }

  /**
   * The entry the grid draws for `name`, or null while the entries load or when it is not here.
   * @param {string} name
   * @returns {PhotoEntry | null}
   */
  entryFor(name) {
    return this.entries.value.find((entry) => entry.name === name) ?? this.rowFor(name);
  }

  /**
   * carlOS's client, once it is on the page.
   * @returns {Promise<Carlos | null>}
   */
  async host() {
    if (this._carlos !== null) return this._carlos;
    const carlos = await whenCarlos();
    this._carlos = carlos === null ? null : /** @type {Carlos} */ (/** @type {unknown} */ (carlos));
    return this._carlos;
  }

  /**
   * The row of the photo named `name`, or null while the rows load or when it is not here.
   * @param {string} name
   * @returns {PhotoEntry | null}
   */
  rowFor(name) {
    return this.rows.value.find((row) => row.name === name) ?? null;
  }

  /**
   * The index of `name` in the grid, or -1.
   * @param {string} name
   * @returns {number}
   */
  indexOf(name) {
    return this.entries.value.findIndex((entry) => entry.name === name);
  }

  /**
   * The name after `name`, or null at the end.
   * @param {string} name
   * @returns {string | null}
   */
  nextName(name) {
    const at = this.indexOf(name);
    return at >= 0 ? this.entries.value[at + 1]?.name ?? null : null;
  }

  /**
   * The name before `name`, or null at the start.
   * @param {string} name
   * @returns {string | null}
   */
  previousName(name) {
    const at = this.indexOf(name);
    return at > 0 ? this.entries.value[at - 1]?.name ?? null : null;
  }

  /**
   * The picture to draw for `name`: a library item's own address, else its full view, else its
   * thumbnail, else "".
   * @param {string} name
   * @returns {string}
   */
  sourceFor(name) {
    const entry = this.entryFor(name);
    if (entry !== null && "url" in entry && entry.kind === "image" && typeof entry.url === "string" && entry.url.length > 0)
      return entry.url;
    return this.views.value.get(name) ?? this.thumbs.value.get(name) ?? "";
  }

  /**
   * Ask carlOS's media route which player a video opens in (`?status`'s `player`), kept by name;
   * anything else is the page's own player.
   * @param {string} name
   * @returns {Promise<"page" | "native">}
   */
  async videoPlayerFor(name) {
    const known = this.videoPlayers.value.get(name);
    if (known !== undefined) return known;
    const entry = this.entryFor(name);
    const url = entry !== null && typeof entry.url === "string" ? entry.url : "";
    let player = /** @type {"page" | "native"} */ ("page");
    if (url.length > 0 && typeof fetch === "function") {
      try {
        const answer = await fetch(url + (url.includes("?") ? "&" : "?") + "status", { cache: "no-store" });
        const body = /** @type {unknown} */ (await answer.json());
        if (body !== null && typeof body === "object" && /** @type {Record<string, unknown>} */ (body).player === "native") player = "native";
      } catch {
        // A data URL or something that is not carlOS's route: the page plays it.
      }
    }
    const next = new Map(this.videoPlayers.value);
    next.set(name, player);
    this.videoPlayers.value = next;
    return player;
  }

  /**
   * @param {string} name
   * @param {string} state
   */
  _setNativePlayer(name, state) {
    const next = new Map(this.nativePlayers.value);
    next.set(name, state);
    this.nativePlayers.value = next;
  }

  /**
   * The viewer opened a video: ask how it plays and, when carlOS's setting chose the native
   * player, ask its media route to open the original (a POST to its media URL, no query).
   * @param {string} name
   * @returns {Promise<void>}
   */
  async openVideo(name) {
    const request = ++this._videoRequest;
    const entry = this.entryFor(name);
    if (entry === null || entry.kind !== "video") return;
    // Asked afresh at every opening: the person may have changed Settings › Videos › Player since,
    // and a remembered answer kept a video in the old player.
    if (this.videoPlayers.value.has(name)) {
      const forgot = new Map(this.videoPlayers.value);
      forgot.delete(name);
      this.videoPlayers.value = forgot;
    }
    const player = await this.videoPlayerFor(name);
    if (request !== this._videoRequest || player !== "native") return;
    this._setNativePlayer(name, "opening");
    const url = mediaUrlOf(typeof entry.url === "string" ? entry.url : "");
    if (url.length === 0 || typeof fetch !== "function") {
      this._setNativePlayer(name, "missing");
      return;
    }
    try {
      const answer = await fetch(url, { method: "POST", headers: { "x-carlos-player": "open" }, cache: "no-store" });
      const body = /** @type {unknown} */ (await answer.json());
      const mode = body !== null && typeof body === "object" ? /** @type {Record<string, unknown>} */ (body).mode : "";
      if (request !== this._videoRequest) return;
      this._setNativePlayer(name, mode === "missing" ? "missing" : "playing");
    } catch {
      if (request !== this._videoRequest) return;
      this._setNativePlayer(name, "missing");
    }
  }

  /**
   * Load the full view of `name` and its neighbours.
   * @param {string} name
   */
  open(name) {
    void this.viewFor(name);
    const at = this.indexOf(name);
    for (const near of [at - 1, at + 1]) {
      const entry = this.entries.value[near];
      if (entry !== undefined) void this.viewFor(entry.name);
    }
  }

  /**
   * A photo's full view at screen size, kept by name.
   * @param {string} name
   * @returns {Promise<string>}
   */
  viewFor(name) {
    if (name.length === 0) return Promise.resolve("");
    const entry = this.entryFor(name);
    if (entry !== null && "url" in entry && typeof entry.url === "string" && entry.url.length > 0)
      return Promise.resolve(entry.url);
    const cached = this.views.value.get(name);
    if (cached !== undefined) return Promise.resolve(cached);
    const pending = this._viewPromises.get(name);
    if (pending !== undefined) return pending;
    const promise = (async () => {
      try {
        const carlos = await this.host();
        if (carlos === null) return "";
        const data = await carlos.request("photos.view", [name]);
        if (typeof data !== "string" || data.length === 0) return "";
        const next = new Map(this.views.value);
        next.set(name, data);
        this.views.value = next;
        return data;
      } catch {
        return "";
      } finally {
        this._viewPromises.delete(name);
      }
    })();
    this._viewPromises.set(name, promise);
    return promise;
  }

  /**
   * Ask for a thumbnail, or for a video's poster: the queue is flushed as one or more calls of at
   * most `THUMB_BATCH`.
   * @param {string} name
   */
  requestThumb(name) {
    if (typeof name !== "string" || name.length === 0) return;
    const entry = this.entryFor(name);
    if (entry !== null && entry.kind === "video") {
      const hash = typeof entry.hash === "string" ? entry.hash : "";
      if (hash.length > 0) this._requestPoster(hash);
      return;
    }
    if (this.thumbs.value.has(name) || this._queuedThumbs.has(name) || this._loadingThumbs.has(name)) return;
    if (this._thumbQueue.length === 0) this._scheduleFlush();
    this._thumbQueue.push(name);
    this._queuedThumbs.add(name);
  }

  /** @param {string} hash */
  _requestPoster(hash) {
    if (this.posters.value.has(hash) || this._queuedPosters.has(hash) || this._loadingPosters.has(hash)) return;
    if (this._posterQueue.length === 0) this._schedulePosterFlush();
    this._posterQueue.push(hash);
    this._queuedPosters.add(hash);
  }

  _schedulePosterFlush() {
    if (this._posterTimer !== null) return;
    this._posterTimer = setTimeout(() => {
      this._posterTimer = null;
      void this._flushPosters();
    }, 60);
  }

  async _flushPosters() {
    if (this._posterQueue.length === 0) return;
    const [hashes = []] = batchNames(this._posterQueue, THUMB_BATCH);
    this._posterQueue = this._posterQueue.slice(hashes.length);
    for (const hash of hashes) this._queuedPosters.delete(hash);
    const wanted = hashes.filter((hash) => !this.posters.value.has(hash));
    for (const hash of wanted) this._loadingPosters.add(hash);
    if (wanted.length > 0)
      try {
        const carlos = await this.host();
        if (carlos !== null) {
          const answer = await carlos.request("library.thumbs", [{ hashes: wanted }]);
          const found = posterMap(answer);
          if (found.size > 0) {
            const next = new Map(this.posters.value);
            for (const [hash, data] of found) next.set(hash, data);
            this.posters.value = next;
          }
        }
      } catch {
      } finally {
        for (const hash of wanted) this._loadingPosters.delete(hash);
      }
    if (this._posterQueue.length > 0) this._schedulePosterFlush();
  }

  _scheduleFlush() {
    if (this._flushTimer !== null) return;
    this._flushTimer = setTimeout(() => {
      this._flushTimer = null;
      void this._flushThumbs();
    }, 60);
  }

  async _flushThumbs() {
    if (this._thumbQueue.length === 0) return;
    const [names = []] = batchNames(this._thumbQueue, THUMB_BATCH);
    this._thumbQueue = this._thumbQueue.slice(names.length);
    for (const name of names) this._queuedThumbs.delete(name);
    const wanted = names.filter((name) => !this.thumbs.value.has(name));
    for (const name of wanted) this._loadingThumbs.add(name);
    if (wanted.length > 0)
      try {
        const carlos = await this.host();
        if (carlos !== null) {
          const list = await carlos.request("photos.thumbs", [wanted]);
          if (Array.isArray(list)) {
            const next = new Map(this.thumbs.value);
            for (const entry of list) {
              if (entry === null || typeof entry !== "object") continue;
              const record = /** @type {{ id?: unknown, data?: unknown }} */ (entry);
              if (typeof record.id !== "string" || typeof record.data !== "string") continue;
              next.set(record.id, record.data);
            }
            this.thumbs.value = next;
          }
        }
      } catch {
      } finally {
        for (const name of wanted) this._loadingThumbs.delete(name);
      }
    if (this._thumbQueue.length > 0) this._scheduleFlush();
  }

  /**
   * Delete `name` from Pictures and the rows; answers how many photos are left.
   * @param {string} name
   * @returns {Promise<number>}
   */
  async remove(name) {
    const entry = this.entryFor(name);
    const hash = entry !== null && typeof entry.hash === "string" ? entry.hash : "";
    const carlos = await this.host();
    if (carlos !== null)
      try {
        await carlos.request("photos.delete", [name]);
      } catch {
        return this.entries.value.length;
      }

    if (this.libraryMode.value) await this.refresh();
    else await this.rows.refresh();
    const thumbs = new Map(this.thumbs.value);
    thumbs.delete(name);
    this.thumbs.value = thumbs;
    const views = new Map(this.views.value);
    views.delete(name);
    this.views.value = views;
    if (hash.length > 0) {
      const posters = new Map(this.posters.value);
      posters.delete(hash);
      this.posters.value = posters;
    }
    return this.entries.value.length;
  }
}

export default new Photos();
