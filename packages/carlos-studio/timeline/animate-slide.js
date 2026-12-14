/**
 * Pure helpers for turning a carousel slide into a short video: swap a slide's
 * main photo for a GIF/video in place (keeping its framing), add Ken-Burns
 * motion to a still photo, and flip a static page (`fps:1, duration:1000`) into
 * an animated one. Consumed by the editor (`views/project-view.js`); not part
 * of the Node/MCP template chain.
 */

/** @import { Layer, ImagePanClip, GifClip, LayerGeometry, VideoClipClip, Timeline, TimelineMeta } from "../types.ts" */
import { CLIP_TYPES } from "../clips/index.js";

export const SLIDE_FPS = 30;
export const SLIDE_MOTION_DEFAULT_MS = 3000;

/**
 * @param {number} n
 * @param {number} lo
 * @param {number} hi
 * @returns {number}
 */
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

const GEO_KEYS = /** @type {const} */ (["x", "y", "boxW", "boxH", "fit", "scale", "mirror", "rotation", "pivotX", "pivotY", "placeholder"]);

/** @param {Layer} layer @returns {LayerGeometry} */
const pickGeom = (layer) => {
  const source = /** @type {LayerGeometry} */ (layer);
  /** @type {LayerGeometry} */
  const g = {};
  for (const k of GEO_KEYS) {
    const value = source[k];
    if (value !== undefined) Object.assign(g, { [k]: value });
  }
  return g;
};

/**
 * Build a replacement clip for a slide's photo layer from a dropped asset,
 * preserving the original layer's id and framing (x/y/box/fit/rotation…).
 * Still images stay an image (src swap); GIFs become a `gif` clip; videos
 * become a `video` (the video renderer honors box geometry when present).
 *
 * @param {Layer} layer
 * @param {{ uri: string, kind?: string, ext?: string }} asset
 * @returns {Layer}
 */
export const replaceLayerWithMedia = (layer, { uri, kind, ext }) => {
  const geom = pickGeom(layer);
  const fit = geom.fit ?? "cover";
  if (ext === "gif") {
    const fresh = /** @type {GifClip} */ (CLIP_TYPES.gif.defaults());
    const gifFit = fit === "blur-pad" ? "cover" : fit;
    return { ...fresh, ...geom, id: layer.id, src: uri, fit: gifFit, start: 0, opacity: layer.opacity ?? 1 };
  }
  if (kind === "video") {
    const fresh = /** @type {VideoClipClip} */ (CLIP_TYPES["video"].defaults());
    return { ...fresh, ...geom, id: layer.id, src: uri, fit, start: 0, in: 0, out: SLIDE_MOTION_DEFAULT_MS, opacity: layer.opacity ?? 1 };
  }
  return { ...layer, src: uri };
};

/**
 * Give a still image a subtle slow zoom so it exports as a short video.
 * @param {Layer} layer @returns {Layer}
 */
export const motionLayer = (layer) => ({ ...layer, panFrom: { scale: 1, x: 0, y: 0 }, panTo: { scale: 1.08, x: 0, y: 0 } });

/**
 * Swap the target layer for `replacement` AND make the whole page animated:
 * every non-audio layer's duration is extended to the page duration (so static
 * text/shapes don't vanish after 1s), and meta gains fps/duration + `animated`.
 *
 * @param {Timeline} page
 * @param {{ targetId: string, replacement: Layer, durationMs?: number }} opts
 * @returns {Timeline}
 */
export const animatePage = (page, { targetId, replacement, durationMs }) => {
  const dur = clamp(Number(durationMs) || SLIDE_MOTION_DEFAULT_MS, 1500, 8000);
  const layers = (page.layers || []).map((l) => {
    if (l.id === targetId) return { ...replacement, start: 0, duration: dur };
    if (l.type === "audio") return l;
    return { ...l, start: 0, duration: dur };
  });
  return { ...page, meta: { ...page.meta, fps: SLIDE_FPS, duration: dur, animated: true }, layers };
};

/**
 * Revert a Ken-Burns / animated page back to a static slide: drop the motion,
 * reset durations + meta. GIF/video layers stay (they just render frame 0).
 * @param {Timeline} page
 * @returns {Timeline}
 */
export const deanimatePage = (page) => {
  const layers = (page.layers || []).map((l) => {
    if (l.type === "audio") return l;
    const next = { ...l, start: 0, duration: 1000 };
    if (l.type === "image") {
      const img = /** @type {ImagePanClip} */ (next);
      if (img.panTo) img.panTo = { ...(img.panFrom || { scale: 1, x: 0, y: 0 }) };
    }
    return next;
  });
  const meta = { ...page.meta, fps: 1, duration: 1000 };
  delete meta.animated;
  return { ...page, meta, layers };
};

/**
 * A page that renders as a video: explicit flag, fps>1, or any gif/video layer.
 * @param {{ meta?: TimelineMeta, layers?: Layer[] } | null | undefined} page
 */
export const isPageAnimated = (page) =>
  page?.meta?.animated === true
  || (page?.meta?.fps ?? 1) > 1
  || (page?.layers || []).some((l) => l.type === "gif" || l.type === "video");

/**
 * Whether the page's motion comes from an actual GIF/video clip (vs Ken-Burns).
 * @param {{ layers?: Layer[] } | null | undefined} page
 */
export const hasMotionMedia = (page) =>
  (page?.layers || []).some((l) => l.type === "gif" || l.type === "video");

/**
 * The slide's main photo layer: the tagged "Drop photo" window if present,
 * else the largest boxed image, else the largest image.
 * @param {{ layers: Layer[] } | null | undefined} page @returns {Layer | null}
 */
export const mainPhotoLayer = (page) => {
  const imgs = (page?.layers || []).filter((l) => l.type === "image");
  if (!imgs.length) return null;
  const labeled = imgs.find((l) => l?.placeholder?.label === "Drop photo");
  if (labeled) return labeled;
  const boxed = imgs.filter((l) => l.boxW != null && l.boxH != null);
  const pool = boxed.length ? boxed : imgs;
  return pool.reduce((best, l) => ((l.boxW ?? 1) * (l.boxH ?? 1)) > ((best.boxW ?? 1) * (best.boxH ?? 1)) ? l : best);
};
