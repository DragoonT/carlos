/**
 * The single-image kinds: a story card and a quote card.
 */
import { defaultBgFor } from "../../templates/defaults.js";
import { interpolate } from "../../templates/doc/markup.js";

/** @import { TemplateKind } from "../../types.ts" */

const BG_HINTS = ["beach", "city", "nature", "food", "stay", "generic", "none"];

/**
 * Text inputs may name other inputs in braces (`Visit {city}`), filled once.
 * @param {Record<string, unknown>} data
 * @param {string[]} keys
 */
const interpolated = (data, keys) => Object.fromEntries(keys.map((key) => [key, interpolate(String(data[key] ?? ""), data)]));

/** @type {TemplateKind} */
export const STORY_CARD = {
  id: "story-card",
  name: "Story card",
  description: "A 9:16 card with a hook and a detail line over a photo.",
  icon: "smartphone",
  creates: "image",
  variables: [
    { key: "hook", label: "Hook", type: "text", default: "Swipe up" },
    { key: "detail", label: "Detail", type: "longtext", default: "Tap the link below." },
    { key: "photoUri", label: "Photo", type: "text", media: "image" },
    { key: "bgHint", label: "Stock photo", type: "select", advanced: true, options: BG_HINTS.map((value) => ({ value, label: value === "none" ? "No photo" : value })), help: "The bundled photo drawn when no photo is given; none draws a gradient." },
  ],
  computed: [{ key: "photo", label: "Backdrop photo", type: "text" }],
  derive: (data) => ({
    ...interpolated(data, ["hook", "detail"]),
    photo: String(data.photoUri || (data.bgHint === "none" ? "" : defaultBgFor(String(data.bgHint || "beach")))),
  }),
  outputs: { story: { label: "Story", kind: "image", meta: { width: 1080, height: 1920, fps: 1, duration: 1000, background: "#0f172a" } } },
  sample: { hook: "Swipe up", detail: "Tap the link below." },
  defaultTemplate: "instagram-story",
};

/** @type {TemplateKind} */
export const QUOTE_CARD = {
  id: "quote-card",
  name: "Quote card",
  description: "A square typography card: a quote and who said it.",
  icon: "quote",
  creates: "image",
  variables: [
    { key: "quote", label: "Quote", type: "longtext", default: "“A quote\nthat lands.”" },
    { key: "author", label: "Author", type: "text", default: "Author" },
  ],
  derive: (data) => interpolated(data, ["quote", "author"]),
  outputs: { card: { label: "Card", kind: "image", meta: { width: 1080, height: 1080, fps: 1, duration: 1000, background: "#0f172a" } } },
  sample: { quote: "“It never feels real\nuntil you go.”", author: "A traveller" },
  defaultTemplate: "quote-card-image",
};
