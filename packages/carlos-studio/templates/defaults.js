/**
 * Bundled default background photos, used as the default media for a template's
 * image slot so canvases (and thumbnails) are never empty. Files are fetched once
 * via `scripts/fetch-default-media.mjs` (Pexels free license) into `./defaults/`.
 * If a file is absent the template's brand-token background shows instead, so it
 * never looks broken. Pure / Node-safe.
 */

const BASE = new URL("./defaults/", import.meta.url).href;

/** Travel-themed default photos by hint. */
export const DEFAULT_BG = /** @type {Record<string, string>} */ ({
  beach: `${BASE}beach.jpg`,
  city: `${BASE}city.jpg`,
  nature: `${BASE}nature.jpg`,
  food: `${BASE}food.jpg`,
  stay: `${BASE}stay.jpg`,
  generic: `${BASE}generic.jpg`,
});

/** Pexels search queries used by the fetch script to populate each slot. */
export const DEFAULT_QUERIES = {
  beach: "tropical beach travel",
  city: "city skyline travel",
  nature: "mountain landscape travel",
  food: "travel food flatlay",
  stay: "boutique hotel room",
  generic: "travel landscape",
};

/** Default background path for a hint/category, falling back to a generic travel photo. @param {string} [hint] */
export const defaultBgFor = (hint) => (hint && DEFAULT_BG[hint]) || DEFAULT_BG.generic;
