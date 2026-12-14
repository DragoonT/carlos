/**
 * Per-property keyframe animation (studio/0.1). Pure, node- and browser-safe.
 *
 * Two channel spaces share one interpolation core:
 *  - **Override channels** (`opacity, scale, dx, dy, rotation, textReveal`) are RELATIVE and merge
 *    into the same AnimationOverrides object that presets produce (×opacity/scale, +dx/dy/rotation,
 *    min textReveal). `keyframeOverrides()` returns these; `compose.js` merges them: so authored
 *    keyframes animate live in preview AND export with no renderer changes. Presets can bake to
 *    these via `bakePresetToKeyframes()`.
 *  - **Base channels** (`x, y, w, h, volume, speed`) are ABSOLUTE property values over time;
 *    `sampleKeyframes()` resolves them and the renderer/audio/video read them as the base (wired in
 *    the box-geometry seam).
 *
 * Channel time `t` is **ms relative to clip start** (matching `localT`); segments interpolate with a
 * per-keyframe `easing` name (see ./easing.js) or a cubic-`bezier` [x1,y1,x2,y2].
 */
import { interpChannel } from "@lightstart/anim";

/** @import { Clip, AnimationPreset } from "../types.ts" */

/** Override-space channel props that merge into AnimationOverrides. */
export const OVERRIDE_KF_PROPS = new Set(["opacity", "scale", "dx", "dy", "rotation", "textReveal"]);

/**
 * Resolve every keyframe channel on a clip at `localT` → `{ [prop]: value }` (all props, absolute
 * + override). The renderer/audio/video read base props (x/y/w/h/volume/speed) from here.
 * @param {Clip} clip @param {number} localT
 * @returns {Record<string, number>}
 */
export const sampleKeyframes = (clip, localT) => {
  /** @type {Record<string, number>} */
  const out = {};
  for (const kf of clip?.keyframes || []) {
    if (!kf?.prop || !Array.isArray(kf.channel)) continue;
    const v = interpChannel(kf.channel, localT);
    if (v != null) out[kf.prop] = v;
  }
  return out;
};

/**
 * Override-space keyframe contributions at `localT` (the subset merged by composeOverrides).
 * @param {Clip} clip @param {number} localT @returns {Record<string, number> | null}
 */
export const keyframeOverrides = (clip, localT) => {
  if (!clip?.keyframes?.length) return null;
  const sampled = sampleKeyframes(clip, localT);
  /** @type {Record<string, number>} */
  const ov = {};
  for (const p of OVERRIDE_KF_PROPS)
    if (sampled[p] != null) ov[p] = sampled[p];
  return Object.keys(ov).length ? ov : null;
};

/**
 * Bake a preset into override-space keyframe channels by sampling `apply()` across its window.
 * Lets a one-click preset become editable keyframes (equivalent within sampling resolution).
 * @param {AnimationPreset<Record<string, unknown>>} preset @param {Record<string, unknown>} params
 * @param {number} startMs @param {number} endMs @param {number} [samples]
 * @returns {Array<{prop:string, channel:Array<{t:number,value:number}>}>}
 */
export const bakePresetToKeyframes = (preset, params = {}, startMs = 0, endMs = 1000, samples = 12) => {
  /** @type {Map<string, Array<{t: number, value: number}>>} */
  const channels = new Map();
  const span = Math.max(1, endMs - startMs);
  for (let i = 0; i <= samples; i++) {
    const p = i / samples;
    const t = startMs + p * span;
    const ov = preset.apply(p, params) || {};
    for (const [key, value] of Object.entries(ov)) {
      if (key === "clipInset" || typeof value !== "number") continue;
      if (!channels.has(key)) channels.set(key, []);
      /** @type {Array<{t: number, value: number}>} */ (channels.get(key)).push({ t, value });
    }
  }
  return [...channels.entries()].map(([prop, channel]) => ({ prop, channel }));
};
