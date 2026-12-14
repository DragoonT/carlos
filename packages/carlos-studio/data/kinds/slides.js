/**
 * The slide kinds: a carousel page is a slide of one role (cover, item or
 * call to action), and every slide kind reads the same slide inputs, so a
 * design swaps for any other design of its role and a carousel template
 * references a design by id.
 */

import { CAROUSEL_PAGE_META } from "../../lib/formats.js";

/** @import { TemplateKind, VariableSpec } from "../../types.ts" */

/** @param {Record<string, unknown>} spec @returns {VariableSpec} */
const advanced = (spec) => ({ ...spec, advanced: true });

/** @type {VariableSpec[]} */
export const SLIDE_VARIABLES = [
  { key: "title", label: "Title", type: "longtext" },
  { key: "highlight", label: "Highlight phrase", type: "text", help: "Part of the title drawn in the accent, where the design has one." },
  { key: "eyebrow", label: "Eyebrow", type: "text" },
  { key: "subtitle", label: "Subtitle", type: "text" },
  { key: "text", label: "Call to action", type: "text" },
  { key: "detail", label: "Detail", type: "text" },
  { key: "body", label: "Body paragraph", type: "longtext" },
  { key: "n", label: "Number", type: "number", min: 1, step: 1 },
  { key: "accent", label: "Accent color", type: "color" },
  { key: "photoUri", label: "Photo", type: "text", media: "image" },
  { key: "photos", label: "Photos", type: "list", itemSchema: [{ key: "uri", label: "Photo", type: "text", media: "image" }] },
  { key: "handle", label: "Handle", type: "text", placeholder: "@yourhandle" },
  { key: "brand", label: "Brand", type: "text" },
  { key: "items", label: "Rows", type: "list", itemSchema: [{ key: "text", label: "Text", type: "text" }, { key: "proof", label: "Proof", type: "text" }] },
  { key: "tips", label: "Tips", type: "list", itemSchema: [
    { key: "n", label: "Number", type: "number" },
    { key: "eyebrow", label: "Eyebrow", type: "text" },
    { key: "title", label: "Title", type: "text" },
    { key: "lead", label: "Lead", type: "text" },
    { key: "body", label: "Body", type: "longtext" },
  ] },
  advanced({ key: "note", label: "Note", type: "text" }),
  advanced({ key: "lead", label: "Lead", type: "text" }),
  advanced({ key: "subhead", label: "Subhead", type: "text" }),
  advanced({ key: "body2", label: "Second paragraph", type: "longtext" }),
  advanced({ key: "footer", label: "Footer", type: "text" }),
  advanced({ key: "saveNote", label: "Save note", type: "text" }),
  advanced({ key: "swipeText", label: "Swipe text", type: "text" }),
  advanced({ key: "pillText", label: "Pill", type: "text" }),
  advanced({ key: "watermark", label: "Watermark word", type: "text" }),
  advanced({ key: "videoUri", label: "Video", type: "text", media: "video" }),
  advanced({ key: "logoUri", label: "Logo", type: "text", media: "image" }),
  advanced({ key: "cutoutUri", label: "Cutout image", type: "text", media: "image" }),
  advanced({ key: "stickers", label: "Stickers", type: "list", itemSchema: [{ key: "uri", label: "Sticker", type: "text", media: "image" }] }),
  advanced({ key: "places", label: "Places", type: "list", itemSchema: [
    { key: "name", label: "Name", type: "text" },
    { key: "detail", label: "Detail", type: "text" },
    { key: "photoUri", label: "Photo", type: "text", media: "image" },
  ] }),
  advanced({ key: "titleSpans", label: "Title spans", type: "json" }),
  advanced({ key: "bodySpans", label: "Body spans", type: "json" }),
  advanced({ key: "bodyBlocks", label: "Body blocks", type: "json" }),
  advanced({ key: "gradient", label: "Background gradient", type: "json" }),
  advanced({ key: "titleColor", label: "Title color", type: "color" }),
  advanced({ key: "headingColor", label: "Heading color", type: "color" }),
  advanced({ key: "detailColor", label: "Detail color", type: "color" }),
  advanced({ key: "bodyColor", label: "Body color", type: "color" }),
  advanced({ key: "muted", label: "Muted color", type: "color" }),
  advanced({ key: "badgeBg", label: "Badge color", type: "color" }),
  advanced({ key: "badgeFg", label: "Badge text color", type: "color" }),
  advanced({ key: "serif", label: "Serif font", type: "text" }),
  advanced({ key: "sans", label: "Sans font", type: "text" }),
  advanced({ key: "titleSize", label: "Title size", type: "number" }),
  advanced({ key: "titleSizes", label: "Title sizes", type: "json" }),
  advanced({ key: "noteSizes", label: "Note sizes", type: "json" }),
  advanced({ key: "titleY", label: "Title position", type: "number" }),
  advanced({ key: "overlay", label: "Photo dim", type: "number" }),
  advanced({ key: "align", label: "Alignment", type: "text" }),
  advanced({ key: "anchorY", label: "Vertical anchor", type: "number" }),
  advanced({ key: "brandAlign", label: "Brand alignment", type: "text" }),
  advanced({ key: "highlightSerif", label: "Serif highlight", type: "boolean" }),
  advanced({ key: "frame", label: "Frame", type: "boolean" }),
  advanced({ key: "captionPointer", label: "Caption pointer", type: "boolean", default: true }),
  advanced({ key: "pageIndex", label: "Page number", type: "number" }),
  advanced({ key: "pageCount", label: "Page count", type: "number" }),
];

/** What the slide kinds compute from the inputs, for the designs that draw a text line by line. */
export const SLIDE_COMPUTED = [
  { key: "titleLines", label: "Title lines", type: "list", from: ["title", "titleSizes"], itemSchema: [
    { key: "text", type: "text" }, { key: "size", type: "number" }, { key: "weight", type: "number" }, { key: "italic", type: "boolean" },
  ] },
  { key: "noteLines", label: "Note lines", type: "list", from: ["body", "noteSizes"], itemSchema: [{ key: "text", type: "text" }, { key: "size", type: "number" }] },
  { key: "bodyParts", label: "Body paragraphs", type: "list", from: ["body", "bodySpans", "bodyBlocks"], itemSchema: [{ key: "text", type: "text" }, { key: "spans", type: "json" }] },
  { key: "prints", label: "Prints", type: "list", from: ["places", "photos", "photoUri"], itemSchema: [{ key: "photoUri", type: "text" }, { key: "name", type: "text" }, { key: "detail", type: "text" }] },
];

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * The body as paragraphs: `bodyBlocks` (each spans, text, or `{ text, spans }`),
 * else `bodySpans` as one, else `body`; each with its plain text, empty ones out.
 * @param {Record<string, unknown>} data
 */
const bodyParts = (data) => {
  const blocks = Array.isArray(data.bodyBlocks) && data.bodyBlocks.length
    ? data.bodyBlocks.map((b) => (Array.isArray(b) ? { spans: b } : typeof b === "string" ? { text: b } : isRecord(b) ? b : {}))
    : Array.isArray(data.bodySpans) && data.bodySpans.length ? [{ spans: data.bodySpans }]
      : data.body ? [{ text: String(data.body) }] : [];
  return blocks.map((block) => {
    const spans = Array.isArray(block.spans) && block.spans.length ? block.spans : null;
    const text = spans ? spans.map((span) => String(isRecord(span) ? span.text ?? "" : "")).join("") : String(block.text || "");
    return { text, spans };
  }).filter((part) => part.text);
};

/**
 * Photo prints with their labels: the places, else each photo, else the photo.
 * @param {Record<string, unknown>} data
 */
const prints = (data) => {
  /** @param {unknown} photo @param {unknown} [place] */
  const print = (photo, place = {}) => ({
    photoUri: String(photo || ""),
    name: String(isRecord(place) ? place.name || "" : ""),
    detail: String(isRecord(place) ? place.detail || "" : ""),
  });
  if (Array.isArray(data.places) && data.places.length) return data.places.map((place) => print(isRecord(place) ? place.photoUri : "", place));
  if (Array.isArray(data.photos) && data.photos.length) return data.photos.map((photo) => print(photo));
  return data.photoUri ? [print(data.photoUri)] : [];
};

/**
 * The title and the body line by line when sizes are given per line: each
 * title line at its size (122 by default), bold when it is the largest, and
 * the last one italic when it is smaller; each body line at its size (36).
 * And the body as paragraphs, and the photo prints.
 * @param {Record<string, unknown>} data
 */
export const deriveSlide = (data) => {
  const titleSizes = Array.isArray(data.titleSizes) && data.titleSizes.length ? data.titleSizes : null;
  const noteSizes = Array.isArray(data.noteSizes) ? data.noteSizes : [];
  /** @type {Array<Record<string, unknown>>} */
  let titleLines = [];
  if (titleSizes) {
    const lines = String(data.title || "Your headline").split("\n");
    const sizes = lines.map((_, i) => Number(titleSizes[i]) || 122);
    const max = Math.max(...sizes);
    titleLines = lines.map((line, i) => ({ text: line, size: sizes[i], weight: sizes[i] === max ? 700 : 400, italic: i === lines.length - 1 && sizes[i] < max }));
  }
  const noteLines = data.body ? String(data.body).split("\n").map((line, i) => ({ text: line, size: Number(noteSizes[i]) || 36 })) : [];
  return { titleLines, noteLines, bodyParts: bodyParts(data), prints: prints(data) };
};

const SAMPLE = {
  title: "Five places you cannot miss",
  highlight: "cannot miss",
  eyebrow: "Part 3",
  subtitle: "A weekend in the mountains",
  text: "Follow for more",
  detail: "Golden circle",
  body: "Leave early, the light is best before nine and the trails are empty.",
  n: 3,
  accent: "#FABD2F",
  handle: "@studio",
  brand: "Studio",
  items: [{ text: "Book the first train", proof: "Saves two hours" }, { text: "Pack a jacket", proof: "Wind on the ridge" }],
  tips: [{ eyebrow: "Step 1", title: "Start small", body: "One trip, one story." }, { eyebrow: "Step 2", title: "Post often", body: "Three times a week." }],
  pageIndex: 2,
  pageCount: 6,
};

/**
 * @param {string} role
 * @param {string} name
 * @param {string} description
 * @param {string} icon
 * @param {string} defaultTemplate
 * @returns {TemplateKind}
 */
const slideKind = (role, name, description, icon, defaultTemplate) => ({
  id: `slide-${role}`,
  name,
  description,
  icon,
  creates: null,
  variables: SLIDE_VARIABLES,
  computed: SLIDE_COMPUTED,
  derive: deriveSlide,
  outputs: { slide: { label: "Slide", kind: "image", meta: CAROUSEL_PAGE_META } },
  sample: SAMPLE,
  defaultTemplate,
});

/** @type {TemplateKind[]} */
export const SLIDE_KINDS = [
  slideKind("cover", "Cover slide", "The first page of a carousel: the hook.", "panel-top", "cover/big-title"),
  slideKind("item", "Item slide", "A page of a carousel's body: one entry, tip or step.", "rows-3", "item/magazine"),
  slideKind("cta", "Call to action slide", "The last page of a carousel: follow, save or share.", "megaphone", "cta/standard"),
];
