/**
 * Brand design-token resolver. Templates/clips can store style values as tokens
 * (`token:<ns>.<key>|<fallback>`, ns ∈ color|font|logo) instead of literals, e.g.
 * `token:color.primary|#FABD2F`, `token:font.heading|Anton`, `token:logo.primary`.
 * The renderer resolves them against the active Brand Kit so every project + every
 * template thumbnail is on-brand, and editing the brand re-skins everything.
 *
 * Pure: the kit arrives as an argument. The studio controller's `brandKit()` owns the one
 * cached copy and hands it to every caller here.
 */

import { forEachClipDeep } from "../clips/deep-walk.js";
import { DEFAULT_THEME } from "./theme-defaults.js";

/** @import { BrandKit } from "../types.ts" */

/** @param {unknown} v @returns {v is string} */
const isToken = (v) => typeof v === "string" && v.startsWith("token:");

/**
 * Editor palette source: the canonical theme tokens with the user's Brand Kit
 * layered on top by role (user role wins, extras append). For SWATCH/FONT-LIST
 * display only: never feed this to `resolveTokensInScene`, which must honor each
 * token's own `|fallback` so non-default templates keep their intended colors.
 * @param {BrandKit | null | undefined} userKit
 */
export const mergeBrand = (userKit) => {
  /**
   * @template {{ role?: string }} T
   * @param {T[]} base @param {T[] | undefined} items @param {keyof T} key
   */
  const byRole = (base, items, key) => {
    const out = base.slice();
    for (const it of items || []) {
      if (!it?.[key]) continue;
      const i = it.role ? out.findIndex((x) => x.role === it.role) : -1;
      if (i >= 0) out[i] = it; else out.push(it);
    }
    return out;
  };
  return {
    colors: byRole(DEFAULT_THEME.colors, userKit?.colors, "value"),
    fonts: byRole(DEFAULT_THEME.fonts, userKit?.fonts, "family"),
    logos: userKit?.logos || [],
  };
};

/**
 * Resolve a single value. Non-tokens pass through untouched.
 * @param {unknown} value @param {BrandKit | null | undefined} brand
 */
export const resolveBrandToken = (value, brand) => {
  if (!isToken(value)) return value;
  const bar = value.indexOf("|");
  const body = bar === -1 ? value.slice(6) : value.slice(6, bar);
  const fallback = bar === -1 ? "" : value.slice(bar + 1);
  const dot = body.indexOf(".");
  const ns = dot === -1 ? body : body.slice(0, dot);
  const key = dot === -1 ? "" : body.slice(dot + 1);

  let resolved = "";
  if (brand && ns === "color") {
    const c = (brand.colors || []).find((x) => x.role === key) || (brand.colors || []).find((x) => x.name?.toLowerCase() === key.toLowerCase());
    resolved = c?.value || "";
  } else if (brand && ns === "font") {
    const f = (brand.fonts || []).find((x) => x.role === key);
    resolved = f?.family || "";
  } else if (brand && ns === "logo") {
    const l = (brand.logos || []).find((x) => x.name?.toLowerCase() === key.toLowerCase()) || (key === "primary" ? (brand.logos || [])[0] : null);
    resolved = l?.uri || "";
  }
  return resolved || fallback || "";
};

const STR_KEYS = ["color", "fontFamily", "strokeColor", "bgColor", "highlightColor", "shadowColor"];
const SPAN_KEYS = ["color", "fontFamily", "bgColor"];

/** @param {Record<string, unknown>} clip @param {BrandKit | null | undefined} brand */
const resolveClip = (clip, brand) => {
  if (!clip || typeof clip !== "object") return;
  for (const k of STR_KEYS) if (isToken(clip[k])) clip[k] = resolveBrandToken(clip[k], brand);
  const gradient = /** @type {{ from?: unknown, to?: unknown } | undefined} */ (clip.gradient);
  if (gradient) {
    if (isToken(gradient.from)) gradient.from = resolveBrandToken(gradient.from, brand);
    if (isToken(gradient.to)) gradient.to = resolveBrandToken(gradient.to, brand);
  }
  if (Array.isArray(clip.spans))
    for (const s of /** @type {Record<string, unknown>[]} */ (clip.spans)) for (const k of SPAN_KEYS) if (isToken(s[k])) s[k] = resolveBrandToken(s[k], brand);
  if (isToken(clip.src)) clip.src = resolveBrandToken(clip.src, brand);
};

/**
 * Deep-clone a scene/timeline with all token values resolved against `brand`. Original untouched.
 * @template {{ meta?: { background?: unknown }, layers?: unknown[] } | null | undefined} T
 * @param {T} scene @param {BrandKit | null | undefined} brand
 * @returns {T}
 */
export const resolveTokensInScene = (scene, brand) => {
  if (!scene) return scene;
  const clone = structuredClone(scene);
  if (clone.meta && isToken(clone.meta.background)) clone.meta.background = /** @type {string | undefined} */ (resolveBrandToken(clone.meta.background, brand));
  forEachClipDeep(clone, (clip) => resolveClip(clip, brand));
  return clone;
};

/** Stable cache key for the token-relevant parts of a brand (for thumbnail memoization). */
/** @param {BrandKit | null | undefined} brand */
export const brandHash = (brand) => {
  if (!brand) return "none";
  const c = (brand.colors || []).map((x) => `${x.role || x.name}:${x.value}`).join(",");
  const f = (brand.fonts || []).map((x) => `${x.role}:${x.family}`).join(",");
  const l = (brand.logos || []).map((x) => x.uri).join(",");
  return `${c}|${f}|${l}`;
};
