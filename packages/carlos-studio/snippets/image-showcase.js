import { imageClip } from "./base.js";

export const imageKenBurns = {
  id: "image-ken-burns",
  name: "Image with Ken Burns",
  category: "image",
  icon: "image",
  description: "Image with slow pan/zoom and caption.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [
    imageClip(playheadMs, {
      duration: 5000,
      panTo: { scale: 1.12, x: -30, y: -20 },
      animations: [
        { presetId: "fade-in", range: "in", params: { duration: 400 } },
        { presetId: "fade-out", range: "out", params: { duration: 400 } },
      ],
    }),
    {
      type: "text",
      track: "text",
      start: playheadMs + 300,
      duration: 4400,
      text: "Caption",
      font: "700 56px Inter, system-ui, sans-serif",
      color: "#ffffff",
      box: { x: 0.5, y: 0.88, anchor: "center" },
      align: "center",
      animations: [
        { presetId: "slide-in-up", range: "in", params: { duration: 400, distance: 60 } },
        { presetId: "fade-out", range: "out", params: { duration: 350 } },
      ],
    },
  ],
};

export const imagePop = {
  id: "image-pop",
  name: "Image pop-in",
  category: "image",
  icon: "sparkles",
  description: "Image pops in with bounce.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [imageClip(playheadMs, {
    duration: 3000,
    animations: [
      { presetId: "pop-in", range: "in", params: { duration: 400 } },
      { presetId: "fade-out", range: "out", params: { duration: 300 } },
    ],
  })],
};

export default [imageKenBurns, imagePop];
