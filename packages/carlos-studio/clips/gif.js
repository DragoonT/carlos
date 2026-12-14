/** @import { TimelineMeta } from "../types.ts" */
import { drawPlaceholderCard } from "./placeholder.js";
import { gifFrameAt } from "../lib/gif.js";
import { boxToRect } from "./geometry.js";

/**
 * Animated GIF / sticker clip. The decoded gif entry holds all frames with
 * cumulative timestamps; the frame at `localT % loopMs` is drawn, so the GIF
 * loops to fill whatever clip duration is set on the timeline. Fit, box-crop,
 * mirror, and transform semantics mirror image.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} assets
 * @param {any} [overrides]
 */
export const drawGif = (ctx, clip, localT, meta, assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;

  const r = boxToRect(clip.box, meta);
  const entry = assets.get(clip.src);
  const img = entry?.type === "gif" ? gifFrameAt(entry, localT) : entry || null;
  if (!img) {
    ctx.globalAlpha *= alpha;
    drawPlaceholderCard(ctx, clip, r);
    return;
  }

  const finalScale = (clip.scale ?? 1) * (o.scale || 1);
  const dx = o.dx || 0;
  const dy = o.dy || 0;

  const iw = entry?.type === "gif" ? entry.width : (img.width || 1);
  const ih = entry?.type === "gif" ? entry.height : (img.height || 1);
  const contain = clip.fit === "contain";
  const factor = (contain ? Math.min(r.w / iw, r.h / ih) : Math.max(r.w / iw, r.h / ih)) * finalScale;
  const drawW = iw * factor;
  const drawH = ih * factor;
  const ox = r.x + (r.w - drawW) / 2 + dx;
  const oy = r.y + (r.h - drawH) / 2 + dy;

  ctx.globalAlpha *= alpha;
  ctx.save();
  if (!contain) {
    ctx.beginPath();
    ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();
  }
  if (clip.mirror) {
    ctx.translate(ox + drawW, oy);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, drawW, drawH);
  } else
    ctx.drawImage(img, ox, oy, drawW, drawH);
  ctx.restore();
};
