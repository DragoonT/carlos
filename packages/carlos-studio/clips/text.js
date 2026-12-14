/** @import { TextOverlayClip, TextSpan, TimelineMeta } from "../types.ts" */
import { ELLIPSIS, applyCase, clampLines, fitLayout, fitsLines, lineHeightOf, textAnchorFrac, wrapText } from "../lib/text-fit.js";

/** @param {string | undefined} font */
const parseLegacyFont = (font) => {
  const raw = String(font || "");
  const sizeMatch = raw.match(/(\d+(?:\.\d+)?)px/);
  const weightMatch = raw.match(/\b(100|200|300|400|500|600|700|800|900)\b/);
  const familyMatch = raw.match(/\d+px\s+(.+)$/);
  const family = familyMatch ? familyMatch[1].split(",")[0].trim().replace(/^["']|["']$/g, "") : "system-ui";
  return {
    family,
    weight: weightMatch ? Number(weightMatch[1]) : 400,
    size: sizeMatch ? Number(sizeMatch[1]) : 64,
  };
};

/** @param {TextOverlayClip} clip */
const resolveFont = (clip) => {
  if (clip.fontFamily)
    return {
      family: /** @type {string} */ (clip.fontFamily),
      weight: Number(clip.fontWeight) || 400,
      size: Number(clip.fontSize) || 64,
    };
  return parseLegacyFont(clip.font);
};

/**
 * @param {TextSpan} span
 * @param {{ family: string, weight: number }} base
 * @param {number} size
 */
const spanFont = (span, base, size) =>
  `${span.italic ? "italic " : ""}${Number(span.fontWeight) || base.weight} ${size}px "${span.fontFamily || base.family}", system-ui, sans-serif`;

/**
 * @param {TextSpan[]} spans
 * @param {number} budget
 */
const sliceSpans = (spans, budget) => {
  let left = budget;
  const out = [];
  for (const s of spans) {
    const t = String(s.text ?? "");
    const take = Math.max(0, Math.min(t.length, left));
    left -= t.length;
    if (take > 0) out.push({ ...s, text: t.slice(0, take) });
  }
  return out;
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {TextSpan[]} spans
 * @param {{ family: string, weight: number }} base
 * @param {number} size
 * @param {number} maxWidth
 */
const layoutSpans = (ctx, spans, base, size, maxWidth) => {
  /** @type {Array<{ br: true } | { br: false, text: string, span: TextSpan, ws: boolean, w: number }>} */
  const tokens = [];
  for (const span of spans) {
    const parts = String(span.text ?? "").split("\n");
    parts.forEach((part, pi) => {
      if (pi > 0) tokens.push({ br: true });
      for (const piece of part.split(/(\s+)/)) {
        if (!piece) continue;
        tokens.push({ br: false, text: piece, span, ws: /^\s+$/.test(piece), w: 0 });
      }
    });
  }
  /** @type {Array<{ tokens: Array<{ br: false, text: string, span: TextSpan, ws: boolean, w: number }>, width: number }>} */
  const lines = [];
  /** @type {Array<{ br: false, text: string, span: TextSpan, ws: boolean, w: number }>} */
  let line = [];
  let width = 0;
  const flush = () => {
    while (line.length && line[line.length - 1].ws) width -= /** @type {{ w: number }} */ (line.pop()).w;
    lines.push({ tokens: line, width });
    line = [];
    width = 0;
  };
  for (const t of tokens) {
    if (t.br) {
      flush();
      continue;
    }
    ctx.font = spanFont(t.span, base, size);
    t.w = ctx.measureText(t.text).width;
    if (maxWidth > 0 && !t.ws && width + t.w > maxWidth && line.some((x) => !x.ws)) flush();
    if (t.ws && !line.length) continue;
    line.push(t);
    width += t.w;
  }
  if (line.length || !lines.length) flush();
  return lines;
};

/**
 * The span lines cut to `maxLines`, the last one ending in an ellipsis that fits the width.
 * @param {CanvasRenderingContext2D} ctx
 * @param {Array<{ tokens: Array<{ br: false, text: string, span: TextSpan, ws: boolean, w: number }>, width: number }>} lines
 * @param {number} maxLines
 * @param {number} maxWidth
 * @param {{ family: string, weight: number }} base
 * @param {number} size
 */
const clampSpanLines = (ctx, lines, maxLines, maxWidth, base, size) => {
  const kept = lines.slice(0, maxLines);
  const last = kept[kept.length - 1];
  const tokens = [...last.tokens];
  while (tokens.length && tokens[tokens.length - 1].ws) tokens.pop();
  const span = tokens.length ? tokens[tokens.length - 1].span : { text: "" };
  ctx.font = spanFont(span, base, size);
  const ellipsisWidth = ctx.measureText(ELLIPSIS).width;
  let width = tokens.reduce((n, t) => n + t.w, 0);
  while (maxWidth > 0 && tokens.length && width + ellipsisWidth > maxWidth) {
    const t = tokens[tokens.length - 1];
    if (t.ws || t.text.length <= 1) {
      width -= t.w;
      tokens.pop();
      continue;
    }
    ctx.font = spanFont(t.span, base, size);
    const text = t.text.slice(0, -1);
    const w = ctx.measureText(text).width;
    width += w - t.w;
    tokens[tokens.length - 1] = { ...t, text, w };
  }
  tokens.push({ br: false, text: ELLIPSIS, span, ws: false, w: ellipsisWidth });
  kept[kept.length - 1] = { tokens, width: width + ellipsisWidth };
  return kept;
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {TextOverlayClip} clip
 * @param {Array<{ tokens: Array<{ br: false, text: string, span: TextSpan, ws: boolean, w: number }>, width: number }>} lines
 * @param {{ x: number, startY: number, lineHeightPx: number, size: number, base: { family: string, weight: number }, align: string }} opts
 */
const drawSpanScene = (ctx, clip, lines, { x, startY, lineHeightPx, size, base, align }) => {
  ctx.textAlign = "left";
  const strokeWidth = Number(clip.strokeWidth) || 0;
  for (let i = 0; i < lines.length; i++) {
    const { tokens, width } = lines[i];
    const lineX = align === "left" ? x : align === "right" ? x - width : x - width / 2;
    const cy = startY + i * lineHeightPx;

    let cx = lineX;
    let run = null;
    const runs = [];
    for (const t of tokens) {
      const bg = t.span.bgColor || null;
      if (bg && run && run.bg === bg) run.w += t.w;
      else if (bg) runs.push(run = { bg, x: cx, w: t.w, radius: t.span.bgRadius });
      else run = null;
      cx += t.w;
    }
    for (const r of runs) {
      const padX = size * 0.28;
      const padY = size * 0.16;
      ctx.save();
      ctx.fillStyle = r.bg;
      ctx.shadowColor = "rgba(0,0,0,0.2)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      ctx.roundRect(r.x - padX, cy - size / 2 - padY, r.w + padX * 2, size + padY * 2, r.radius ?? size * 0.45);
      ctx.fill();
      ctx.restore();
    }

    if (strokeWidth > 0) {
      ctx.strokeStyle = clip.strokeColor || "#000";
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      ctx.shadowColor = "rgba(0,0,0,0)";
      cx = lineX;
      for (const t of tokens) {
        ctx.font = spanFont(t.span, base, size);
        if (!t.ws) ctx.strokeText(t.text, cx, cy);
        cx += t.w;
      }
      ctx.shadowColor = clip.shadowColor || "rgba(0,0,0,0.7)";
    }

    cx = lineX;
    for (const t of tokens) {
      ctx.font = spanFont(t.span, base, size);
      ctx.fillStyle = t.span.color || clip.color || "#fff";
      if (!t.ws) ctx.fillText(t.text, cx, cy);
      cx += t.w;
    }
  }
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {TextOverlayClip} clip
 * @param {number} _localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} _assets
 * @param {any} [overrides]
 */
export const drawTextOverlay = (ctx, clip, _localT, meta, _assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;

  const box = clip.box || {};
  const x = (box.x ?? 0.5) * meta.width + (o.dx || 0);
  const y = (box.y ?? 0.5) * meta.height + (o.dy || 0);

  const { family, weight, size } = resolveFont(clip);
  const scale = o.scale || 1;
  const fontAt = (/** @type {number} */ px) => `${clip.italic ? "italic " : ""}${weight} ${px}px "${family}", system-ui, sans-serif`;
  if (clip.letterSpacing && "letterSpacing" in ctx)
    ctx.letterSpacing = typeof clip.letterSpacing === "number" ? `${clip.letterSpacing}px` : String(clip.letterSpacing);
  const maxWidthPx = box.w && box.w > 0 ? box.w * meta.width : 0;
  const fit = fitsLines(clip.autoFit) ? clip.autoFit : null;
  const measureAt = (/** @type {number} */ px) => {
    ctx.font = fontAt(px * scale);
    return (/** @type {string} */ str) => ctx.measureText(str).width;
  };
  ctx.fillStyle = clip.color || "#fff";
  ctx.globalAlpha = alpha;
  ctx.textAlign = clip.align || "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = clip.shadowColor || "rgba(0,0,0,0.7)";
  ctx.shadowBlur = Number.isFinite(clip.shadowBlur) ? Number(clip.shadowBlur) : 18;
  ctx.shadowOffsetY = Number.isFinite(clip.shadowOffsetY) ? Number(clip.shadowOffsetY) : 4;
  ctx.shadowOffsetX = Number.isFinite(clip.shadowOffsetX) ? Number(clip.shadowOffsetX) : 0;

  let text = applyCase(String(clip.text || ""), clip.textTransform);

  if (Array.isArray(clip.spans) && clip.spans.length) {
    let spans = clip.spans.map((span) => ({ ...span, text: applyCase(String(span.text ?? ""), clip.textTransform) }));
    const base = { family, weight };
    const fitted = fit ? fitLayout({ size, fit, layout: (px) => layoutSpans(ctx, spans, base, px * scale, maxWidthPx) }).size : size;
    const effectiveSize = fitted * scale;
    if (o.textReveal != null) {
      const total = spans.reduce((n, s) => n + String(s.text ?? "").length, 0);
      spans = sliceSpans(spans, Math.max(0, Math.floor(total * o.textReveal)));
    }
    let lines = layoutSpans(ctx, spans, base, effectiveSize, maxWidthPx);
    if (fit && lines.length > fit.maxLines) lines = clampSpanLines(ctx, lines, fit.maxLines, maxWidthPx, base, effectiveSize);
    const lineHeightPx = effectiveSize * lineHeightOf(clip);
    const startY = y - lineHeightPx * lines.length * textAnchorFrac(box) + lineHeightPx / 2;
    drawSpanScene(ctx, clip, lines, {
      x, startY, lineHeightPx, size: effectiveSize, base,
      align: clip.align || "center",
    });
    return;
  }

  const fitted = fit ? fitLayout({ size, fit, layout: (px) => wrapText(text, maxWidthPx, measureAt(px)) }).size : size;
  const effectiveSize = fitted * scale;
  ctx.font = fontAt(effectiveSize);
  if (o.textReveal != null) {
    const n = Math.max(0, Math.floor(text.length * o.textReveal));
    text = text.slice(0, n);
  }
  const measure = (/** @type {string} */ str) => ctx.measureText(str).width;
  let lines = wrapText(text, maxWidthPx, measure);
  if (fit) lines = clampLines(lines, fit.maxLines, maxWidthPx, measure);
  const lineHeightPx = effectiveSize * lineHeightOf(clip);
  const blockHeight = lineHeightPx * lines.length;
  const blockTop = y - blockHeight * textAnchorFrac(box);
  const startY = blockTop + lineHeightPx / 2;

  if (clip.bgColor) {
    const pad = Number(clip.bgPadding) || 24;
    const radius = Number(clip.bgRadius) || 16;
    let maxLineW = 0;
    for (const line of lines) maxLineW = Math.max(maxLineW, ctx.measureText(line).width);
    const bgW = maxLineW + pad * 2;
    const bgH = blockHeight + pad * 1.1;
    const align = clip.align || "center";
    const bgX = align === "left" ? x - pad : align === "right" ? x - bgW + pad : x - bgW / 2;
    ctx.save();
    ctx.fillStyle = clip.bgColor;
    ctx.shadowColor = "rgba(0,0,0,0.25)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.roundRect(bgX, blockTop + blockHeight / 2 - bgH / 2, bgW, bgH, radius);
    ctx.fill();
    ctx.restore();
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowOffsetX = 0;
  }

  const strokeWidth = Number(clip.strokeWidth) || 0;
  const strokeColor = clip.strokeColor || "#000";
  if (strokeWidth > 0) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = "round";
    ctx.miterLimit = 2;
    ctx.shadowColor = "rgba(0,0,0,0)";
    for (let i = 0; i < lines.length; i++)
      ctx.strokeText(lines[i], x, startY + i * lineHeightPx);
    ctx.shadowColor = "rgba(0,0,0,0.6)";
  }

  for (let i = 0; i < lines.length; i++)
    ctx.fillText(lines[i], x, startY + i * lineHeightPx);
};
