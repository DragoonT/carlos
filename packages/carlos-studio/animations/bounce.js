import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<{ duration: number, distance: number, easing: string }>} */
export const bounceIn = {
  id: "bounce-in",
  label: "Bounce in",
  icon: "arrow-down-up",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 700, distance: 180, easing: "easeOutBounce" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    return {
      opacity: ease("easeOut", Math.min(1, p * 1.8)),
      dy: params.distance * (1 - eased),
    };
  },
};

export default [bounceIn];
