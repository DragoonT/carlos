/**
 * Headline snippets: big text overlays with polished entrance animations.
 * Each snippet returns clip partials; the project-view assigns ids + appends.
 */

const HEADLINE_BASE = {
  type: "text",
  track: "text",
  box: { x: 0.5, y: 0.5, anchor: "center" },
  align: "center",
  color: "#ffffff",
};

export const bouncingHeadline = {
  id: "headline-bounce",
  name: "Bouncing headline",
  category: "headline",
  icon: "arrow-down-up",
  description: "Big text that bounces in from below.",
  inputs: [
    { key: "text", label: "Headline text", type: "text", default: "Your headline" },
  ],
  build: (/** @type {{ inputs?: Record<string, any>, playheadMs: number }} */ { inputs = {}, playheadMs }) => [{
    ...HEADLINE_BASE,
    start: playheadMs,
    duration: 3000,
    text: inputs.text || "Your headline",
    font: "800 88px Inter, system-ui, sans-serif",
    animations: [
      { presetId: "bounce-in", range: "in", params: { duration: 700, distance: 180 } },
      { presetId: "fade-out", range: "out", params: { duration: 300 } },
    ],
  }],
};

export const typewriterHeadline = {
  id: "headline-typewriter",
  name: "Typewriter headline",
  category: "headline",
  icon: "type",
  description: "Text reveals one character at a time.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [{
    ...HEADLINE_BASE,
    start: playheadMs,
    duration: 3500,
    text: "Type your message",
    font: "700 72px monospace",
    animations: [
      { presetId: "typewriter", range: "in", params: { duration: 1500 } },
      { presetId: "fade-out", range: "out", params: { duration: 400 } },
    ],
  }],
};

export const slideTitle = {
  id: "headline-slide",
  name: "Slide-in title",
  category: "headline",
  icon: "move-right",
  description: "Title slides in from the left with a quick fade.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [{
    ...HEADLINE_BASE,
    start: playheadMs,
    duration: 3000,
    text: "Slide in",
    font: "800 84px Inter, system-ui, sans-serif",
    align: "left",
    box: { x: 0.1, y: 0.5, anchor: "center" },
    animations: [
      { presetId: "slide-in-left", range: "in", params: { duration: 500, distance: 220 } },
      { presetId: "fade-out", range: "out", params: { duration: 300 } },
    ],
  }],
};

export const bigQuote = {
  id: "headline-quote",
  name: "Big quote",
  category: "headline",
  icon: "quote",
  description: "Centered quote with subtle pulse.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [{
    ...HEADLINE_BASE,
    start: playheadMs,
    duration: 4000,
    text: "“A quote\nthat lands.”",
    font: "italic 700 76px Georgia, serif",
    animations: [
      { presetId: "scale-in", range: "in", params: { duration: 500, from: 0.85 } },
      { presetId: "fade-out", range: "out", params: { duration: 500 } },
    ],
  }],
};

export default [bouncingHeadline, typewriterHeadline, slideTitle, bigQuote];
