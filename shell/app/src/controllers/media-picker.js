/**
 * @file The system's media picker, which an app reaches through `media.pick`: the library's images,
 * videos and sounds as a sheet over the asking app, with places, a search, kind chips and a grid.
 * It answers only what the person picked; the host API records those grants and builds their URLs.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import journal from "./journal.js";
import { backend } from "../lib/backend/index.js";
import {
  durationLabel,
  findTranscriptMatch,
  kindChoices,
  orderOf,
  placesFor,
  titleOf,
  toggleSelection,
  visibleItems,
} from "../lib/media-picker.js";

/** @typedef {{ kinds: string[], multiple: boolean, max: number }} PickOptions */
/** @typedef {{ hash: string, kind: string, mime: string, name: string, title: string, width?: number, height?: number, duration?: number }} PickedItem */
/** @typedef {{ items: PickedItem[] }} PickAnswer */
/** @typedef {{ app: string, appName: string, options: PickOptions }} PickRequest */
/** @typedef {{ hash: string, kind: string, mime: string, path?: string, name?: string, title?: string, tags?: string[], hasTranscript?: boolean, width?: number, height?: number, duration?: number }} LibraryItemLike */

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
    this._asked = new Set();
    this.error.value = "";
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
    void this._loadThumbs();
  }

  /** @param {string} kind */
  setKind(kind) {
    this.kind.value = kind;
    void this._loadThumbs();
  }

  /** @param {string} value */
  setQuery(value) {
    this.query.value = value;
    if (this._searchTimer !== 0) clearTimeout(this._searchTimer);
    this._searchTimer = setTimeout(() => {
      this._searchTimer = 0;
      void this._search(value);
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

  /** A tap on a tile: with one pick it picks and closes; with multiple it toggles the pick. @param {string} hash */
  select(hash) {
    const current = this.request.value;
    if (current === null) return;
    if (!current.options.multiple) {
      this.selected.value = [hash];
      this.confirm();
      return;
    }
    this.selected.value = toggleSelection(this.selected.value, hash, current.options.max);
  }

  /** The number a picked item carries, 0 when it is not picked. @param {string} hash */
  pickNumber(hash) {
    return orderOf(this.selected.value, hash);
  }

  /** Hand back the picked items in pick order. */
  confirm() {
    const entry = this._current;
    if (entry === null) return;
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
