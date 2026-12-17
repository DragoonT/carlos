/**
 * Per-clip HTMLVideoElement lifecycle for live drawImage-based rendering.
 * One <video> per clip, browser-managed decode, flat memory cost.
 */

import { forEachClipDeep } from "../clips/deep-walk.js";

/** @import { Timeline, VideoSourceEntry } from "../types.ts" */

const SYNC_DRIFT_MS = 500;

/** @param {Timeline} timeline */
const videoWindows = (timeline) => {
  const out = /** @type {Array<{ src: string, start: number, duration: number, in: number, out: number | undefined, loopMode?: string, speed?: number }>} */ ([]);
  forEachClipDeep(timeline, (clip, parent) => {
    if (clip.type !== "video" || !clip.src) return;
    const offset = parent ? (parent.start || 0) : 0;
    out.push({ src: clip.src, start: offset + (clip.start || 0), duration: clip.duration || 0, in: clip.in || 0, out: clip.out, loopMode: clip.loopMode, speed: clip.speed });
  });
  return out;
};

/**
 * Source-file time (ms) a clip should show at `localT` (ms into the clip).
 * `boomerang` ping-pongs over ONE cycle per clip duration (seamless: ends where
 * it began); `speed` (default 1) scales how much footage the cycle covers, so a
 * lower speed = slower, smoother motion (0.5 covers half the footage, half the
 * pace). Non-boomerang plays forward at `speed`, looping the source window.
 *
 * @param {{ in?: number, out?: number, duration?: number, loopMode?: string, speed?: number }} clip
 * @param {number} localT
 */
export const videoSourceMs = (clip, localT) => {
  const inMs = clip.in || 0;
  const speed = clip.speed && clip.speed > 0 ? clip.speed : 1;
  if (clip.loopMode === "boomerang") {
    const dur = Math.max(1, clip.duration || 0);
    const half = dur / 2;
    const ph = ((localT % dur) + dur) % dur;
    const frac = ph <= half ? ph / half : (dur - ph) / half;
    return inMs + frac * half * speed;
  }
  const span = Math.max(1, (clip.out != null ? clip.out : inMs + (clip.duration || 0)) - inMs);
  return inMs + ((localT * speed) % span);
};

const ensureHost = () => {
  let host = document.getElementById("studio-video-host");
  if (host) return host;
  host = document.createElement("div");
  host.id = "studio-video-host";
  host.style.cssText = "position:fixed;left:0;top:0;width:2px;height:2px;overflow:hidden;pointer-events:none;z-index:-1;";
  document.body.appendChild(host);
  return host;
};

/**
 * A `<video>` source for a clip, answered once its first frame is decoded (`loadeddata`): with only
 * its size known, the stage drew it black and nothing drew it again until playback.
 * @param {Blob} blob
 */
export const createVideoSource = async (blob) => {
  const url = URL.createObjectURL(blob);
  const videoEl = document.createElement("video");
  videoEl.src = url;
  videoEl.muted = true;
  videoEl.preload = "auto";
  videoEl.playsInline = true;
  videoEl.crossOrigin = "anonymous";
  videoEl.controls = false;
  videoEl.style.cssText = "width:1px;height:1px;";
  ensureHost().appendChild(videoEl);
  await new Promise((resolve, reject) => {
    videoEl.onloadeddata = () => resolve(undefined);
    videoEl.onerror = () => reject(new Error("video load failed"));
  });
  return {
    type: "video",
    videoEl,
    blobUrl: url,
    duration: videoEl.duration,
    width: videoEl.videoWidth,
    height: videoEl.videoHeight,
  };
};

/** @param {VideoSourceEntry | null | undefined} entry */
export const disposeVideoSource = (entry) => {
  if (!entry?.videoEl) return;
  try { entry.videoEl.pause(); } catch {}
  try { entry.videoEl.removeAttribute("src"); entry.videoEl.load(); } catch {}
  try { entry.videoEl.remove(); } catch {}
  if (entry.blobUrl) try { URL.revokeObjectURL(entry.blobUrl); } catch {}
};

/** @param {HTMLVideoElement} videoEl */
const tryPlay = (videoEl) => {
  const p = videoEl.play();
  if (p && typeof p.catch === "function")
    p.catch((e) => console.warn("[studio/video] play failed:", e?.name || "", e?.message || e));
};

/**
 * Adjust every video element's play/pause/currentTime to match the timeline state.
 * Pure function of timeline state: no per-call memory. Called every rAF tick.
 *
 * @param {{ timeline: any, assets: Map<string, any>, playheadMs: number, playing: boolean }} args
 */
export const syncVideoSources = ({ timeline, assets, playheadMs, playing }) => {
  if (!timeline) return;
  for (const clip of videoWindows(timeline)) {
    const entry = assets.get(clip.src);
    if (!entry?.videoEl) continue;
    const videoEl = entry.videoEl;
    const inWindow = playheadMs >= clip.start && playheadMs < clip.start + clip.duration;

    if (!inWindow) {
      if (!videoEl.paused) try { videoEl.pause(); } catch {}
      continue;
    }

    if (clip.loopMode === "boomerang") {
      const local = playheadMs - clip.start;
      const dur = Math.max(1, clip.duration || 0);
      const half = dur / 2;
      const ph = ((local % dur) + dur) % dur;
      const target = videoSourceMs(clip, local) / 1000;
      if (playing && ph <= half) {
        try { videoEl.playbackRate = clip.speed && clip.speed > 0 ? clip.speed : 1; } catch {}
        if (Math.abs(videoEl.currentTime - target) * 1000 > SYNC_DRIFT_MS) try { videoEl.currentTime = target; } catch {}
        if (videoEl.paused || videoEl.ended) tryPlay(videoEl);
      } else {
        if (!videoEl.paused) try { videoEl.pause(); } catch {}
        if (Math.abs(videoEl.currentTime - target) > 0.016) try { videoEl.currentTime = target; } catch {}
      }
      continue;
    }

    const sourceSec = ((clip.in || 0) + (playheadMs - clip.start)) / 1000;
    const drift = Math.abs(videoEl.currentTime - sourceSec) * 1000;

    if (playing) {
      if (drift > SYNC_DRIFT_MS) try { videoEl.currentTime = sourceSec; } catch {}
      if (videoEl.paused || videoEl.ended) tryPlay(videoEl);
    } else {
      if (!videoEl.paused) try { videoEl.pause(); } catch {}
      if (drift > 30) try { videoEl.currentTime = sourceSec; } catch {}
    }
  }
};

/**
 * Force-rewind every video to its `in` offset and pause. Called on loop wrap
 * so the next sync tick sees big drift and naturally restarts playback.
 *
 * @param {{ timeline: any, assets: Map<string, any> }} args
 */
export const resetVideoSources = ({ timeline, assets }) => {
  if (!timeline) return;
  for (const clip of videoWindows(timeline)) {
    const entry = assets.get(clip.src);
    if (!entry?.videoEl) continue;
    try { entry.videoEl.pause(); } catch {}
    try { entry.videoEl.currentTime = (clip.in || 0) / 1000; } catch {}
  }
};

/**
 * Surface the currently-decoded frame into the compositor without advancing
 * playback. Prefers `requestVideoFrameCallback` (presents the seeked frame with
 * NO time change: required for reverse/boomerang seeks, where a play()→pause()
 * nudge would push currentTime forward and cancel the step back). Falls back to
 * the play/pause micro-cycle on engines without rVFC.
 *
 * @param {HTMLVideoElement} videoEl
 */
const surfaceFrame = async (videoEl) => {
  if (typeof (/** @type {any} */ (videoEl).requestVideoFrameCallback) === "function") {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(undefined); } };
      try { /** @type {any} */ (videoEl).requestVideoFrameCallback(() => finish()); }
      catch { finish(); }
      setTimeout(finish, 250);
    });
    return;
  }
  try {
    const p = videoEl.play();
    if (p && typeof p.then === "function") await p;
  } catch {}
  try { videoEl.pause(); } catch {}
  await new Promise((r) => requestAnimationFrame(() => r(undefined)));
};

/**
 * Frame-accurate seek for export: set currentTime, await `seeked`, then surface
 * the seeked frame into the texture buffer (paused+hidden videos otherwise keep
 * the last visible frame regardless of currentTime).
 *
 * @param {{ videoEl: HTMLVideoElement, duration: number }} entry
 * @param {number} sourceMs
 */
export const awaitFrameAt = async (entry, sourceMs) => {
  const videoEl = entry?.videoEl;
  if (!videoEl) return;
  const target = Math.min(Math.max(0, sourceMs / 1000), entry.duration || sourceMs / 1000);
  if (!videoEl.paused) try { videoEl.pause(); } catch {}

  if (Math.abs(videoEl.currentTime - target) >= 0.001) {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(undefined); } };
      videoEl.onseeked = () => finish();
      videoEl.onerror = () => finish();
      try { videoEl.currentTime = target; } catch { finish(); }
      setTimeout(finish, 2000);
    });
    videoEl.onseeked = null;
    videoEl.onerror = null;
  }

  await surfaceFrame(videoEl);
};
