/**
 * Text that fits: the wrapping the text renderer and the selection box share,
 * a text's case, and the size a text steps down to so it fits a number of
 * lines. Pure: every width comes from an injected `measure`, so the canvas,
 * a test and a layout estimate all run the same code.
 */

export const ELLIPSIS = "…";
export const CASES = ["none", "uppercase", "lowercase"];

/**
 * @param {string} text
 * @param {unknown} transform
 * @returns {string}
 */
export const applyCase = (text, transform) =>
  transform === "uppercase" ? text.toUpperCase() : transform === "lowercase" ? text.toLowerCase() : text;

/**
 * The distance between two lines' baselines, as a multiple of the size.
 * @param {{ lineHeight?: unknown }} text
 */
export const lineHeightOf = (text) => (Number(text.lineHeight) > 0 ? Number(text.lineHeight) : 1.15);

/**
 * Where a text's `box.y` sits in its block of lines: the top for a top
 * anchor, the bottom for a bottom one, the middle otherwise, so a text
 * anchored at its bottom grows up as it takes more lines.
 * @param {{ anchor?: unknown } | null | undefined} box
 */
export const textAnchorFrac = (box) => {
  const anchor = String(box?.anchor ?? "center");
  return anchor.startsWith("top") ? 0 : anchor.startsWith("bottom") ? 1 : 0.5;
};

/**
 * One explicit line broken into lines no wider than `maxWidth`, at word
 * boundaries; a word wider than the whole width keeps a line of its own.
 * @param {string} line
 * @param {number} maxWidth
 * @param {(s: string) => number} measure
 * @returns {string[]}
 */
export const wrapLine = (line, maxWidth, measure) => {
  if (!line) return [""];
  const out = [];
  let current = "";
  for (const word of line.split(/(\s+)/)) {
    const candidate = current + word;
    if (measure(candidate) <= maxWidth || !current.trim()) current = candidate;
    else {
      out.push(current.trimEnd());
      current = word.trimStart();
    }
  }
  if (current) out.push(current.trimEnd());
  return out.length ? out : [""];
};

/**
 * Every line a text draws: its own line breaks, each wrapped when a width is set.
 * @param {string} text
 * @param {number} maxWidth 0 for no wrapping
 * @param {(s: string) => number} measure
 * @returns {string[]}
 */
export const wrapText = (text, maxWidth, measure) =>
  text.split("\n").flatMap((line) => (maxWidth > 0 ? wrapLine(line, maxWidth, measure) : [line]));

/**
 * @typedef {{ maxLines?: number, minSize?: number, sizes?: number[] }} TextFit
 */

/**
 * Whether a fit asks for anything.
 * @param {unknown} fit
 * @returns {fit is TextFit & { maxLines: number }}
 */
export const fitsLines = (fit) =>
  !!fit && typeof fit === "object" && Number(/** @type {TextFit} */ (fit).maxLines) >= 1;

/**
 * The sizes a text tries, largest first: its own size, then a ladder when one
 * is given, else steps of about 8% down to the smallest size.
 * @param {number} size
 * @param {TextFit} fit
 * @returns {number[]}
 */
export const fitSizes = (size, fit) => {
  if (Array.isArray(fit.sizes) && fit.sizes.length) {
    const ladder = fit.sizes.map(Number).filter((n) => Number.isFinite(n) && n > 0 && n < size);
    return [size, ...[...new Set(ladder)].sort((a, b) => b - a)];
  }
  const min = Math.min(size, Math.max(1, Number(fit.minSize) || size));
  const out = [size];
  let s = size;
  while (s > min) {
    s = Math.max(min, Math.floor(s * 0.92));
    out.push(s);
  }
  return out;
};

/**
 * The first size, largest first, whose layout needs no more than `maxLines`
 * lines; the smallest size when none does, with `over` set.
 * @template L
 * @param {{ size: number, fit: TextFit & { maxLines: number }, layout: (size: number) => L[] }} args
 * @returns {{ size: number, lines: L[], over: boolean }}
 */
export const fitLayout = ({ size, fit, layout }) => {
  let size_ = size;
  /** @type {L[]} */
  let lines = [];
  for (const candidate of fitSizes(size, fit)) {
    size_ = candidate;
    lines = layout(candidate);
    if (lines.length <= fit.maxLines) return { size: candidate, lines, over: false };
  }
  return { size: size_, lines, over: true };
};

/**
 * Cut a line so it and an ellipsis fit the width.
 * @param {string} line
 * @param {number} maxWidth 0 for no width, which only appends the ellipsis
 * @param {(s: string) => number} measure
 * @returns {string}
 */
export const ellipsize = (line, maxWidth, measure) => {
  const text = line.trimEnd();
  if (!(maxWidth > 0)) return text + ELLIPSIS;
  if (measure(text + ELLIPSIS) <= maxWidth) return text + ELLIPSIS;
  let cut = text;
  while (cut && measure(cut.trimEnd() + ELLIPSIS) > maxWidth) cut = cut.slice(0, -1);
  return cut.trimEnd() + ELLIPSIS;
};

/**
 * Keep `maxLines` lines, the last one carrying what did not fit behind an ellipsis.
 * @param {string[]} lines
 * @param {number} maxLines
 * @param {number} maxWidth
 * @param {(s: string) => number} measure
 * @returns {string[]}
 */
export const clampLines = (lines, maxLines, maxWidth, measure) => {
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines - 1);
  kept.push(ellipsize(lines[maxLines - 1], maxWidth, measure));
  return kept;
};

/**
 * A plain text laid out at the size that fits its lines, clamped with an
 * ellipsis when even the smallest size does not.
 * @param {{ text: string, size: number, maxWidth: number, fit?: unknown, measureAt: (size: number) => (s: string) => number }} args
 * @returns {{ size: number, lines: string[] }}
 */
export const fitText = ({ text, size, maxWidth, fit, measureAt }) => {
  if (!fitsLines(fit)) return { size, lines: wrapText(text, maxWidth, measureAt(size)) };
  const out = fitLayout({ size, fit, layout: (s) => wrapText(text, maxWidth, measureAt(s)) });
  return { size: out.size, lines: out.over ? clampLines(out.lines, fit.maxLines, maxWidth, measureAt(out.size)) : out.lines };
};
