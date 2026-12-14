import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const fadeIn = {
  id: "fade-in",
  label: "Fade in",
  icon: "sun",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 400, easing: "easeOut" },
  apply: (p, params) => ({ opacity: ease(params.easing, p) }),
};

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const fadeOut = {
  id: "fade-out",
  label: "Fade out",
  icon: "moon",
  category: "out",
  appliesTo: "any",
  defaultParams: { duration: 400, easing: "easeIn" },
  apply: (p, params) => ({ opacity: 1 - ease(params.easing, p) }),
};

export default [fadeIn, fadeOut];
