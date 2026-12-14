/**
 * Turning the brush's strokes into LaMa's mask: white where the person
 * painted, transparent elsewhere. The rasteriser is plain arithmetic over the
 * image's pixels, so the test runs it without a canvas; the browser wraps the
 * result in an `ImageData` and a PNG.
 */

/** @typedef {{ x: number, y: number }} Point */
/** @typedef {Point[]} Stroke */

/**
 * @param {number} px
 * @param {number} py
 * @param {number} ax
 * @param {number} ay
 * @param {number} bx
 * @param {number} by
 * @returns {number}
 */
const distanceToSegment = (px, py, ax, ay, bx, by) => {
  const dx = bx - ax;
  const dy = by - ay;
  const length2 = dx * dx + dy * dy;
  if (length2 === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
};

/**
 * The mask's alpha at every pixel: 255 inside a brush dab, 0 outside.
 * @param {{ width: number, height: number, strokes: Stroke[], radius?: number }} args
 * @returns {Uint8Array}
 */
export const rasterizeMask = ({ width, height, strokes, radius = 24 }) => {
  const data = new Uint8Array(width * height);
  const r = Math.max(1, radius);

  /** @param {number} ax @param {number} ay @param {number} bx @param {number} by */
  const segment = (ax, ay, bx, by) => {
    const minX = Math.max(0, Math.floor(Math.min(ax, bx) - r));
    const maxX = Math.min(width - 1, Math.ceil(Math.max(ax, bx) + r));
    const minY = Math.max(0, Math.floor(Math.min(ay, by) - r));
    const maxY = Math.min(height - 1, Math.ceil(Math.max(ay, by) + r));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (distanceToSegment(x + 0.5, y + 0.5, ax, ay, bx, by) <= r) data[y * width + x] = 255;
      }
    }
  };

  for (const stroke of strokes) {
    if (!stroke.length) continue;
    if (stroke.length === 1) {
      const point = stroke[0];
      segment(point.x, point.y, point.x, point.y);
      continue;
    }
    for (let i = 1; i < stroke.length; i++) {
      const a = stroke[i - 1];
      const b = stroke[i];
      segment(a.x, a.y, b.x, b.y);
    }
  }
  return data;
};

/**
 * The same mask as white pixels with alpha, for an `ImageData`.
 * @param {{ width: number, height: number, strokes: Stroke[], radius?: number }} args
 * @returns {Uint8ClampedArray}
 */
export const maskRgba = ({ width, height, strokes, radius }) => {
  const alpha = rasterizeMask({ width, height, strokes, radius });
  const out = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < alpha.length; i++) {
    out[i * 4] = 255;
    out[i * 4 + 1] = 255;
    out[i * 4 + 2] = 255;
    out[i * 4 + 3] = alpha[i];
  }
  return out;
};

/**
 * The mask as a PNG at the image's own size.
 * @param {{ width: number, height: number, strokes: Stroke[], radius?: number }} args
 * @returns {Promise<Blob>}
 */
export const maskBlob = async ({ width, height, strokes, radius }) => {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = /** @type {OffscreenCanvasRenderingContext2D} */ (canvas.getContext("2d"));
  ctx.putImageData(new ImageData(/** @type {any} */ (maskRgba({ width, height, strokes, radius })), width, height), 0, 0);
  return await canvas.convertToBlob({ type: "image/png" });
};
