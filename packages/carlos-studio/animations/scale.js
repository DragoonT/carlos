import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<{ duration: number, from: number, easing: string }>} */
export const scaleIn = {
  id: "scale-in",
  label: "Scale in",
  icon: "scaling",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 500, from: 0.6, easing: "easeOutBack" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    return {
      opacity: ease("easeOut", p),
      scale: params.from + (1 - params.from) * eased,
    };
  },
};

/** @type {AnimationPreset<{ duration: number, to: number, easing: string }>} */
export const scaleOut = {
  id: "scale-out",
  label: "Scale out",
  icon: "scaling",
  category: "out",
  appliesTo: "any",
  defaultParams: { duration: 400, to: 0.7, easing: "easeIn" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    return {
      opacity: 1 - p,
      scale: 1 - (1 - params.to) * eased,
    };
  },
};

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const popIn = {
  id: "pop-in",
  label: "Pop in",
  icon: "sparkles",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 350, easing: "easeOutBack" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    const scale = p < 0.5
      ? 0.5 + 0.7 * (p / 0.5)
      : 1.2 - 0.2 * ((p - 0.5) / 0.5);
    return { opacity: Math.min(1, p * 2), scale: scale * eased + (1 - eased) * 0.6 };
  },
};

export default [scaleIn, scaleOut, popIn];
