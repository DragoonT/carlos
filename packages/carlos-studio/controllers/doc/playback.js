/**
 * The document's clock: the rAF loop behind `playing`, audio prepare/start/stop,
 * and HTMLVideoElement sync.
 *
 * Two playheads, on purpose. `_rawPlayheadMs` is exact and advances every
 * animation frame; it is what the loop, audio, video sync and any edit placed
 * "at the playhead" read, through `playheadNow()`. `playheadMs` is the reactive
 * one every template binds, and it publishes at most once per `PUBLISH_MS`, so
 * neither playback nor a scrub drag re-renders the editor sixty times a second. A
 * canvas that
 * needs a frame-rate redraw subscribes with `onFrame()` and draws from
 * `playheadNow()` instead of binding the property.
 */
import { defineMixin } from "@lightstart/light/controller";
import { prepareAudio, startAudio, stopAudio } from "./playback-audio.js";
import { resetVideoSources, syncVideoSources } from "../../render/video-sources.js";
import { getFs } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */


const PUBLISH_MS = 100;

export const docPlayback = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    playing: false,
    loop: true,
  },
  _rawPlayheadMs: 0,
  _publishTimer: /** @type {number | ReturnType<typeof setTimeout>} */ (0),
  _frameListeners: /** @type {Set<() => void>} */ (new Set()),
  _rafHandle: 0,
  _playStartedAt: 0,
  _playStartedFromMs: 0,

  playheadNow() {
    return this._rawPlayheadMs;
  },

  /**
   * Run `cb` on every frame the clock advances. Returns the unsubscribe, so a
   * view wraps it in `$own`. The controller announces the frame and holds no
   * reference to the listener's owner.
   * @param {() => void} cb
   * @returns {() => void}
   */
  onFrame(cb) {
    this._frameListeners.add(cb);
    return () => { this._frameListeners.delete(cb); };
  },

  _emitFrame() {
    for (const cb of this._frameListeners)
      try { cb(); } catch (e) { console.warn("[studio] frame listener failed:", e); }
  },

  /** @param {number} ms */
  _advance(ms) {
    this._rawPlayheadMs = Number.isFinite(ms) ? ms : 0;
    if (!this._publishTimer)
      this._publishTimer = setTimeout(() => {
        this._publishTimer = 0;
        this.playheadMs = this._rawPlayheadMs;
      }, PUBLISH_MS);
    this._emitFrame();
  },

  _flushPlayhead() {
    if (this._publishTimer) { clearTimeout(this._publishTimer); this._publishTimer = 0; }
    if (this.playheadMs !== this._rawPlayheadMs) this.playheadMs = this._rawPlayheadMs;
  },

  _resetPlayhead() {
    if (this._publishTimer) { clearTimeout(this._publishTimer); this._publishTimer = 0; }
    this._rawPlayheadMs = 0;
    this.playheadMs = 0;
    this._emitFrame();
  },

  syncVideos() {
    const t = this.activeTimeline;
    if (!t) return;
    syncVideoSources({ timeline: t, assets: this.assets, playheadMs: this._rawPlayheadMs, playing: this.playing });
  },

  _cancelRaf() {
    if (this._rafHandle) { cancelAnimationFrame(this._rafHandle); this._rafHandle = 0; }
  },

  _tick() {
    const t = this.activeTimeline;
    if (!this.playing || !t) return;
    const dur = t.meta?.duration ?? 0;
    const now = performance.now();
    let next = this._playStartedFromMs + (now - this._playStartedAt);
    if (next >= dur)
      if (this.loop) {
        this._playStartedAt = now;
        this._playStartedFromMs = 0;
        next = 0;
        resetVideoSources({ timeline: t, assets: this.assets });
        startAudio(0).catch(() => {});
      } else {
        this._advance(dur);
        this.pause();
        return;
      }
    this._advance(next);
    this.syncVideos();
    this._rafHandle = requestAnimationFrame(() => this._tick());
  },

  async play() {
    const t = this.activeTimeline;
    if (!t) return;
    const dur = t.meta?.duration ?? 0;
    if (this._rawPlayheadMs >= dur - 1) this._advance(0);
    this._playStartedFromMs = this._rawPlayheadMs;
    this.playing = true;
    try {
      const fs = getFs();
      if (fs) await prepareAudio({ slug: this.activeSlug, timeline: t, fs });
      if (this.playing) await startAudio(this._rawPlayheadMs);
    } catch (e) { console.warn("[studio] audio prep failed:", e); }
    if (!this.playing) return;
    this._playStartedAt = performance.now();
    this.syncVideos();
    this._tick();
  },

  pause() {
    this.playing = false;
    this._cancelRaf();
    stopAudio();
    this._flushPlayhead();
    this.syncVideos();
  },

  stopPlayback() {
    this._cancelRaf();
    this.playing = false;
    stopAudio();
    this._flushPlayhead();
    this.syncVideos();
  },

  togglePlay() {
    if (!this.activeTimeline) return;
    if (this.playing) this.pause(); else this.play();
  },

  /** @param {number} ms */
  setPlayhead(ms) {
    const dur = this.activeTimeline?.meta?.duration ?? 0;
    const clamped = Math.max(0, Math.min(dur, ms));
    this._advance(clamped);
    if (this.playing) {
      this._playStartedAt = performance.now();
      this._playStartedFromMs = clamped;
      startAudio(clamped).catch(() => {});
    }
    this.syncVideos();
  },

  /** @param {number} ms */
  scrub(ms) {
    if (Number.isFinite(ms)) this.setPlayhead(ms);
  },
}));
