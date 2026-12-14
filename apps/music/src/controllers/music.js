/**
 * @file Music: the library (the system's `album` and `track` rows, followed with `liveRows`, the
 * person's albums before the system's), their covers, and the remote for carlOS's player. The
 * player itself is the shell's: this app calls `media.play`, `media.toggle`, `media.next`,
 * `media.previous`, `media.seek`, `media.shuffle` and `media.repeat`, and follows `media.now` to
 * show what plays. A tab opened on its own has the stand-in, which answers none of them: the app
 * stays on its empty state and its player shows nothing.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { follow, whenCarlos } from "@carlos/host";
import { navigate } from "@lightstart/app/web";
import albumModel from "../models/album.js";
import trackModel from "../models/track.js";
import { albumRoute, audioItems, batchIds, clamp, musicPathOf, shownPosition, trackForItem, tracksOf } from "../lib/music.js";

/** @import { Album, LibraryItem, MediaNow } from "../lib/music.js" */
/** @import { AlbumRow } from "../models/album.js" */
/** @import { TrackRow } from "../models/track.js" */
/** @typedef {{ request: (method: string, args?: unknown[]) => Promise<unknown>, ready: Promise<unknown>, can: (name: string) => boolean }} Remote */

/**
 * @param {unknown} value
 * @returns {value is MediaNow | null}
 */
const isMediaNow = (value) =>
  value === null ||
  (typeof value === "object" &&
    value !== null &&
    typeof Reflect.get(value, "trackId") === "string" &&
    typeof Reflect.get(value, "position") === "number" &&
    typeof Reflect.get(value, "at") === "number");

class Music extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */
  albumRows = /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */ (/** @type {unknown} */ (liveRows(this, albumModel, () => ({ order: [{ field: "system", direction: "asc" }, { field: "name", direction: "asc" }, { field: "artist", direction: "asc" }] }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */
  trackRows = /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */ (/** @type {unknown} */ (liveRows(this, trackModel, () => ({}))));

  /** Every album with its tracks in track order. @type {import("@lightstart/light/signals").Computed<Album[]>} */
  albums = computed(() =>
    this.albumRows.value.map(({ system: _system, ...album }) => ({
      ...album,
      tracks: tracksOf(this.trackRows.value, album.id),
    })),
  );

  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  covers = signal(/** @type {Map<string, string>} */ (new Map()));
  /** @type {import("@lightstart/light/signals").Signal<MediaNow | null>} */
  now = signal(/** @type {MediaNow | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<LibraryItem[] | null>} */
  searchResults = signal(/** @type {LibraryItem[] | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  query = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  libraryMode = signal(false);
  clock = signal(Date.now());
  loading = signal(true);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);

  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  hasTrack = computed(() => this.now.value !== null);
  /** @type {import("@lightstart/light/signals").Computed<string>} */
  cover = computed(() => this.now.value?.cover ?? "");
  /** @type {import("@lightstart/light/signals").Computed<number>} */
  position = computed(() => shownPosition(this.now.value, this.clock.value));
  /** @type {import("@lightstart/light/signals").Computed<number>} */
  duration = computed(() => {
    const now = this.now.value;
    return now !== null && Number.isFinite(now.duration) && now.duration > 0 ? now.duration : 0;
  });
  /** @type {import("@lightstart/light/signals").Computed<number>} */
  progress = computed(() => (this.duration.value > 0 ? clamp(this.position.value / this.duration.value, 0, 1) : 0));

  /** @type {Remote | null} */
  _carlos = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _searchTimer = null;

  constructor() {
    super("music");
  }

  connected() {
    if (typeof window === "undefined") return null;
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    const tick = setInterval(() => {
      if (this.now.value?.playing === true) this.clock.value = Date.now();
    }, 1000);
    this.$own(() => {
      clearInterval(tick);
      if (this._searchTimer !== null) clearTimeout(this._searchTimer);
      this._searchTimer = null;
    });
    return this._start();
  }

  async _start() {
    const carlos = await this.host();
    if (carlos !== null) {
      try {
        await carlos.ready;
      } catch {}
      const dev = typeof globalThis !== "undefined" && Reflect.get(globalThis, "__dev") !== undefined;
      this.libraryMode.value = dev || carlos.can("library:all");
      try {
        this.$own(follow("media.now", this.now, isMediaNow));
      } catch (error) {
        console.warn("[music] could not follow media.now", error);
      }
    }
    await this.refresh();
  }

  async refresh() {
    const carlos = await this.host();
    if (carlos !== null)
      try {
        await carlos.request("music.scan", []);
      } catch {}
    await Promise.all([this.albumRows.refresh(), this.trackRows.refresh()]);
    this.loading.value = false;
    await this._loadCovers();
  }

  /**
   * carlOS's client, once it is on the page.
   * @returns {Promise<Remote | null>}
   */
  async host() {
    if (this._carlos !== null) return this._carlos;
    const carlos = await whenCarlos();
    this._carlos = carlos === null ? null : /** @type {Remote} */ (/** @type {unknown} */ (carlos));
    return this._carlos;
  }

  /**
   * @param {string} method
   * @param {unknown[]} [args]
   * @returns {Promise<unknown>}
   */
  async call(method, args = []) {
    const carlos = await this.host();
    if (carlos === null) return null;
    try {
      return await carlos.request(method, args);
    } catch {
      return null;
    }
  }

  /**
   * The album with this id, or null while the rows load or when it is not here.
   * @param {string} id
   * @returns {Album | null}
   */
  albumFor(id) {
    return this.albums.value.find((album) => album.id === id) ?? null;
  }

  /** @param {string} albumId */
  coverFor(albumId) {
    return this.covers.value.get(albumId) ?? "";
  }

  /**
   * Ask for the covers of every album, in calls of at most 60 ids.
   * @returns {Promise<void>}
   */
  async _loadCovers() {
    const ids = this.albums.value.map((album) => album.id).filter((id) => !this.covers.value.has(id));
    for (const batch of batchIds(ids)) {
      const answer = await this.call("music.covers", [batch]);
      if (!Array.isArray(answer)) continue;
      const next = new Map(this.covers.value);
      for (const entry of answer) {
        if (entry === null || typeof entry !== "object") continue;
        const record = /** @type {{ id?: unknown, data?: unknown }} */ (entry);
        if (typeof record.id !== "string" || record.id.length === 0 || typeof record.data !== "string") continue;
        next.set(record.id, record.data);
      }
      this.covers.value = next;
    }
  }

  /** @param {string} id */
  openAlbum(id) {
    navigate(albumRoute(id));
  }

  openNow() {
    navigate("/now");
  }

  goBack() {
    navigate("/");
  }

  /**
   * Play an album from one of its tracks, and show what plays.
   * @param {string} albumId
   * @param {number} index
   */
  playTrack(albumId, index) {
    const album = this.albumFor(albumId);
    if (album === null || album.tracks.length === 0) return;
    const ids = album.tracks.map((track) => track.id);
    void this.call("media.play", [ids, index]);
    navigate("/now");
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
    const answer = await this.call("library.search", [{ query: text, limit: 200 }]);
    if (this.query.value.trim() !== text) return;
    this.searchResults.value = audioItems(answer);
  }

  /**
   * Play a library sound through the player, as the Music track it is. A sound the tracks do not
   * name cannot play: the track rows carry no path to match it by (the gap).
   * @param {string} hash
   * @returns {Promise<boolean>}
   */
  async playLibraryItem(hash) {
    const item = (this.searchResults.value ?? []).find((entry) => entry.hash === hash);
    if (item === undefined) return false;
    const track = await this._trackFor(item);
    if (track === null) return false;
    await this.call("media.play", [[track.id], 0]);
    navigate("/now");
    return true;
  }

  /**
   * The track a library sound is: matched in the rows, or after asking the library for the item by
   * its path.
   * @param {LibraryItem} item
   * @returns {Promise<TrackRow | null>}
   */
  async _trackFor(item) {
    const found = trackForItem(item, this.trackRows.value);
    if (found !== null) return found;
    const path = musicPathOf(item);
    if (path === null) return null;
    const answer = await this.call("library.get", [{ path }]);
    if (answer === null || typeof answer !== "object") return null;
    return trackForItem(/** @type {LibraryItem} */ (answer), this.trackRows.value);
  }

  toggle() {
    void this.call("media.toggle", []);
  }

  next() {
    void this.call("media.next", []);
  }

  previous() {
    void this.call("media.previous", []);
  }

  /** @param {number} ratio */
  seek(ratio) {
    void this.call("media.seek", [clamp(ratio, 0, 1)]);
  }

  toggleShuffle() {
    void this.call("media.shuffle", [this.now.value?.shuffle !== true]);
  }

  toggleRepeat() {
    void this.call("media.repeat", [this.now.value?.repeat !== true]);
  }
}

export default new Music();
