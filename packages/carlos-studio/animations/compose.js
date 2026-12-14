import { getPreset, presetDefaultParams } from "./registry.js";
import { keyframeOverrides } from "./keyframes.js";

/** @import { AnimationOverrides, AnimationEntry, Clip } from "../types.ts" */

const IDENTITY = () => /** @type {AnimationOverrides} */ ({ opacity: 1, scale: 1, dx: 0, dy: 0, rotation: 0 });

/**
 * Compute the [start, end] window (ms, within clip-local time) for an animation entry.
 *
 * @param {AnimationEntry} entry
 * @param {number} clipDuration
 * @param {{ duration?: number }} params
 */
const windowFor = (entry, clipDuration, params) => {
  const r = entry.range;
  const dur = params.duration ?? 400;
  if (r === "in") return [0, Math.min(dur, clipDuration)];
  if (r === "out") return [Math.max(0, clipDuration - dur), clipDuration];
  if (r === "ambient") return [0, clipDuration];
  if (r && typeof r === "object" && Number.isFinite(r.start)) {
    const start = Math.max(0, r.start);
    const end = Math.min(clipDuration, start + (r.duration ?? dur));
    return [start, end];
  }
  return [0, Math.min(dur, clipDuration)];
};

/**
 * Compose all active animations on a clip at localT (ms within the clip) into
 * a single AnimationOverrides.
 *
 * @param {Clip} clip
 * @param {number} localT
 * @returns {AnimationOverrides}
 */
export const composeOverrides = (clip, localT) => {
  const out = IDENTITY();
  const animations = clip.animations || [];
  if (!animations.length && !clip.keyframes?.length) return out;
  const clipDur = clip.duration ?? 0;

  for (const entry of animations) {
    const preset = getPreset(entry.presetId);
    if (!preset) continue;
    const params = { ...presetDefaultParams(entry.presetId), ...(entry.params || {}) };
    const [start, end] = windowFor(entry, clipDur, params);
    const span = end - start;
    if (span <= 0) continue;
    if (localT < start) {
      if (entry.range === "in") continue;
      if (entry.range === "out") continue;
    }
    if (localT > end && entry.range !== "ambient") continue;
    const rawP = (localT - start) / span;
    const progress = Math.max(0, Math.min(1, rawP));
    const ov = preset.apply(progress, params) || {};
    if (ov.opacity != null) out.opacity *= ov.opacity;
    if (ov.scale != null) out.scale *= ov.scale;
    if (ov.dx != null) out.dx += ov.dx;
    if (ov.dy != null) out.dy += ov.dy;
    if (ov.rotation != null) out.rotation += ov.rotation;
    if (ov.textReveal != null) out.textReveal = out.textReveal == null ? ov.textReveal : Math.min(out.textReveal, ov.textReveal);
    if (ov.clipInset) {
      const c = out.clipInset || {};
      out.clipInset = {
        left: Math.max(c.left || 0, ov.clipInset.left || 0),
        top: Math.max(c.top || 0, ov.clipInset.top || 0),
        right: Math.max(c.right || 0, ov.clipInset.right || 0),
        bottom: Math.max(c.bottom || 0, ov.clipInset.bottom || 0),
      };
    }
  }

  const kf = keyframeOverrides(clip, localT);
  if (kf) {
    if (kf.opacity != null) out.opacity *= kf.opacity;
    if (kf.scale != null) out.scale *= kf.scale;
    if (kf.dx != null) out.dx += kf.dx;
    if (kf.dy != null) out.dy += kf.dy;
    if (kf.rotation != null) out.rotation += kf.rotation;
    if (kf.textReveal != null) out.textReveal = out.textReveal == null ? kf.textReveal : Math.min(out.textReveal, kf.textReveal);
  }
  return out;
};
