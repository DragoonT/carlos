/**
 * Render a single timeline frame at an arbitrary time, INCLUDING video
 * content (seeked frame-accurately), to an image Blob. The cover.jpg
 * generator: unlike scene.js (frame 0, images only), this decodes
 * the video clips active at `tMs` and waits for their seeked frames.
 */

import { renderFrame, listAssetSources, listGifSources, listLottieSources, preloadSolidIcons } from "../clips/index.js";
import { decodeGifAsset } from "../lib/gif.js";
import { decodeLottieAsset, destroyLottie } from "./lottie.js";
import { preloadProjectFonts } from "../fonts/loader.js";
import { projectAssetUri } from "../timeline/ops.js";
import { resolveTokensInScene } from "../lib/brand-tokens.js";
import { currentBrandKit } from "./seams.js";
import { createVideoSource, disposeVideoSource, awaitFrameAt, videoSourceMs } from "./video-sources.js";
import { createDecodedVideoSource } from "./decoded-video.js";
import { evenDim } from "../lib/formats.js";
import { fetchLibraryBlob } from "./library-media.js";

/** @import { StudioFs } from "../types.ts" */

/**
 * @param {string} slug
 * @param {string} src
 */
const resolveAssetUri = (slug, src) =>
  src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));

/**
 * @param {StudioFs} fs
 * @param {string} slug
 * @param {string} src
 */
const fetchAssetBlob = async (fs, slug, src) => {
  const library = await fetchLibraryBlob(src);
  if (library) return library;
  if (/^https?:\/\//.test(src) || src.startsWith("/")) {
    const res = await fetch(src).catch(() => null);
    return res?.ok ? await res.blob() : null;
  }
  return await fs?.readFileAsBlob?.(resolveAssetUri(slug, src));
};

/**
 * @param {{ timeline: any, tMs: number, fs: any, slug: string, format?: "jpg"|"png"|"webp", quality?: number, scale?: number }} args
 * @returns {Promise<Blob | null>}
 */
export const renderTimelineFrameToBlob = async ({ timeline, tMs, fs, slug, format = "jpg", quality = 0.9, scale = 1 }) => {
  if (!timeline?.meta) return null;
  timeline = resolveTokensInScene(timeline, await currentBrandKit());
  const t = Math.min(Math.max(0, tMs || 0), Math.max(0, (timeline.meta.duration || 0) - 1));
  await preloadProjectFonts(timeline);
  await preloadSolidIcons(timeline);

  const assets = new Map();
  const videoEntries = [];
  const lottieEntries = [];
  try {
    for (const src of listAssetSources(timeline))
      try {
        const blob = await fetchAssetBlob(fs, slug, src);
        if (blob) assets.set(src, await createImageBitmap(blob));
      } catch { }

    for (const src of listGifSources(timeline)) {
      const entry = await decodeGifAsset(fs, slug, src).catch(() => null);
      if (entry) assets.set(src, entry);
    }

    for (const src of listLottieSources(timeline))
      try {
        const blob = await fetchAssetBlob(fs, slug, src);
        if (!blob) continue;
        const entry = await decodeLottieAsset(JSON.parse(await blob.text()));
        if (entry) { assets.set(src, entry); lottieEntries.push(entry); }
      } catch { }

    for (const clip of timeline.layers || []) {
      if (clip.type !== "video" || !clip.src || clip.hidden) continue;
      const start = clip.start || 0;
      if (t < start || t >= start + (clip.duration || 0)) continue;
      const sourceMs = videoSourceMs(clip, t - start);
      try {
        let entry = assets.get(clip.src);
        if (!entry) {
          const blob = await fetchAssetBlob(fs, slug, clip.src);
          if (!blob) continue;
          entry = (await createDecodedVideoSource(blob)) || (await createVideoSource(blob));
          videoEntries.push(entry);
          assets.set(clip.src, entry);
        }
        if (entry.type === "video-decoded") {
          const frame = await entry.frameAt(clip.id, sourceMs);
          if (frame) entry.frames.set(clip.id, frame);
        } else
          await awaitFrameAt(entry, sourceMs);
      } catch { }
    }

    const canvas = document.createElement("canvas");
    canvas.width = evenDim(timeline.meta.width * scale);
    canvas.height = evenDim(timeline.meta.height * scale);
    const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d"));
    ctx.setTransform(canvas.width / timeline.meta.width, 0, 0, canvas.height / timeline.meta.height, 0, 0);
    ctx.fillStyle = timeline.meta.background || "#000";
    ctx.fillRect(0, 0, timeline.meta.width, timeline.meta.height);
    renderFrame(ctx, timeline, t, assets);

    const mime = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), mime, quality));
  } finally {
    for (const entry of videoEntries)
      try { entry.type === "video-decoded" ? entry.dispose() : disposeVideoSource(entry); } catch { }
    for (const entry of lottieEntries) destroyLottie(entry);
  }
};
