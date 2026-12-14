/** @import { TimelineMeta, CaptionWord, CaptionPage } from "../types.ts" */

/**
 * Word-timed captions: renders the active caption "page" (a small group of
 * words) with per-word animation: karaoke highlight (default), pop-in,
 * typewriter, or static highlight. Page/word times are ms relative to the
 * clip start.
 */

export const CAPTION_PRESETS = {
  "bold-karaoke": {
    label: "Bold karaoke",
    style: {
      fontFamily: "Plus Jakarta Sans", fontWeight: 800, fontSize: 64,
      color: "#ffffff", highlightColor: "#ffd60a",
      strokeColor: "#000000", strokeWidth: 6, bgColor: "",
      animationStyle: "karaoke",
    },
  },
  "clean-minimal": {
    label: "Clean minimal",
    style: {
      fontFamily: "Manrope", fontWeight: 600, fontSize: 48,
      color: "#ffffff", highlightColor: "#ffffff",
      strokeColor: "", strokeWidth: 0, bgColor: "rgba(0,0,0,0.55)",
      animationStyle: "highlight-only",
    },
  },
  "typewriter": {
    label: "Typewriter",
    style: {
      fontFamily: "Courier New", fontWeight: 700, fontSize: 52,
      color: "#ffffff", highlightColor: "#ffffff",
      strokeColor: "#000000", strokeWidth: 4, bgColor: "",
      animationStyle: "typewriter",
    },
  },
  "pop": {
    label: "Word pop",
    style: {
      fontFamily: "Plus Jakarta Sans", fontWeight: 800, fontSize: 60,
      color: "#ffffff", highlightColor: "#7bf1a8",
      strokeColor: "#000000", strokeWidth: 5, bgColor: "",
      animationStyle: "pop-in",
    },
  },
};

/** @param {number} t */
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {CaptionWord[]} words
 * @param {number} maxWidth
 */
const layoutPage = (ctx, words, maxWidth) => {
  const space = ctx.measureText(" ").width;
  const lines = /** @type {Array<{ words: Array<CaptionWord & { w: number }>, width: number }>} */ ([]);
  /** @type {Array<CaptionWord & { w: number }>} */
  let line = [];
  let lineWidth = 0;
  for (const word of words) {
    const w = ctx.measureText(word.text).width;
    if (line.length && lineWidth + space + w > maxWidth) {
      lines.push({ words: line, width: lineWidth });
      line = [];
      lineWidth = 0;
    }
    line.push({ ...word, w });
    lineWidth += (line.length > 1 ? space : 0) + w;
  }
  if (line.length) lines.push({ words: line, width: lineWidth });
  return { lines, space };
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} x
 * @param {number} y
 * @param {{ fill: string, stroke: string, strokeWidth: number, scale: number, alpha: number }} opts
 */
const drawWord = (ctx, text, x, y, { fill, stroke, strokeWidth, scale, alpha }) => {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.textAlign = "center";
  if (scale !== 1) {
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.translate(-x, -y);
  }
  if (stroke && strokeWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = "round";
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} localT
 * @param {TimelineMeta} meta
 * @param {Map<string, any>} _assets
 * @param {any} [overrides]
 */
export const drawCaptions = (ctx, clip, localT, meta, _assets, overrides) => {
  const o = overrides || {};
  const alpha = o.opacity != null ? o.opacity : 1;
  if (alpha <= 0) return;
  const pages = /** @type {CaptionPage[]} */ (clip.pages || []);
  const page = pages.find((p) => localT >= p.start && localT < p.end);
  if (!page || !page.words?.length) return;

  const box = clip.box || {};
  const x = (box.x ?? 0.5) * meta.width + (o.dx || 0);
  const y = (box.y ?? 0.78) * meta.height + (o.dy || 0);

  const family = clip.fontFamily || "Plus Jakarta Sans";
  const weight = Number(clip.fontWeight) || 800;
  const size = (Number(clip.fontSize) || 64) * (o.scale || 1);
  ctx.font = `${weight} ${size}px "${family}", system-ui, sans-serif`;
  ctx.globalAlpha = alpha;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const maxWidth = (box.w ?? 0.86) * meta.width;
  const { lines, space } = layoutPage(ctx, page.words, maxWidth);
  const lineHeight = size * 1.18;
  const blockHeight = lines.length * lineHeight;
  const style = clip.animationStyle || "karaoke";
  const popMs = 140;

  if (clip.bgColor) {
    const widest = Math.max(...lines.map((l) => l.width));
    const padX = size * 0.4;
    const padY = size * 0.28;
    ctx.save();
    ctx.fillStyle = clip.bgColor;
    const rx = x - widest / 2 - padX;
    const ry = y - blockHeight / 2 - padY;
    const rw = widest + padX * 2;
    const rh = blockHeight + padY * 2;
    const radius = Math.min(16, rh / 2);
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, radius);
    ctx.fill();
    ctx.restore();
  }

  let revealChars = Infinity;
  if (style === "typewriter") {
    const totalChars = page.words.reduce((sum, w) => sum + w.text.length + 1, /** @type {number} */ (0));
    const progress = (localT - page.start) / Math.max(1, page.end - page.start);
    revealChars = Math.ceil(totalChars * Math.min(1, progress * 1.15));
  }

  let charCount = 0;
  let lineY = y - blockHeight / 2 + lineHeight / 2;
  for (const line of lines) {
    let wordX = x - line.width / 2;
    for (const word of line.words) {
      const started = localT >= word.start;
      const active = started && localT < word.end;
      let fill = clip.color || "#fff";
      let scale = 1;
      let wordAlpha = 1;

      if (style === "karaoke") {
        if (active) {
          fill = clip.highlightColor || "#ffd60a";
          const t = Math.min(1, (localT - word.start) / popMs);
          scale = 1 + 0.12 * (1 - t) + 0.04 * t;
        }
      } else if (style === "pop-in")
        if (!started) wordAlpha = 0;
        else {
          const t = Math.min(1, (localT - word.start) / popMs);
          scale = easeOutBack(t);
          wordAlpha = Math.min(1, t * 2);
          if (active) fill = clip.highlightColor || fill;
        }
       else if (style === "typewriter") {
        charCount += word.text.length + 1;
        if (charCount > revealChars) wordAlpha = 0;
      } else if (active)
        fill = clip.highlightColor || fill;
      scale *= word.emph?.scale || 1;

      if (wordAlpha > 0)
        drawWord(ctx, word.text, wordX + word.w / 2, lineY, {
          fill,
          stroke: clip.strokeColor || "",
          strokeWidth: Number(clip.strokeWidth) || 0,
          scale: Math.max(0.01, scale),
          alpha: wordAlpha,
        });
      wordX += word.w + space;
    }
    lineY += lineHeight;
  }
};
