/**
 * Live thumbnails for the effect / preset / filter pickers. Renders a tiny synthetic sample scene
 * (no external media) with ONE effect/filter/animation applied, via the same `renderFrame` path as
 * preview/export (`render/scene.js#renderSceneToBlob`). Results are memoized by id for the session,
 * so a gallery can show "what each look does" without loading any assets.
 */
import { renderSceneToBlob } from "../render/scene.js";
import { effectDefaultParams } from "../render/gl.js";
import { filterDefaultParams } from "../filters/registry.js";
import { presetDefaultParams } from "../animations/registry.js";

/** @import { SampleScene } from "../types.ts" */

const THUMB_PX = 320;
const _cache = new Map();

/** @returns {SampleScene} */
const sampleScene = () => ({
  meta: { width: 480, height: 480, fps: 30, duration: 1000, background: "#15152a" },
  layers: [
    { id: "bg", type: "color-bg", start: 0, duration: 1000, gradient: { from: "#34346a", to: "#0e0e1c", angle: 135 } },
    { id: "green", type: "shape", shape: "rect", start: 0, duration: 1000, x: 0.8, y: 0.8, width: 200, height: 200, color: "#22c55e", cornerRadius: 16 },
    { id: "circ", type: "shape", shape: "ellipse", start: 0, duration: 1000, x: 0.34, y: 0.4, width: 210, height: 210, color: "#ff6b35" },
    { id: "rect", type: "shape", shape: "rect", start: 0, duration: 1000, x: 0.62, y: 0.56, width: 180, height: 180, color: "#3b82f6", cornerRadius: 28 },
    { id: "txt", type: "text", start: 0, duration: 1000, text: "Aa", x: 0.5, y: 0.48, fontFamily: "Anton", fontWeight: 400, fontSize: 150, color: "#ffffff", align: "center" },
  ],
});

/** @param {SampleScene} scene @param {number} t */
const render = async (scene, t) => {
  try {
    const blob = await renderSceneToBlob(scene, { format: "webp", quality: 0.82, scale: THUMB_PX / scene.meta.width, t });
    return blob ? URL.createObjectURL(blob) : "";
  } catch { return ""; }
};

/** @param {string} key @param {() => Promise<string>} build */
const memo = async (key, build) => {
  if (_cache.has(key)) return _cache.get(key);
  const url = await build();
  _cache.set(key, url);
  return url;
};

/** Thumbnail of a scene-level GL effect applied to the sample scene. @param {string} id */
export const effectThumb = (id) => memo(`fx:${id}`, () => {
  const scene = sampleScene();
  scene.effects = [{ id, params: effectDefaultParams(id) }];
  return render(scene, 0);
});

/** Thumbnail of a scene-level CSS filter applied to the sample scene. @param {string} id */
export const filterThumb = (id) => memo(`flt:${id}`, () => {
  const scene = sampleScene();
  scene.filters = [{ id, params: filterDefaultParams(id) }];
  return render(scene, 0);
});

/** Thumbnail of an animation preset, rendered mid-"in" so the in-between pose shows. @param {string} id */
export const presetThumb = (id) => memo(`an:${id}`, () => {
  const scene = sampleScene();
  const params = /** @type {Record<string, unknown>} */ (presetDefaultParams(id) || {});
  const dur = /** @type {number | undefined} */ (params.duration) || 400;
  const txt = scene.layers.find((l) => l.id === "txt");
  if (txt) txt.animations = [{ presetId: id, range: "in", params }];
  return render(scene, Math.round(dur * 0.45));
});

export default { effectThumb, filterThumb, presetThumb };
