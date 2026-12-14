/**
 * Placeholder card for unresolved video/image clips (empty src, unbound media
 * slot, or asset still loading). a colored card with a meaningful
 * label, drawn instead of leaving the region black.
 */

import { pickColorFromName } from "../lib/color-hash.js";

/** @param {string | undefined} s */
const prettifySlot = (s) =>
  String(s || "")
    .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

/** @param {string | undefined} uri */
const basename = (uri) =>
  String(uri || "").split("/").pop()?.replace(/\.[^.]+$/, "") || "";

/**
 * Resolve a meaningful label for a clip's placeholder. Prefers an explicit
 * placeholder.label, then the bound asset's filename, then a prettified slot
 * name, then the clip's own name, falling back to "Clip".
 * @param {any} clip
 */
export const placeholderLabel = (clip) =>
  clip.placeholder?.label
  || (clip.src ? basename(clip.src) : "")
  || prettifySlot(clip.slot)
  || clip.name
  || "Clip";

/**
 * Draw a colored card with a centered label into a px region.
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {{ x: number, y: number, w: number, h: number }} region
 */
export const drawPlaceholderCard = (ctx, clip, region) => {
  const { x, y, w, h } = region;
  if (w <= 0 || h <= 0) return;
  const label = placeholderLabel(clip);
  const color = clip.placeholder?.color || pickColorFromName(label || clip.slot || clip.id || "x");
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${Math.round(Math.min(w, h) * 0.12)}px Inter, system-ui, sans-serif`;
  ctx.fillText(label, x + w / 2, y + h / 2);
  ctx.restore();
};
