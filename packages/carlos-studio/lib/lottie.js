/**
 * Frame addressing for a decoded Lottie entry (`render/lottie.js#decodeLottieAsset`): which of its
 * pre-rasterized bitmaps stands for a clip-local time.
 */

/**
 * Seek a decoded Lottie entry to the frame for `localT` (ms) and return its bitmap.
 * @param {{ painted?: boolean, frames?: ImageBitmap[], frameRate?: number } | null | undefined} entry from decodeLottieAsset
 * @param {number} localT clip-local time in ms
 * @param {boolean} [loop] loop the animation across the clip duration (default true)
 * @returns {ImageBitmap | null}
 */
export const lottieFrameAt = (entry, localT, loop = true) => {
  if (!entry?.painted) return null;
  const frames = /** @type {ImageBitmap[]} */ (entry?.frames || []);
  const n = frames.length;
  if (!n) return null;
  let idx = Math.floor((localT / 1000) * (entry.frameRate || 0));
  idx = loop ? ((idx % n) + n) % n : Math.min(Math.max(0, idx), n - 1);
  return frames[idx];
};
