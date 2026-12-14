/**
 * Text measurement by estimate: what the slide designs and the template
 * fill place text with, so a layout is the same in node and in a browser.
 * The renderer measures for real; these are its average-glyph stand-ins,
 * wrapped at word boundaries by the same code the renderer wraps with.
 */
import { wrapText } from "../lib/text-fit.js";

/**
 * A width by estimate: every character `factor` of the font size wide.
 * @param {number} fontSize @param {number} [factor]
 * @returns {(s: string) => number}
 */
export const estMeasure = (fontSize, factor = 0.55) => (s) => s.length * fontSize * factor;

/**
 * Estimated rendered line count for a wrapped text block: each explicit line
 * wrapped at word boundaries with an average-glyph width. A width of 0 means
 * no wrap, so only the explicit lines count.
 * @param {unknown} text @param {number} fontSize @param {number} widthFrac @param {number} canvasWidth @param {number} [factor]
 */
export const estLines = (text, fontSize, widthFrac, canvasWidth, factor = 0.55) =>
  wrapText(String(text || ""), widthFrac > 0 ? widthFrac * canvasWidth : 0, estMeasure(fontSize, factor)).length;
