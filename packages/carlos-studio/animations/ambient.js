import { ease } from "@lightstart/anim";

/** @import { AnimationPreset } from "../types.ts" */

/** @type {AnimationPreset<{ fromScale: number, toScale: number, dx: number, dy: number, easing: string }>} */
export const kenBurns = {
  id: "ken-burns",
  label: "Ken Burns (slow pan)",
  icon: "image",
  category: "ambient",
  appliesTo: ["image", "video"],
  defaultParams: { fromScale: 1.0, toScale: 1.12, dx: -30, dy: -20, easing: "easeInOut" },
  apply: (p, params) => {
    const eased = ease(params.easing, p);
    return {
      scale: params.fromScale + (params.toScale - params.fromScale) * eased,
      dx: params.dx * eased,
      dy: params.dy * eased,
    };
  },
};

/** @type {AnimationPreset<{ amplitude: number, cycles: number }>} */
export const pulse = {
  id: "pulse",
  label: "Pulse",
  icon: "activity",
  category: "ambient",
  appliesTo: "any",
  defaultParams: { amplitude: 0.06, cycles: 3 },
  apply: (p, params) => ({
    scale: 1 + params.amplitude * Math.sin(p * Math.PI * 2 * params.cycles),
  }),
};

/** @type {AnimationPreset<{ amplitude: number, cycles: number }>} */
export const float = {
  id: "float",
  label: "Float",
  icon: "cloud",
  category: "ambient",
  appliesTo: "any",
  defaultParams: { amplitude: 16, cycles: 2 },
  apply: (p, params) => ({
    dy: -params.amplitude * Math.sin(p * Math.PI * 2 * params.cycles),
  }),
};

/** @type {AnimationPreset<{ amplitude: number, cycles: number }>} */
export const shake = {
  id: "shake",
  label: "Shake",
  icon: "vibrate",
  category: "ambient",
  appliesTo: "any",
  defaultParams: { amplitude: 8, cycles: 12 },
  apply: (p, params) => ({
    dx: params.amplitude * Math.sin(p * Math.PI * 2 * params.cycles),
  }),
};

export default [kenBurns, pulse, float, shake];
