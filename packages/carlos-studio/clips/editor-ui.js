/**
 * editor-ui: a mock editor chrome rendered as one clip. The top
 * region shows a real nested reel (clip.scene, rendered via renderNestedScene);
 * the bottom region is a fake editor whose timeline is DATA-DRIVEN from the
 * inner scene's layers (clip strip from real video clips with live thumbnails,
 * text track from real text overlays, audio row positioned to the real audio),
 * with a playhead + timecode that scrub in sync with the reel.
 *
 * "Content for content creators": the meta watch-me-edit aesthetic.
 */

import { renderNestedScene } from "../render/nested.js";
import { drawLucideIcon } from "./solid.js";
import { placeholderLabel } from "./placeholder.js";
import { pickColorFromName } from "../lib/color-hash.js";

/** @import { Layer } from "../types.ts" */

export const EDITOR_UI_ICONS = [
  "volume-x", "search", "maximize-2", "play", "copy", "undo-2", "redo-2",
  "scissors", "music", "type", "sparkles", "layers", "captions", "sliders-horizontal", "plus",
];

const PANEL_BG = "#0d0d10";
const TRACK_BG = "#1c1c22";
const RULER_COLOR = "#6b7280";
const WAVE_COLOR = "#22d3ee";
const TEXT_TRACK_COLOR = "#f59e0b";
const EXPORT_COLOR = "#22d3ee";

/** @param {number} ms */
const fmtTime = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} maxW
 */
const truncate = (ctx, text, maxW) => {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
  return t + "…";
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {number} r
 */
const roundRect = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
};

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {any} clip
 * @param {number} localT
 * @param {{ width: number, height: number }} meta
 * @param {Map<string, any>} assets
 */
export const drawEditorUI = (ctx, clip, localT, meta, assets) => {
  const W = meta.width, H = meta.height;
  const scene = clip.scene || { meta: { width: W, height: H, duration: clip.duration || 1 }, layers: [] };
  const D = scene.meta?.duration || clip.duration || 1;
  const pad = Math.round(W * 0.025);

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);

  const toolbarH = H * 0.055;
  const previewTop = H * 0.075;
  const previewBottom = H * 0.49;
  const previewH = previewBottom - previewTop;
  const previewW = W - pad * 2;

  ctx.fillStyle = PANEL_BG;
  ctx.fillRect(0, 0, W, toolbarH);
  const tbIcon = Math.round(toolbarH * 0.42);
  const tbY = (toolbarH - tbIcon) / 2;
  drawLucideIcon(ctx, "volume-x", pad, tbY, tbIcon, { color: "#e5e7eb", strokeWidth: 2 });
  drawLucideIcon(ctx, "search", pad + tbIcon * 1.8, tbY, tbIcon, { color: "#e5e7eb", strokeWidth: 2 });
  ctx.font = `600 ${Math.round(toolbarH * 0.34)}px Inter, system-ui, sans-serif`;
  const exportLabel = "Export";
  const exportW = ctx.measureText(exportLabel).width + tbIcon * 1.6;
  const exportX = W - pad - exportW;
  ctx.fillStyle = EXPORT_COLOR;
  roundRect(ctx, exportX, tbY - tbIcon * 0.25, exportW, tbIcon * 1.5, tbIcon * 0.3);
  ctx.fill();
  ctx.fillStyle = "#06181d";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillText(exportLabel, exportX + exportW / 2, toolbarH / 2);
  ctx.font = `500 ${Math.round(toolbarH * 0.3)}px Inter, system-ui, sans-serif`;
  const aiLabel = "AI UHD";
  const aiW = ctx.measureText(aiLabel).width + tbIcon * 1.4;
  const aiX = exportX - aiW - pad * 0.6;
  ctx.strokeStyle = "#3f3f46";
  ctx.lineWidth = 1.5;
  roundRect(ctx, aiX, tbY - tbIcon * 0.2, aiW, tbIcon * 1.4, tbIcon * 0.3);
  ctx.stroke();
  ctx.fillStyle = "#d4d4d8";
  ctx.fillText(aiLabel, aiX + aiW / 2, toolbarH / 2);

  renderNestedScene({
    ctx, scene, localT, assets,
    region: { x: pad, y: previewTop, w: previewW, h: previewH },
    fit: "contain",
  });
  ctx.strokeStyle = "#27272a";
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, previewTop, previewW, previewH);

  const panelTop = previewBottom + H * 0.012;
  ctx.fillStyle = PANEL_BG;
  ctx.fillRect(0, panelTop, W, H - panelTop);

  const timelineLeft = pad;
  const timelineRight = W - pad;
  const timelineW = timelineRight - timelineLeft;

  const transY = panelTop + H * 0.012;
  const transIcon = Math.round(H * 0.022);
  drawLucideIcon(ctx, "maximize-2", timelineLeft, transY, transIcon, { color: "#9ca3af" });
  drawLucideIcon(ctx, "play", W / 2 - transIcon / 2, transY, transIcon, { color: "#ffffff", fill: true });
  drawLucideIcon(ctx, "copy", timelineRight - transIcon * 4.2, transY, transIcon, { color: "#9ca3af" });
  drawLucideIcon(ctx, "undo-2", timelineRight - transIcon * 2.4, transY, transIcon, { color: "#9ca3af" });
  drawLucideIcon(ctx, "redo-2", timelineRight - transIcon * 0.8, transY, transIcon, { color: "#9ca3af" });

  const tcY = transY + transIcon * 1.7;
  ctx.font = `500 ${Math.round(H * 0.016)}px "Roboto Mono", ui-monospace, monospace`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(fmtTime(localT), timelineLeft, tcY);
  ctx.fillStyle = "#6b7280";
  ctx.fillText(` / ${fmtTime(D)}`, timelineLeft + ctx.measureText(fmtTime(localT)).width, tcY);

  const rulerY = tcY + H * 0.012;
  ctx.strokeStyle = RULER_COLOR;
  ctx.fillStyle = RULER_COLOR;
  ctx.lineWidth = 1;
  ctx.font = `400 ${Math.round(H * 0.012)}px "Roboto Mono", ui-monospace, monospace`;
  const stepMs = 2000;
  for (let tms = 0; tms <= D; tms += stepMs) {
    const x = timelineLeft + (tms / D) * timelineW;
    ctx.beginPath();
    ctx.moveTo(x, rulerY);
    ctx.lineTo(x, rulerY + H * 0.008);
    ctx.stroke();
    ctx.fillText(fmtTime(tms), x + 4, rulerY + H * 0.018);
  }

  const rowGap = H * 0.008;
  const clipRowY = rulerY + H * 0.028;
  const clipRowH = H * 0.05;
  const waveRowY = clipRowY + clipRowH + rowGap;
  const waveRowH = H * 0.04;
  const textRowY = waveRowY + waveRowH + rowGap;
  const textRowH = H * 0.035;

  const layers = /** @type {Layer[]} */ (scene.layers || []);
  /** @param {number} ms */
  const xOf = (ms) => timelineLeft + (ms / D) * timelineW;
  /** @param {number} ms */
  const wOf = (ms) => (ms / D) * timelineW;

  const videoClips = layers.filter((l) => l.type === "video");
  if (!videoClips.length) {
    ctx.fillStyle = TRACK_BG;
    roundRect(ctx, timelineLeft, clipRowY, timelineW, clipRowH, 6);
    ctx.fill();
  }
  for (const l of videoClips) {
    const x = xOf(l.start || 0);
    const w = Math.max(8, wOf(l.duration || 0) - 3);
    ctx.save();
    roundRect(ctx, x, clipRowY, w, clipRowH, 6);
    ctx.clip();
    const entry = assets.get(l.src);
    const videoEl = entry?.videoEl;
    const tint = l.placeholder?.color || pickColorFromName(placeholderLabel(l) || l.slot || l.id || "x");
    if (videoEl && videoEl.readyState >= 2 && videoEl.videoWidth) {
      const cover = Math.max(w / videoEl.videoWidth, clipRowH / videoEl.videoHeight);
      const dw = videoEl.videoWidth * cover, dh = videoEl.videoHeight * cover;
      ctx.drawImage(videoEl, x + (w - dw) / 2, clipRowY + (clipRowH - dh) / 2, dw, dh);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(x, clipRowY, w, clipRowH);
    } else {
      ctx.fillStyle = tint;
      ctx.fillRect(x, clipRowY, w, clipRowH);
    }
    ctx.restore();
    ctx.strokeStyle = tint;
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, clipRowY, w, clipRowH, 6);
    ctx.stroke();
    if (w > W * 0.06) {
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.font = `600 ${Math.round(H * 0.011)}px Inter, system-ui, sans-serif`;
      ctx.textBaseline = "top";
      ctx.fillText(placeholderLabel(l), x + 6, clipRowY + 5);
    }
  }
  const plusW = clipRowH;
  ctx.fillStyle = TRACK_BG;
  roundRect(ctx, timelineRight - plusW, clipRowY, plusW, clipRowH, 6);
  ctx.fill();
  drawLucideIcon(ctx, "plus", timelineRight - plusW + plusW * 0.28, clipRowY + clipRowH * 0.28, clipRowH * 0.44, { color: "#9ca3af" });

  const audioClips = layers.filter((l) => l.type === "audio");
  ctx.fillStyle = TRACK_BG;
  roundRect(ctx, timelineLeft, waveRowY, timelineW, waveRowH, 6);
  ctx.fill();
  for (const l of audioClips) {
    const x = Math.max(timelineLeft, xOf(l.start || 0));
    const w = Math.max(8, wOf(l.duration || D));
    ctx.save();
    roundRect(ctx, x, waveRowY, w, waveRowH, 6);
    ctx.clip();
    ctx.fillStyle = "rgba(34,211,238,0.12)";
    ctx.fillRect(x, waveRowY, w, waveRowH);
    ctx.strokeStyle = WAVE_COLOR;
    ctx.lineWidth = 2;
    const mid = waveRowY + waveRowH / 2;
    const bars = Math.floor(w / 5);
    ctx.beginPath();
    for (let i = 0; i < bars; i++) {
      const bx = x + i * 5 + 2.5;
      const amp = (Math.sin(i * 0.7) * 0.5 + Math.sin(i * 1.9 + 1) * 0.3 + 0.6) * 0.5;
      const bh = amp * waveRowH * 0.8;
      ctx.moveTo(bx, mid - bh / 2);
      ctx.lineTo(bx, mid + bh / 2);
    }
    ctx.stroke();
    ctx.restore();
  }

  const textClips = layers.filter((l) => l.type === "text");
  if (!textClips.length) {
    ctx.fillStyle = TRACK_BG;
    roundRect(ctx, timelineLeft, textRowY, timelineW, textRowH, 6);
    ctx.fill();
  }
  for (const l of textClips) {
    const x = xOf(l.start || 0);
    const w = Math.max(10, wOf(l.duration || 0) - 3);
    ctx.fillStyle = TEXT_TRACK_COLOR;
    roundRect(ctx, x, textRowY, w, textRowH, 5);
    ctx.fill();
    if (w > W * 0.05) {
      ctx.fillStyle = "#1a1206";
      ctx.font = `600 ${Math.round(H * 0.012)}px Inter, system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      const label = String(l.text || "Text").replace(/\n/g, " ");
      ctx.save();
      roundRect(ctx, x, textRowY, w, textRowH, 5);
      ctx.clip();
      ctx.fillText(truncate(ctx, label, w - 12), x + 6, textRowY + textRowH / 2);
      ctx.restore();
    }
  }

  const phX = timelineLeft + Math.max(0, Math.min(1, localT / D)) * timelineW;
  const phTop = rulerY - H * 0.004;
  const phBottom = textRowY + textRowH + H * 0.004;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(phX, phTop);
  ctx.lineTo(phX, phBottom);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(phX - 6, phTop);
  ctx.lineTo(phX + 6, phTop);
  ctx.lineTo(phX, phTop + 8);
  ctx.closePath();
  ctx.fill();

  const tools = [
    { icon: "scissors", label: "Edit" },
    { icon: "music", label: "Audio" },
    { icon: "type", label: "Text" },
    { icon: "sparkles", label: "Effects" },
    { icon: "layers", label: "Overlay" },
    { icon: "captions", label: "Captions" },
    { icon: "sliders-horizontal", label: "Adjust" },
  ];
  const btY = H * 0.92;
  const slot = W / tools.length;
  const btIcon = Math.round(H * 0.02);
  ctx.font = `400 ${Math.round(H * 0.0115)}px Inter, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  tools.forEach((tl, i) => {
    const cx = slot * i + slot / 2;
    drawLucideIcon(ctx, tl.icon, cx - btIcon / 2, btY, btIcon, { color: "#d4d4d8" });
    ctx.fillStyle = "#9ca3af";
    ctx.fillText(tl.label, cx, btY + btIcon * 1.3);
  });
};
