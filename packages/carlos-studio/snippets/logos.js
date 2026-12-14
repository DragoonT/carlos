import { imageClip } from "./base.js";

export const logoBounce = {
  id: "logo-bounce",
  name: "Logo bounce reveal",
  category: "logo",
  icon: "image",
  description: "Image scales and bounces in, then holds.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [imageClip(playheadMs, {
    duration: 3000,
    animations: [
      { presetId: "scale-in", range: "in", params: { duration: 500, from: 0.4, easing: "easeOutBack" } },
      { presetId: "bounce-in", range: "in", params: { duration: 700, distance: 0 } },
      { presetId: "pulse", range: "ambient", params: { amplitude: 0.04, cycles: 2 } },
    ],
  })],
};

export const logoScale = {
  id: "logo-scale",
  name: "Logo scale-in",
  category: "logo",
  icon: "scaling",
  description: "Clean scale-up reveal.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [imageClip(playheadMs, {
    duration: 2500,
    animations: [
      { presetId: "scale-in", range: "in", params: { duration: 600, from: 0.6, easing: "easeOutBack" } },
      { presetId: "fade-out", range: "out", params: { duration: 400 } },
    ],
  })],
};

export const logoFloat = {
  id: "logo-float",
  name: "Logo with float",
  category: "logo",
  icon: "cloud",
  description: "Image fades in and gently floats.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [imageClip(playheadMs, {
    duration: 4000,
    animations: [
      { presetId: "fade-in", range: "in", params: { duration: 600 } },
      { presetId: "float", range: "ambient", params: { amplitude: 24, cycles: 1.5 } },
      { presetId: "fade-out", range: "out", params: { duration: 400 } },
    ],
  })],
};

export default [logoBounce, logoScale, logoFloat];
