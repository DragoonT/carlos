/**
 * Nested pre-comp render. Renders an inline sub-scene ({ meta, layers }) to a
 * pooled offscreen canvas, then composites it into a destination region of the
 * parent canvas with a fit mode. Powers the `scene` + `editor-ui` clip
 * types (PiP, the fake-editor preview, split-screen, etc.).
 *
 * Depth-1 only: a nested scene may itself contain clips, but those clips'
 * nested scenes are NOT rendered (guards against runaway recursion + matches
 * the deep-walk scan rule).
 */

import { drawLayers } from "../clips/registry.js";

/** @type {HTMLCanvasElement[]} */
const POOL = [];

/**
 * @param {number} w
 * @param {number} h
 */
const acquire = (w, h) => {
  const c = POOL.pop() || document.createElement("canvas");
  if (c.width !== w) c.width = w;
  if (c.height !== h) c.height = h;
  const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d"));
  ctx.clearRect(0, 0, w, h);
  return { canvas: c, ctx };
};

/** @param {HTMLCanvasElement} canvas */
const release = (canvas) => { if (POOL.length < 6) POOL.push(canvas); };

/**
 * @param {{
 *   ctx: CanvasRenderingContext2D,
 *   scene: { meta: { width: number, height: number, background?: string }, layers: any[] },
 *   localT: number,
 *   assets: Map<string, any>,
 *   region: { x: number, y: number, w: number, h: number },
 *   fit?: "cover" | "contain",
 *   depth?: number,
 * }} args
 */
export const renderNestedScene = ({ ctx, scene, localT, assets, region, fit = "cover", depth = 0 }) => {
  if (!scene?.meta || !Array.isArray(scene.layers)) return;
  if (depth > 0) return;
  const sw = scene.meta.width, sh = scene.meta.height;
  if (!sw || !sh) return;

  const { canvas, ctx: octx } = acquire(sw, sh);
  octx.save();
  octx.fillStyle = scene.meta.background || "#000";
  octx.fillRect(0, 0, sw, sh);
  octx.restore();
  drawLayers(octx, scene.layers, /** @type {import("../types.ts").TimelineMeta} */ (scene.meta), localT, assets);

  const scale = fit === "contain"
    ? Math.min(region.w / sw, region.h / sh)
    : Math.max(region.w / sw, region.h / sh);
  const dw = sw * scale, dh = sh * scale;
  const dx = region.x + (region.w - dw) / 2;
  const dy = region.y + (region.h - dh) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(region.x, region.y, region.w, region.h);
  ctx.clip();
  ctx.drawImage(canvas, dx, dy, dw, dh);
  ctx.restore();

  release(canvas);
};
