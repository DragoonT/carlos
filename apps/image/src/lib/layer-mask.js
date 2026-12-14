/**
 * How an image layer sits on the scene canvas, and the inverse the brush uses
 * to turn canvas strokes into strokes on the layer's own pixels. It repeats
 * the transform `clips/image.js` draws with (its box, fit and Ken Burns pan),
 * so an erase lands where the person painted.
 */
import { boxToRect } from "@carlos/studio/clips/geometry.js";

/** @typedef {{ x: number, y: number }} Point */

/** Smooth in and out, the same curve clips/image.js uses. @param {number} t */
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * @param {{ scale: number, x: number, y: number }} a
 * @param {{ scale: number, x: number, y: number }} b
 * @param {number} t
 */
const lerpPoint = (a, b, t) => ({
  scale: a.scale + (b.scale - a.scale) * t,
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

/**
 * The placement of an image clip on the canvas, at a frame.
 * @param {{ box?: { x?: number, y?: number, w?: number, h?: number, anchor?: string } | null, fit?: string, panFrom?: { scale: number, x: number, y: number }, panTo?: { scale: number, x: number, y: number }, start?: number, duration?: number, mirror?: boolean }} clip
 * @param {{ width: number, height: number }} meta
 * @param {number} iw @param {number} ih @param {number} playheadMs
 */
export const imagePlacement = (clip, meta, iw, ih, playheadMs) => {
  const r = boxToRect(clip.box, meta);
  const duration = clip.duration || 0;
  const progress = duration > 0 ? easeInOut(Math.min(1, Math.max(0, (playheadMs - (clip.start || 0)) / duration))) : 0;
  const from = clip.panFrom || { scale: 1, x: 0, y: 0 };
  const to = clip.panTo || from;
  const pan = lerpPoint(from, to, progress);
  const contain = clip.fit === "contain";
  const factor = (contain ? Math.min(r.w / iw, r.h / ih) : Math.max(r.w / iw, r.h / ih)) * pan.scale;
  const drawW = iw * factor;
  const drawH = ih * factor;
  const ox = r.x + (r.w - drawW) / 2 + pan.x;
  const oy = r.y + (r.h - drawH) / 2 + pan.y;
  return { ox, oy, factor, drawW, drawH, mirror: clip.mirror === true, iw, ih };
};

/**
 * @param {ReturnType<typeof imagePlacement>} placement
 * @param {Point} point
 * @returns {Point}
 */
export const canvasPointToImage = (placement, point) => {
  const factor = placement.factor || 1;
  const x = (point.x - placement.ox) / factor;
  return { x: placement.mirror ? placement.iw - x : x, y: (point.y - placement.oy) / factor };
};

/**
 * Move every stroke into the image's pixel space, scaling the brush too.
 * @param {ReturnType<typeof imagePlacement>} placement
 * @param {Point[][]} strokes
 * @param {number} radius
 * @returns {{ strokes: Point[][], radius: number }}
 */
export const mapStrokesToImage = (placement, strokes, radius) => ({
  strokes: strokes.map((stroke) => stroke.map((point) => canvasPointToImage(placement, point))),
  radius: radius / (placement.factor || 1),
});
