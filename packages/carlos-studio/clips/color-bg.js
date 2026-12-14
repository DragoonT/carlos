/** @import { ColorBgClip, TimelineMeta } from "../types.ts" */

/** @param {ColorBgClip["gradient"]} g */
const gradientStops = (g) => {
  if (!g) return [];
  if (Array.isArray(g.stops)) {
    const valid = g.stops.filter((s) => typeof s?.color === "string");
    return valid.map((s, i) => ({
      at: typeof s.at === "number" ? s.at : i / Math.max(1, valid.length - 1),
      color: s.color,
    }));
  }
  if (typeof g.from === "string" && typeof g.to === "string")
    return [{ at: 0, color: g.from }, { at: 1, color: g.to }];
  return [];
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {ColorBgClip} clip
 * @param {number} _localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} _assets
 * @param {any} [overrides]
 */
export const drawColorBg = (ctx, clip, _localT, meta, _assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;
  ctx.globalAlpha *= alpha;

  const stops = gradientStops(clip.gradient);
  if (stops.length >= 2) {
    const angle = ((clip.gradient?.angle ?? 180) * Math.PI) / 180;
    const cx = meta.width / 2;
    const cy = meta.height / 2;
    const ux = Math.sin(angle);
    const uy = -Math.cos(angle);
    const halfLen = (Math.abs(meta.width * ux) + Math.abs(meta.height * uy)) / 2;
    const g = ctx.createLinearGradient(
      cx - ux * halfLen, cy - uy * halfLen,
      cx + ux * halfLen, cy + uy * halfLen,
    );
    for (const s of stops) g.addColorStop(s.at, s.color);
    ctx.fillStyle = g;
  } else
    ctx.fillStyle = clip.color || "#000";

  ctx.fillRect(0, 0, meta.width, meta.height);
};
