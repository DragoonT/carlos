/**
 * Highlight rules: a text's spans made from its filled text. A `match` rule
 * styles each occurrence of a data value (every one, the first, or the
 * first of each line; case-insensitive unless `caseSensitive`), a `lines`
 * rule styles whole lines. Style values are filled as text, so they may be
 * placeholders such as `{accent}`; a rule that styles something also sets
 * its `set` props on the layer. A text whose spans are bound keeps them.
 */
import { cond, evalExpr, fillText, setPath } from "./markup.js";

/** @import { Layer, TextSpan } from "../../types.ts" */

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * @param {unknown} style
 * @param {unknown} scope
 * @returns {Record<string, unknown>}
 */
const filled = (style, scope) => (isRecord(style)
  ? Object.fromEntries(Object.entries(style).map(([k, v]) => [k, typeof v === "string" ? fillText(v, scope) : v]))
  : {});

/**
 * The index ranges of every line, newlines left out.
 * @param {string} text
 */
const lineRanges = (text) => {
  const out = [];
  let start = 0;
  for (const line of text.split("\n")) {
    out.push([start, start + line.length]);
    start += line.length + 1;
  }
  return out;
};

/**
 * @param {unknown} which
 * @param {number} count
 * @returns {number[]}
 */
const pickLines = (which, count) => {
  if (Array.isArray(which)) return which.map(Number).map((i) => (i < 0 ? count + i : i)).filter((i) => i >= 0 && i < count);
  if (which === "first") return count ? [0] : [];
  if (which === "last") return count ? [count - 1] : [];
  if (which === "rest") return Array.from({ length: Math.max(0, count - 1) }, (_, i) => i + 1);
  return [];
};

/**
 * The ranges a match rule styles.
 * @param {string} text
 * @param {string} needle
 * @param {{ first?: unknown, perLine?: unknown, caseSensitive?: unknown }} rule
 */
const matchRanges = (text, needle, rule) => {
  const hay = rule.caseSensitive ? text : text.toLowerCase();
  const find = rule.caseSensitive ? needle : needle.toLowerCase();
  const scopes = rule.perLine ? lineRanges(text) : [[0, text.length]];
  const out = [];
  for (const [from, to] of scopes) {
    let pos = from;
    for (;;) {
      const at = hay.indexOf(find, pos);
      if (at < 0 || at + find.length > to) break;
      out.push([at, at + find.length]);
      if (rule.first || rule.perLine) break;
      pos = at + find.length;
    }
    if (rule.first && out.length) break;
  }
  return out;
};

/**
 * The ranges one rule styles in a text.
 * @param {string} text
 * @param {Record<string, unknown>} rule
 * @param {unknown} scope
 * @returns {number[][]}
 */
const ruleRanges = (text, rule, scope) => {
  if (rule.lines !== undefined) {
    const lines = lineRanges(text);
    return pickLines(rule.lines, lines.length).map((i) => lines[i]);
  }
  const needle = String(evalExpr(scope, String(rule.match ?? "")) ?? "").trim();
  return needle ? matchRanges(text, needle, rule) : [];
};

/**
 * Apply a text layer's highlight rules in place.
 * @param {Layer} layer
 * @param {unknown} rules
 * @param {unknown} scope
 */
export const applyHighlight = (layer, rules, scope) => {
  if (layer.type !== "text" || !Array.isArray(rules) || (Array.isArray(layer.spans) && layer.spans.length)) return;
  const text = String(layer.text ?? "");
  /** @type {Array<Record<string, unknown>>} */
  const styles = Array.from({ length: text.length }, () => ({}));
  let styled = false;
  for (const rule of rules) {
    if (!isRecord(rule) || !cond(rule.if, scope)) continue;
    const ranges = ruleRanges(text, rule, scope);
    if (!ranges.length) continue;
    const style = filled(rule.style, scope);
    for (const [from, to] of ranges) for (let c = from; c < to; c++) styles[c] = { ...styles[c], ...style };
    styled = true;
    if (isRecord(rule.set)) for (const [prop, value] of Object.entries(filled(rule.set, scope))) setPath(layer, prop, value);
  }
  if (!styled) return;
  /** @type {Array<Record<string, unknown>>} */
  const spans = [];
  let key = "";
  for (let c = 0; c < text.length; c++) {
    const next = JSON.stringify(styles[c]);
    if (spans.length && next === key) spans[spans.length - 1].text += text[c];
    else spans.push({ text: text[c], ...styles[c] });
    key = next;
  }
  layer.spans = /** @type {TextSpan[]} */ (/** @type {unknown} */ (spans));
};
