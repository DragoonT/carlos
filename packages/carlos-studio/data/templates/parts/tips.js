/**
 * The flat gruvbox tip family: a big accent number, cream display type and
 * muted body copy on a gradient made from the accent.
 */
import { NO_SHADOW } from "./slide.js";

/** No shadow, with its x offset too. */
export const FLAT = { ...NO_SHADOW, shadowOffsetX: 0 };

/** What the family falls back to when the data leaves a color blank. */
export const TIP_DEFAULTS = { accent: "#fabd2f", n: 1 };

export const ACCENT = { color: "#fabd2f", bind: { color: "accent" } };
export const CREAM = { color: "#fbf1c7", bind: { color: "titleColor" } };
