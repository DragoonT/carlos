/**
 * @file The system's media picker, which an app reaches through `media.pick`: the library's images,
 * videos and sounds as a sheet over the asking app, with places, a search, kind chips and a grid.
 * It answers only what the person picked; the host API records those grants and builds their URLs.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import journal from "./journal.js";
import { backend } from "../lib/backend/index.js";
import {
  durationLabel,
  findTranscriptMatch,
  kindChoices,
  orderOf,
  placesFor,
  providersFor,
  titleOf,
  toggleSelection,
  unavailableMessage,
  visibleItems,
} from "../lib/media-picker.js";

/** @typedef {{ kinds: string[], multiple: boolean, max: number }} PickOptions */
/** @typedef {{ hash: string, kind: string, mime: string, name: string, title: string, width?: number, height?: number, duration?: number }} PickedItem */
/** @typedef {{ items: PickedItem[] }} PickAnswer */
/** @typedef {{ app: string, appName: string, options: PickOptions }} PickRequest */
/** @typedef {{ hash: string, kind: string, mime: string, path?: string, name?: string, title?: string, tags?: string[], hasTranscript?: boolean, width?: number, height?: number, duration?: number }} LibraryItemLike */
/** @typedef {{ id: string, provider: string, kind: string, title: string, author: string, licence: string, url: string, preview: string, page: string, width?: number, height?: number, duration?: number }} StockItemLike */
/** @typedef {{ hash: string, kind: string, mime: string, name?: string, title?: string, width?: number, height?: number, duration?: number }} LibraryDetailLike */

/** How long the search waits after a keystroke. */
const SEARCH_MS = 180;

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

class MediaPicker extends Controller {
  /** The picker on screen, or null. @type {import("@lightstart/light/signals").Signal<PickRequest | null>} */
  request = signal(/** @type {PickRequest | null} */ (null));
  /** The place on the left, "recent" until one is chosen. */
  place = signal("recent");
  /** The kind chip, "all" until one is chosen. */
  kind = signal("all");
  /** The search field's text. */
  query = signal("");
  /** Every item the library listed, unfiltered. @type {import("@lightstart/light/signals").Signal<LibraryItemLike[]>} */
  items = signal(/** @type {LibraryItemLike[]} */ ([]));
  /** The search's answer, or null when the field is empty. @type {import("@lightstart/light/signals").Signal<LibraryItemLike[] | null>} */
  results = signal(/** @type {LibraryItemLike[] | null} */ (null));
  /** Whether the library or a search is loading. */
  loading = signal(false);
  /** JPEG data URLs by hash, for the images that have one. @type {import("@lightstart/light/signals").Signal<Record<string, string>>} */
  thumbs = signal(/** @type {Record<string, string>} */ ({}));
  /** The picked hashes, in pick order. @type {import("@lightstart/light/signals").Signal<string[]>} */
  selected = signal(/** @type {string[]} */ ([]));
  /** The first result matched only by its transcript, with the words around it. @type {import("@lightstart/light/signals").Signal<{ item: LibraryItemLike, snippet: string } | null>} */
  transcriptMatch = signal(/** @type {{ item: LibraryItemLike, snippet: string } | null} */ (null));
  /** A failure in plain words. */
  error = signal("");
  /** The stock provider Discover is searching, or "". */
  discoverProvider = signal("");
  /** The stock search's answer. @type {import("@lightstart/light/signals").Signal<StockItemLike[]>} */
  discoverResults = signal(/** @type {StockItemLike[]} */ ([]));
  /** Why the stock provider cannot answer, in plain words, or "". */
  discoverUnavailable = signal("");
  /** Whether a stock search is running. */
  discoverLoading = signal(false);
  /** How many Discover items are imported so far, or null when nothing is importing. @type {import("@lightstart/light/signals").Signal<{ done: number, total: number } | null>} */
  importProgress = signal(/** @type {{ done: number, total: number } | null} */ (null));

  /** The places the sheet offers for the request's kinds. @type {import("@lightstart/light/signals").Computed<string[]>} */
  places = computed(() => {
    const request = this.request.value;
    return request === null ? [] : placesFor(this.items.value, request.options.kinds);
  });
  /** The items the current place and kind chip show. @type {import("@lightstart/light/signals").Computed<LibraryItemLike[]>} */
  shown = computed(() => {
    const request = this.request.value;
    return visibleItems(this.results.value ?? this.items.value, this.place.value, this.kind.value, request === null ? [] : request.options.kinds);
  });
  /** The kind chips, limited to the request's kinds. @type {import("@lightstart/light/signals").Computed<string[]>} */
  choices = computed(() => {
    const request = this.request.value;
    return request === null ? ["all"] : kindChoices(request.options.kinds);
  });
  /** The stock providers that fit the request's kinds. @type {import("@lightstart/light/signals").Computed<string[]>} */
  providers = computed(() => {
    const request = this.request.value;
    return request === null ? [] : providersFor(request.options.kinds);
  });
  /** The stock results the kind chip lets through. @type {import("@lightstart/light/signals").Computed<StockItemLike[]>} */
  discoverShown = computed(() => {
    const kind = this.kind.value;
    return this.discoverResults.value.filter((item) => kind === "all" || item.kind === kind || (kind === "image" && item.kind === "gif"));
  });

  /** @type {{ request: PickRequest, resolve: (answer: PickAnswer) => void } | null} */
  _current = null;
  /** @type {Array<{ request: PickRequest, resolve: (answer: PickAnswer) => void }>} */
  _queue = [];
  /** @type {ReturnType<typeof setTimeout> | 0} */
  _searchTimer = 0;
  /** @type {Set<string>} */
  _asked = new Set();
  /** @type {number} */
  _token = 0;

  constructor() {
    super("media-picker");
  }

  /**
   * Show the picker over the asking app and resolve what the person picked; [] when dismissed.
   * @param {string} app
   * @param {string} appName
   * @param {PickOptions} options
   * @returns {Promise<PickAnswer>}
   */
  pick(app, appName, options) {
    journal.write("info", "media.pick: " + app + " (" + appName + ") asked for " + options.kinds.join(", "));
    return new Promise((resolve) => {
      const request = { app, appName, options };
      if (this._current === null) this._start(request, resolve);
      else this._queue.push({ request, resolve });
    });
  }

  /**
   * @param {PickRequest} request
   * @param {(answer: PickAnswer) => void} resolve
   */
  _start(request, resolve) {
    this._current = { request, resolve };
    this._token += 1;
    this.request.value = request;
    this.place.value = "recent";
    this.kind.value = "all";
    this.query.value = "";
    this.items.value = [];
    this.results.value = null;
    this.selected.value = [];
    this.transcriptMatch.value = null;
    this.thumbs.value = {};
    this.error.value = "";
    this.discoverProvider.value = "";
    this.discoverResults.value = [];
    this.discoverUnavailable.value = "";
    this.discoverLoading.value = false;
    this.importProgress.value = null;
    this._asked = new Set();
    this.loading.value = true;
    void this._load();
  }

  async _load() {
    const token = this._token;
    try {
      const list = await backend().call.libraryList({ limit: 200 });
      if (token !== this._token) return;
      const items = Array.isArray(list.items) ? /** @type {LibraryItemLike[]} */ (list.items) : [];
      this.items.value = items;
      this.loading.value = false;
      void this._loadThumbs();
    } catch (error) {
      if (token !== this._token) return;
      this.loading.value = false;
      this.error.value = messageOf(error);
    }
  }

  /**
   * Fetch thumbnails for the images on screen that have none yet, and keep them by hash.
   * @returns {Promise<void>}
   */
  async _loadThumbs() {
    const token = this._token;
    const known = this.thumbs.value;
    const wanted = [...new Set(this.shown.value.filter((item) => item.kind === "image" && !this._asked.has(item.hash) && known[item.hash] === undefined).map((item) => item.hash))];
    if (wanted.length === 0) return;
    for (const hash of wanted) this._asked.add(hash);
    try {
      const answer = await backend().call.libraryThumbs(wanted);
      if (token !== this._token) return;
      /** @type {Record<string, string>} */
      const next = { ...this.thumbs.value };
      if (Array.isArray(answer))
        for (const thumb of answer) {
          if (typeof thumb !== "object" || thumb === null) continue;
          const record = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (thumb));
          if (typeof record["name"] === "string" && typeof record["data"] === "string") next[record["name"]] = record["data"];
        }
      this.thumbs.value = next;
    } catch {
      // A thumbnail that cannot be made leaves the neutral tile.
    }
  }

  /** @param {string} place */
  setPlace(place) {
    this.place.value = place;
    if (place === "discover") {
      this.error.value = "";
      this._ensureProvider();
      if (this.query.value.trim().length > 0) void this._discoverSearch(this.query.value);
      return;
    }
    this.discoverUnavailable.value = "";
    this.discoverLoading.value = false;
    void this._loadThumbs();
  }

  /** @param {string} kind */
  setKind(kind) {
    this.kind.value = kind;
    if (this.place.value === "discover") {
      this._ensureProvider();
      return;
    }
    void this._loadThumbs();
  }

  /** Choose the stock provider Discover searches. @param {string} id */
  setProvider(id) {
    if (id === this.discoverProvider.value) return;
    this.discoverProvider.value = id;
    this.selected.value = [];
    this.discoverResults.value = [];
    this.discoverUnavailable.value = "";
    this.error.value = "";
    if (this.query.value.trim().length > 0) void this._discoverSearch(this.query.value);
  }

  /** Pick a provider that fits the request when none is chosen or the kind chip changed it. */
  _ensureProvider() {
    const providers = this.providers.value;
    if (providers.includes(this.discoverProvider.value)) return;
    this.discoverProvider.value = providers[0] ?? "";
    this.discoverResults.value = [];
    this.discoverUnavailable.value = "";
  }

  /** @param {string} value */
  setQuery(value) {
    this.query.value = value;
    if (this._searchTimer !== 0) clearTimeout(this._searchTimer);
    this._searchTimer = setTimeout(() => {
      this._searchTimer = 0;
      if (this.place.value === "discover") void this._discoverSearch(value);
      else void this._search(value);
    }, SEARCH_MS);
  }

  /** @param {string} query */
  async _search(query) {
    const token = this._token;
    const text = query.trim();
    if (text.length === 0) {
      this.results.value = null;
      this.transcriptMatch.value = null;
      this.loading.value = false;
      void this._loadThumbs();
      return;
    }
    this.loading.value = true;
    try {
      const found = await backend().call.librarySearch(text, 100);
      if (token !== this._token) return;
      const items = Array.isArray(found) ? /** @type {LibraryItemLike[]} */ (found) : [];
      this.results.value = items;
      this.loading.value = false;
      this.transcriptMatch.value = await this._transcriptOf(items, text);
      void this._loadThumbs();
    } catch (error) {
      if (token !== this._token) return;
      this.loading.value = false;
      this.error.value = messageOf(error);
    }
  }

  /**
   * Search the chosen stock provider, or say plainly why it cannot answer.
   * @param {string} query
   * @returns {Promise<void>}
   */
  async _discoverSearch(query) {
    const token = this._token;
    const provider = this.discoverProvider.value;
    const text = query.trim();
    if (provider.length === 0) return;
    if (text.length === 0) {
      this.discoverResults.value = [];
      this.discoverUnavailable.value = "";
      this.discoverLoading.value = false;
      return;
    }
    this.discoverLoading.value = true;
    this.discoverUnavailable.value = "";
    this.error.value = "";
    try {
      const answer = await backend().call.importSearch(provider, text, 1);
      if (token !== this._token) return;
      this.discoverLoading.value = false;
      const record = typeof answer === "object" && answer !== null ? /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (answer)) : {};
      if (typeof record["unavailable"] === "string") {
        this.discoverResults.value = [];
        this.discoverUnavailable.value = unavailableMessage(provider, record["unavailable"], t);
        return;
      }
      const items = Array.isArray(record["items"]) ? /** @type {StockItemLike[]} */ (record["items"]) : [];
      this.discoverResults.value = items;
    } catch (error) {
      if (token !== this._token) return;
      this.discoverLoading.value = false;
      this.discoverResults.value = [];
      this.error.value = messageOf(error);
    }
  }

  /**
   * Wait briefly for the library to notice an imported file.
   * @param {string} path
   * @returns {Promise<LibraryDetailLike | null>}
   */
  async _awaitLibrary(path) {
    for (let attempt = 0; attempt < 12; attempt += 1) {
      try {
        const item = await backend().call.libraryLookup(path);
        if (item !== null && typeof item === "object" && typeof (/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (item)))["hash"] === "string") return /** @type {LibraryDetailLike} */ (item);
      } catch {
        // The library may not have scanned the new file yet.
      }
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    return null;
  }

  /**
   * The stock result a key names, if it is one.
   * @param {string} key
   * @returns {StockItemLike | undefined}
   */
  _discoverItem(key) {
    return this.discoverResults.value.find((item) => item.id === key);
  }

  /**
   * The first transcript-only match among the results, after reading the transcripts of those that
   * have one.
   * @param {LibraryItemLike[]} items
   * @param {string} query
   * @returns {Promise<{ item: LibraryItemLike, snippet: string } | null>}
   */
  async _transcriptOf(items, query) {
    /** @type {Record<string, unknown>} */
    const transcripts = {};
    for (const item of items) {
      if (item.hasTranscript !== true) continue;
      try {
        transcripts[item.hash] = await backend().call.libraryTranscript(item.hash);
      } catch {
        // A missing transcript simply cannot match.
      }
    }
    return findTranscriptMatch(items, query, transcripts);
  }

  /** A tap on a tile: with one library pick it picks and closes; otherwise it toggles the pick. @param {string} key */
  select(key) {
    const current = this.request.value;
    if (current === null) return;
    if (!current.options.multiple) {
      this.selected.value = [key];
      if (this._discoverItem(key) === undefined) this.confirm();
      return;
    }
    this.selected.value = toggleSelection(this.selected.value, key, current.options.max);
  }

  /** The number a picked item carries, 0 when it is not picked. @param {string} key */
  pickNumber(key) {
    return orderOf(this.selected.value, key);
  }

  /** Hand back the picked items in pick order, importing the stock items first. */
  confirm() {
    const entry = this._current;
    if (entry === null || this.importProgress.value !== null) return;
    const stock = this.selected.value.map((key) => this._discoverItem(key)).filter((item) => item !== undefined);
    if (stock.length > 0) {
      void this._import(entry, stock);
      return;
    }
    const byHash = new Map(this.items.value.map((item) => [item.hash, item]));
    /** @type {PickedItem[]} */
    const items = [];
    for (const hash of this.selected.value) {
      const item = byHash.get(hash) ?? (this.results.value ?? []).find((candidate) => candidate.hash === hash);
      if (item === undefined) continue;
      /** @type {PickedItem} */
      const picked = { hash: item.hash, kind: item.kind, mime: item.mime, name: String(item.name ?? ""), title: String(item.title ?? "") };
      if (typeof item.width === "number" && item.width > 0) picked.width = item.width;
      if (typeof item.height === "number" && item.height > 0) picked.height = item.height;
      if (typeof item.duration === "number" && item.duration > 0) picked.duration = item.duration;
      items.push(picked);
    }
    this._finish(entry, { items });
  }

  /**
   * Import each picked stock item, name it in the library, and answer its hash as a library item.
   * @param {{ request: PickRequest, resolve: (answer: PickAnswer) => void }} entry
   * @param {StockItemLike[]} stock
   * @returns {Promise<void>}
   */
  async _import(entry, stock) {
    const token = this._token;
    this.error.value = "";
    this.importProgress.value = { done: 0, total: stock.length };
    /** @type {PickedItem[]} */
    const items = [];
    try {
      for (const item of stock) {
        const result = await backend().call.importItem(item.provider, item.id);
        if (token !== this._token) return;
        const path = typeof result.path === "string" ? result.path : "";
        if (path.length === 0) throw new Error(t("mediaPicker.discover.importFailed", { title: item.title }));
        const detail = await this._awaitLibrary(path);
        if (token !== this._token) return;
        if (detail === null) throw new Error(t("mediaPicker.discover.notInLibrary", { title: item.title }));
        const facts = result.facts;
        const notes = [facts.author || item.author, facts.licence || item.licence, facts.page || item.page].filter((part) => part.length > 0).join(" · ");
        const title = facts.title || item.title || detail.title || "";
        await backend().call.libraryUpdate(detail.hash, { title, tags: [item.provider], notes });
        if (token !== this._token) return;
        /** @type {PickedItem} */
        const picked = { hash: detail.hash, kind: detail.kind, mime: detail.mime, name: String(detail.name ?? ""), title };
        if (typeof detail.width === "number" && detail.width > 0) picked.width = detail.width;
        if (typeof detail.height === "number" && detail.height > 0) picked.height = detail.height;
        if (typeof detail.duration === "number" && detail.duration > 0) picked.duration = detail.duration;
        items.push(picked);
        this.importProgress.value = { done: items.length, total: stock.length };
      }
      if (token !== this._token) return;
      this.importProgress.value = null;
      this._finish(entry, { items });
    } catch (error) {
      if (token !== this._token) return;
      this.importProgress.value = null;
      this.error.value = messageOf(error);
    }
  }

  /** Dismiss the sheet with no items. */
  cancel() {
    const entry = this._current;
    if (entry === null) return;
    this._finish(entry, { items: [] });
  }

  /**
   * @param {{ request: PickRequest, resolve: (answer: PickAnswer) => void }} entry
   * @param {PickAnswer} answer
   */
  _finish(entry, answer) {
    if (this._current !== entry) return;
    if (this._searchTimer !== 0) {
      clearTimeout(this._searchTimer);
      this._searchTimer = 0;
    }
    this._current = null;
    this._token += 1;
    this.request.value = null;
    this.importProgress.value = null;
    const next = this._queue.shift();
    if (next !== undefined) this._start(next.request, next.resolve);
    entry.resolve(answer);
  }

  /** The title the sheet shows for a request. @param {PickRequest} request @param {(key: string, params?: Record<string, string | number>) => string} t */
  title(request, t) {
    return titleOf(request.options.kinds, request.appName, t);
  }

  /** A duration for the grid. @param {unknown} value */
  duration(value) {
    return durationLabel(value);
  }
}

const mediaPicker = new MediaPicker();

/**
 * The seam the host API calls: the system's picker over `app`, answering the items it picked.
 * @param {string} app
 * @param {string} appName
 * @param {PickOptions} options
 * @returns {Promise<PickAnswer>}
 */
export const pickMediaSheet = (app, appName, options) => mediaPicker.pick(app, appName, options);

export default mediaPicker;
