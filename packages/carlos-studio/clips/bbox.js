import { applyCase, fitText, lineHeightOf, textAnchorFrac } from "../lib/text-fit.js";
import { boxToRect, boxCenter } from "./geometry.js";
import { isLayerLocked } from "../timeline/groups.js";

/**
 * @param {number | null | undefined} v
 * @param {number} total
 */
const resolveCenterCoord = (v, total) =>
  v == null ? total / 2 : (v >= 0 && v <= 1 ? v * total : v);

/**
 * @param {any} clip
 * @param {{ width: number, height: number }} meta
 * @returns {{ x: number, y: number }}
 */
export const getClipCenter = (clip, meta) => {
  if (clip.pivotX != null || clip.pivotY != null)
    return {
      x: resolveCenterCoord(clip.pivotX ?? clip.box?.x ?? clip.x, meta.width),
      y: resolveCenterCoord(clip.pivotY ?? clip.box?.y ?? clip.y, meta.height),
    };
  if (clip.type === "color-bg") return { x: meta.width / 2, y: meta.height / 2 };
  const box = clip.box;
  return box ? boxCenter(box, meta) : { x: meta.width / 2, y: meta.height / 2 };
};

/** @param {string | undefined} font */
const parseFontPx = (font) => {
  const m = String(font || "").match(/(\d+(?:\.\d+)?)px/);
  return m ? Number(m[1]) : 64;
};

/**
 * @param {Record<string, unknown>} clip
 * @returns {number}
 */
const clipFontSize = (clip) =>
  clip.fontSize != null ? Number(clip.fontSize) : parseFontPx(/** @type {string | undefined} */ (clip.font));

/**
 * @param {Record<string, unknown>} clip
 * @returns {string}
 */
const clipFontString = (clip) => {
  if (clip.fontFamily)
    return `${Number(clip.fontWeight) || 400} ${Number(clip.fontSize) || 64}px "${clip.fontFamily}", system-ui, sans-serif`;
  return /** @type {string} */ (clip.font) || "700 64px system-ui, sans-serif";
};

/**
 * @param {any} clip
 * @param {{ width: number, height: number }} meta
 * @param {CanvasRenderingContext2D|null} [ctx]
 * @param {Map<string, any>|null} [_assets]
 * @returns {{ x: number, y: number, w: number, h: number, rotation: number } | null}
 */
export const getClipBBox = (clip, meta, ctx, _assets) => {
  if (!clip) return null;
  const rotation = clip.rotation || 0;

  if (clip.type === "color-bg")
    return { x: 0, y: 0, w: meta.width, h: meta.height, rotation: 0 };

  const box = clip.box;
  if (!box) return null;

  if (clip.type === "text" || clip.type === "captions") {
    const cx = (box.x ?? 0.5) * meta.width;
    const cy = (box.y ?? 0.5) * meta.height;
    const isText = clip.type === "text";
    const text = isText ? applyCase(String(clip.text || ""), clip.textTransform) : String(clip.text || "");
    let fontSize = clipFontSize(clip);
    let lines = text.split("\n");
    let w = fontSize * 6;
    if (ctx) {
      ctx.save();
      const measureAt = (/** @type {number} */ px) => {
        ctx.font = clipFontString({ ...clip, fontSize: px });
        return (/** @type {string} */ str) => ctx.measureText(str).width;
      };
      if (isText) {
        const maxWidth = box.w && box.w > 0 ? box.w * meta.width : 0;
        const fitted = fitText({ text, size: fontSize, maxWidth, fit: clip.autoFit, measureAt });
        fontSize = fitted.size;
        lines = fitted.lines;
      }
      const measure = measureAt(fontSize);
      let maxW = 0;
      for (const line of lines) maxW = Math.max(maxW, measure(line));
      ctx.restore();
      w = Math.max(20, maxW);
    }
    const h = lines.length * fontSize * (isText ? lineHeightOf(clip) : 1.2);
    const align = clip.align || "center";
    const x0 = align === "center" ? cx - w / 2 : align === "right" ? cx - w : cx;
    return { x: x0, y: cy - h * (isText ? textAnchorFrac(box) : 0.5), w, h, rotation };
  }

  const r = boxToRect(box, meta);
  return { x: r.x, y: r.y, w: r.w, h: r.h, rotation };
};

/**
 * @param {number} px
 * @param {number} py
 * @param {{ x: number, y: number, w: number, h: number, rotation: number }} b
 */
const pointInRotatedRect = (px, py, b) => {
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  let x = px, y = py;
  if (b.rotation) {
    const rad = -b.rotation * Math.PI / 180;
    const dx = px - cx;
    const dy = py - cy;
    x = cx + dx * Math.cos(rad) - dy * Math.sin(rad);
    y = cy + dx * Math.sin(rad) + dy * Math.cos(rad);
  }
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
};

/**
 * @param {any} clip
 * @param {{ width: number, height: number }} meta
 * @param {CanvasRenderingContext2D|null} ctx
 * @param {Map<string, any>|null} assets
 * @param {{ x: number, y: number }} point
 */
export const hitTestClip = (clip, meta, ctx, assets, point) => {
  const b = getClipBBox(clip, meta, ctx, assets);
  if (!b) return false;
  return pointInRotatedRect(point.x, point.y, b);
};

/**
 * Walk visible clips in reverse z-order; return the topmost hit. Skips
 * color-bg (not selectable on canvas), hidden clips and locked clips.
 *
 * @param {any} timeline
 * @param {CanvasRenderingContext2D|null} ctx
 * @param {Map<string, any>|null} assets
 * @param {{ x: number, y: number }} point
 * @param {number} playheadMs
 */
export const findClipAtPoint = (timeline, ctx, assets, point, playheadMs) => {
  if (!timeline) return null;
  const meta = timeline.meta;
  const layers = timeline.layers || [];
  for (let i = layers.length - 1; i >= 0; i--) {
    const clip = layers[i];
    if (!clip || clip.hidden || isLayerLocked(layers, clip)) continue;
    if (clip.type === "group") continue;
    if (clip.type === "color-bg" || clip.type === "audio") continue;
    if (playheadMs < clip.start || playheadMs >= clip.start + clip.duration) continue;
    if (hitTestClip(clip, meta, ctx, assets, point)) return clip;
  }
  return null;
};

/**
 * Axis-aligned union of multiple clips' bounding boxes. Rotation on
 * individual children is collapsed to their AABB (corner-projected).
 * Returns `null` if no clip yields a bbox.
 *
 * @param {Array<any>} clips
 * @param {{ width: number, height: number }} meta
 * @param {CanvasRenderingContext2D|null} ctx
 * @param {Map<string, any>|null} assets
 * @returns {{ x: number, y: number, w: number, h: number, rotation: 0 } | null}
 */
export const unionBBox = (clips, meta, ctx, assets) => {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const c of clips || []) {
    if (!c || c.type === "group" || c.type === "audio" || c.type === "color-bg") continue;
    const b = getClipBBox(c, meta, ctx, assets);
    if (!b) continue;
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    const cos = Math.cos(b.rotation || 0), sin = Math.sin(b.rotation || 0);
    const hw = b.w / 2, hh = b.h / 2;
    for (const [dx, dy] of [[-hw, -hh], [hw, -hh], [-hw, hh], [hw, hh]]) {
      const x = cx + dx * cos - dy * sin;
      const y = cy + dx * sin + dy * cos;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  if (!Number.isFinite(minX)) return null;
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY, rotation: 0 };
};
