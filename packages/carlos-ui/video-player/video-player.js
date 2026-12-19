/**
 * @file carlOS's one video player, drawn in the page: a `<video>` with the browser's controls off
 * and carlOS's own on top, its states (loading, buffering, preparing a copy, playing, paused,
 * ended, failed), its gestures and keys, and its fullscreen and keep-awake through the carlOS
 * host API when it is there, or the element's own fullscreen in a tab.
 */

import { defineComponent, translate } from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing, svg } from "@lightstart/light/html";
import {
  MAX_STATUS_POLLS,
  STATUS_POLL_MS,
  decideStatus,
  fetchStatus,
  requestConvert,
} from "./status.js";
import {
  AUTO_HIDE_MS,
  DOUBLE_TAP_MS,
  JUMP_SECONDS,
  KEY_STEP_SECONDS,
  PREPARE_REVEAL_MS,
  doubleTapSide,
  formatRemaining,
  formatTime,
  jumpTime,
  progressPercent,
  revealReady,
  seekPercent,
  shouldAutoHide,
} from "./timing.js";


/**
 * The player's icons, drawn inline in the shapes of carlOS's shell icons (system/shell/icons/os-*):
 * an app draws only the icons in its own icons/ folder, so a player that relied on lc-icon showed
 * empty buttons inside Photos.
 */
const ICONS = {
  play: svg`<path d="M8 5l11 7-11 7z" fill="currentColor"/>`,
  pause: svg`<path d="M8 5v14M16 5v14"/>`,
  max: svg`<rect x="5" y="5" width="14" height="14"/>`,
  restore: svg`<rect x="7" y="4" width="13" height="13"/><path d="M4 8v12h12"/>`,
  repeat: svg`<path d="M4 9a4 4 0 0 1 4-4h11M16 2l3 3-3 3M20 15a4 4 0 0 1-4 4H5M8 22l-3-3 3-3"/>`,
  left: svg`<path d="M15 6l-6 6 6 6"/>`,
  reload: svg`<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>`,
};

/**
 * One of the player's icons.
 * @param {keyof typeof ICONS} name
 * @param {number} [size]
 */
const icon = (name, size = 24) =>
  html`<svg class="vp-icon" width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/**
 * @param {string} text
 * @param {Record<string, unknown>} params
 * @returns {string}
 */
const fill = (text, params) => text.replace(/\{(\w+)\}/g, (match, key) => (key in params ? String(params[key]) : match));

/**
 * @param {string} key
 * @param {string} english
 * @param {Record<string, unknown>} [params]
 * @returns {string}
 */
const word = (key, english, params = {}) => translate("videoPlayer." + key, params) ?? fill(english, params);

/** @typedef {{ state: string, progress: number, codec: string, since: number, revealed: boolean }} Preparing */
/**
 * The app's carlOS client (`whenCarlos()` from `@carlos/host`), handed in as the `host` property:
 * @carlos/ui does not import the client, which itself depends on @carlos/ui.
 * @typedef {{ request: (method: string, args?: unknown) => Promise<unknown>, on: (name: string, fn: (value: unknown) => void) => () => void } | null} CarlosOrNull
 */

/** The partial arc drawn inside the preparing ring, as a share of its circumference. */
const SHARE_RADIUS = 8;
const SHARE_CIRCUMFERENCE = 2 * Math.PI * SHARE_RADIUS;

export default defineComponent({
  tag: "carlos-video-player",
  style: true,
  props: {
    src: T.string({ defaultValue: "" }),
    title: T.string({ defaultValue: "" }),
    poster: T.string({ defaultValue: "" }),
    autoplay: T.boolean({ defaultValue: true }),
    back: T.boolean({ defaultValue: true }),
  },
  events: {
    back: T.object({}),
    ended: T.object({}),
    fullscreen: T.object({}),
  },

  _failed: false,
  _reason: "",
  _preparing: /** @type {Preparing | null} */ (null),
  _loading: true,
  _buffering: false,
  _playing: false,
  _ended: false,
  _controlsShown: false,
  _time: 0,
  _duration: 0,
  _scrubbing: false,
  _scrubValue: 0,
  _flash: "",
  _fullscreen: false,
  _awake: false,
  _loadedSrc: /** @type {string | null} */ (null),
  _videoRef: /** @type {HTMLVideoElement | null} */ (null),
  _carlos: /** @type {CarlosOrNull} */ (null),
  _carlosKnown: false,
  _carlosPromise: /** @type {Promise<CarlosOrNull> | null} */ (null),
  _mql: /** @type {MediaQueryList | null} */ (null),
  _statusRun: 0,
  _polls: 0,
  _reloads: 0,
  _autoPlayTried: false,
  _convertAsked: false,
  _lastTapAt: 0,
  _tapTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  _hideTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  _flashTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  _pollTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),
  _prepRevealTimer: /** @type {ReturnType<typeof setTimeout> | null} */ (null),

  connected() {
    this._resetState();
    if (typeof document === "undefined" || typeof globalThis.addEventListener !== "function") return;
    const onKey = (/** @type {KeyboardEvent} */ event) => this._onKey(event);
    globalThis.addEventListener("keydown", onKey);
    this.$own(() => globalThis.removeEventListener("keydown", onKey));

    const onNativeFullscreen = () => this._readNativeFullscreen();
    document.addEventListener("fullscreenchange", onNativeFullscreen);
    this.$own(() => document.removeEventListener("fullscreenchange", onNativeFullscreen));

    const mql = typeof globalThis.matchMedia === "function" ? globalThis.matchMedia("(orientation: landscape)") : null;
    this._mql = mql;
    if (mql !== null) {
      const onOrientation = () => this._onOrientation();
      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", onOrientation);
        this.$own(() => mql.removeEventListener("change", onOrientation));
      } else if (typeof mql.addListener === "function") {
        mql.addListener(onOrientation);
        this.$own(() => {
          if (typeof mql.removeListener === "function") mql.removeListener(onOrientation);
        });
      }
    }

    // The app sets `host` as it draws the player; a microtask later it is there.
    const promise = Promise.resolve().then(() => /** @type {CarlosOrNull} */ (Reflect.get(this, "host") ?? null));
    this._carlosPromise = promise;
    void promise.then((carlos) => {
      if (!this.isConnected) return;
      this._carlosKnown = true;
      this._carlos = carlos;
      if (carlos === null) return;
      this.$own(carlos.on("window.fullscreen", (/** @type {unknown} */ value) => this._onFullscreenEvent(value)));
    });
  },

  firstUpdated() {
    this._syncSource();
  },

  updated() {
    this._syncSource();
  },

  disconnected() {
    this._statusRun += 1;
    this._clearAllTimers();
    this._setKeepAwake(false);
    if (this._fullscreen) {
      const carlos = this._carlosKnown ? this._carlos : null;
      if (carlos !== null) {
        try {
          void carlos.request("window.fullscreen", [false]).catch(() => {});
        } catch {}
      } else if (document.fullscreenElement !== null && typeof document.exitFullscreen === "function") {
        try {
          void document.exitFullscreen().catch(() => {});
        } catch {}
      }
      this._fullscreen = false;
    }
    this._mql = null;
  },

  _resetState() {
    this._failed = false;
    this._reason = "";
    this._preparing = null;
    this._loading = true;
    this._buffering = false;
    this._playing = false;
    this._ended = false;
    this._controlsShown = false;
    this._time = 0;
    this._duration = 0;
    this._scrubbing = false;
    this._scrubValue = 0;
    this._flash = "";
    this._fullscreen = false;
    this._awake = false;
    this._loadedSrc = null;
    this._videoRef = null;
    this._carlos = null;
    this._carlosKnown = false;
    this._carlosPromise = null;
    this._mql = null;
    this._statusRun = 0;
    this._polls = 0;
    this._reloads = 0;
    this._autoPlayTried = false;
    this._convertAsked = false;
    this._lastTapAt = 0;
    this._tapTimer = null;
    this._hideTimer = null;
    this._flashTimer = null;
    this._pollTimer = null;
    this._prepRevealTimer = null;
  },

  /** @returns {HTMLVideoElement | null} */
  _videoEl() {
    if (typeof HTMLVideoElement === "undefined" || typeof this.querySelector !== "function") return null;
    const found = this.querySelector('video[part~="carlos-video-player-video"]');
    const video = found instanceof HTMLVideoElement ? found : null;
    this._videoRef = video;
    return video;
  },

  _syncSource() {
    const video = this._videoEl();
    if (video === null) return;
    const poster = this.poster ?? "";
    if (video.poster !== poster) video.poster = poster;
    if (this.src !== this._loadedSrc) {
      this._loadedSrc = this.src;
      this._startSource(video);
    }
  },

  /** @param {HTMLVideoElement} video */
  _startSource(video) {
    this._clearAllTimers();
    this._statusRun += 1;
    this._setKeepAwake(false);
    this._failed = false;
    this._reason = "";
    this._preparing = null;
    this._loading = true;
    this._buffering = false;
    this._playing = false;
    this._ended = false;
    this._controlsShown = false;
    this._time = 0;
    this._duration = 0;
    this._scrubbing = false;
    this._scrubValue = 0;
    this._flash = "";
    this._autoPlayTried = false;
    this._convertAsked = false;
    this._polls = 0;
    this._reloads = 0;
    video.controls = false;
    video.playsInline = true;
    video.preload = "metadata";
    try {
      video.src = this.src;
    } catch {}
    if (this.src.length > 0) {
      try {
        video.load();
      } catch {}
    }
    this._requestRender();
  },

  _requestRender() {
    if (!this.isConnected) return;
    void this.$requestUpdate();
  },

  /** @returns {"failed" | "ended" | "preparing" | "buffering" | "loading" | "playing" | "paused"} */
  _deriveState() {
    if (this._failed) return "failed";
    if (this._ended) return "ended";
    if (this._preparing !== null) return "preparing";
    if (this._buffering) return "buffering";
    if (this._loading) return "loading";
    if (this._playing) return "playing";
    return "paused";
  },

  /** @param {string} state */
  _controlsVisible(state) {
    return this._controlsShown || state === "failed" || state === "preparing" || state === "loading" || state === "ended";
  },

  _clearHideTimer() {
    if (this._hideTimer !== null) clearTimeout(this._hideTimer);
    this._hideTimer = null;
  },

  _clearStatusTimers() {
    if (this._pollTimer !== null) clearTimeout(this._pollTimer);
    this._pollTimer = null;
    if (this._prepRevealTimer !== null) clearTimeout(this._prepRevealTimer);
    this._prepRevealTimer = null;
  },

  _clearAllTimers() {
    this._clearHideTimer();
    this._clearStatusTimers();
    if (this._tapTimer !== null) clearTimeout(this._tapTimer);
    this._tapTimer = null;
    if (this._flashTimer !== null) clearTimeout(this._flashTimer);
    this._flashTimer = null;
  },

  _scheduleHide() {
    this._clearHideTimer();
    if (!shouldAutoHide({ playing: this._playing, shown: this._controlsShown, ended: this._ended, scrubbing: this._scrubbing })) return;
    this._hideTimer = setTimeout(() => {
      this._hideTimer = null;
      if (!this.isConnected) return;
      if (!shouldAutoHide({ playing: this._playing, shown: this._controlsShown, ended: this._ended, scrubbing: this._scrubbing })) return;
      this._controlsShown = false;
      this._requestRender();
    }, AUTO_HIDE_MS);
  },

  _touchControls() {
    this._scheduleHide();
  },

  /** @returns {Promise<CarlosOrNull>} */
  async _carlosForAction() {
    if (this._carlosKnown) return this._carlos;
    return await (this._carlosPromise ?? Promise.resolve(/** @type {CarlosOrNull} */ (Reflect.get(this, "host") ?? null)));
  },

  /** @param {boolean} on */
  _setKeepAwake(on) {
    if (this._awake === on) return;
    this._awake = on;
    const send = (/** @type {CarlosOrNull} */ carlos) => {
      if (carlos === null || typeof carlos.request !== "function") return;
      try {
        const result = carlos.request("window.keepAwake", [on]);
        if (result !== null && typeof result === "object" && typeof result.catch === "function") result.catch(() => {});
      } catch {}
    };
    if (this._carlosKnown) {
      send(this._carlos);
      return;
    }
    const promise = this._carlosPromise;
    if (promise !== null) void promise.then((carlos) => send(carlos));
  },

  /** @param {boolean} on */
  _setFullscreen(on) {
    if (this._fullscreen === on) return;
    this._fullscreen = on;
    this._requestRender();
    this.$emit("fullscreen", { on });
  },

  /** @param {unknown} value */
  _onFullscreenEvent(value) {
    if (typeof value !== "object" || value === null) return;
    const on = Reflect.get(value, "on");
    if (typeof on === "boolean") this._setFullscreen(on);
    else if (on === undefined) this._setFullscreen(false);
  },

  _readNativeFullscreen() {
    const active = document.fullscreenElement === this || (this._videoRef !== null && document.fullscreenElement === this._videoRef);
    this._setFullscreen(active);
  },

  async _toggleFullscreen() {
    const next = !this._fullscreen;
    const carlos = await this._carlosForAction();
    if (carlos !== null) {
      try {
        const answer = await carlos.request("window.fullscreen", [next]);
        if (answer !== false && this.isConnected) this._setFullscreen(next);
      } catch {}
      return;
    }
    if (next) {
      try {
        if (typeof this.requestFullscreen === "function") await this.requestFullscreen();
        else {
          const video = this._videoEl();
          if (video !== null && typeof video.requestFullscreen === "function") await video.requestFullscreen();
        }
        if (this.isConnected) this._setFullscreen(true);
      } catch {}
    } else {
      try {
        if (document.fullscreenElement !== null && typeof document.exitFullscreen === "function") await document.exitFullscreen();
      } catch {}
      if (this.isConnected) this._setFullscreen(false);
    }
  },

  _onOrientation() {
    const landscape = this._mql !== null && this._mql.matches === true;
    if (landscape) {
      if (this._playing && !this._fullscreen) void this._toggleFullscreen();
    } else if (this._fullscreen) {
      void this._toggleFullscreen();
    }
  },

  /** @param {KeyboardEvent} event */
  _onKey(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select")) !== null) return;
    if (!this.isConnected) return;
    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      this._togglePlay();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this._jump(-KEY_STEP_SECONDS);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      this._jump(KEY_STEP_SECONDS);
    } else if (event.key === "f" || event.key === "F") {
      event.preventDefault();
      void this._toggleFullscreen();
    } else if (event.key === "Escape") {
      if (this._fullscreen) {
        event.preventDefault();
        void this._toggleFullscreen();
      }
    }
  },

  _onLoadedMetadata() {
    const video = this._videoEl();
    if (video === null) return;
    const duration = typeof video.duration === "number" && Number.isFinite(video.duration) ? video.duration : this._duration;
    if (duration !== this._duration) {
      this._duration = duration;
      this._requestRender();
    }
  },

  _onDuration() {
    const video = this._videoEl();
    if (video === null) return;
    const duration = typeof video.duration === "number" && Number.isFinite(video.duration) ? video.duration : this._duration;
    if (duration !== this._duration) {
      this._duration = duration;
      this._requestRender();
    }
  },

  _onReady() {
    const video = this._videoEl();
    if (video === null) return;
    const duration = typeof video.duration === "number" && Number.isFinite(video.duration) ? video.duration : this._duration;
    if (duration !== this._duration) this._duration = duration;
    this._loading = false;
    this._buffering = false;
    if (this.autoplay === true && !this._autoPlayTried && !this._failed && this._preparing === null && !this._ended) {
      this._autoPlayTried = true;
      void this._attemptPlay();
    } else if (video.paused && !this._failed && this._preparing === null && !this._ended) {
      this._controlsShown = true;
      this._syncPlayback();
    }
    this._requestRender();
  },

  _attemptPlay() {
    const video = this._videoEl();
    if (video === null) return;
    try {
      const result = video.play();
      if (result !== null && typeof result === "object" && typeof result.then === "function") {
        result.then(
          () => {
            if (this.isConnected) this._syncPlayback();
          },
          () => {
            if (!this.isConnected) return;
            if (!this._failed && this._preparing === null && !this._ended) {
              this._loading = false;
              this._controlsShown = true;
            }
            this._syncPlayback();
          },
        );
      } else {
        this._syncPlayback();
      }
    } catch {
      this._loading = false;
      this._controlsShown = true;
      this._syncPlayback();
    }
  },

  _syncPlayback() {
    const video = this._videoEl();
    if (video === null) return;
    const ended = video.ended === true || this._ended;
    const playing = video.paused !== true && !ended && !this._failed && this._preparing === null;
    const wasPlaying = this._playing;
    this._playing = playing;
    if (playing) {
      this._setKeepAwake(true);
      this._scheduleHide();
    } else {
      if (wasPlaying) this._controlsShown = true;
      this._setKeepAwake(false);
      this._clearHideTimer();
    }
    this._requestRender();
  },

  _onPlay() {
    const video = this._videoEl();
    if (video !== null && video.ended === true) {
      this._ended = true;
    } else {
      this._ended = false;
    }
    this._failed = false;
    this._loading = false;
    this._buffering = false;
    this._playing = true;
    this._setKeepAwake(true);
    if (this._controlsShown) this._scheduleHide();
    this._requestRender();
  },

  _onPlaying() {
    const video = this._videoEl();
    if (video !== null && video.ended === true) return;
    this._loading = false;
    this._buffering = false;
    this._playing = true;
    this._reloads = 0;
    this._setKeepAwake(true);
    if (this._controlsShown) this._scheduleHide();
    this._requestRender();
  },

  _onPause() {
    const video = this._videoEl();
    if (video !== null && video.ended === true) this._ended = true;
    this._playing = false;
    this._buffering = false;
    if (this._preparing === null && !this._failed && !this._ended) this._controlsShown = true;
    this._clearHideTimer();
    this._setKeepAwake(false);
    this._requestRender();
  },

  _onWaiting() {
    if (this._failed || this._preparing !== null || this._ended || this._loading) return;
    this._buffering = true;
    this._requestRender();
  },

  _onTimeUpdate() {
    const video = this._videoEl();
    if (video === null) return;
    let changed = false;
    const duration = typeof video.duration === "number" && Number.isFinite(video.duration) ? video.duration : this._duration;
    if (duration !== this._duration) {
      this._duration = duration;
      changed = true;
    }
    const current = typeof video.currentTime === "number" && Number.isFinite(video.currentTime) ? video.currentTime : this._time;
    if (!this._scrubbing && current !== this._time) changed = true;
    this._time = current;
    if (changed) this._requestRender();
  },

  _onEnded() {
    this._ended = true;
    this._playing = false;
    this._loading = false;
    this._buffering = false;
    this._controlsShown = true;
    this._clearHideTimer();
    this._setKeepAwake(false);
    this._requestRender();
    this.$emit("ended", {});
  },

  _onError() {
    if (this.src.length === 0 || this._failed || this._preparing !== null) return;
    const run = ++this._statusRun;
    this._clearStatusTimers();
    this._loading = false;
    this._buffering = false;
    this._playing = false;
    this._controlsShown = true;
    this._setKeepAwake(false);
    this._requestRender();
    void this._askStatus(run);
  },

  /** @param {number} run */
  async _askStatus(run) {
    const status = await fetchStatus(this.src);
    if (run !== this._statusRun || !this.isConnected) return;
    const step = decideStatus(status, this._convertAsked);
    if (step.kind === "failed") {
      const reason = step.reason.length > 0
        ? step.reason
        : status !== null && status.codec.length > 0
          ? word("codecReason", "Format: {codec}", { codec: status.codec })
          : "";
      this._fail(reason);
      return;
    }
    if (step.kind === "play") {
      this._reloadAndPlay();
      return;
    }
    if (step.kind === "convert") {
      this._convertAsked = true;
      this._showPreparing(status);
      void requestConvert(this.src);
      this._scheduleStatusPoll(run);
      return;
    }
    this._showPreparing(status);
    this._polls += 1;
    if (this._polls > MAX_STATUS_POLLS) {
      this._fail("");
      return;
    }
    this._scheduleStatusPoll(run);
  },

  /** @param {number} run */
  _scheduleStatusPoll(run) {
    if (this._pollTimer !== null) clearTimeout(this._pollTimer);
    this._pollTimer = setTimeout(() => {
      this._pollTimer = null;
      if (run !== this._statusRun || !this.isConnected) return;
      void this._askStatus(run);
    }, STATUS_POLL_MS);
  },

  /** @param {import("./status.js").VideoStatus | null} status */
  _showPreparing(status) {
    const now = Date.now();
    const previous = this._preparing;
    const since = previous !== null ? previous.since : now;
    const revealed = previous !== null && (previous.revealed || revealReady(previous.since, now));
    this._preparing = {
      state: status?.state ?? "waiting",
      progress: typeof status?.progress === "number" ? status.progress : 0,
      codec: status?.codec ?? "",
      since,
      revealed,
    };
    this._failed = false;
    this._reason = "";
    this._loading = false;
    this._buffering = false;
    this._playing = false;
    this._ended = false;
    this._controlsShown = true;
    this._clearHideTimer();
    if (!revealed) this._schedulePrepareReveal();
    this._requestRender();
  },

  _schedulePrepareReveal() {
    if (this._prepRevealTimer !== null || this._preparing === null) return;
    const since = this._preparing.since;
    const wait = Math.max(0, PREPARE_REVEAL_MS - (Date.now() - since));
    this._prepRevealTimer = setTimeout(() => {
      this._prepRevealTimer = null;
      if (!this.isConnected || this._preparing === null) return;
      if (!revealReady(this._preparing.since, Date.now())) return;
      this._preparing = { ...this._preparing, revealed: true };
      this._requestRender();
    }, wait);
  },

  _reloadAndPlay() {
    this._statusRun += 1;
    this._clearStatusTimers();
    this._preparing = null;
    this._failed = false;
    this._reason = "";
    this._ended = false;
    this._loading = true;
    this._buffering = false;
    this._playing = false;
    this._convertAsked = false;
    this._autoPlayTried = true;
    this._reloads += 1;
    if (this._reloads > 3) {
      this._fail("");
      return;
    }
    const video = this._videoEl();
    if (video !== null) {
      try {
        video.load();
      } catch {}
      void this._attemptPlay();
    }
    this._requestRender();
  },

  /** @param {string} reason */
  _fail(reason) {
    this._statusRun += 1;
    this._clearStatusTimers();
    this._clearHideTimer();
    if (this._tapTimer !== null) clearTimeout(this._tapTimer);
    this._tapTimer = null;
    if (this._flashTimer !== null) clearTimeout(this._flashTimer);
    this._flashTimer = null;
    this._flash = "";
    this._preparing = null;
    this._failed = true;
    this._reason = reason;
    this._loading = false;
    this._buffering = false;
    this._playing = false;
    this._ended = false;
    this._controlsShown = true;
    this._setKeepAwake(false);
    this._requestRender();
  },

  _togglePlay() {
    if (this._failed || this._preparing !== null || this._loading) return;
    const video = this._videoEl();
    if (video === null) return;
    if (this._ended || video.ended === true) {
      this._replay();
      return;
    }
    if (video.paused === true) {
      void this._attemptPlay();
    } else {
      try {
        video.pause();
      } catch {}
      this._playing = false;
      this._controlsShown = true;
      this._setKeepAwake(false);
      this._clearHideTimer();
    }
    this._requestRender();
  },

  _replay() {
    this._ended = false;
    this._loading = true;
    this._buffering = false;
    this._controlsShown = false;
    this._failed = false;
    this._reason = "";
    const video = this._videoEl();
    this._time = 0;
    if (video !== null) {
      try {
        video.currentTime = 0;
      } catch {}
    }
    void this._attemptPlay();
    this._requestRender();
  },

  /** @param {number} delta */
  _jump(delta) {
    const video = this._videoEl();
    if (video === null) return;
    let current = this._time;
    try {
      if (typeof video.currentTime === "number" && Number.isFinite(video.currentTime)) current = video.currentTime;
    } catch {}
    let duration = this._duration;
    try {
      if (typeof video.duration === "number" && Number.isFinite(video.duration)) duration = video.duration;
    } catch {}
    const next = jumpTime(current, delta, duration);
    try {
      video.currentTime = next;
    } catch {}
    this._time = next;
    if (this._ended && (duration <= 0 || next < duration)) this._ended = false;
    this._touchControls();
    this._requestRender();
  },

  /** @param {string} text */
  _showFlash(text) {
    this._flash = text;
    if (this._flashTimer !== null) clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => {
      this._flashTimer = null;
      if (!this.isConnected) return;
      this._flash = "";
      this._requestRender();
    }, 800);
    this._requestRender();
  },

  /** @param {MouseEvent} event */
  _onStageClick(event) {
    if (event.target instanceof Element && event.target.closest("button, input, label, [data-vp-interactive]") !== null) return;
    const state = this._deriveState();
    if (state === "failed" || state === "preparing" || state === "loading" || state === "ended") return;
    const now = Date.now();
    if (now - this._lastTapAt <= DOUBLE_TAP_MS) {
      this._lastTapAt = 0;
      if (this._tapTimer !== null) {
        clearTimeout(this._tapTimer);
        this._tapTimer = null;
      }
      const video = this._videoEl();
      const rect = video?.getBoundingClientRect();
      const width = rect?.width ?? 0;
      const x = event.clientX - (rect?.left ?? 0);
      const side = doubleTapSide(x, width);
      this._controlsShown = !this._controlsShown;
      if (side !== null) {
        this._jump(side === "back" ? -JUMP_SECONDS : JUMP_SECONDS);
        this._showFlash(side === "back" ? "−10" : "+10");
      }
      this._touchControls();
      this._requestRender();
      return;
    }
    this._lastTapAt = now;
    if (this._tapTimer !== null) clearTimeout(this._tapTimer);
    this._tapTimer = setTimeout(() => {
      this._tapTimer = null;
      this._lastTapAt = 0;
    }, DOUBLE_TAP_MS);
    this._controlsShown = !this._controlsShown;
    if (this._controlsShown) this._touchControls();
    else this._clearHideTimer();
    this._requestRender();
  },

  _onSeekStart() {
    const video = this._videoEl();
    let current = this._time;
    if (video !== null) {
      try {
        if (typeof video.currentTime === "number" && Number.isFinite(video.currentTime)) current = video.currentTime;
      } catch {}
    }
    this._scrubbing = true;
    this._scrubValue = current;
    this._clearHideTimer();
    this._requestRender();
  },

  /** @param {Event} event */
  _onSeekInput(event) {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const value = Number(input.value);
    this._scrubbing = true;
    this._scrubValue = Number.isFinite(value) ? value : 0;
    this._clearHideTimer();
    this._requestRender();
  },

  _commitSeek() {
    if (!this._scrubbing) return;
    const value = this._scrubValue;
    this._scrubbing = false;
    const video = this._videoEl();
    this._time = value;
    if (video !== null) {
      try {
        video.currentTime = value;
      } catch {}
    }
    if (this._ended && (this._duration <= 0 || value < this._duration)) this._ended = false;
    this._touchControls();
    this._requestRender();
  },

  render() {
    const state = this._deriveState();
    const duration = this._duration > 0 ? this._duration : 0;
    const displayRaw = this._scrubbing ? this._scrubValue : this._time;
    const displayTime = duration > 0 ? Math.min(duration, Math.max(0, displayRaw)) : Math.max(0, displayRaw);
    const remaining = Math.max(0, duration - displayTime);
    const controlsVisible = this._controlsVisible(state);
    const percent = seekPercent(displayTime, duration);
    const preparingRevealed = this._preparing !== null && (this._preparing.revealed || revealReady(this._preparing.since, Date.now()));
    const preparingPercent = this._preparing !== null ? progressPercent(this._preparing.progress) : 0;
    const shareDone = SHARE_CIRCUMFERENCE * (preparingPercent / 100);

    this.setAttribute("data-state", state);
    this.setAttribute("data-controls", controlsVisible ? "shown" : "hidden");
    this.toggleAttribute("data-fullscreen", this._fullscreen);

    return html`
      <div class="vp-stage" part="carlos-video-player-stage" @click=${(/** @type {MouseEvent} */ event) => this._onStageClick(event)}>
        <video
          class="vp-video"
          part="carlos-video-player-video"
          playsinline
          preload="metadata"
          @loadedmetadata=${() => this._onLoadedMetadata()}
          @durationchange=${() => this._onDuration()}
          @loadeddata=${() => this._onReady()}
          @canplay=${() => this._onReady()}
          @play=${() => this._onPlay()}
          @playing=${() => this._onPlaying()}
          @pause=${() => this._onPause()}
          @waiting=${() => this._onWaiting()}
          @timeupdate=${() => this._onTimeUpdate()}
          @ended=${() => this._onEnded()}
          @error=${() => this._onError()}
        ></video>

        ${state === "loading"
          ? html`<div class="vp-overlay" part="carlos-video-player-loading" role="status" aria-label=${word("loading", "Loading video")}>
              <carlos-busy-ring ?busy=${true} class="vp-ring">${icon("play", 20)}</carlos-busy-ring>
            </div>`
          : nothing}
        ${state === "buffering"
          ? html`<div class="vp-overlay" part="carlos-video-player-buffering" role="status" aria-label=${word("buffering", "Buffering")}>
              <carlos-busy-ring ?busy=${true} class="vp-ring">${icon("reload", 20)}</carlos-busy-ring>
            </div>`
          : nothing}
        ${state === "preparing"
          ? html`<div class="vp-overlay vp-preparing" part="carlos-video-player-preparing" role="status" aria-label=${word("preparingLabel", "Preparing video")}>
              <carlos-busy-ring ?busy=${true} class="vp-prep-ring" part="carlos-video-player-prep-ring">
                <svg class="vp-prep-share" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                  ${svg`<circle cx="12" cy="12" r=${SHARE_RADIUS} fill="none" stroke="currentColor" stroke-width="2" opacity="0.25"></circle><circle cx="12" cy="12" r=${SHARE_RADIUS} fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray=${SHARE_CIRCUMFERENCE + " " + SHARE_CIRCUMFERENCE} stroke-dashoffset=${String(SHARE_CIRCUMFERENCE - shareDone)} transform="rotate(-90 12 12)"></circle>`}
                </svg>
              </carlos-busy-ring>
              ${preparingRevealed
                ? html`<div class="vp-preparing-text" part="carlos-video-player-preparing-text">${word("preparing", "Preparing · {percent}%", { percent: preparingPercent })}</div>`
                : nothing}
            </div>`
          : nothing}
        ${state === "failed"
          ? html`<div class="vp-overlay vp-failed" part="carlos-video-player-failed" role="alert">
              <div class="vp-failed-title" part="carlos-video-player-failed-title">${word("failed", "This video can't be played")}</div>
              ${this._reason.length > 0
                ? html`<div class="vp-failed-reason" part="carlos-video-player-failed-reason">${this._reason}</div>`
                : nothing}
            </div>`
          : nothing}
        ${state === "ended"
          ? html`<div class="vp-overlay vp-ended" part="carlos-video-player-ended">
              <button type="button" class="vp-replay" part="carlos-video-player-replay" aria-label=${word("replay", "Replay")} @click=${(/** @type {MouseEvent} */ event) => { event.stopPropagation(); this._replay(); }}>${icon("repeat")}<span>${word("replay", "Replay")}</span></button>
            </div>`
          : nothing}

        <div class="vp-controls" part="carlos-video-player-controls" @click=${(/** @type {MouseEvent} */ event) => event.stopPropagation()}>
          <div class="vp-top" part="carlos-video-player-top">
            ${this.back !== false
              ? html`<button type="button" class="vp-button vp-back" part="carlos-video-player-back" aria-label=${word("back", "Back")} @click=${() => this.$emit("back", {})}>${icon("left")}</button>`
              : nothing}
            <span class="vp-title" part="carlos-video-player-title">${this.title}</span>
          </div>
          ${state === "playing" || state === "paused"
            ? html`<button type="button" class="vp-button vp-center" part="carlos-video-player-play" aria-label=${this._playing ? word("pause", "Pause") : word("play", "Play")} @click=${(/** @type {MouseEvent} */ event) => { event.stopPropagation(); this._togglePlay(); }}>
                ${icon(this._playing ? "pause" : "play")}
              </button>`
            : nothing}
          ${state === "playing" || state === "paused" || state === "buffering" || state === "ended"
            ? html`<div class="vp-bottom" part="carlos-video-player-bottom">
            <span class="vp-time vp-elapsed" part="carlos-video-player-elapsed">${formatTime(displayTime)}</span>
            <div class="vp-seek-wrap" part="carlos-video-player-seek-wrap">
              <input
                type="range"
                class="vp-seek"
                part="carlos-video-player-seek"
                role="slider"
                min="0"
                max=${String(duration)}
                step="0.1"
                .value=${String(displayTime)}
                aria-label=${word("seek", "Seek")}
                aria-valuetext=${word("timeOf", "{time} of {duration}", { time: formatTime(displayTime), duration: formatTime(duration) })}
                ?disabled=${duration <= 0}
                @pointerdown=${() => this._onSeekStart()}
                @input=${(/** @type {Event} */ event) => this._onSeekInput(event)}
                @change=${() => this._commitSeek()}
                @pointerup=${() => this._commitSeek()}
                @pointercancel=${() => this._commitSeek()}
              />
              ${this._scrubbing
                ? html`<span class="vp-seek-time" part="carlos-video-player-seek-time" style=${"left:" + String(percent) + "%"}>${formatTime(this._scrubValue)}</span>`
                : nothing}
            </div>
            <span class="vp-time vp-remaining" part="carlos-video-player-remaining">${formatRemaining(displayTime, duration)}</span>
            <button type="button" class="vp-button vp-fullscreen" part="carlos-video-player-fullscreen" aria-label=${this._fullscreen ? word("exitFullscreen", "Exit fullscreen") : word("fullscreen", "Fullscreen")} @click=${(/** @type {MouseEvent} */ event) => { event.stopPropagation(); void this._toggleFullscreen(); }}>${icon(this._fullscreen ? "restore" : "max")}</button>
          </div>`
            : nothing}
        </div>

        ${this._flash.length > 0
          ? html`<div class=${"vp-jump " + (this._flash.startsWith("+") ? "forward" : "back")} part="carlos-video-player-jump" role="status">${this._flash}</div>`
          : nothing}
      </div>
    `;
  },
});

/**
 * Video player
 *
 * @component
 * @tag carlos-video-player
 *
 * carlOS's one video player: a `<video>` with the browser's controls off and carlOS's own on top.
 * Tap the video to show or hide them, tap left or right twice to jump 10 seconds back or forward,
 * drag the seek bar to scrub (the time shows at the thumb; it seeks on release), play or pause in
 * the middle, and use Back or fullscreen at the top and foot. It asks carlOS's media route how a
 * video is (`?status`) and, when a browser cannot play it, asks for a playable copy (`?convert`)
 * and polls until the copy can be streamed or is ready, then reloads and plays. Fullscreen and
 * keeping the screen on go through the carlOS host API where it is present, else the element's own
 * fullscreen. It translates its English and Portuguese words through the `videoPlayer` dictionary
 * in `@carlos/ui/locales`.
 *
 * @prop {string} src The video's address, normally an app's `/.carlos/media/<hash>` URL.
 * @prop {string} title The title shown at the top.
 * @prop {string} poster An optional cover image URL.
 * @prop {boolean} autoplay Start playing when the video is ready (default true).
 * @prop {boolean} back Show the player's own Back button (default true).
 *
 * @event back - The Back button was pressed.
 * @event ended - The video reached its end.
 * @event fullscreen - Entered or left fullscreen: `{ on }`.
 *
 * @part carlos-video-player-stage - The tap surface over the video.
 * @part carlos-video-player-video - The video element.
 * @part carlos-video-player-controls - The controls layer.
 * @part carlos-video-player-top - The title and Back bar.
 * @part carlos-video-player-back - The Back button.
 * @part carlos-video-player-title - The title.
 * @part carlos-video-player-play - The centre play or pause button.
 * @part carlos-video-player-bottom - The seek bar, times and fullscreen button.
 * @part carlos-video-player-elapsed - The elapsed time.
 * @part carlos-video-player-seek-wrap - The seek bar's wrapper.
 * @part carlos-video-player-seek - The seek range.
 * @part carlos-video-player-seek-time - The dragged time at the thumb.
 * @part carlos-video-player-remaining - The remaining time.
 * @part carlos-video-player-fullscreen - The fullscreen button.
 * @part carlos-video-player-loading - The loading ring.
 * @part carlos-video-player-buffering - The buffering ring.
 * @part carlos-video-player-preparing - The preparing a copy overlay.
 * @part carlos-video-player-prep-ring - The preparing ring with its progress arc.
 * @part carlos-video-player-preparing-text - The preparing percentage, shown after two seconds.
 * @part carlos-video-player-ended - The ended overlay.
 * @part carlos-video-player-replay - The Replay button.
 * @part carlos-video-player-failed - The failed overlay.
 * @part carlos-video-player-failed-title - The failed message.
 * @part carlos-video-player-failed-reason - The reason line when known.
 * @part carlos-video-player-jump - The brief −10/+10 mark.
 */
