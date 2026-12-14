import { drawPlaceholderCard } from "./placeholder.js";
import { boxToRect } from "./geometry.js";

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} _localT
 * @param {{ width: number, height: number }} meta
 * @param {Map<string, any>} assets
 * @param {any} [overrides]
 */
export const drawVideoClip = (ctx, clip, _localT, meta, assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;

  const r = boxToRect(clip.box, meta);
  const entry = assets.get(clip.src);
  const decodedFrame = entry?.frames?.get?.(clip.id) || null;
  const videoEl = entry?.videoEl;
  const ready = decodedFrame || (videoEl && videoEl.readyState >= 1 && videoEl.videoWidth && videoEl.videoHeight);
  if (!ready) {
    ctx.globalAlpha *= alpha;
    drawPlaceholderCard(ctx, clip, r);
    return;
  }

  const source = decodedFrame || videoEl;
  const iw = entry.width || (videoEl && videoEl.videoWidth) || meta.width;
  const ih = entry.height || (videoEl && videoEl.videoHeight) || meta.height;
  const finalScale = (clip.scale ?? 1) * (o.scale || 1);
  const dx = o.dx || 0, dy = o.dy || 0;
  const fit = clip.fit || "cover";

  ctx.globalAlpha *= alpha;

  if (fit === "blur-pad") {
    const coverScale = Math.max(meta.width / iw, meta.height / ih);
    const cw = iw * coverScale, ch = ih * coverScale;
    const cox = (meta.width - cw) / 2, coy = (meta.height - ch) / 2;
    const base = ctx.filter && ctx.filter !== "none" ? `${ctx.filter} ` : "";
    ctx.save();
    ctx.filter = `${base}blur(${clip.blurPadRadius ?? 24}px)`;
    ctx.drawImage(source, cox, coy, cw, ch);
    ctx.restore();

    const containScale = Math.min(r.w / iw, r.h / ih) * finalScale;
    const fw = iw * containScale, fh = ih * containScale;
    const fox = r.x + (r.w - fw) / 2 + dx;
    const foy = r.y + (r.h - fh) / 2 + dy;
    drawFrame(ctx, source, fox, foy, fw, fh, clip.mirror);
    return;
  }

  const contain = fit === "contain";
  const factor = (contain ? Math.min(r.w / iw, r.h / ih) : Math.max(r.w / iw, r.h / ih)) * finalScale;
  const drawW = iw * factor, drawH = ih * factor;
  const ox = r.x + (r.w - drawW) / 2 + dx;
  const oy = r.y + (r.h - drawH) / 2 + dy;
  ctx.save();
  if (!contain) {
    ctx.beginPath();
    ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();
  }
  drawFrame(ctx, source, ox, oy, drawW, drawH, clip.mirror);
  ctx.restore();
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {CanvasImageSource} source
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {boolean} [mirror]
 */
const drawFrame = (ctx, source, x, y, w, h, mirror) => {
  if (mirror) {
    ctx.save();
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    ctx.drawImage(source, 0, 0, w, h);
    ctx.restore();
  } else
    ctx.drawImage(source, x, y, w, h);
};
