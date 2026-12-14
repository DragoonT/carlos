/**
 * Browser-side conversion of an image blob to the JPEG Instagram publishes,
 * through `createImageBitmap` and an `OffscreenCanvas`. The canvas is filled
 * with a background first, so a transparent PNG turns white instead of black.
 */

import { JPEG_MIME, needsJpeg } from "./jpeg-plan.js";

/**
 * The blob as a JPEG. A blob that needs no conversion (a JPEG, a video) comes
 * back as it is.
 * @param {Blob} blob
 * @param {{ quality?: number, background?: string }} [options]
 * @returns {Promise<Blob>}
 */
export const ensureJpeg = async (blob, { quality = 0.92, background = "#ffffff" } = {}) => {
  if (!needsJpeg(blob.type)) return blob;
  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser cannot draw the image to convert it to JPEG.");
    context.fillStyle = background;
    context.fillRect(0, 0, bitmap.width, bitmap.height);
    context.drawImage(bitmap, 0, 0);
    return await canvas.convertToBlob({ type: JPEG_MIME, quality });
  } finally {
    bitmap.close();
  }
};
