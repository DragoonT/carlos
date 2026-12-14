/**
 * The video kinds: travel reels cut from library clips. Each fills a
 * vertical video whose background clips each bind their own library clip,
 * and a poster, a still drawn for the template's previews.
 */
import { resolveCta } from "../../lib/social-settings.js";
import { buildSlotBindings } from "../../lib/resolve-media-slot.js";
import { defaultBgFor } from "../../templates/defaults.js";

/** @import { TemplateKind, TemplatePrepareCtx, VariableSpec } from "../../types.ts" */

/** A vertical reel: 9:16 at 30 frames a second. */
export const REEL_META = { width: 1080, height: 1920, fps: 30, background: "#0a0a0a" };

/** A reel's poster: a 9:16 still. */
export const POSTER_META = { width: 1080, height: 1920, fps: 1, duration: 1000, background: "#0f172a" };

/**
 * The library clips a reel cuts from, as uris.
 * @param {unknown} list
 * @returns {string[]}
 */
const sourcesOf = (list) => (Array.isArray(list)
  ? list.map((s) => (typeof s === "string" ? s : s && typeof s === "object" ? String(/** @type {{ uri?: unknown }} */ (s).uri || "") : "")).filter(Boolean)
  : []);

/**
 * `count` background clips, each with its library clip when there are any:
 * one clip everywhere, or several run back and forth.
 * @param {number} count
 * @param {unknown} librarySources
 */
export const reelSlots = (count, librarySources) => {
  const ids = Array.from({ length: count }, (_, i) => `bg${i + 1}`);
  const bound = buildSlotBindings(ids, sourcesOf(librarySources));
  return { slots: ids.map((id) => ({ id, src: bound[id] || "" })) };
};

/**
 * The closing call to action: the input's own, else the social settings'.
 * @param {Record<string, unknown>} inputs
 * @param {TemplatePrepareCtx} ctx
 */
export const reelCta = (inputs, ctx) => ({ cta: resolveCta(/** @type {any} */ (ctx.social), String(inputs.cta || "")) });

/**
 * @param {string} label
 * @param {string} help
 * @returns {VariableSpec}
 */
export const librarySources = (label, help) => ({
  key: "librarySources", label, type: "list", help,
  itemSchema: [{ key: "uri", label: "Library URI", type: "text", required: true, media: "video" }],
});

/** @param {string} [help] @returns {VariableSpec} */
export const audioSrc = (help) => ({ key: "audioSrc", label: "Music track URI (optional)", type: "text", media: "audio", ...(help ? { help } : {}) });

/** @returns {VariableSpec} */
export const outroCta = () => ({ key: "cta", label: "Outro CTA", type: "text", placeholder: "Save for later 💾", help: "Blank = your global default (Defaults panel)." });

export const SLOTS_COMPUTED = [
  { key: "slots", label: "Background clips", type: "list", itemSchema: [{ key: "id", type: "text" }, { key: "src", type: "text" }] },
  { key: "cta", label: "Outro text", type: "text" },
  { key: "posterPhoto", label: "Poster photo", type: "text" },
];

export const PLACES_REEL_HOOK = "Places that don't feel real…";

/** @type {TemplateKind} */
export const PLACES_REEL = {
  id: "places-reel",
  name: "Travel hook reel",
  description: "One hook over chained clips.",
  icon: "clapperboard",
  creates: "video",
  variables: [
    { key: "hookText", label: "Hook text", type: "text", default: PLACES_REEL_HOOK, required: true, placeholder: PLACES_REEL_HOOK },
    { key: "partNumber", label: "Series part (optional)", type: "number", min: 0, step: 1, help: "Adds a \"part N\" badge top-right during the hook." },
    outroCta(),
    { key: "durationMs", label: "Duration (ms)", type: "number", default: 18000, min: 8000, max: 60000, step: 1000 },
    librarySources("Background videos (3–6)", "Drop in short vertical clips. Bind from your library or import via Pexels/yt-dlp."),
    audioSrc("Optional. From your library or via Freesound/Jamendo importer."),
  ],
  computed: SLOTS_COMPUTED,
  derive: (data) => ({ ...reelSlots(Math.max(1, sourcesOf(data.librarySources).length || 4), data.librarySources), posterPhoto: defaultBgFor("beach") }),
  prepare: reelCta,
  outputs: {
    video: { label: "Video", kind: "video", meta: { ...REEL_META, duration: 18000 } },
    poster: { label: "Poster", kind: "image", meta: POSTER_META, preview: true },
  },
  sample: { hookText: PLACES_REEL_HOOK },
  defaultTemplate: "places-reel",
};

export const PLACES_LIST_HOOK = "Bucket list places you need to visit";
export const PLACES_LIST_PLACES = [
  { name: "Iceland", country: "Land of fire & ice" },
  { name: "Bali", country: "Indonesia" },
  { name: "Bagan", country: "Myanmar" },
  { name: "Salar de Uyuni", country: "Bolivia" },
  { name: "Faroe Islands", country: "Denmark" },
];
const LIST_CTA_MS = 1800;

/** @type {TemplateKind} */
export const PLACES_LIST = {
  id: "places-list",
  name: "Bucket list countdown",
  description: "Numbered places, one clip each.",
  icon: "list-video",
  creates: "video",
  variables: [
    { key: "hookText", label: "Hook text", type: "text", default: PLACES_LIST_HOOK, required: true },
    { key: "countdown", label: "Count down (N→1)", type: "boolean", help: "Off = 1, 2, 3…; on = N, N-1, …, 1." },
    {
      key: "places", label: "Places", type: "list", help: "Each place gets its own video segment + numbered caption.", default: PLACES_LIST_PLACES,
      itemSchema: [
        { key: "name", label: "Place name", type: "text", required: true },
        { key: "country", label: "Country / subtitle", type: "text" },
      ],
    },
    { key: "itemDurationMs", label: "Per-place duration (ms)", type: "number", default: 2400, min: 1000, max: 8000, step: 100 },
    { key: "hookDurationMs", label: "Hook duration (ms)", type: "number", default: 2500, min: 1000, max: 6000, step: 100 },
    outroCta(),
    librarySources("Background videos", "One short vertical clip per place. Library URIs cycle if fewer than places."),
    audioSrc(),
  ],
  computed: [
    ...SLOTS_COMPUTED,
    { key: "rows", label: "Numbered places", type: "list", itemSchema: [{ key: "n", type: "number" }, { key: "name", type: "text" }, { key: "country", type: "text" }, { key: "label", type: "text" }] },
    { key: "itemsMs", label: "Places span", type: "number" },
    { key: "totalMs", label: "Reel length", type: "number" },
  ],
  derive: (data) => {
    const places = /** @type {Array<Record<string, unknown>>} */ (Array.isArray(data.places) ? data.places : []);
    const item = Number(data.itemDurationMs) || 2400;
    const hook = Number(data.hookDurationMs) || 2500;
    const rows = places.map((place, i) => {
      const n = data.countdown ? places.length - i : i + 1;
      const name = String(place.name || "Place");
      return { n, name, country: String(place.country || ""), label: `${n}. ${name}` };
    });
    return {
      ...reelSlots(places.length, data.librarySources),
      rows,
      itemsMs: places.length * item,
      totalMs: hook + places.length * item + LIST_CTA_MS,
      posterPhoto: defaultBgFor("city"),
    };
  },
  prepare: reelCta,
  outputs: {
    video: { label: "Video", kind: "video", meta: { ...REEL_META, duration: 2500 + 5 * 2400 + LIST_CTA_MS } },
    poster: { label: "Poster", kind: "image", meta: POSTER_META, preview: true },
  },
  sample: { hookText: PLACES_LIST_HOOK, places: PLACES_LIST_PLACES },
  defaultTemplate: "places-list",
};

/** @type {TemplateKind} */
export const TRAVEL_VLOG = {
  id: "travel-vlog",
  name: "Travel vlog",
  description: "Title card, chained clips, cinematic transitions.",
  icon: "film",
  creates: "video",
  variables: [
    { key: "title", label: "Title line 1", type: "text", default: "WELCOME TO" },
    { key: "subtitle", label: "Title line 2", type: "text", default: "TRAVEL DESTINATION" },
    {
      key: "transition", label: "Transition", type: "select", default: "horizontal-close",
      options: [{ value: "horizontal-close", label: "Horizontal close" }, { value: "crossfade", label: "Crossfade" }],
    },
    librarySources("Background videos (4–6)", "Short vertical clips. One segment uses a blurred-background fit automatically."),
    audioSrc(),
    { key: "durationMs", label: "Duration (ms)", type: "number", advanced: true, help: "Blank = the title card plus 2.6 seconds a clip." },
  ],
  computed: [
    ...SLOTS_COMPUTED,
    { key: "transitionType", label: "Transition", type: "text" },
    { key: "totalMs", label: "Reel length", type: "number" },
  ],
  derive: (data) => {
    const count = Math.max(2, sourcesOf(data.librarySources).length || 5);
    return {
      ...reelSlots(count, data.librarySources),
      transitionType: data.transition === "crossfade" ? "crossfade" : "horizontal-close",
      totalMs: Number(data.durationMs) || 3000 + count * 2600,
      posterPhoto: defaultBgFor("nature"),
    };
  },
  outputs: {
    video: { label: "Video", kind: "video", meta: { ...REEL_META, duration: 3000 + 5 * 2600 } },
    poster: { label: "Poster", kind: "image", meta: POSTER_META, preview: true },
  },
  sample: {},
  defaultTemplate: "travel-vlog",
};
