/** @import { TimelineMeta } from "../types.ts" */
import { drawPlaceholderCard } from "./placeholder.js";
import { lottieFrameAt } from "../lib/lottie.js";
import { boxToRect } from "./geometry.js";

/**
 * Lottie overlay clip: vector motion graphics / animated stickers rendered on demand at the
 * clip-local frame. Geometry is the normalized `box`; `fit` cover|contain, plus `scale`, `mirror`,
 * and the animation override deltas (opacity/scale/dx/dy). Loops across the clip duration unless
 * `loop:false`.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} assets
 * @param {any} [overrides]
 */
export const drawLottie = (ctx, clip, localT, meta, assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;

  const r = boxToRect(clip.box, meta);
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;

  const entry = assets.get(clip.src);
  const img = entry?.anim ? lottieFrameAt(entry, localT, clip.loop !== false) : null;
  if (!img) {
    ctx.globalAlpha *= alpha;
    drawPlaceholderCard(ctx, clip, r);
    return;
  }
  const iw = entry.w || img.width || 1;
  const ih = entry.h || img.height || 1;
  const fit = clip.fit || "contain";
  const base = fit === "cover" ? Math.max(r.w / iw, r.h / ih) : Math.min(r.w / iw, r.h / ih);
  const s = base * (clip.scale ?? 1) * (o.scale || 1);
  const dw = iw * s, dh = ih * s;

  ctx.globalAlpha *= alpha;
  ctx.save();
  ctx.translate(cx + (o.dx || 0), cy + (o.dy || 0));
  if (clip.mirror) ctx.scale(-1, 1);
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
};
