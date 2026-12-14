/**
 * The words and numbers a render's progress turns into: the status line, the
 * percentage when the stage counts something, and whether a render is still
 * underway. Pure functions of one `RenderProgress`, so the panel that draws
 * them and the document that publishes them share one vocabulary.
 */

/** @import { RenderProgress } from "../types.ts" */

const TERMINAL = new Set(["done", "error", "cancelled"]);

/** @param {RenderProgress | null | undefined} p */
export const renderStatusLabel = (p) => {
  if (!p) return "Idle";
  if (p.stage === "decode") return `Decoding (${(p.index ?? 0) + 1}/${p.total ?? 0})`;
  if (p.stage === "frame") return `Encoding frame ${(p.index ?? 0) + 1}/${p.total ?? 0}`;
  if (p.stage === "mux") return "Muxing MP4…";
  if (p.stage === "transcode") return `Transcoding audio to AAC (${p.index ?? 0}%)…`;
  if (p.stage === "done") return "Done";
  if (p.stage === "cancelled") return "Cancelled";
  if (p.stage === "error") return `Failed: ${p.error || "unknown"}`;
  if (p.stage === "init") return "Starting…";
  return p.stage;
};

/** @param {RenderProgress | null | undefined} p @returns {number | null} */
export const renderProgressPct = (p) => {
  if (!p || p.total == null || p.index == null) return null;
  return Math.round((p.index / p.total) * 100);
};

/** @param {RenderProgress | null | undefined} p */
export const isRenderActive = (p) => !!p && !TERMINAL.has(p.stage);
