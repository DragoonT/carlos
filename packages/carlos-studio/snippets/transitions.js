import { fxClip } from "./base.js";

export const fadeToBlack = {
  id: "trans-fade-black",
  name: "Fade to black",
  category: "transition",
  icon: "moon",
  description: "A black overlay that fades in.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [fxClip(playheadMs, {
    duration: 600,
    color: "#000000",
    animations: [
      { presetId: "fade-in", range: "in", params: { duration: 500, easing: "easeIn" } },
    ],
  })],
};

export const colorFlash = {
  id: "trans-color-flash",
  name: "Color flash",
  category: "transition",
  icon: "zap",
  description: "Short bright flash overlay.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [fxClip(playheadMs, {
    duration: 250,
    color: "#FABD2F",
    animations: [
      { presetId: "fade-in", range: "in", params: { duration: 80, easing: "linear" } },
      { presetId: "fade-out", range: "out", params: { duration: 170, easing: "easeOut" } },
    ],
  })],
};

export const slideWipeRight = {
  id: "trans-wipe-right",
  name: "Slide wipe (right)",
  category: "transition",
  icon: "move-right",
  description: "A black panel sweeps from left to right.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [fxClip(playheadMs, {
    duration: 500,
    color: "#000000",
    animations: [
      { presetId: "slide-in-right", range: "in", params: { duration: 250, distance: 1200 } },
      { presetId: "slide-out-down", range: "out", params: { duration: 250, distance: 1200 } },
    ],
  })],
};

export default [fadeToBlack, colorFlash, slideWipeRight];
