/**
 * @file The system's player: the queue of library track ids and where it is, the library's albums
 * and covers, the current track's tags and cover, and one hidden <audio> (attach/audio.js wires
 * it). It follows the `device` store's `track` and `album` rows itself, so any app may play the
 * person's library through the host API's `media.*` and read its covers and scan it through
 * `music.*`; the lock, the home and the tiles read what it shows. A song that cannot load is
 * marked failed, moves on to the next after five seconds, and stops trying after five failures in
 * a row.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, event, signal } from "@lightstart/light/signals";
import { act } from "../lib/actions.js";
import { backend, isNative } from "../lib/backend/index.js";
import albumModel from "../models/album.js";
import trackModel from "../models/track.js";
import { restoreOrder, shuffledOrder, stepIndex } from "../lib/music.js";

/** @import { AlbumRow } from "../models/album.js" */
/** @import { TrackRow } from "../models/track.js" */

/** @typedef {{ album: AlbumRow, track: TrackRow }} QueueEntry */
/** @typedef {"idle" | "opening" | "playing" | "paused" | "failed"} PlayState */
/** @typedef {"" | "missing" | "damaged" | "slow"} PlayProblem */
/** @typedef {{ state: PlayState, trackId: string, problem: PlayProblem }} PlayStatus */
/** @typedef {{ done: number, total: number } | null} MusicReading */

/** The most albums one covers request asks for, so the first covers show early. */
const COVER_BATCH = 12;
/** How long a failed song waits before the player tries the next one. */
const RETRY_DELAY_MS = 5000;
/** How long a track's URL request may take before it counts as slow. */
const TRACK_TIMEOUT_MS = 20000;
/** How many failures in a row stop the player trying the next song. */
const MAX_FAILURES = 5;

export class Player extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */
  albumRows = /** @type {import("@lightstart/light/model/binder").LiveRows<AlbumRow>} */ (/** @type {unknown} */ (liveRows(this, albumModel, () => ({ order: [{ field: "system", direction: "asc" }, { field: "name", direction: "asc" }, { field: "artist", direction: "asc" }] }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */
  trackRows = /** @type {import("@lightstart/light/model/binder").LiveRows<TrackRow>} */ (/** @type {unknown} */ (liveRows(this, trackModel, () => ({}))));
  /** Every album with its tracks in track order, for the tile that previews the library. @type {import("@lightstart/light/signals").Computed<import("../../../backend/contract.ts").MusicAlbum[]>} */
  albums = computed(() => this.albumRows.value.map(({ system: _system, ...album }) => ({
    ...album,
    tracks: this._tracksOf(album.id).map(({ album: _album, ...entry }) => entry),
  })));
  /** @type {import("@lightstart/light/signals").Computed<Map<string, AlbumRow>>} */
  _albumsById = computed(() => new Map(this.albumRows.value.map((row) => [row.id, row])));
  /** @type {import("@lightstart/light/signals").Computed<Map<string, TrackRow>>} */
  _tracksById = computed(() => new Map(this.trackRows.value.map((row) => [row.id, row])));
  /** @type {import("@lightstart/light/signals").Signal<Map<string, string>>} */
  covers = signal(/** @type {Map<string, string>} */ (new Map()));
  hasTrack = signal(false);
  trackId = signal("");
  albumId = signal("");
  title = signal("");
  artist = signal("");
  album = signal("");
  year = signal(0);
  cover = signal("");
  playing = signal(false);
  position = signal(0);
  duration = signal(0);
  shuffle = signal(false);
  repeat = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<PlayStatus>} */
  status = signal(/** @type {PlayStatus} */ ({ state: "idle", trackId: "", problem: "" }));
  /** @type {import("@lightstart/light/signals").Signal<MusicReading>} */
  reading = signal(/** @type {MusicReading} */ (null));
  /** @type {import("@lightstart/light/signals").Computed<{ title: string, artist: string } | null>} */
  nowPlaying = computed(() => (this.playing.value && this.hasTrack.value ? { title: this.title.value, artist: this.artist.value } : null));

  /** @type {string[]} */
  _queue = [];
  /** @type {number} */
  _index = -1;
  /** @type {string[] | null} */
  _originalQueue = null;
  /** @type {HTMLAudioElement | null} */
  _audio = null;
  /** @type {import("@lightstart/light/signals").Emitter<number>} */
  pressedPlay = event();
  /** @type {Map<string, string>} */
  _trackUrls = new Map();
  /** @type {Map<string, Promise<string>>} */
  _trackRequests = new Map();
  /** @type {number} */
  _request = 0;
  /** @type {number} */
  _audioToken = 0;
  /** @type {number} */
  _failures = 0;
  /** @type {number} */
  _failToken = -1;
  /** @type {ReturnType<typeof setTimeout> | 0} */
  _retryTimer = 0;
  /** @type {number} */
  _retryDelayMs = RETRY_DELAY_MS;
  /** @type {number} */
  _timeoutMs = TRACK_TIMEOUT_MS;

  constructor() {
    super("player");
  }

  connected() {
    this.$own(backend().on("musicReading", (value) => this._musicReading(value)));
    void this._loadLibrary();
    return null;
  }

  /** The library as it is kept, then as a scan finds it. The page waits for neither. */
  async _loadLibrary() {
    try {
      await this.refresh();
      await this.scan();
      await this.refresh();
    } catch {
      // The rows kept so far stay; Music's own scan says what went wrong.
    }
  }

  disconnected() {
    this._cancelRetry();
    this._request += 1;
    this._audioToken = 0;
    return null;
  }

  /** The queue's track ids, as `media.now` carries them. @returns {string[]} */
  get queue() {
    return [...this._queue];
  }

  /** @returns {number} */
  get index() {
    return this._index;
  }

  /**
   * The audio element the player plays through (carlos-root's attachAudio makes it and wires its
   * events to the methods below), or null when it is gone.
   * @param {HTMLAudioElement | null} audio
   */
  useAudio(audio) {
    if (audio === null && this._audio !== null) {
      this._audio.pause();
      this._audio.removeAttribute("src");
      this._cancelRetry();
      this._request += 1;
      this._audioToken = 0;
    }
    this._audio = audio;
  }

  /** @returns {void} */
  audioTime() {
    this._updateProgress();
  }

  /** @returns {void} */
  audioMetadata() {
    this._updateDuration();
  }

  /** @param {boolean} playing */
  audioPlaying(playing) {
    if (this._audioToken !== 0 && this._audioToken !== this._request) return;
    if (this._audioToken === 0 && playing) return;
    const trackId = this._queue[this._index] ?? "";
    this.playing.value = playing;
    if (playing) {
      this._failures = 0;
      this._failToken = -1;
      this._cancelRetry();
      this._setStatus("playing", trackId, "");
      this._prefetchNext();
      return;
    }
    const state = this.status.peek().state;
    if (state === "opening" || state === "failed" || state === "idle") return;
    this._setStatus("paused", trackId, "");
  }

  /** @returns {void} */
  audioEnded() {
    this._ended();
  }

  /** @param {string} reason */
  audioFailed(reason) {
    this.playing.value = false;
    const token = this._audioToken !== 0 ? this._audioToken : this._request;
    this._fail("damaged", token);
    void this._log("warn", "player: could not play " + reason);
  }

  /** Reads the library's rows again, and lets go of a current track the library no longer has. @returns {Promise<void>} */
  async refresh() {
    try {
      await Promise.all([this.albumRows.refresh(), this.trackRows.refresh()]);
    } catch (error) {
      await this._log("warn", "player: " + String(error));
    }
    if (this._queue.length > 0 && this._entry() === null) this._clear();
    else this._publish();
    // The shell draws two covers: the song's (`_publish` asks for it) and the first album's, on the tile.
    const first = this.albumRows.value[0];
    if (first !== undefined && !this.covers.value.has(first.id)) await this._loadCovers([first.id]);
  }

  /** Scans Music into the models for an app's `music.scan`. @returns {Promise<null>} */
  async scan() {
    await act("music.scan", null);
    return null;
  }

  /** The backend's covers for an app's `music.covers`, each keyed by its album's id. @param {string[]} albumIds @returns {Promise<Array<{ id: string, data: string }>>} */
  async coverList(albumIds) {
    /** @type {Array<{ id: string, data: string }>} */
    const result = [];
    for (let at = 0; at < albumIds.length; at += COVER_BATCH) {
      const list = await backend().call.musicCovers(albumIds.slice(at, at + COVER_BATCH));
      if (!Array.isArray(list)) continue;
      for (const entry of list) result.push({ id: entry.albumId, data: entry.data });
    }
    return result;
  }

  /** @param {{ id: string }} album @returns {string} */
  coverOf(album) {
    return this.covers.value.get(album.id) ?? "";
  }

  /**
   * Plays a queue of library tracks by id, at `index`.
   * @param {string[]} trackIds
   * @param {number} index
   * @returns {Promise<void>}
   */
  async playQueue(trackIds, index) {
    if (trackIds.length === 0) return;
    this._cancelRetry();
    // A song picked from the queue itself moves to it; the order, shuffled or not, stays as it is seen.
    const same = trackIds.length === this._queue.length && trackIds.every((id, at) => id === this._queue[at]);
    if (same) this._index = Math.max(0, Math.min(index, trackIds.length - 1));
    else this._orderQueue(trackIds, index);
    this._setStatus("opening", this._queue[this._index] ?? "", "");
    if (this._entry() === null) {
      try {
        await Promise.all([this.albumRows.refresh(), this.trackRows.refresh()]);
      } catch {}
    }
    this._publish();
    await this._playCurrent(true);
  }

  /**
   * Loads a queue of library tracks by id without playing, as a tap on an album does.
   * @param {string[]} trackIds
   * @param {number} index
   */
  loadQueue(trackIds, index) {
    if (trackIds.length === 0) return;
    this._cancelRetry();
    this._orderQueue(trackIds, index);
    this.position.value = 0;
    this.duration.value = this._entry()?.track.duration ?? 0;
    this.playing.value = false;
    this._publish();
    const entry = this._entry();
    if (entry === null) return;
    this._setStatus("paused", entry.track.id, "");
    const token = ++this._request;
    this._audioToken = 0;
    void this._urlFor(entry.track).then((url) => {
      const audio = this._audio;
      if (token === this._request && url.length > 0 && this._queue[this._index] === entry.track.id && audio !== null && audio.src !== url) {
        audio.src = url;
        audio.load();
      }
    }).catch(() => {});
  }

  /**
   * A song shown as paused at `share` of its listed length, its audio left unloaded until played.
   * @param {number} share
   */
  cueFirst(share) {
    this._cancelRetry();
    const first = this.albumRows.value[0];
    if (first === undefined) return;
    const trackIds = this._tracksOf(first.id).map((track) => track.id);
    if (trackIds.length === 0) return;
    this._orderQueue(trackIds, 0);
    this._publish();
    const duration = this._entry()?.track.duration ?? 0;
    this.duration.value = duration;
    this.position.value = duration * share;
    this.playing.value = false;
    const trackId = this._entry()?.track.id ?? "";
    if (trackId.length > 0) this._setStatus("paused", trackId, "");
  }

  async play() {
    this._cancelRetry();
    if (this._entry() === null) {
      if (this.albumRows.value.length === 0) await this.refresh();
      const first = this.albumRows.value[0];
      if (first !== undefined) {
        const trackIds = this._tracksOf(first.id).map((track) => track.id);
        if (trackIds.length > 0) {
          this._orderQueue(trackIds, 0);
          await this._playCurrent(true);
        }
      }
      return;
    }
    await this._playCurrent(true);
  }

  pause() {
    this._cancelRetry();
    const audio = this._audio;
    if (audio === null) {
      this.playing.value = false;
      const trackId = this._queue[this._index] ?? "";
      if (this._entry() !== null) this._setStatus("paused", trackId, "");
      return;
    }
    audio.pause();
  }

  async toggle() {
    this._cancelRetry();
    const status = this.status.peek();
    if (status.state === "opening") {
      this._request += 1;
      this._audioToken = 0;
      const audio = this._audio;
      if (audio !== null) audio.pause();
      this.playing.value = false;
      this._setStatus("paused", status.trackId, "");
      return;
    }
    const audio = this._audio;
    if (this._entry() === null) {
      await this.play();
      return;
    }
    if (audio !== null && !audio.paused) {
      this.pause();
      return;
    }
    await this.play();
  }

  next() {
    this._step(1);
  }

  previous() {
    this._step(-1);
  }

  toggleShuffle() {
    this.setShuffle(!this.shuffle.value);
  }

  toggleRepeat() {
    this.setRepeat(!this.repeat.value);
  }

  /** @param {boolean} on */
  setShuffle(on) {
    this._cancelRetry();
    if (this.shuffle.value === on) return;
    this.shuffle.value = on;
    if (on) {
      this._originalQueue = this._queue.slice();
      const order = shuffledOrder(this._queue, this._index);
      this._queue = order.queue;
      this._index = order.index;
    } else if (this._originalQueue !== null) {
      const currentId = this._queue[this._index] ?? "";
      const order = restoreOrder(this._originalQueue, currentId);
      this._queue = order.queue;
      this._index = order.index;
      this._originalQueue = null;
    }
    this._publish();
  }

  /** @param {boolean} on */
  setRepeat(on) {
    this._cancelRetry();
    this.repeat.value = on;
  }

  /**
   * Replaces what is up next without interrupting the song; the track at `index` must be the one
   * sounding now.
   * @param {string[]} trackIds
   * @param {number} index
   */
  setQueue(trackIds, index) {
    this._cancelRetry();
    const current = this._queue[this._index];
    if (current === undefined || trackIds[index] !== current) throw new Error("media.queue's track at index is not the current track");
    // The order given is the order the person sees; shuffle keeps the original for when it is turned off.
    this._queue = trackIds.slice();
    this._index = index;
    if (this._originalQueue !== null) {
      const known = new Set(this._originalQueue);
      const kept = new Set(trackIds);
      this._originalQueue = [...this._originalQueue.filter((id) => kept.has(id)), ...trackIds.filter((id) => !known.has(id))];
    }
    this._publish();
    if (this.status.peek().state === "playing") this._prefetchNext();
  }

  /** @param {number} ratio */
  seek(ratio) {
    this._cancelRetry();
    const audio = this._audio;
    if (audio === null) return;
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : this.duration.value;
    if (duration <= 0) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    audio.currentTime = clamped * duration;
    this._updateProgress();
  }

  /** @param {string} albumId @returns {TrackRow[]} */
  _tracksOf(albumId) {
    return this.trackRows.value
      .filter((entry) => entry.album === albumId)
      .sort((left, right) => (left.track > 0 ? left.track : 9999) - (right.track > 0 ? right.track : 9999) || left.title.localeCompare(right.title));
  }

  /**
   * Puts a new queue in place, shuffled when shuffle is on: the asked song first, the rest after.
   * @param {string[]} trackIds
   * @param {number} index
   */
  _orderQueue(trackIds, index) {
    const at = Math.max(0, Math.min(index, trackIds.length - 1));
    if (this.shuffle.value) {
      this._originalQueue = trackIds.slice();
      const order = shuffledOrder(trackIds, at);
      this._queue = order.queue;
      this._index = order.index;
    } else {
      this._queue = trackIds.slice();
      this._index = at;
      this._originalQueue = null;
    }
  }

  /** @returns {QueueEntry | null} */
  _entry() {
    const id = this._queue[this._index];
    if (id === undefined) return null;
    const track = this._tracksById.value.get(id);
    if (track === undefined) return null;
    const album = this._albumsById.value.get(track.album);
    if (album === undefined) return null;
    return { album, track };
  }

  _publish() {
    const entry = this._entry();
    if (entry === null) {
      this.hasTrack.value = false;
      this.trackId.value = "";
      this.albumId.value = "";
      this.title.value = "";
      this.artist.value = "";
      this.album.value = "";
      this.year.value = 0;
      this.cover.value = "";
      return;
    }
    this.hasTrack.value = true;
    this.trackId.value = entry.track.id;
    this.albumId.value = entry.album.id;
    this.title.value = entry.track.title;
    this.artist.value = entry.track.artist.length > 0 ? entry.track.artist : entry.album.artist;
    this.album.value = entry.album.name;
    this.year.value = entry.album.year;
    this.cover.value = this.coverOf(entry.album);
    if (!this.covers.value.has(entry.album.id)) void this._loadCovers([entry.album.id]);
  }

  _clear() {
    this._cancelRetry();
    this._request += 1;
    this._audioToken = 0;
    this._failures = 0;
    this._failToken = -1;
    this._queue = [];
    this._index = -1;
    this._originalQueue = null;
    const audio = this._audio;
    if (audio !== null) {
      audio.pause();
      audio.removeAttribute("src");
    }
    this.position.value = 0;
    this.duration.value = 0;
    this.playing.value = false;
    this._publish();
    this._setStatus("idle", "", "");
  }

  /** @param {string[]} albumIds @returns {Promise<void>} */
  async _loadCovers(albumIds) {
    for (let at = 0; at < albumIds.length; at += COVER_BATCH) {
      try {
        const list = await backend().call.musicCovers(albumIds.slice(at, at + COVER_BATCH));
        if (!Array.isArray(list)) continue;
        const next = new Map(this.covers.value);
        for (const entry of list) {
          if (entry === null || typeof entry !== "object") continue;
          if (typeof entry.albumId !== "string" || typeof entry.data !== "string") continue;
          next.set(entry.albumId, entry.data);
        }
        this.covers.value = next;
        const entry = this._entry();
        if (entry !== null) this.cover.value = next.get(entry.album.id) ?? "";
      } catch (error) {
        await this._log("warn", "player: " + String(error));
      }
    }
  }

  /**
   * The track's URL, kept in the few-entry cache; one request per track at a time.
   * @param {TrackRow} track
   * @returns {Promise<string>}
   */
  async _urlFor(track) {
    const known = this._trackUrls.get(track.id);
    if (known !== undefined) return known;
    const pending = this._trackRequests.get(track.id);
    if (pending !== undefined) return pending;
    const request = this._fetchUrlWithTimeout(track).then((url) => {
      if (url.length > 0) {
        this._remember(track.id, url);
        return url;
      }
      return "";
    }).catch(async (error) => {
      await this._log("warn", "player: " + String(error));
      throw error;
    }).finally(() => {
      this._trackRequests.delete(track.id);
    });
    this._trackRequests.set(track.id, request);
    return request;
  }

  /**
   * The backend's answer for one track's URL: the stream URL on a machine, the bytes as a blob:
   * URL on carlOS; "" when the backend answered no data.
   * @param {TrackRow} track
   * @returns {Promise<string>}
   */
  async _fetchUrl(track) {
    const url = isNative() ? await this._blobFor(track.id) : await backend().call.musicStream(track.id);
    return typeof url === "string" ? url : "";
  }

  /**
   * The URL request, failing when it takes longer than `_timeoutMs`.
   * @param {TrackRow} track
   * @returns {Promise<string>}
   */
  async _fetchUrlWithTimeout(track) {
    if (!(this._timeoutMs > 0)) return this._fetchUrl(track);
    /** @type {ReturnType<typeof setTimeout> | 0} */
    let timer = 0;
    let late = false;
    const fetched = this._fetchUrl(track).then((url) => {
      if (late && url.startsWith("blob:")) URL.revokeObjectURL(url);
      return url;
    });
    try {
      return await Promise.race([
        fetched,
        new Promise((_resolve, reject) => {
          timer = setTimeout(() => {
            late = true;
            reject(new Error("the track's request timed out"));
          }, this._timeoutMs);
        }),
      ]);
    } finally {
      if (timer !== 0) clearTimeout(timer);
    }
  }

  /**
   * On carlOS the page is an installed app, which may not load media from an http: address (the
   * backend's loopback included): the track's bytes come over the bridge and play from a blob: URL.
   * @param {string} trackId
   * @returns {Promise<string>}
   */
  async _blobFor(trackId) {
    const answer = await backend().call.musicTrack(trackId);
    if (answer === null || typeof answer !== "object" || typeof answer.data !== "string" || answer.data.length === 0) return "";
    const decode = /** @type {{ fromBase64?: (text: string) => Uint8Array }} */ (/** @type {unknown} */ (Uint8Array)).fromBase64;
    let bytes;
    if (typeof decode === "function") bytes = decode(answer.data);
    else {
      const binary = atob(answer.data);
      bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    }
    return URL.createObjectURL(new Blob([/** @type {BlobPart} */ (bytes)], { type: answer.type.length > 0 ? answer.type : "audio/ogg" }));
  }

  /**
   * Keeps a few tracks' URLs; an older blob: one is let go, its file with it (a track is megabytes).
   * Never lets go of the current track or the next one.
   * @param {string} trackId
   * @param {string} url
   */
  _remember(trackId, url) {
    this._trackUrls.set(trackId, url);
    const playing = this._entry()?.track.id ?? this._queue[this._index] ?? "";
    const next = this._queue[this._index + 1] ?? "";
    for (const [id, old] of this._trackUrls) {
      if (this._trackUrls.size <= 3) break;
      if (id === playing || id === next || id === trackId) continue;
      this._trackUrls.delete(id);
      if (old.startsWith("blob:")) URL.revokeObjectURL(old);
    }
  }

  /** Lets go of a track's URL, so trying it again asks for the file again. @param {string} trackId */
  _forget(trackId) {
    const url = this._trackUrls.get(trackId);
    if (url === undefined) return;
    this._trackUrls.delete(trackId);
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
  }

  /** Fetches the next track's URL in the background once a song plays. @returns {void} */
  _prefetchNext() {
    const nextId = this._queue[this._index + 1];
    if (nextId === undefined) return;
    const current = this._queue[this._index];
    if (nextId === current) return;
    const track = this._tracksById.value.get(nextId);
    if (track === undefined) return;
    void this._urlFor(track).catch(() => {});
  }

  /** @param {boolean} fromPress @returns {Promise<void>} */
  async _playCurrent(fromPress) {
    const entry = this._entry();
    const audio = this._audio;
    this._cancelRetry();
    const token = ++this._request;
    this._audioToken = 0;
    if (entry === null) {
      if (audio !== null) audio.pause();
      if (this._queue.length > 0) this._fail("missing", token);
      return;
    }
    const loaded = audio !== null && audio.src.length > 0 && audio.src === this._trackUrls.get(entry.track.id);
    if (!loaded) {
      this._setStatus("opening", entry.track.id, "");
      // The song before stops as the next one opens: it must not sound under another's name, nor end and step again.
      if (audio !== null) audio.pause();
      this.position.value = 0;
      this.duration.value = entry.track.duration;
    }
    this._publish();
    if (audio === null) return;
    let url = "";
    try {
      url = await this._urlFor(entry.track);
    } catch {
      if (token !== this._request) return;
      this._fail("slow", token);
      return;
    }
    if (token !== this._request) return;
    if (url.length === 0) {
      this._fail("missing", token);
      return;
    }
    if (audio.src !== url) {
      audio.src = url;
      audio.load();
    }
    this._audioToken = token;
    this._publish();
    if (fromPress) this.pressedPlay.emit(performance.now());
    try {
      await audio.play();
    } catch (error) {
      if (token !== this._request) return;
      const name = typeof error === "object" && error !== null && "name" in error ? String(/** @type {{ name: unknown }} */ (error).name) : "";
      if (name === "AbortError") {
        if (this.status.peek().state === "opening") this._setStatus("paused", entry.track.id, "");
        return;
      }
      this._fail("damaged", token);
      await this._log("warn", "player: " + String(error));
      return;
    }
    if (token !== this._request) return;
    this.playing.value = true;
    this._failures = 0;
    this._failToken = -1;
    this._cancelRetry();
    if (!audio.paused) this._setStatus("playing", entry.track.id, "");
    this._prefetchNext();
    this._updateProgress();
  }

  /** @param {PlayProblem} problem @param {number} [token] */
  _fail(problem, token = this._request) {
    if (token !== this._request) return;
    if (this._failToken === token) return;
    this._failToken = token;
    const trackId = this._queue[this._index] ?? "";
    this.playing.value = false;
    if (problem === "damaged") this._forget(trackId);
    this._setStatus("failed", trackId, problem);
    this._failures += 1;
    this._cancelRetry();
    if (this._failures >= MAX_FAILURES) return;
    if (this._index < 0 || this._index >= this._queue.length - 1) return;
    this._retryTimer = setTimeout(() => {
      this._retryTimer = 0;
      if (this._failures >= MAX_FAILURES) return;
      this._step(1);
    }, this._retryDelayMs);
  }

  /** @param {PlayState} state @param {string} trackId @param {PlayProblem} problem */
  _setStatus(state, trackId, problem) {
    const current = this.status.peek();
    if (current.state === state && current.trackId === trackId && current.problem === problem) return;
    this.status.value = { state, trackId, problem };
  }

  /** @param {unknown} value */
  _musicReading(value) {
    if (typeof value !== "object" || value === null) return;
    const record = /** @type {Record<string, unknown>} */ (value);
    const done = record["done"];
    const total = record["total"];
    if (typeof done !== "number" || !Number.isFinite(done) || typeof total !== "number" || !Number.isFinite(total)) return;
    if (done >= total) {
      this.reading.value = null;
      return;
    }
    this.reading.value = { done, total };
  }

  _cancelRetry() {
    if (this._retryTimer === 0) return;
    clearTimeout(this._retryTimer);
    this._retryTimer = 0;
  }

  /** @param {number} delta */
  _step(delta) {
    this._cancelRetry();
    if (this._queue.length === 0) return;
    const next = stepIndex(this._index, this._queue.length, delta);
    if (next < 0) return;
    this._index = next;
    this._publish();
    void this._playCurrent(false);
  }

  _updateProgress() {
    const audio = this._audio;
    const entry = this._entry();
    if (audio === null || entry === null) return;
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : entry.track.duration;
    this.duration.value = Number.isFinite(duration) && duration > 0 ? duration : 0;
    this.position.value = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  }

  _updateDuration() {
    const audio = this._audio;
    const entry = this._entry();
    if (audio === null || entry === null) return;
    this.duration.value = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : entry.track.duration;
  }

  _ended() {
    if (this._entry() === null) return;
    const last = this._index >= this._queue.length - 1;
    if (this.repeat.value || !last) {
      this._step(1);
      return;
    }
    const audio = this._audio;
    if (audio !== null) audio.currentTime = 0;
    this.position.value = 0;
    this.playing.value = false;
    this._setStatus("paused", this._queue[this._index] ?? "", "");
  }

  /** @param {string} level @param {string} text @returns {Promise<void>} */
  async _log(level, text) {
    try {
      await backend().log(level, text);
    } catch {

    }
  }
}

export default new Player();
