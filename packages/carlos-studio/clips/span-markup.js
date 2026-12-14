/**
 * Span helpers shared by the renderer's authoring surfaces and slide designs.
 * Markup form: `==word==` marks an accent-colored span. Only color-only span
 * sets round-trip through markup; richer spans (bgColor, fontFamily, italic)
 * are design-generated and edited through the design content form instead.
 */

/** @import { TextSpan } from "../types.ts" */

/** @param {TextSpan[] | null | undefined} spans */
export const plainText = (spans) => (spans || []).map((s) => String(s.text ?? "")).join("");

/** @param {string | null | undefined} str */
export const hasMarkup = (str) => /==[^=]+==/.test(String(str || ""));

/**
 * @param {string | null | undefined} str
 * @param {string | undefined} accent
 * @returns {TextSpan[]}
 */
export const spansFromMarkup = (str, accent) => {
  const out = /** @type {TextSpan[]} */ ([]);
  const parts = String(str || "").split(/==([^=]+)==/);
  parts.forEach((part, i) => {
    if (!part) return;
    out.push(i % 2 ? { text: part, color: accent } : { text: part });
  });
  return out.length ? out : [{ text: "" }];
};

/** True when every span is plain or color-only (representable as ==markup==). @param {TextSpan[] | null | undefined} spans */
export const markupCapable = (spans) =>
  Array.isArray(spans) && spans.length > 0 &&
  spans.every((s) => {
    const keys = Object.entries(s).filter(([k, v]) => v !== undefined && k !== "text").map(([k]) => k);
    return keys.length === 0 || (keys.length === 1 && keys[0] === "color");
  });

/** @param {TextSpan[] | null | undefined} spans */
export const spansToMarkup = (spans) =>
  (spans || []).map((s) => (s.color ? `==${s.text}==` : s.text)).join("");

/**
 * Split `text` into spans where occurrences of the `highlight` phrase get the
 * accent color. Case-insensitive; no match returns a single plain span.
 *
 * @param {string | null | undefined} text
 * @param {string | null | undefined} highlight
 * @param {string | undefined} accent
 * @returns {TextSpan[]}
 */
export const spansFromHighlight = (text, highlight, accent) => {
  const full = String(text || "");
  const needle = String(highlight || "").trim();
  if (!needle) return [{ text: full }];
  const out = /** @type {TextSpan[]} */ ([]);
  const lower = full.toLowerCase();
  const needleLower = needle.toLowerCase();
  let pos = 0;
  for (;;) {
    const idx = lower.indexOf(needleLower, pos);
    if (idx < 0) break;
    if (idx > pos) out.push({ text: full.slice(pos, idx) });
    out.push({ text: full.slice(idx, idx + needle.length), color: accent });
    pos = idx + needle.length;
  }
  if (pos < full.length) out.push({ text: full.slice(pos) });
  return out.length ? out : [{ text: full }];
};
