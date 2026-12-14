/**
 * Travel-content snippets: drop-in atoms for travel reels (hook overlay,
 * numbered place caption, series part badge, follow CTA). Each wraps one
 * of the helpers in templates/lib.js so the snippet output matches what
 * the places-reel / places-list templates produce inline.
 */

import { fadeText, numberedCaption } from "../templates/lib.js";

export const travelHook = {
  id: "travel-hook",
  name: "Travel hook overlay",
  category: "travel",
  icon: "type",
  description: "Big stroked white headline with fade-in/out. Works as the opening hook over any travel video.",
  preview: { meta: { width: 1080, height: 1920, background: "#0a0a0a" }, frameMs: 800 },
  inputs: [
    { key: "text", label: "Hook text", type: "longtext", default: "Places that don't feel real…", required: true },
    { key: "durationMs", label: "Duration (ms)", type: "number", default: 2500, min: 500, max: 8000, step: 100 },
    { key: "y", label: "Vertical position (0–1)", type: "number", default: 0.36, min: 0, max: 1, step: 0.01 },
    { key: "fontSize", label: "Font size (px)", type: "number", default: 78, min: 20, max: 200, step: 2 },
  ],
  build: (/** @type {{ inputs?: Record<string, any>, playheadMs: number }} */ { inputs = {}, playheadMs }) => [
    fadeText({
      start: playheadMs,
      duration: Number(inputs.durationMs) || 2500,
      text: inputs.text || "Places that don't feel real…",
      y: Number(inputs.y) || 0.36,
      fontSize: Number(inputs.fontSize) || 78,
    }),
  ],
};

export const travelCaption = {
  id: "travel-caption",
  name: "Numbered place caption",
  category: "travel",
  icon: "list-ordered",
  description: "Bottom-center numbered caption like \"1. Iceland\" with an optional country subtitle.",
  preview: { meta: { width: 1080, height: 1920, background: "#0a0a0a" }, frameMs: 800 },
  inputs: [
    { key: "n", label: "Number", type: "number", default: 1, min: 1, step: 1 },
    { key: "name", label: "Place name", type: "text", default: "Iceland", required: true },
    { key: "country", label: "Country / subtitle (optional)", type: "text" },
    { key: "durationMs", label: "Duration (ms)", type: "number", default: 3000, min: 500, max: 8000, step: 100 },
  ],
  build: (/** @type {{ inputs?: Record<string, any>, playheadMs: number }} */ { inputs = {}, playheadMs }) => [
    numberedCaption({
      start: playheadMs,
      duration: Number(inputs.durationMs) || 3000,
      n: Number(inputs.n) || 1,
      name: inputs.name || "Iceland",
      country: inputs.country || "",
    }),
  ],
};

export const travelPartBadge = {
  id: "travel-part-badge",
  name: "Series part badge",
  category: "travel",
  icon: "hash",
  description: "Small \"Pt N\" badge in the top-right corner for series content.",
  preview: { meta: { width: 1080, height: 1920, background: "#0a0a0a" }, frameMs: 600 },
  inputs: [
    { key: "partNumber", label: "Part number", type: "number", default: 1, min: 1, step: 1, required: true },
    { key: "durationMs", label: "Duration (ms)", type: "number", default: 1800, min: 500, max: 8000, step: 100 },
  ],
  build: (/** @type {{ inputs?: Record<string, any>, playheadMs: number }} */ { inputs = {}, playheadMs }) => [
    fadeText({
      start: playheadMs,
      duration: Number(inputs.durationMs) || 1800,
      text: `Pt ${Number(inputs.partNumber) || 1}`,
      x: 0.85, y: 0.08, fontSize: 36, maxWidth: 0.2,
    }),
  ],
};

export const travelCta = {
  id: "travel-cta",
  name: "Follow / save CTA",
  category: "travel",
  icon: "bookmark",
  description: "Bottom CTA like \"Save for later 💾\" or \"Follow for more 🌍\". Pairs well as an outro.",
  preview: { meta: { width: 1080, height: 1920, background: "#0a0a0a" }, frameMs: 800 },
  inputs: [
    { key: "text", label: "CTA text", type: "text", default: "Save for later 💾", required: true },
    { key: "durationMs", label: "Duration (ms)", type: "number", default: 1800, min: 500, max: 6000, step: 100 },
  ],
  build: (/** @type {{ inputs?: Record<string, any>, playheadMs: number }} */ { inputs = {}, playheadMs }) => [
    fadeText({
      start: playheadMs,
      duration: Number(inputs.durationMs) || 1800,
      text: inputs.text || "Save for later 💾",
      y: 0.78, fontSize: 52,
    }),
  ],
};

export default [travelHook, travelCaption, travelPartBadge, travelCta];
