/**
 * Pure ruler math for the timeline: which ticks to draw for a duration at a
 * scale, so labels never crowd. Major ticks carry a label and sit at least
 * `minLabelPx` apart; each major step splits into minor ticks, and a long
 * timeline at a fine scale coarsens its steps so the ruler stays light.
 */

/** @import { RulerTicks } from "../types.ts" */

const STEPS = [
  { major: 100, minor: 50 },
  { major: 250, minor: 50 },
  { major: 500, minor: 100 },
  { major: 1000, minor: 250 },
  { major: 2000, minor: 500 },
  { major: 5000, minor: 1000 },
  { major: 10000, minor: 2000 },
  { major: 15000, minor: 5000 },
  { major: 30000, minor: 10000 },
  { major: 60000, minor: 15000 },
  { major: 120000, minor: 30000 },
  { major: 300000, minor: 60000 },
];

const MAX_TICKS = 2000;

/** @param {number} ms */
export const tickLabel = (ms) => {
  const value = Math.max(0, Number(ms) || 0);
  if (value >= 60000) {
    const minutes = Math.floor(value / 60000);
    const seconds = Math.round((value % 60000) / 1000);
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }
  return `${(value / 1000).toFixed(2).replace(/\.?0+$/, "")}s`;
};

/**
 * @param {{ durationMs: number, msPerPx: number, minLabelPx?: number }} args
 * @returns {RulerTicks}
 */
export const rulerTicks = ({ durationMs, msPerPx, minLabelPx = 56 }) => {
  const scale = Math.max(Number(msPerPx) || 0, 0.001);
  const duration = Math.max(0, Number(durationMs) || 0);
  let index = STEPS.findIndex((s) => s.major / scale >= minLabelPx);
  if (index < 0) index = STEPS.length - 1;
  while (index < STEPS.length - 1 && duration / STEPS[index].minor > MAX_TICKS) index++;
  const step = STEPS[index];
  /** @type {RulerTicks["major"]} */
  const major = [];
  /** @type {RulerTicks["minor"]} */
  const minor = [];
  for (let ms = 0; ms <= duration; ms += step.minor) {
    const px = ms / scale;
    if (ms % step.major === 0) major.push({ ms, px, label: tickLabel(ms) });
    else minor.push({ ms, px });
  }
  return { step: step.major, minorStep: step.minor, major, minor };
};
