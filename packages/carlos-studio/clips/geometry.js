/**
 * Single geometry model for studio/0.1: the normalized `box` → pixel rect.
 *
 * Every layer's position + size is one `box` `{x,y,w,h,anchor}` in 0–1 of the scene canvas, where
 * `x,y` is the anchor point. This module is the one place that turns that into pixels; every clip
 * draw fn reads its rect from here. No per-type pixel special-casing.
 *
 * @import { LayerFit } from "../types.ts"
 */

/** Anchor name → fractional position of the anchor within the box [ax, ay]. */
export const ANCHOR_FRAC = /** @type {Record<string, [number, number]>} */ ({
  "top-left": [0, 0], "top": [0.5, 0], "top-right": [1, 0],
  "left": [0, 0.5], "center": [0.5, 0.5], "right": [1, 0.5],
  "bottom-left": [0, 1], "bottom": [0.5, 1], "bottom-right": [1, 1],
});

/**
 * Normalized box → top-left pixel rect on the scene canvas.
 * `h` is optional (content-sized layers like text ignore it); falls back to `w` then full box.
 * @param {{x?:number,y?:number,w?:number,h?:number,anchor?:string} | null | undefined} box
 * @param {{width:number,height:number}} meta
 * @returns {{x:number,y:number,w:number,h:number}}
 */
export const boxToRect = (box, meta) => {
  const W = meta.width, H = meta.height;
  const b = box || {};
  const w = (b.w != null ? b.w : 1) * W;
  const h = (b.h != null ? b.h : (b.w != null ? b.w : 1)) * H;
  const [ax, ay] = ANCHOR_FRAC[b.anchor || "center"] || ANCHOR_FRAC.center;
  return {
    x: (b.x != null ? b.x : 0.5) * W - ax * w,
    y: (b.y != null ? b.y : 0.5) * H - ay * h,
    w,
    h,
  };
};

/**
 * Center point (px) of a box: used as the rotation pivot.
 * @param {object} box @param {{width:number,height:number}} meta
 * @returns {{x:number,y:number}}
 */
export const boxCenter = (box, meta) => {
  const r = boxToRect(box, meta);
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
};

/**
 * Fit a natural-sized source (image/video/gif) into the box per `fit`, centered, with optional
 * extra `scale`. `cover` fills (crops overflow), `contain` letterboxes, `blur-pad` fills like
 * contain for the foreground (the blurred backdrop is drawn separately by the clip). Returns the
 * draw rect plus the underlying box rect (the clip region for cover-crop clipping).
 * @param {number} natW @param {number} natH
 * @param {object} box @param {{width:number,height:number}} meta
 * @param {LayerFit} [fit] @param {number} [scale]
 * @returns {{x:number,y:number,w:number,h:number,box:{x:number,y:number,w:number,h:number}}}
 */
export const fitRect = (natW, natH, box, meta, fit = "cover", scale = 1) => {
  const r = boxToRect(box, meta);
  if (!natW || !natH) return { ...r, box: r };
  const base = fit === "contain" || fit === "blur-pad"
    ? Math.min(r.w / natW, r.h / natH)
    : Math.max(r.w / natW, r.h / natH);
  const s = base * (scale || 1);
  const dw = natW * s, dh = natH * s;
  return { x: r.x + (r.w - dw) / 2, y: r.y + (r.h - dh) / 2, w: dw, h: dh, box: r };
};

export default { ANCHOR_FRAC, boxToRect, boxCenter, fitRect };
