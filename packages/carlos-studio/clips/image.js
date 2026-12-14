/** @import { ImagePanClip, TimelineMeta } from "../types.ts" */
import { easeInOut } from "@lightstart/anim";
import { drawPlaceholderCard } from "./placeholder.js";
import { boxToRect } from "./geometry.js";

/**
 * @param {number} a
 * @param {number} b
 * @param {number} t
 */
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {ImagePanClip} clip
 * @param {number} localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} assets
 * @param {any} [overrides]
 */
export const drawImagePan = (ctx, clip, localT, meta, assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;

  const r = boxToRect(clip.box, meta);

  const img = assets.get(clip.src);
  if (!img) {
    ctx.globalAlpha *= alpha;
    drawPlaceholderCard(ctx, clip, r);
    return;
  }

  const progress = easeInOut(Math.min(1, Math.max(0, localT / clip.duration)));
  const from = clip.panFrom || { scale: 1, x: 0, y: 0 };
  const to = clip.panTo || from;
  const finalScale = lerp(from.scale, to.scale, progress) * (o.scale || 1);
  const dx = lerp(from.x, to.x, progress) + (o.dx || 0);
  const dy = lerp(from.y, to.y, progress) + (o.dy || 0);

  const iw = img.width || img.naturalWidth;
  const ih = img.height || img.naturalHeight;
  const contain = clip.fit === "contain";
  const factor = (contain ? Math.min(r.w / iw, r.h / ih) : Math.max(r.w / iw, r.h / ih)) * finalScale;
  const drawW = iw * factor, drawH = ih * factor;
  const ox = r.x + (r.w - drawW) / 2 + dx;
  const oy = r.y + (r.h - drawH) / 2 + dy;

  ctx.globalAlpha *= alpha;
  ctx.save();
  const radius = Math.max(0, Math.min(Number(clip.cornerRadius) || 0, r.w / 2, r.h / 2));
  if (!contain) {
    ctx.beginPath();
    if (radius) ctx.roundRect(r.x, r.y, r.w, r.h, radius);
    else ctx.rect(r.x, r.y, r.w, r.h);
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
