import { boxToRect, boxCenter } from "./geometry.js";
import { icons } from "@lightstart/light/theme/icons.js";

/** @import { SolidClip } from "../types.ts" */

const ICON_PATH_CACHE = new Map();

/**
 * One icon body comes from the page's configured loader (`configureIcons`),
 * the same source `<lc-icon>` reads; with no loader, nothing is drawn.
 * @param {string} name
 */
const loadEntry = (name) => (icons.load ? icons.load(name) : Promise.resolve(null));

/**
 * The drawn primitives of an icon body, as path data. Attribute order is the
 * set's business, so each is read by name rather than by position.
 * @param {string} body
 */
const parseIconPaths = (body) => {
  const out = [];
  for (const match of body.matchAll(/<(path|circle|rect)\b([^>]*)>/g)) {
    const tag = match[1];
    const at = (/** @type {string} */ name) =>
      Number(new RegExp(`\\b${name}="([^"]+)"`).exec(match[2])?.[1] ?? NaN);
    if (tag === "path") {
      const d = /\bd="([^"]+)"/.exec(match[2])?.[1];
      if (d) out.push(d);
    } else if (tag === "circle") {
      const [cx, cy, r] = [at("cx"), at("cy"), at("r")];
      if ([cx, cy, r].every(Number.isFinite))
        out.push(`M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`);
    } else {
      const [x, y, w, h] = [at("x"), at("y"), at("width"), at("height")];
      if ([x, y, w, h].every(Number.isFinite)) out.push(`M ${x} ${y} h ${w} v ${h} h ${-w} z`);
    }
  }
  return out.length ? out : null;
};

/** @param {string} name */
const getIconPath = async (name) => {
  if (ICON_PATH_CACHE.has(name)) return ICON_PATH_CACHE.get(name);
  const entry = await loadEntry(name);
  const paths = entry ? parseIconPaths(entry.body) : null;
  if (!paths) { ICON_PATH_CACHE.set(name, null); return null; }
  const combined = new Path2D();
  for (const d of paths) combined.addPath(new Path2D(d));
  ICON_PATH_CACHE.set(name, combined);
  return combined;
};

/**
 * @param {number} sides
 * @param {number} cx
 * @param {number} cy
 * @param {number} rx
 * @param {number} ry
 */
const polygonPath = (sides, cx, cy, rx, ry) => {
  const path = new Path2D();
  for (let i = 0; i < sides; i++) {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    const x = cx + rx * Math.cos(ang);
    const y = cy + ry * Math.sin(ang);
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
  return path;
};

/**
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {number} r
 */
const roundRectPath = (x, y, w, h, r) => {
  const path = new Path2D();
  const radius = Math.min(r || 0, w / 2, h / 2);
  if (radius <= 0) {
    path.rect(x, y, w, h);
    return path;
  }
  path.moveTo(x + radius, y);
  path.lineTo(x + w - radius, y);
  path.arcTo(x + w, y, x + w, y + radius, radius);
  path.lineTo(x + w, y + h - radius);
  path.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  path.lineTo(x + radius, y + h);
  path.arcTo(x, y + h, x, y + h - radius, radius);
  path.lineTo(x, y + radius);
  path.arcTo(x, y, x + radius, y, radius);
  path.closePath();
  return path;
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {SolidClip} clip
 * @param {{ width: number, height: number }} meta
 */
const drawShape = (ctx, clip, meta) => {
  const r = boxToRect(clip.box, meta);
  const w = r.w, h = r.h, x = r.x, y = r.y;
  const cx = x + w / 2, cy = y + h / 2;

  const color = clip.color || "#FABD2F";
  const borderColor = clip.borderColor || "";
  const borderWidth = clip.borderWidth ?? 0;
  const shape = clip.shape || "rect";
  const hasShadow = (clip.shadowBlur ?? 0) > 0;

  const applyShadow = () => {
    if (!hasShadow) return;
    ctx.shadowColor = clip.shadowColor || "rgba(0,0,0,0.35)";
    ctx.shadowBlur = clip.shadowBlur ?? 0;
    ctx.shadowOffsetX = clip.shadowOffsetX || 0;
    ctx.shadowOffsetY = clip.shadowOffsetY || 0;
  };
  const clearShadow = () => {
    if (!hasShadow) return;
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  };

  ctx.fillStyle = color;
  if (borderColor && borderWidth > 0) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = borderWidth;
  }

  if (shape === "rect") {
    const path = roundRectPath(x, y, w, h, clip.cornerRadius || 0);
    applyShadow();
    ctx.fill(path);
    clearShadow();
    if (borderColor && borderWidth > 0) ctx.stroke(path);
    return;
  }

  if (shape === "ellipse") {
    ctx.beginPath();
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
    applyShadow();
    ctx.fill();
    clearShadow();
    if (borderColor && borderWidth > 0) ctx.stroke();
    return;
  }

  if (shape === "polygon") {
    const path = polygonPath(Math.max(3, clip.sides || 5), cx, cy, w / 2, h / 2);
    applyShadow();
    ctx.fill(path);
    clearShadow();
    if (borderColor && borderWidth > 0) ctx.stroke(path);
    return;
  }

  if (shape === "svg-path" && clip.d) {
    const path = new Path2D(clip.d);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w / (clip.viewWidth || 24), h / (clip.viewHeight || 24));
    ctx.fill(path);
    if (borderColor && borderWidth > 0) ctx.stroke(path);
    ctx.restore();
    return;
  }

  if (shape === "icon" && clip.icon) {
    const path = ICON_PATH_CACHE.get(clip.icon);
    if (!path) return void getIconPath(clip.icon);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w / 24, h / 24);
    ctx.lineWidth = (clip.strokeWidth ?? 2);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (clip.fill) {
      ctx.fillStyle = color;
      ctx.fill(path);
    } else {
      ctx.strokeStyle = color;
      ctx.stroke(path);
    }
    ctx.restore();

  }
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} _localT
 * @param {{ width: number, height: number }} meta
 * @param {Map<string, any>} _assets
 * @param {any} [overrides]
 */
export const drawSolid = (ctx, clip, _localT, meta, _assets, overrides) => {
  const o = overrides || {};
  const alpha = (o.opacity != null ? o.opacity : 1) * (clip.opacity ?? 1);
  if (alpha <= 0) return;
  ctx.globalAlpha *= alpha;
  const s = o.scale || 1;
  const dx = o.dx || 0, dy = o.dy || 0;
  if (s === 1 && !dx && !dy) { drawShape(ctx, clip, meta); return; }
  const { x: cx, y: cy } = boxCenter(clip.box, meta);
  ctx.translate(cx + dx, cy + dy);
  ctx.scale(s, s);
  ctx.translate(-cx, -cy);
  drawShape(ctx, clip, meta);
};

/** @param {string} name */
export const preloadSolidIcon = (name) => name ? getIconPath(name) : Promise.resolve(null);

/**
 * Draw a lucide icon at (x,y) sized `size` px (top-left anchored). Returns
 * false + kicks off a fetch if the icon isn't cached yet (caller may retry
 * next frame). Reuses solid.js's path cache. Used by editor-ui chrome.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} name
 * @param {number} x
 * @param {number} y
 * @param {number} size
 * @param {{ color?: string, fill?: boolean, strokeWidth?: number }} [opts]
 */
export const drawLucideIcon = (ctx, name, x, y, size, opts = {}) => {
  const path = ICON_PATH_CACHE.get(name);
  if (!path) { getIconPath(name); return false; }
  const { color = "#ffffff", fill = false, strokeWidth = 2 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.lineWidth = strokeWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (fill) { ctx.fillStyle = color; ctx.fill(path); }
  else { ctx.strokeStyle = color; ctx.stroke(path); }
  ctx.restore();
  return true;
};
