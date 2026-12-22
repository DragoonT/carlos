/**
 * @file A text the keyboard holds in its own line in place of the field's (ARCHITECTURE.md, "The
 * keyboard"): translation's source, which the person writes while the field gets something else.
 * Pure: how an edit changes the held text, the line it shows, and whether what was written into
 * the field is still there to replace.
 */
import { BEFORE_MAX } from "./field-text.js";

/** @import { FieldText } from "./field-text.js" */
/** @import { KeyOp } from "./keyboard.js" */

/**
 * The held text after an edit, or null when the edit is not the text's and goes to the field: a
 * text is added at its end, in place of as much of the end as it replaces or of all of it;
 * Backspace takes its last character; every other key, and Backspace on an empty text, is the
 * field's.
 * @param {string} text
 * @param {KeyOp} op
 * @returns {string | null}
 */
export const heldAfter = (text, op) => {
  if ("text" in op) {
    const cut = op.replace === "all" ? text.length : typeof op.replace === "number" ? Math.max(0, op.replace) : 0;
    return text.slice(0, Math.max(0, text.length - cut)) + op.text;
  }
  if ("key" in op && op.key === "Backspace" && op.ctrl !== true && op.alt !== true && op.meta !== true && text !== "") return [...text].slice(0, -1).join("");
  return null;
};

/**
 * The held text as the keyboard's line shows it: all of it before the caret, its end kept.
 * @param {string} text
 * @param {string} label
 * @returns {FieldText}
 */
export const heldLine = (text, label) => ({ before: text.slice(-BEFORE_MAX), selected: "", after: "", secret: false, label });

/**
 * Whether the field's text before the caret still ends with what was written there last, so that
 * can be replaced: `before` is the caret's line cut to its last characters, null when the field
 * did not say (then it is taken to be there).
 * @param {string | null} before
 * @param {string} written
 * @returns {boolean}
 */
export const stillThere = (before, written) => {
  if (written === "" || before === null) return true;
  const last = written.slice(written.lastIndexOf("\n") + 1);
  if (last.length <= before.length) return before.endsWith(last);
  return before.length > 0 && last.endsWith(before);
};
