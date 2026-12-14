import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {Record<string, { dxSign: number, dySign: number }>} */
const SLIDE_DIRS = {
  left:  { dxSign: -1, dySign: 0 },
  right: { dxSign:  1, dySign: 0 },
  up:    { dxSign:  0, dySign: -1 },
  down:  { dxSign:  0, dySign:  1 },
};

/**
 * @param {string} dir
 * @returns {AnimationPreset<{ duration: number, distance: number, easing: string }>}
 */
const makeIn = (dir) => ({
  id: `slide-in-${dir}`,
  label: `Slide in (${dir})`,
  icon: dir === "left" ? "move-right" : dir === "right" ? "move-left" : dir === "up" ? "move-down" : "move-up",
  category: "in",
  appliesTo: "any",
  defaultParams: { duration: 500, distance: 200, easing: "easeOutBack" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    const remaining = 1 - eased;
    const { dxSign, dySign } = SLIDE_DIRS[dir];
    return {
      opacity: ease("easeOut", p),
      dx: dxSign * params.distance * remaining,
      dy: dySign * params.distance * remaining,
    };
  },
});

/** @type {AnimationPreset<{ duration: number, distance: number, easing: string }>} */
const slideOutDown = {
  id: "slide-out-down",
  label: "Slide out (down)",
  icon: "move-down",
  category: "out",
  appliesTo: "any",
  defaultParams: { duration: 400, distance: 200, easing: "easeInBack" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    return {
      opacity: 1 - p,
      dy: eased * params.distance,
    };
  },
};

export default [
  makeIn("left"),
  makeIn("right"),
  makeIn("up"),
  makeIn("down"),
  slideOutDown,
];
