import { renderNestedScene } from "../render/nested.js";
import { boxToRect } from "./geometry.js";

/** @import { Layer } from "../types.ts" */

/**
 * @param {Layer} clip
 * @param {{ width: number, height: number }} meta
 */
const regionFromClip = (clip, meta) => boxToRect(clip.box || { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" }, meta);

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} localT
 * @param {{ width: number, height: number }} meta
 * @param {Map<string, any>} assets
 */
export const drawNestedScene = (ctx, clip, localT, meta, assets) => {
  if (!clip.scene) return;
  renderNestedScene({
    ctx,
    scene: clip.scene,
    localT,
    assets,
    region: regionFromClip(clip, meta),
    fit: clip.fit || "cover",
  });
};

export { regionFromClip };
