/**
 * Reading a project written by an older version of the studio. Three things
 * changed: a clip's position moved from top-level `x/y/width/height/maxWidth`
 * in pixels to a normalized `box`, a scene's clips moved from `tracks[]`
 * plus `audio[]` to one flat `layers[]`, and the format id `creators/0.1`
 * became `studio/0.1`. A current project passes through here untouched, so
 * both formats render the same way.
 *
 * Pure: scenes in, scenes out.
 */

import { FORMAT } from "../format/validate-core.js";

/** @import { Timeline } from "../types.ts" */

const LEGACY_FORMAT = "creators/0.1";

const TRACK_ORDER = ["bg", "main", "fx", "text"];

/** @param {number | null | undefined} v @param {number} dim */
const norm01 = (v, dim) => (v == null ? undefined : (Math.abs(v) > 1 ? v / dim : v));

/** @param {string} [font] */
const parseFontString = (font) => {
  const out = /** @type {{ fontSize?: number, fontWeight?: number, fontFamily?: string }} */ ({});
  const px = /(\d+(?:\.\d+)?)px/.exec(font || "");
  if (px) out.fontSize = Number(px[1]);
  const weight = /(?:^|\s)(\d{3})(?=\s)/.exec(font || "");
  if (weight) out.fontWeight = Number(weight[1]);
  const fam = /px\s+([^,]+)/.exec(font || "");
  if (fam) out.fontFamily = fam[1].replace(/["']/g, "").trim();
  return out;
};

/**
 * Upgrade a single legacy clip to the v2 model: top-level `x/y/width/height/maxWidth` → `box`,
 * `font` string → `fontFamily`/`fontWeight`/`fontSize`. v2 clips (already have `box`/`fontFamily`)
 * pass through untouched, so the shared render pipeline for v2 video/carousel content is unaffected.
 * @param {any} clip @param {{width?:number,height?:number}} [meta]
 */
export const migrateClip = (clip, meta) => {
  if (!clip || typeof clip !== "object") return clip;
  const W = meta?.width || 1080;
  const H = meta?.height || 1080;
  let next = clip;

  if (!clip.box) {
    if (clip.type === "text" || clip.type === "captions") {
      const box = /** @type {{ x: number, y: number, anchor: string, w?: number, h?: number }} */ ({ x: norm01(clip.x, W) ?? 0.5, y: norm01(clip.y, H) ?? (clip.type === "captions" ? 0.78 : 0.5), anchor: "center" });
      const w = norm01(clip.maxWidth, W);
      if (w != null) box.w = w;
      next = { ...clip, box };
    } else if (clip.x != null || clip.y != null || clip.width != null || clip.height != null) {
      const box = /** @type {{ x: number, y: number, anchor: string, w?: number, h?: number }} */ ({
        x: norm01((clip.x ?? 0) + (clip.width ?? 0) / 2, W) ?? 0.5,
        y: norm01((clip.y ?? 0) + (clip.height ?? 0) / 2, H) ?? 0.5,
        anchor: "center",
      });
      const w = norm01(clip.width, W);
      const h = norm01(clip.height, H);
      if (w != null) box.w = w;
      if (h != null) box.h = h;
      next = { ...clip, box };
    }
    if (next !== clip) {
      delete next.x; delete next.y; delete next.width; delete next.height; delete next.maxWidth;
    }
  }

  if (next.font && next.fontSize == null) {
    next = { ...next, ...parseFontString(next.font) };
    delete next.font;
  }

  return next;
};

/**
 * Migrate legacy timelines (tracks[] + audio[]) into the flat layer format,
 * and a legacy `creators/0.1` format id to `FORMAT`.
 * Layer order = render order (first = back, last = front).
 * Track precedence on flatten: bg → main → fx → text → others, matching the
 * historical z-order so existing projects render identically.
 *
 * @param {any} data
 * @returns {Timeline}
 */
export const migrateLayers = (data) => {
  if (!data) return data;
  const meta = data.meta;
  if (Array.isArray(data.layers))
    return { ...data, ...(data.format === LEGACY_FORMAT && { format: FORMAT }), layers: data.layers.map((/** @type {unknown} */ c) => migrateClip(c, meta)) };
  const tracks = Array.isArray(data.tracks) ? data.tracks : [];
  const audio = Array.isArray(data.audio) ? data.audio : [];
  const ordered = [...tracks].sort((a, b) => {
    const ai = TRACK_ORDER.indexOf(a.id);
    const bi = TRACK_ORDER.indexOf(b.id);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
  const layers = [];
  for (const track of ordered)
    for (const clip of (track.clips || []))
      layers.push(clip);
  for (const seg of audio)
    layers.push({ ...seg, type: "audio" });
  return { format: FORMAT, meta, layers: layers.map((c) => migrateClip(c, meta)) };
};
