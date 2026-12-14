/** @import { Layer } from "../types.ts" */

/** @type {Promise<Array<{ family: string, variants?: number[] }>> | null} */
let _fontListPromise = null;
const _loadedFamilies = new Map();
/** @type {Array<{ family: string, variants?: number[] }>} */
let _fontList = [];
/** @type {Record<string, { family: string, variants?: number[] }>} */
let _fontByName = {};

const loadFontList = () => {
  if (_fontListPromise) return _fontListPromise;
  _fontListPromise = fetch(new URL("./google-fonts.json", import.meta.url).href)
    .then((r) => r.ok ? r.json() : { fonts: [] })
    .then((data) => {
      _fontList = data.fonts || [];
      _fontByName = Object.fromEntries(_fontList.map((f) => [f.family, f]));
      return _fontList;
    })
    .catch(() => []);
  return _fontListPromise;
};

export const getFontList = () => loadFontList();
/** @param {string} name */
export const getFontByName = (name) => _fontByName[name] || null;

/** @param {string} family */
const familyToParam = (family) => family.replace(/\s+/g, "+");

/** @type {Map<string, Promise<void>>} */
const _stylesheets = new Map();

/**
 * Add the Google Fonts stylesheet for a family and answer once it has
 * loaded: until its `@font-face` rules exist, `document.fonts.load` finds
 * no face to load and answers at once, and the first draw falls back.
 * @param {string} family
 * @param {number[]} weights
 * @returns {Promise<void>}
 */
const injectStylesheet = (family, weights) => {
  const id = `studio-gf-${familyToParam(family)}`;
  const pending = _stylesheets.get(id);
  if (pending) return pending;
  if (document.getElementById(id)) return Promise.resolve();
  const loaded = new Promise((resolve) => {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${familyToParam(family)}:wght@${weights.join(";")}&display=swap`;
    link.onload = () => resolve(undefined);
    link.onerror = () => resolve(undefined);
    document.head.appendChild(link);
  }).then(() => {});
  _stylesheets.set(id, loaded);
  return loaded;
};

/**
 * Idempotent: injects the Google Fonts CSS for `family` and awaits the
 * weights so canvas rendering picks them up. Subsequent calls for the same
 * family return the cached promise.
 *
 * @param {string} family
 * @param {number[]} [weights]
 * @returns {Promise<void>}
 */
export const ensureFontLoaded = async (family, weights = [400, 700]) => {
  if (!family) return;
  await loadFontList();
  const meta = _fontByName[family];
  const variants = meta?.variants || weights;
  const targetWeights = weights.filter((w) => variants.includes(w));
  const useWeights = targetWeights.length ? targetWeights : variants.slice(0, 4);
  const key = `${family}:${useWeights.join(",")}`;
  if (_loadedFamilies.has(key)) return _loadedFamilies.get(key);

  const p = (async () => {
    await injectStylesheet(family, useWeights);
    try {
      await Promise.all(useWeights.map((/** @type {number} */ w) => document.fonts.load(`${w} 64px "${family}"`)));
    } catch {}
  })();
  _loadedFamilies.set(key, p);
  return p;
};

/**
 * Scan a timeline for text clips and pre-load every (family, weight)
 * combination used. Safe to call repeatedly.
 *
 * @param {any} timeline
 * @returns {Promise<void[]>}
 */
export const preloadProjectFonts = (timeline) => {
  const families = new Map();
  if (!timeline?.layers) return Promise.resolve([]);
  /** @param {Layer} clip */
  const scan = (clip) => {
    if (clip.type === "text") {
      const { family, weight } = parseTextFont(clip);
      if (!family) return;
      if (!families.has(family)) families.set(family, new Set());
      families.get(family).add(weight);
    }
    if (clip.type === "captions" && clip.fontFamily) {
      if (!families.has(clip.fontFamily)) families.set(clip.fontFamily, new Set());
      families.get(clip.fontFamily).add(Number(clip.fontWeight) || 800);
    }
  };
  for (const clip of timeline.layers) {
    scan(clip);
    const inner = clip?.scene?.layers;
    if (Array.isArray(inner)) for (const child of inner) scan(child);
  }
  return Promise.all(
    [...families.entries()].map(([family, weights]) => ensureFontLoaded(family, [...weights])),
  );
};

/**
 * Resolve a text clip's effective (family, weight, size). Honours the
 * new `fontFamily/fontWeight/fontSize` fields when present, else parses the
 * legacy `font` shorthand.
 *
 * @param {any} clip
 * @returns {{ family: string|null, weight: number, size: number }}
 */
export const parseTextFont = (clip) => {
  if (clip.fontFamily)
    return {
      family: clip.fontFamily,
      weight: Number(clip.fontWeight) || 400,
      size: Number(clip.fontSize) || 64,
    };

  const raw = clip.font || "";
  const sizeMatch = raw.match(/(\d+(?:\.\d+)?)px/);
  const weightMatch = raw.match(/\b(100|200|300|400|500|600|700|800|900)\b/);
  const familyMatch = raw.match(/\d+px\s+(.+)$/);
  const family = familyMatch ? familyMatch[1].split(",")[0].trim().replace(/^["']|["']$/g, "") : null;
  return {
    family: family && family !== "system-ui" && family !== "sans-serif" && family !== "monospace" ? family : null,
    weight: weightMatch ? Number(weightMatch[1]) : 400,
    size: sizeMatch ? Number(sizeMatch[1]) : 64,
  };
};
