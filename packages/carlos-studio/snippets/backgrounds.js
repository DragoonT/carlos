import { bgClip } from "./base.js";

export const gradientSweep = {
  id: "bg-gradient-sweep",
  name: "Animated gradient",
  category: "background",
  icon: "palette",
  description: "Moody gradient background.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [bgClip(playheadMs, {
    duration: 8000,
    gradient: { from: "#1e1b4b", to: "#0a0a0a", angle: 180 },
    animations: [
      { presetId: "fade-in", range: "in", params: { duration: 400 } },
    ],
  })],
};

export const goldFlare = {
  id: "bg-gold-flare",
  name: "Gold flare bg",
  category: "background",
  icon: "sun",
  description: "Brand-gold to dark gradient with subtle pulse.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [bgClip(playheadMs, {
    duration: 8000,
    gradient: { from: "#FABD2F", to: "#0a0a0a", angle: 160 },
  })],
};

export const solidPulse = {
  id: "bg-solid-pulse",
  name: "Solid pulse",
  category: "background",
  icon: "square",
  description: "Solid color background.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [bgClip(playheadMs, {
    duration: 6000,
    color: "#0a0a0a",
  })],
};

export default [gradientSweep, goldFlare, solidPulse];
