/**
 * @file A field's text around the caret, read from the document this runs in: the shell's own
 * page calls it, and a frame's field script carries its source (`lib/layers/fields.js`).
 */

/** @import { FieldText } from "../lib/field-text.js" */

/**
 * The text of the caret's line in a field, before and after the caret (240 and 80 characters at
 * most), what is selected on that line (80 at most), and the field's placeholder or accessible
 * name; a password's characters as dots; null for what is not a field.
 * @param {Element | null} node
 * @returns {FieldText | null}
 */
export function readFieldText(node) {
  if (!(node instanceof HTMLElement)) return null;
  const label = (node.getAttribute("placeholder") || node.getAttribute("aria-label") || "").slice(0, 80);
  /** @param {string} text @returns {string} */
  const firstLine = (text) => {
    const at = text.indexOf("\n");
    return (at === -1 ? text : text.slice(0, at)).slice(0, 80);
  };
  /** @param {string} text @returns {string} */
  const lastLine = (text) => {
    const at = text.lastIndexOf("\n");
    return (at === -1 ? text : text.slice(at + 1)).slice(-240);
  };
  if (node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement) {
    const value = node.value;
    let start = value.length;
    let end = value.length;
    try {
      const from = node.selectionStart;
      const to = node.selectionEnd;
      if (from !== null && to !== null) {
        start = Math.max(0, Math.min(from, value.length));
        end = Math.max(start, Math.min(to, value.length));
      }
    } catch {}
    if (node instanceof HTMLInputElement && node.type === "password") return {
      before: "•".repeat(Math.min(start, 64)),
      selected: "•".repeat(Math.min(Math.max(0, end - start), 64)),
      after: "•".repeat(Math.min(Math.max(0, value.length - end), 64)),
      secret: true,
      label,
    };
    const lineStart = start === 0 ? 0 : value.lastIndexOf("\n", start - 1) + 1;
    const next = value.indexOf("\n", end);
    const lineEnd = next === -1 ? value.length : next;
    return {
      before: value.slice(Math.max(lineStart, start - 240), start),
      selected: firstLine(value.slice(start, end)),
      after: value.slice(end, Math.min(lineEnd, end + 80)),
      secret: false,
      label,
    };
  }
  if (node.isContentEditable) {
    const selection = node.ownerDocument.getSelection();
    /** @type {Range | null} */
    let range = null;
    if (selection && selection.rangeCount > 0) {
      const candidate = selection.getRangeAt(0);
      if (node.contains(candidate.startContainer) && node.contains(candidate.endContainer)) range = candidate;
    }
    if (range) {
      const toStart = node.ownerDocument.createRange();
      toStart.selectNodeContents(node);
      toStart.setEnd(range.startContainer, range.startOffset);
      const toEnd = node.ownerDocument.createRange();
      toEnd.selectNodeContents(node);
      toEnd.setStart(range.endContainer, range.endOffset);
      return {
        before: lastLine(toStart.toString()),
        selected: firstLine(range.toString()),
        after: firstLine(toEnd.toString()),
        secret: false,
        label,
      };
    }
    return { before: lastLine(node.textContent || ""), selected: "", after: "", secret: false, label };
  }
  return null;
}
