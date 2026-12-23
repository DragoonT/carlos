/**
 * @file Music: the library's `album` and `track` rows followed live (one Map of tracks by album,
 * never filtering every track per album), the crates and the songs built from them, the covers
 * asked for twelve at a time with the crates' first records ahead, and the remote for carlOS's
 * player. The player is the shell's: this app calls `media.play`, `media.queue`, `media.toggle`,
 * `media.next`, `media.previous`, `media.seek`, `media.shuffle` and `media.repeat`, and follows
 * `media.now`, `media.status` and `music.reading`. A press answers at once with a local opening
 * state; the mirrors replace it, or a rejected request shows the failed board. `music.scan` is
 * asked after the first draw and never holds the rows back.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, effect, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { t } from "@lightstart/i18n";
import { currentRoute, navigate } from "@lightstart/app/web";
import { follow, whenCarlos } from "@carlos/host";
import albumModel from "../models/album.js";
import trackModel from "../models/track.js";
import { musicState } from "./music-state.js";
import {
  albumRoute,
  artistRoute,
  buildSongLayout,
  batchIds,
  clamp,
  coverPriority,
  COVER_BATCH,
  crates as groupCrates,
  effectiveStatus,
  filterSongs,
  fold,
  isMediaNow,
  isMediaStatus,
  isReading,
  problemKey,
  shownPosition,
  problemOfError,
  queueAround,
  recordsOrder,
  songsOf,
  sortTracks,
  tracksByAlbum,
} from "../lib/music.js";

/** @import { Album, Crate, MediaNow, MediaStatus, MusicReading, PlayStatus, Song } from "../lib/music.js" */
/** @import { AlbumRow } from "../models/album.js" */
/** @import { TrackRow } from "../models/track.js" */

/** @typedef {{ request: (method: string, args?: unknown[]) => Promise<unknown>, ready: Promise<unknown>, can: (name: string) => boolean }} Remote */
/** @typedef {{ track: TrackRow, album: Album }} TrackWithAlbum */
/** @typedef {{ trackId: string, title: string, artist: string, albumId: string, albumName: string, year: number, cover: string, duration: number }} CurrentInfo */
/** @typedef {{ index: number, trackId: string, title: string, duration: number, current: boolean }} QueueItem */

/** How many songs of a long queue the sheet lists. */
const MAX_SHOWN_QUEUE = 100;

class Music extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */
  albumRows = /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */ (/** @type {unknown} */ (liveRows(this, albumModel, () => ({ order: [{ field: "system", direction: "asc" }, { field: "name", direction: "asc" }, { field: "artist", direction: "asc" }] }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */
  trackRows = /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */ (/** @type {unknown} */ (liveRows(this, trackModel, () => ({}))));

  /** Every track grouped by its album in one pass. @type {import("@lightstart/light/signals").Computed<Map<string, TrackRow[]>>} */
  tracksByAlbum = computed(() => tracksByAlbum(this.trackRows.value));

  /** Every album with its tracks in track order. @type {import("@lightstart/light/signals").Computed<Album[]>} */
  albums = computed(() =>
    this.albumRows.value.map(({ system, ...album }) => /** @type {Album} */ ({
      ...album,
      system: system === true,
      tracks: sortTracks(this.tracksByAlbum.value.get(album.id) ?? [], (album.artist ?? "").trim().length === 0),
    })),
  );

  /** @type {import("@lightstart/light/signals").Computed<Map<string, Album>>} */
  albumMap = computed(() => new Map(this.albums.value.map((album) => [album.id, album])));

  /** @type {import("@lightstart/light/signals").Computed<Map<string, TrackWithAlbum>>} */
  trackMap = computed(() => {
    /** @type {Map<string, TrackWithAlbum>} */
    const map = new Map();
    for (const album of this.albums.value) for (const track of album.tracks) map.set(track.id, { track, album });
    return map;
  });

  /** The crates: the person's by artist, the system's after them. @type {import("@lightstart/light/signals").Computed<Crate[]>} */
  crates = computed(() => groupCrates(this.albums.value, this.lastArtist.value));

  /** Every record by name, the system's own after the person's. @type {import("@lightstart/light/signals").Computed<Album[]>} */
  records = computed(() => recordsOrder(this.albums.value));

  /** Every song sorted by folded title. @type {import("@lightstart/light/signals").Computed<Song[]>} */
  songs = computed(() => songsOf(this.albums.value));

  /** Whether the find field is filtering the songs. @type {import("@lightstart/light/signals").Computed<boolean>} */
  filtering = computed(() => fold(this.query.value).length > 0);

  /** The songs the find field keeps. @type {import("@lightstart/light/signals").Computed<Song[]>} */
  visibleSongs = computed(() => filterSongs(this.songs.value, this.query.value));

  /** The songs laid out for the virtual list, letters when not filtering. @type {import("@lightstart/light/signals").Computed<ReturnType<typeof buildSongLayout>>} */
  songLayout = computed(() => buildSongLayout(this.visibleSongs.value, !this.filtering.value, this.filtering.value ? 32 : 0));

  /** The shown position in seconds. @type {import("@lightstart/light/signals").Computed<number>} */
  position = computed(() => shownPosition(this.now.value, this.clock.value));

  /** The current track's length in seconds. @type {import("@lightstart/light/signals").Computed<number>} */
  duration = computed(() => {
    const now = this.now.value;
    if (now !== null && Number.isFinite(now.duration) && now.duration > 0) return now.duration;
    const info = this.currentInfo.value;
    return info !== null && Number.isFinite(info.duration) && info.duration > 0 ? info.duration : 0;
  });

  /** The share of the song elapsed, from 0 to 1. @type {import("@lightstart/light/signals").Computed<number>} */
  progress = computed(() => (this.duration.value > 0 ? clamp(this.position.value / this.duration.value, 0, 1) : 0));

  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  covers = signal(/** @type {Map<string, string>} */ (new Map()));
  /** @type {import("@lightstart/light/signals").Signal<MediaNow | null>} */
  now = signal(/** @type {MediaNow | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<MediaStatus | null>} */
  status = signal(/** @type {MediaStatus | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<MusicReading | null>} */
  reading = signal(/** @type {MusicReading | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<PlayStatus | null>} */
  local = signal(/** @type {PlayStatus | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  clock = signal(Date.now());
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);
  /** @type {import("@lightstart/light/signals").Signal<"artists" | "records" | "songs">} */
  place = signal(/** @type {"artists" | "records" | "songs"} */ ("artists"));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  lastArtist = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  query = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  queueOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  rowsLoaded = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  scanAnswered = signal(false);

  /** What the player is doing now, as the app draws it. @type {import("@lightstart/light/signals").Computed<PlayStatus>} */
  playStatus = computed(() => effectiveStatus({ now: this.now.value, mirror: this.status.value, local: this.local.value }));

  /** The track the screen names: the opening or failed one, else what plays. @type {import("@lightstart/light/signals").Computed<CurrentInfo | null>} */
  currentInfo = computed(() => {
    const state = this.playStatus.value;
    const now = this.now.value;
    const trackId = state.trackId.length > 0 ? state.trackId : (now?.trackId ?? "");
    if (trackId.length === 0 && now === null) return null;
    if (state.state === "idle" && now === null) return null;
    const found = this.trackMap.value.get(trackId) ?? null;
    const album = found?.album ?? (now !== null && now.trackId === trackId ? this.albumMap.value.get(now.albumId) ?? null : null);
    const useNow = now !== null && now.trackId === trackId;
    const albumId = album?.id ?? (useNow ? now.albumId : "");
    return {
      trackId,
      title: found?.track.title ?? (useNow ? now.title : trackId),
      artist: found?.track.artist ?? (useNow ? now.artist : ""),
      albumId,
      albumName: album?.name ?? (useNow ? now.album : ""),
      year: album?.year ?? (useNow ? now.year : 0),
      cover: this.covers.value.get(albumId) ?? (useNow ? now.cover : ""),
      duration: found?.track.duration ?? (useNow ? now.duration : 0),
    };
  });

  /** The track after the current one in its queue. @type {import("@lightstart/light/signals").Computed<string>} */
  nextTrackId = computed(() => {
    const now = this.now.value;
    if (now === null) return "";
    const target = this.playStatus.value.trackId || now.trackId;
    let index = now.queue.indexOf(target);
    if (index < 0) index = now.index;
    return now.queue[index + 1] ?? "";
  });

  /** The title of the next song, or "". @type {import("@lightstart/light/signals").Computed<string>} */
  nextTitle = computed(() => {
    const id = this.nextTrackId.value;
    if (id.length === 0) return "";
    return this.trackMap.value.get(id)?.track.title ?? "";
  });

  /** The queue from the current song on, as the sheet lists it. @type {import("@lightstart/light/signals").Computed<QueueItem[]>} */
  queueItems = computed(() => {
    const now = this.now.value;
    if (now === null || now.queue.length === 0) return [];
    const from = clamp(now.index, 0, now.queue.length - 1);
    /** @type {QueueItem[]} */
    const items = [];
    for (let index = from; index < Math.min(now.queue.length, from + MAX_SHOWN_QUEUE); index += 1) {
      const trackId = now.queue[index] ?? "";
      const found = this.trackMap.value.get(trackId);
      const isCurrent = index === now.index || trackId === this.playStatus.value.trackId;
      items.push({
        index,
        trackId,
        title: found?.track.title ?? (isCurrent && now.trackId === trackId ? now.title : trackId),
        duration: found?.track.duration ?? (isCurrent && now.trackId === trackId ? now.duration : 0),
        current: isCurrent,
      });
    }
    return items;
  });

  /** What a screen reader hears for the opening or failed state. @type {import("@lightstart/light/signals").Computed<string>} */
  liveMessage = computed(() => {
    const state = this.playStatus.value;
    if (state.state === "opening") return t("music.now.opening");
    if (state.state === "failed") return t(problemKey(state.problem));
    return "";
  });

  /** @type {Remote | null} */
  _carlos = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _scanTimer = null;
  /** @type {Promise<void> | null} */
  _scanWork = null;
  /** @type {number} */
  _press = 0;
  _coverBusy = false;
  _coverAgain = false;

  constructor() {
    super("music");
  }

  connected() {
    if (typeof window === "undefined") return null;
    this._press = 0;
    this._coverBusy = false;
    this._coverAgain = false;
    this._scanWork = null;
    this.place.value = musicState.place;
    this.lastArtist.value = musicState.lastArtist;
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    const tick = setInterval(() => {
      if (this.now.value?.playing === true) this.clock.value = Date.now();
    }, 1000);
    this.$own(() => {
      clearInterval(tick);
      if (this._scanTimer !== null) clearTimeout(this._scanTimer);
      this._scanTimer = null;
    });
    const lastArtistEffect = effect(() => {
      const now = this.now.value;
      if (now === null) return;
      const album = this.albumMap.value.get(now.albumId);
      const artist = album?.artist ?? now.artist;
      const key = fold(artist);
      if (key.length > 0 && key !== this.lastArtist.peek()) {
        this.lastArtist.value = key;
        musicState.setLastArtist(key);
      }
    });
    this.$own(() => lastArtistEffect.dispose());
    const coversEffect = effect(() => {
      void this.crates.value.length;
      void this.albums.value.length;
      void this._requestCovers();
    });
    this.$own(() => coversEffect.dispose());
    void Promise.all([this.albumRows.loaded(), this.trackRows.loaded()]).then(() => {
      this.rowsLoaded.value = true;
    });
    void this._start();
    this._scanTimer = setTimeout(() => {
      this._scanTimer = null;
      void this._scanAndRefresh();
    }, 0);
    return null;
  }

  disconnected() {
    this._press += 1;
    if (this._scanTimer !== null) clearTimeout(this._scanTimer);
    this._scanTimer = null;
    this._scanWork = null;
    this._coverBusy = false;
    this._coverAgain = false;
    this.covers.value = new Map();
    this.now.value = null;
    this.status.value = null;
    this.reading.value = null;
    this.local.value = null;
    this.query.value = "";
    this.queueOpen.value = false;
    this.rowsLoaded.value = false;
    this.scanAnswered.value = false;
    return null;
  }

  async _start() {
    const carlos = await this.host();
    if (carlos === null) {
      this.scanAnswered.value = true;
      return;
    }
    try {
      await carlos.ready;
    } catch {}
    try {
      this.$own(follow("media.now", this.now, isMediaNow));
    } catch (error) {
      console.warn("[music] could not follow media.now", error);
    }
    try {
      this.$own(follow("media.status", this.status, isMediaStatus));
    } catch (error) {
      console.warn("[music] could not follow media.status", error);
    }
    try {
      this.$own(follow("music.reading", this.reading, isReading));
    } catch (error) {
      console.warn("[music] could not follow music.reading", error);
    }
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
   * One host request; a refusal reaches the caller rather than being swallowed.
   * @param {string} method
   * @param {unknown[]} [args]
   * @returns {Promise<unknown>}
   */
  async call(method, args = []) {
    const carlos = await this.host();
    if (carlos === null) throw new Error("carlOS is not here");
    return carlos.request(method, args);
  }

  /**
   * Scan the Music folder after the first draw, then read the rows again; never holds the rows
   * that are already here back.
   * @returns {Promise<void>}
   */
  _scanAndRefresh() {
    if (this._scanWork !== null) return this._scanWork;
    const work = (async () => {
      const carlos = await this.host();
      if (carlos !== null)
        try {
          await this.call("music.scan", []);
        } catch (error) {
          console.warn("[music] could not scan the Music folder", error);
        }

      this.scanAnswered.value = true;
      await Promise.all([this.albumRows.refresh(), this.trackRows.refresh()]);
      await this._requestCovers();
    })();
    this._scanWork = work.catch(() => {}).finally(() => {
      this._scanWork = null;
    });
    return this._scanWork;
  }

  async refresh() {
    await this._scanAndRefresh();
  }

  /**
   * Ask for the covers of the albums still missing one, twelve ids at a time, the first record of
   * each crate before any crate's later records.
   * @returns {Promise<void>}
   */
  async _requestCovers() {
    if (this._coverBusy) {
      this._coverAgain = true;
      return;
    }
    this._coverBusy = true;
    try {
      do {
        this._coverAgain = false;
        const ids = coverPriority(this.crates.peek()).filter((id) => !this.covers.peek().has(id));
        for (const batch of batchIds(ids, COVER_BATCH)) {
          let answer;
          try {
            answer = await this.call("music.covers", [batch]);
          } catch (error) {
            console.warn("[music] could not read the covers", error);
            return;
          }
          if (!Array.isArray(answer)) continue;
          const next = new Map(this.covers.peek());
          let changed = false;
          for (const entry of answer) {
            if (entry === null || typeof entry !== "object") continue;
            const record = /** @type {{ id?: unknown, data?: unknown }} */ (entry);
            if (typeof record.id !== "string" || record.id.length === 0 || typeof record.data !== "string") continue;
            next.set(record.id, record.data);
            changed = true;
          }
          if (changed) this.covers.value = next;
        }
      } while (this._coverAgain);
    } finally {
      this._coverBusy = false;
    }
  }

  /** @param {string} id @returns {Album | null} */
  albumFor(id) {
    return this.albumMap.value.get(id) ?? null;
  }

  /** @param {string} key @returns {Crate | null} */
  crateFor(key) {
    return this.crates.value.find((crate) => crate.key === key) ?? null;
  }

  /** @param {string} albumId @returns {string} */
  coverFor(albumId) {
    return this.covers.value.get(albumId) ?? "";
  }

  /** @param {string} value */
  setQuery(value) {
    this.query.value = value;
  }

  /** @param {"artists" | "records" | "songs"} place */
  setPlace(place) {
    if (place !== "artists" && place !== "records" && place !== "songs") return;
    musicState.setPlace(place);
    this.place.value = place;
  }

  /** @param {number} top */
  setScroll(top) {
    musicState.setScroll(top);
  }

  /** @param {string} id */
  openAlbum(id) {
    navigate(albumRoute(id));
  }

  /** @param {string} key */
  openArtist(key) {
    navigate(artistRoute(key));
  }

  openNow() {
    navigate("/now");
  }

  /** Back to the page before; to the collection when Music opened right on this one, as the player's tile does. */
  goBack() {
    const pages = /** @type {{ canGoBack?: boolean } | undefined} */ (Reflect.get(globalThis, "navigation"));
    if (pages?.canGoBack === true) globalThis.history.back();
    else this.openCollection();
  }

  /** @returns {void} */
  openCollection() {
    navigate("/");
  }

  _showFailedBoard() {
    const route = currentRoute.value;
    if (route === null || route.path !== "/now") navigate("/now");
  }

  /**
   * @param {string} trackId
   * @param {unknown} error
   */
  _setFailed(trackId, error) {
    const target = trackId.length > 0 ? trackId : (this.now.peek()?.trackId ?? "");
    this.local.value = { state: "failed", trackId: target, problem: problemOfError(error) };
    this._showFailedBoard();
  }

  /** @param {unknown} error */
  _failCurrent(error) {
    const state = this.playStatus.peek();
    const target = state.trackId.length > 0 ? state.trackId : (this.currentInfo.peek()?.trackId ?? "");
    this._setFailed(target, error);
  }

  /**
   * Play a queue at an index, showing the target as opening at once; the host's mirrors replace
   * it, or its refusal shows the failed board.
   * @param {string[]} ids
   * @param {number} index
   * @param {string} [targetId]
   */
  _beginPlay(ids, index, targetId) {
    const capped = queueAround(ids, index);
    const target = targetId ?? capped.ids[capped.index] ?? "";
    if (target.length === 0) return;
    const token = ++this._press;
    this.local.value = { state: "opening", trackId: target, problem: "" };
    void (async () => {
      try {
        await this.call("media.play", [capped.ids, capped.index]);
        if (token === this._press && this.local.peek()?.state === "opening" && this.local.peek()?.trackId === target) this.local.value = null;
      } catch (error) {
        if (token === this._press) this._setFailed(target, error);
      }
    })();
  }

  /**
   * Turn shuffle on and play a queue from a random index.
   * @param {string[]} ids
   * @param {number} [random]
   */
  _beginShuffled(ids, random = Math.random()) {
    if (ids.length === 0) return;
    const index = clamp(Math.floor(random * ids.length), 0, ids.length - 1);
    const capped = queueAround(ids, index);
    const target = capped.ids[capped.index] ?? "";
    if (target.length === 0) return;
    const token = ++this._press;
    this.local.value = { state: "opening", trackId: target, problem: "" };
    void (async () => {
      try {
        await this.call("media.shuffle", [true]);
        await this.call("media.play", [capped.ids, capped.index]);
        if (token === this._press && this.local.peek()?.state === "opening" && this.local.peek()?.trackId === target) this.local.value = null;
      } catch (error) {
        if (token === this._press) this._setFailed(target, error);
      }
    })();
  }

  /** @param {string} albumId @param {number} index */
  playTrack(albumId, index) {
    const album = this.albumFor(albumId);
    if (album === null || album.tracks.length === 0) return;
    const ids = album.tracks.map((track) => track.id);
    const at = clamp(Math.trunc(index), 0, ids.length - 1);
    this._beginPlay(ids, at, ids[at]);
  }

  /** @param {string} albumId */
  toggleAlbum(albumId) {
    const album = this.albumFor(albumId);
    if (album === null || album.tracks.length === 0) return;
    const state = this.playStatus.peek();
    const info = this.currentInfo.peek();
    const here = info?.albumId === albumId && state.state !== "idle" && state.state !== "failed";
    if (here) {
      this.toggle();
      return;
    }
    this.playTrack(albumId, 0);
  }

  /** @param {string} albumId */
  shuffleAlbum(albumId) {
    const album = this.albumFor(albumId);
    if (album === null || album.tracks.length === 0) return;
    this._beginShuffled(album.tracks.map((track) => track.id), Math.random());
  }

  /** @param {string} key */
  playArtist(key) {
    const crate = this.crateFor(key);
    if (crate === null) return;
    const ids = crate.albums.flatMap((album) => album.tracks.map((track) => track.id));
    if (ids.length === 0) return;
    this._beginPlay(ids, 0, ids[0]);
  }

  /** @param {string} key */
  shuffleArtist(key) {
    const crate = this.crateFor(key);
    if (crate === null) return;
    const ids = crate.albums.flatMap((album) => album.tracks.map((track) => track.id));
    this._beginShuffled(ids, Math.random());
  }

  /** @param {string} songId */
  playSong(songId) {
    const list = this.songs.peek();
    const index = list.findIndex((song) => song.id === songId);
    if (index < 0) return;
    this._beginPlay(list.map((song) => song.id), index, songId);
  }

  /** @param {string} method @param {unknown[]} args */
  _command(method, args) {
    if (this.local.peek()?.state === "failed") this.local.value = null;
    void (async () => {
      try {
        await this.call(method, args);
      } catch (error) {
        this._failCurrent(error);
      }
    })();
  }

  toggle() {
    this._command("media.toggle", []);
  }

  next() {
    this._command("media.next", []);
  }

  previous() {
    this._command("media.previous", []);
  }

  /** @param {number} ratio */
  seek(ratio) {
    this._command("media.seek", [clamp(ratio, 0, 1)]);
  }

  toggleShuffle() {
    this._command("media.shuffle", [this.now.peek()?.shuffle !== true]);
  }

  toggleRepeat() {
    this._command("media.repeat", [this.now.peek()?.repeat !== true]);
  }

  openQueue() {
    if (this.now.peek() !== null) this.queueOpen.value = true;
  }

  closeQueue() {
    this.queueOpen.value = false;
  }

  /** @param {number} index */
  playQueueItem(index) {
    const now = this.now.peek();
    if (now === null || index < 0 || index >= now.queue.length || index === now.index) return;
    const id = now.queue[index] ?? "";
    if (id.length === 0) return;
    this.queueOpen.value = false;
    this._beginPlay(now.queue, index, id);
  }

  /** @param {number} index */
  removeQueueItem(index) {
    const now = this.now.peek();
    if (now === null || index < 0 || index >= now.queue.length || index === now.index) return;
    const queue = now.queue.filter((_, at) => at !== index);
    const at = now.index > index ? now.index - 1 : now.index;
    const previous = now;
    this.now.value = { ...now, queue, index: at };
    void (async () => {
      try {
        await this.call("media.queue", [queue, at]);
      } catch (error) {
        this.now.value = previous;
        console.warn("[music] could not change the queue", error);
      }
    })();
  }

  nextFromFailed() {
    const now = this.now.peek();
    const state = this.playStatus.peek();
    const nextId = now !== null && now.index + 1 < now.queue.length ? (now.queue[now.index + 1] ?? "") : "";
    const target = nextId.length > 0 ? nextId : state.trackId;
    const token = ++this._press;
    this.local.value = { state: "opening", trackId: target, problem: "" };
    void (async () => {
      try {
        await this.call("media.next", []);
        if (token === this._press && this.local.peek()?.state === "opening" && this.local.peek()?.trackId === target) this.local.value = null;
      } catch (error) {
        if (token === this._press) this._setFailed(target, error);
      }
    })();
  }

  retry() {
    const info = this.currentInfo.peek();
    if (info === null) return;
    const now = this.now.peek();
    if (now !== null) {
      const index = now.queue.indexOf(info.trackId);
      if (index >= 0) {
        this._beginPlay(now.queue, index, info.trackId);
        return;
      }
    }
    this._beginPlay([info.trackId], 0, info.trackId);
  }

  openMusicFolder() {
    void (async () => {
      try {
        await this.call("apps.open", ["files", "/folder/" + encodeURIComponent("Music")]);
      } catch (error) {
        console.warn("[music] could not open the Music folder", error);
      }
    })();
  }
}

export default new Music();
