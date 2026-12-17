/**
 * Rasterize a single image scene ({meta, layers}) to a Blob: preloads the
 * fonts, icons and image assets it references, draws frame 0 to an offscreen
 * canvas, and returns the encoded image. The brand kit tokens resolve against
 * `opts.brand`, or the kit `configureRender` supplies when none is
 * given. Used by carousel slide render-all, download-all, filmstrip
 * thumbnails, and template install; other units reach it as
 * `configureRender` supplies the renderer. `frame.js` is the same for a timeline frame.
 */

import { renderFrame, listAssetSources, listGifSources, preloadSolidIcons } from "../clips/index.js";
import { decodeGifAsset } from "../lib/gif.js";
import { preloadProjectFonts } from "../fonts/loader.js";
import { projectAssetUri } from "../timeline/ops.js";
import { resolveTokensInScene } from "../lib/brand-tokens.js";
import { currentBrandKit } from "./seams.js";
import { fetchLibraryBlob } from "./library-media.js";

/** @import { StudioFs } from "../types.ts" */

/** @param {string} slug @param {string} src */
const resolveAssetUri = (slug, src) =>
  src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));

/** @param {StudioFs} fs @param {string} slug @param {string} src */
const fetchAssetBlob = async (fs, slug, src) => {
  const library = await fetchLibraryBlob(src);
  if (library) return library;
  if (/^https?:\/\//.test(src) || src.startsWith("/")) {
    const res = await fetch(src).catch(() => null);
    return res?.ok ? await res.blob() : null;
  }
  return await fs.readFileAsBlob(resolveAssetUri(slug, src));
};

/**
 * Decode every image source the scene references into a Map<src, ImageBitmap>.
 * @param {any} scene
 * @param {{ fs?: any, slug?: string }} [opts]
 */
export const loadSceneAssets = async (scene, opts = {}) => {
  const { fs, slug } = opts;
  const assets = new Map();
  for (const src of listAssetSources(scene))
    try {
      const blob = await fetchAssetBlob(fs, slug || "", src);
      if (blob) assets.set(src, await createImageBitmap(blob));
    } catch { }

  if (fs)
    for (const src of listGifSources(scene)) {
      const entry = await decodeGifAsset(fs, slug || "", src).catch(() => null);
      if (entry) assets.set(src, entry);
    }

  return assets;
};

/**
 * @param {{ meta: { width: number, height: number, background?: string }, layers: any[] }} scene
 * @param {{ format?: "png"|"jpg"|"webp", quality?: number, transparent?: boolean, scale?: number, t?: number, fs?: any, slug?: string, assets?: Map<string, any>, brand?: any }} [opts]
 * @returns {Promise<Blob|null>}
 */
export const renderSceneToBlob = async (scene, opts = {}) => {
  const { format = "png", quality = 0.92, transparent = false, scale = 1, t = 0, fs, slug } = opts;
  if (!scene?.meta) return null;
  const brand = ("brand" in opts) ? opts.brand : await currentBrandKit();
  const s = /** @type {any} */ (resolveTokensInScene(scene, brand));
  await preloadProjectFonts(s);
  await preloadSolidIcons(s);
  const assets = opts.assets || await loadSceneAssets(s, { fs, slug });

  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round(s.meta.width * scale));
  off.height = Math.max(1, Math.round(s.meta.height * scale));
  const ctx = /** @type {CanvasRenderingContext2D} */ (off.getContext("2d"));
  ctx.setTransform(off.width / s.meta.width, 0, 0, off.height / s.meta.height, 0, 0);
  if (!transparent) {
    ctx.fillStyle = s.meta.background || "#000";
    ctx.fillRect(0, 0, s.meta.width, s.meta.height);
  }
  renderFrame(ctx, s, t, assets);

  const mime = format === "jpg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
  return await new Promise((r) => off.toBlob((b) => r(b), mime, quality));
};
