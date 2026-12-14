import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/**
 * Wipe presets that drive the central `clipInset` override (honored in
 * drawLayers). "horizontal-close" masks the frame from both side edges toward
 * the center: the outgoing clip closes to nothing, the incoming clip opens from
 * the center outward. Pair them as transitionOut (close) on clip A +
 * transitionIn (open) on clip B for the full effect.
 */

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const horizontalCloseOut = {
  id: "horizontal-close-out",
  label: "Horizontal close (out)",
  icon: "chevrons-right-left",
  category: "out",
  appliesTo: "any",
  defaultParams: { duration: 600, easing: "easeInOut" },
  apply: (p, params) => {
    const e = ease(params.easing || "easeInOut", p);
    return { clipInset: { left: 0.5 * e, right: 0.5 * e } };
  },
};

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const horizontalCloseIn = {
  id: "horizontal-close-in",
  label: "Horizontal open (in)",
  icon: "chevrons-left-right",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 600, easing: "easeInOut" },
  apply: (p, params) => {
    const e = ease(params.easing || "easeInOut", p);
    return { clipInset: { left: 0.5 * (1 - e), right: 0.5 * (1 - e) } };
  },
};

export default [horizontalCloseOut, horizontalCloseIn];
