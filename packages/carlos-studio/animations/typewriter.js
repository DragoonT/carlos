import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<{ duration: number, easing: string }>} */
export const typewriter = {
  id: "typewriter",
  label: "Typewriter",
  icon: "type",
  category: "in",
  appliesTo: ["text"],
  defaultParams: { duration: 1200, easing: "easeOut" },
  apply: (p, params) => ({
    opacity: 1,
    textReveal: ease(params.easing, p),
  }),
};

export default [typewriter];
