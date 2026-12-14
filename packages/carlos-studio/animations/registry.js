import fadePresets from "./fade.js";
import slidePresets from "./slide.js";
import scalePresets from "./scale.js";
import bouncePresets from "./bounce.js";
import ambientPresets from "./ambient.js";
import typewriterPresets from "./typewriter.js";
import wipePresets from "./wipe.js";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<Record<string, unknown>>[]} */
const ALL = [
  ...fadePresets,
  ...slidePresets,
  ...scalePresets,
  ...bouncePresets,
  ...ambientPresets,
  ...typewriterPresets,
  ...wipePresets,
];

export const ANIMATION_PRESETS = Object.fromEntries(ALL.map((a) => [a.id, a]));

/**
 * Filter preset list by category (in/out/ambient) and clip type.
 *
 * @param {string} clipType
 * @param {"in"|"out"|"ambient"|null} category
 */
export const presetsFor = (clipType, category = null) =>
  ALL.filter((a) => {
    if (category && a.category !== category) return false;
    if (a.appliesTo === "any") return true;
    return Array.isArray(a.appliesTo) && a.appliesTo.includes(clipType);
  });

/** @param {string} id */
export const getPreset = (id) => ANIMATION_PRESETS[id] || null;

/** @param {string} id */
export const presetDefaultParams = (id) => {
  const p = ANIMATION_PRESETS[id];
  return p ? { ...p.defaultParams } : {};
};
