/**
 * @file The fullscreen player: a <video> over everything with Streaming's own controls (back,
 * title and provider, ten seconds back and on, pause, the scrub bar with time and time left, and
 * captions when a track exists). Controls show on a tap and hide after three seconds of play.
 * The position is saved every five seconds, on pause and on close; near the end the next film
 * from the same shelf is offered. Esc and Back close it, Space pauses and the arrows seek.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { currentRoute, navigate } from "@lightstart/app/web";
import streaming from "../controllers/streaming.ts";
import { filmPath, partOfQuery, playPath, providerOfQuery, restartOfQuery } from "../lib/films.ts";
import {
  CONTROLS_HIDE_MS,
  SEEK_STEP_SECONDS,
  createProgressSaver,
  formatClock,
  formatLength,
  formatTimeLeft,
  isNearEnd,
  progressFraction,
} from "../lib/playback.ts";
import { saveProgress } from "../store/progress.ts";
import { filmArt } from "./parts.js";

/** @typedef {import("../providers/types.ts").FilmDetails} FilmDetails */
/** @typedef {import("../providers/types.ts").Film} Film */
/** @typedef {import("../lib/playback.ts").ProgressSaver} ProgressSaver */

class StreamingPlayer extends View.props({ id: "" }) {
  static icons = ["chevron-left", "tv", "captions", "rotate-ccw", "rotate-cw", "play", "pause", "refresh-cw"];

  /** @type {import("@lightstart/light/signals").Signal<FilmDetails | null>} */
  film = signal(/** @type {FilmDetails | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loading = signal(true);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  failed = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  playing = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  currentTime = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  duration = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  controlsVisible = signal(true);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  partIndex = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  captionsAvailable = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  captionsOn = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<Film | null>} */
  nextFilm = signal(/** @type {Film | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  nextShelf = signal("");

  /** @type {string} */
  _key = "";
  /** @type {string} */
  _providerId = "archive";
  /** @type {HTMLVideoElement | null} */
  _video = null;
  /** @type {ProgressSaver | null} */
  _saver = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _hideTimer = null;
  _startAt = 0;
  _startApplied = false;
  _nextWanted = false;
  _seeking = false;
  _closed = false;

  connected() {
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") {
        event.preventDefault();
        this._close();
      } else if (event.key === " " || event.code === "Space") {
        const target = event.target;
        if (target instanceof HTMLElement && target.closest("button, input, textarea, select") !== null) return;
        event.preventDefault();
        this._togglePlay();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        this._seekBy(-SEEK_STEP_SECONDS);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        this._seekBy(SEEK_STEP_SECONDS);
      }
    };
    document.addEventListener("keydown", onKey);
    this.$own(() => document.removeEventListener("keydown", onKey));
    return this._load();
  }

  updated() {
    const video = this.$("video.st-video");
    if (video instanceof HTMLVideoElement) this._video = video;
    void this._load();
  }

  disconnected() {
    if (this._hideTimer !== null) clearTimeout(this._hideTimer);
    this._hideTimer = null;
    if (!this._closed) this._persist("close");
    this._closed = true;
    this._leaveTheatre();
    return null;
  }

  /** @param {FilmDetails} film */
  _partLabel(film) {
    const index = this.partIndex.value;
    const part = film.parts[index];
    if (part === undefined) return "";
    if (film.parts.length <= 1) return "";
    return part.label.length > 0 ? part.label : t("streaming.player.partOf", { number: index + 1, total: film.parts.length });
  }

  async _load() {
    const providerId = providerOfQuery(currentRoute.value?.query);
    const query = currentRoute.value?.query;
    const restart = restartOfQuery(query);
    const requestedPart = partOfQuery(query);
    const key = [providerId, this.id, restart ? "1" : "0", String(requestedPart)].join("|");
    if (key === this._key) return;
    this._key = key;
    this._providerId = providerId;
    this._closed = false;
    this.loading.value = true;
    this.failed.value = false;
    this.film.value = null;
    this.playing.value = false;
    this.currentTime.value = 0;
    this.duration.value = 0;
    this.controlsVisible.value = true;
    this.partIndex.value = requestedPart;
    this.nextFilm.value = null;
    this.nextShelf.value = "";
    this._nextWanted = false;
    this._startApplied = false;
    this._startAt = 0;
    await streaming.load();
    try {
      const details = await streaming.film(providerId, this.id);
      if (key !== this._key) return;
      if (details.parts.length === 0) {
        this.film.value = details;
        this.loading.value = false;
        this.failed.value = true;
        return;
      }
      const progress = restart ? null : await streaming.progressFor(providerId, this.id);
      const clampedPart = Math.min(Math.max(0, requestedPart), details.parts.length - 1);
      const storedPart = progress !== null && progress.part >= 0 && progress.part < details.parts.length ? progress.part : 0;
      const partIndex = requestedPart > 0 ? clampedPart : restart ? 0 : storedPart;
      this.partIndex.value = partIndex;
      this._startAt = progress !== null && !restart && progress.part === partIndex && progress.position > 0 ? progress.position : 0;
      this.film.value = details;
      this._saver = createProgressSaver((input) => {
        const current = this.film.value;
        if (current === null) return;
        void saveProgress({
          providerId: current.providerId,
          filmId: current.id,
          title: current.title,
          poster: current.poster,
          position: input.position,
          duration: input.duration,
          part: input.part,
          updated: Date.now(),
        }).then(() => streaming.refreshProgress()).catch(() => {});
      }, { start: this._startAt });
      this.loading.value = false;
      this._requestTheatre();
      void this.$requestUpdate();
    } catch {
      if (key === this._key) {
        this.loading.value = false;
        this.failed.value = true;
      }
    }
  }

  async _requestTheatre() {
    try {
      if (typeof document.documentElement.requestFullscreen === "function" && document.fullscreenElement === null)
        await document.documentElement.requestFullscreen();
    } catch {
      // A browser without permission leaves the player in the page.
    }
    try {
      const orientation = screen.orientation;
      if (orientation !== undefined && typeof orientation.lock === "function") await orientation.lock("landscape");
    } catch {
      // Desktop browsers and phones that refuse leave the orientation as it is.
    }
  }

  _leaveTheatre() {
    try {
      if (document.fullscreenElement !== null && typeof document.exitFullscreen === "function") void document.exitFullscreen().catch(() => {});
    } catch {
      // Already out of fullscreen.
    }
    try {
      const orientation = screen.orientation;
      if (orientation !== undefined && typeof orientation.unlock === "function") orientation.unlock();
    } catch {
      // Orientation was never locked.
    }
  }

  _input(position = this.currentTime.value) {
    const video = this._video;
    const duration = video !== null && Number.isFinite(video.duration) ? video.duration : this.duration.value;
    const at = video !== null && Number.isFinite(video.currentTime) ? video.currentTime : position;
    return {
      position: Math.max(0, at),
      duration: Number.isFinite(duration) ? Math.max(0, duration) : 0,
      part: this.partIndex.value,
    };
  }

  /** @param {"tick" | "pause" | "close"} kind */
  _persist(kind) {
    if (this._saver === null) return;
    const input = this._input();
    if (kind === "tick") this._saver.tick(input);
    else if (kind === "pause") this._saver.pause(input);
    else this._saver.close(input);
  }

  _scheduleHide() {
    if (this._hideTimer !== null) clearTimeout(this._hideTimer);
    this._hideTimer = null;
    if (!this.playing.value) return;
    this._hideTimer = setTimeout(() => {
      this._hideTimer = null;
      if (this.playing.value && this.isConnected) this.controlsVisible.value = false;
    }, CONTROLS_HIDE_MS);
  }

  _showControls() {
    this.controlsVisible.value = true;
    this._scheduleHide();
  }

  _toggleControls() {
    if (this.controlsVisible.value && this.playing.value) {
      this.controlsVisible.value = false;
      if (this._hideTimer !== null) clearTimeout(this._hideTimer);
      this._hideTimer = null;
    } else {
      this._showControls();
    }
  }

  _togglePlay() {
    const video = this._video;
    if (video === null) return;
    if (video.paused || video.ended) void video.play().catch(() => {});
    else video.pause();
    this._showControls();
  }

  /** @param {number} delta */
  _seekBy(delta) {
    const video = this._video;
    if (video === null || !Number.isFinite(video.duration)) return;
    const next = Math.min(Math.max(0, video.currentTime + delta), video.duration);
    video.currentTime = next;
    this.currentTime.value = next;
    this._saver?.reset(next);
    this._showControls();
  }

  _loadedMetadata() {
    const video = this._video;
    if (video === null) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    this.duration.value = duration;
    this.captionsAvailable.value = video.textTracks.length > 0;
    if (!this._startApplied && this._startAt > 0 && this._startAt < duration) {
      try {
        video.currentTime = this._startAt;
      } catch {
        // Seeking before the browser can is left for the next play.
      }
    }
    this._startApplied = true;
    this._saver?.reset(Number.isFinite(video.currentTime) ? video.currentTime : 0);
    this._showControls();
    void video.play().catch(() => {});
  }

  _timeUpdate() {
    const video = this._video;
    if (video === null) return;
    this.currentTime.value = video.currentTime;
    this._persist("tick");
    if (isNearEnd(video.currentTime, video.duration) && !this._nextWanted) {
      this._nextWanted = true;
      void this._findNext();
    }
  }

  async _findNext() {
    const film = this.film.value;
    if (film === null) return;
    try {
      const next = await streaming.nextFilmFor(film.id);
      if (next === null) return;
      if (this.film.value?.id !== film.id) return;
      const shelf = streaming.shelves().find((entry) => entry.id === next.shelfId);
      this.nextShelf.value = shelf === undefined ? "" : shelf.title.toLowerCase();
      this.nextFilm.value = next.film;
    } catch {
      // No next card when the shelf cannot be read.
    }
  }

  _pauseEvent() {
    this.playing.value = false;
    this.controlsVisible.value = true;
    if (this._hideTimer !== null) clearTimeout(this._hideTimer);
    this._hideTimer = null;
    this._persist("pause");
  }

  _playEvent() {
    this.playing.value = true;
    this._showControls();
  }

  _ended() {
    const film = this.film.value;
    if (film === null) return;
    this.playing.value = false;
    const nextIndex = this.partIndex.value + 1;
    if (nextIndex < film.parts.length) {
      this._persist("pause");
      this._startAt = 0;
      this._startApplied = false;
      this._saver?.reset(0);
      this.partIndex.value = nextIndex;
      this.currentTime.value = 0;
      this._showControls();
      return;
    }
    this._persist("pause");
    this.controlsVisible.value = true;
  }

  _error() {
    this.playing.value = false;
    this.failed.value = true;
  }

  _retry() {
    this.failed.value = false;
    const video = this._video;
    if (video !== null) {
      video.load();
      void video.play().catch(() => {});
    }
  }

  _close() {
    if (this._closed) return;
    this._closed = true;
    this._persist("close");
    const video = this._video;
    if (video !== null) {
      try {
        video.pause();
      } catch {
        // The element is going away.
      }
    }
    this._leaveTheatre();
    const film = this.film.value;
    navigate(filmPath(this._providerId, film?.id ?? this.id));
  }

  _goNext() {
    const next = this.nextFilm.value;
    if (next === null) return;
    this._closed = true;
    this._persist("close");
    this._leaveTheatre();
    navigate(playPath(next.providerId, next.id));
  }

  _toggleCaptions() {
    const video = this._video;
    if (video === null || video.textTracks.length === 0) return;
    const next = !this.captionsOn.value;
    this.captionsOn.value = next;
    for (const track of Array.from(video.textTracks)) track.mode = next ? "showing" : "disabled";
    this._showControls();
  }

  /**
   * @param {number} clientX
   * @param {HTMLElement} bar
   */
  _barFraction(clientX, bar) {
    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }

  /**
   * @param {number} clientX
   * @param {HTMLElement} bar
   */
  _seekAt(clientX, bar) {
    const video = this._video;
    if (video === null || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const at = this._barFraction(clientX, bar) * video.duration;
    video.currentTime = at;
    this.currentTime.value = at;
    this._saver?.reset(at);
  }

  /** @param {PointerEvent} event */
  _barDown(event) {
    const bar = event.currentTarget;
    if (!(bar instanceof HTMLElement)) return;
    event.stopPropagation();
    this._seeking = true;
    try {
      bar.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic pointers cannot be captured; the element still receives moves in a real browser.
    }
    this._seekAt(event.clientX, bar);
    this._showControls();
  }

  /** @param {PointerEvent} event */
  _barMove(event) {
    if (!this._seeking) return;
    const bar = event.currentTarget;
    if (bar instanceof HTMLElement) this._seekAt(event.clientX, bar);
  }

  /** @param {PointerEvent} event */
  _barUp(event) {
    if (!this._seeking) return;
    this._seeking = false;
    const bar = event.currentTarget;
    if (bar instanceof HTMLElement) this._seekAt(event.clientX, bar);
  }

  /** @param {FilmDetails} film */
  _controls(film) {
    const provider = streaming.providerById(film.providerId);
    const providerName = provider === null ? film.providerId : provider.name;
    const duration = this.duration.value;
    const position = this.currentTime.value;
    const total = duration > 0 ? duration : (film.minutes ?? 0) * 60;
    const fraction = progressFraction(position, total);
    const next = this.nextFilm.value;
    const partLabel = this._partLabel(film);
    return html`<div class="st-player-ui" @click=${(/** @type {MouseEvent} */ event) => event.stopPropagation()}>
      <div class="st-player-top">
        <button type="button" class="st-pib" aria-label=${t("streaming.player.back")} @click=${() => this._close()}><lc-icon name="chevron-left" size="22"></lc-icon></button>
        <div class="st-player-title">
          <div class="st-player-title-main">${film.title}</div>
          <div class="st-player-title-sub">${providerName}${film.year === null || film.year === undefined ? "" : ", " + film.year}${partLabel.length > 0 ? " · " + partLabel : ""}</div>
        </div>
        <span class="st-player-sp"></span>
        ${this.captionsAvailable.value ? html`<button type="button" class=${"st-pib" + (this.captionsOn.value ? " on" : "")} aria-label=${t("streaming.player.captions")} aria-pressed=${this.captionsOn.value ? "true" : "false"} @click=${() => this._toggleCaptions()}><lc-icon name="captions" size="20"></lc-icon></button>` : nothing}
        <span class="st-pib st-pib-static" aria-hidden="true"><lc-icon name="tv" size="20"></lc-icon></span>
      </div>
      <div class="st-player-mid">
        <button type="button" class="st-pib" aria-label=${t("streaming.player.back10")} @click=${() => this._seekBy(-SEEK_STEP_SECONDS)}><lc-icon name="rotate-ccw" size="30"></lc-icon></button>
        <button type="button" class="st-pbig" aria-label=${this.playing.value ? t("streaming.player.pause") : t("streaming.player.play")} @click=${() => this._togglePlay()}><lc-icon name=${this.playing.value ? "pause" : "play"} size="30"></lc-icon></button>
        <button type="button" class="st-pib" aria-label=${t("streaming.player.forward10")} @click=${() => this._seekBy(SEEK_STEP_SECONDS)}><lc-icon name="rotate-cw" size="30"></lc-icon></button>
      </div>
      ${next === null ? nothing : html`<button type="button" class="st-nextup" @click=${() => this._goNext()}>
        <span class="st-nextup-th">${filmArt(next, { width: 96, height: 54 })}</span>
        <span class="st-nextup-text">
          <span class="st-caption">${this.nextShelf.value.length > 0 ? t("streaming.player.nextIn", { shelf: this.nextShelf.value }) : t("streaming.player.next")}</span>
          <span class="st-nextup-name">${next.title}</span>
          <span class="st-caption">${formatLength(next.minutes)}</span>
        </span>
      </button>`}
      <div class="st-player-bot">
        <span class="st-tabular">${formatClock(position)}</span>
        <div class="st-player-bar" role="slider" tabindex="0" aria-label=${t("streaming.player.seek")} aria-valuemin="0" aria-valuemax=${String(Math.round(total))} aria-valuenow=${String(Math.round(position))}
          @pointerdown=${(/** @type {PointerEvent} */ event) => this._barDown(event)}
          @pointermove=${(/** @type {PointerEvent} */ event) => this._barMove(event)}
          @pointerup=${(/** @type {PointerEvent} */ event) => this._barUp(event)}
          @pointercancel=${(/** @type {PointerEvent} */ event) => this._barUp(event)}>
          <i style=${"width:" + (fraction * 100).toFixed(2) + "%"}></i>
          <b style=${"left:" + (fraction * 100).toFixed(2) + "%"}></b>
        </div>
        <span class="st-tabular">${total > 0 ? formatTimeLeft(Math.max(0, total - position)) : ""}</span>
      </div>
    </div>`;
  }

  _screen() {
    if (this.loading.value) return html`<div class="st-player"><div class="st-player-loading">${t("streaming.player.loading")}</div></div>`;
    const film = this.film.value;
    if (this.failed.value || film === null) {
      return html`<div class="st-player">
        <div class="st-player-fail">
          <p>${film !== null && film.parts.length === 0 ? t("streaming.film.noPlayable") : t("streaming.player.error")}</p>
          <div class="st-player-fail-actions">
            ${film !== null && film.parts.length > 0 ? html`<button type="button" class="st-retry" @click=${() => this._retry()}><lc-icon name="refresh-cw" size="16"></lc-icon><span>${t("streaming.player.retry")}</span></button>` : nothing}
            <button type="button" class="st-retry" @click=${() => this._close()}><lc-icon name="chevron-left" size="16"></lc-icon><span>${t("streaming.player.back")}</span></button>
          </div>
        </div>
      </div>`;
    }
    const part = film.parts[this.partIndex.value] ?? film.parts[0];
    if (part === undefined) return html`<div class="st-player"><div class="st-player-loading">${t("streaming.film.noPlayable")}</div></div>`;
    const video = html`<video class="st-video" part=${this.partIndex.value} src=${part.url} playsinline preload="metadata"
      poster=${film.poster.length > 0 ? film.poster : nothing}
      aria-label=${t("streaming.player.videoLabel")}
      @loadedmetadata=${() => this._loadedMetadata()}
      @play=${() => this._playEvent()}
      @playing=${() => this._playEvent()}
      @pause=${() => this._pauseEvent()}
      @ended=${() => this._ended()}
      @timeupdate=${() => this._timeUpdate()}
      @error=${() => this._error()}></video>`;
    return html`<div class=${"st-player" + (streaming.desktop.value ? " dsk" : "")} @click=${() => this._toggleControls()}>
      ${key(this.partIndex.value, video)}
      ${this.controlsVisible.value ? this._controls(film) : nothing}
    </div>`;
  }

  render() {
    return this._screen();
  }
}

View.register("streaming-player", StreamingPlayer);
