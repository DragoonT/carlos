/**
 * @file Drawing the waveform on its canvas: one bar per peak, and the cuts hatched over it. The
 * colours are the view's custom properties, read once when the canvas is drawn.
 */

/** @import { Cut } from "@carlos/studio/format/audio.js" */

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ peaks: number[], cuts: Cut[], duration: number }} wave
 */
export const drawWaveform = (canvas, { peaks, cuts, duration }) => {
  const style = getComputedStyle(canvas);
  /** @param {string} name @param {string} fallback */
  const read = (name, fallback) => {
    const value = style.getPropertyValue(name).trim();
    return value.length > 0 ? value : fallback;
  };
  const waveColour = read("--carlos-audio-wave", "#8de8e2");
  const cutColour = read("--carlos-audio-cut", "rgba(255, 255, 255, 0.16)");
  const cutLine = read("--carlos-audio-cut-line", "rgba(255, 255, 255, 0.28)");
  const grid = read("--carlos-audio-grid", "rgba(255, 255, 255, 0.1)");
  const rect = canvas.getBoundingClientRect();
  const ratio = typeof devicePixelRatio === "number" ? devicePixelRatio : 1;
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));
  if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
  }
  const context = canvas.getContext("2d");
  if (context === null) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  const middle = height / 2;
  context.strokeStyle = grid;
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(0, middle + 0.5);
  context.lineTo(width, middle + 0.5);
  context.stroke();
  if (peaks.length === 0) return;
  const step = width / peaks.length;
  const bar = Math.max(1, step * 0.62);
  context.fillStyle = waveColour;
  for (let index = 0; index < peaks.length; index += 1) {
    const peak = Math.max(0.015, Math.min(1, peaks[index]));
    const span = Math.max(1, peak * (height - 6));
    const x = index * step + (step - bar) / 2;
    context.fillRect(x, middle - span / 2, bar, span);
  }
  if (cuts.length === 0 || duration <= 0) return;
  for (const cut of cuts) {
    const x = Math.max(0, (cut.start / duration) * width);
    const end = Math.min(width, (cut.end / duration) * width);
    if (end <= x) continue;
    context.save();
    context.beginPath();
    context.rect(x, 0, end - x, height);
    context.clip();
    context.fillStyle = cutColour;
    context.fillRect(x, 0, end - x, height);
    context.strokeStyle = cutLine;
    context.lineWidth = 1;
    const gap = 7;
    for (let at = x - height; at < end + height; at += gap) {
      context.beginPath();
      context.moveTo(at, height);
      context.lineTo(at + height, 0);
      context.stroke();
    }
    context.restore();
  }
};
