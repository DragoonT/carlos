/**
 * Animated GIF decoding via the WebCodecs ImageDecoder (Chrome). All frames
 * are decoded upfront into ImageBitmaps (typical Tenor/Giphy GIFs are small)
 * and optionally downscaled to a max dimension to bound memory. The asset
 * entry shape `{type:"gif", frames, loopMs, width, height}` is what the
 * preview and render pipelines store in their assets maps.
 */

import { projectAssetUri } from "../timeline/ops.js";

/** @param {number | null | undefined} us */
const clampFrameMs = (us) => {
  const ms = (us ?? 100000) / 1000;
  return ms < 20 ? 100 : ms;
};

/**
 * @param {Blob} blob
 * @param {{ maxDim?: number }} [opts]
 * @returns {Promise<{ type: "gif", frames: Array<{ bitmap: ImageBitmap, startMs: number, durMs: number }>, loopMs: number, width: number, height: number, frameCount: number }>}
 */
export const decodeGif = async (blob, { maxDim = 720 } = {}) => {
  if (typeof ImageDecoder === "undefined") throw new Error("ImageDecoder is not available in this browser.");
  const decoder = new ImageDecoder({ data: await blob.arrayBuffer(), type: "image/gif" });
  try {
    await decoder.tracks.ready;
    await decoder.completed;
    const track = decoder.tracks.selectedTrack;
    const frameCount = track?.frameCount || 1;
    const frames = [];
    let cursor = 0;
    let width = 0;
    let height = 0;
    for (let i = 0; i < frameCount; i++) {
      const { image } = await decoder.decode({ frameIndex: i });
      width = image.displayWidth || image.codedWidth;
      height = image.displayHeight || image.codedHeight;
      const durMs = clampFrameMs(image.duration);
      const over = Math.max(width, height) > maxDim;
      const ratio = over ? maxDim / Math.max(width, height) : 1;
      const bitmap = await createImageBitmap(image, over ? {
        resizeWidth: Math.max(1, Math.round(width * ratio)),
        resizeHeight: Math.max(1, Math.round(height * ratio)),
        resizeQuality: "medium",
      } : undefined);
      image.close();
      frames.push({ bitmap, startMs: cursor, durMs });
      cursor += durMs;
    }
    const animated = frames.length > 1;
    return {
      type: "gif",
      frames,
      loopMs: animated ? cursor : 0,
      width,
      height,
      frameCount: frames.length,
    };
  } finally {
    try { decoder.close(); } catch {}
  }
};

/**
 * Loop-aware frame lookup for a decoded gif entry.
 *
 * @param {{ frames: Array<{ bitmap: ImageBitmap, startMs: number, durMs: number }>, loopMs: number }} entry
 * @param {number} localT
 * @returns {ImageBitmap | null}
 */
export const gifFrameAt = (entry, localT) => {
  const frames = entry?.frames;
  if (!frames?.length) return null;
  if (!entry.loopMs || frames.length === 1) return frames[0].bitmap;
  const t = ((localT % entry.loopMs) + entry.loopMs) % entry.loopMs;
  let lo = 0;
  let hi = frames.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (frames[mid].startMs <= t) lo = mid;
    else hi = mid - 1;
  }
  return frames[lo].bitmap;
};

/**
 * Fetch + decode a gif asset by clip src (same resolution rules as the image
 * pipelines: http(s) direct, file:/// as-is, else project-relative).
 *
 * @param {any} fs
 * @param {string} slug
 * @param {string} src
 * @param {{ maxDim?: number }} [opts]
 */
export const decodeGifAsset = async (fs, slug, src, opts) => {
  let blob;
  if (/^https?:\/\//.test(src)) {
    const res = await fetch(src).catch(() => null);
    blob = res?.ok ? await res.blob() : null;
  } else {
    const uri = src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));
    blob = await fs.readFileAsBlob?.(uri);
  }
  if (!blob) return null;
  return decodeGif(blob, opts).catch(() => null);
};
