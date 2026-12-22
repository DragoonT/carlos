/**
 * @file What the keyboard's line shows of the field being typed in: the text of the caret's line
 * before and after it, what is selected, and the field's own label while it is empty. A password
 * is only ever dots.
 */

/** @typedef {{ before: string, selected: string, after: string, secret: boolean, label: string }} FieldText */

export const BEFORE_MAX = 240;
export const SIDE_MAX = 80;

/**
 * A field's text as a frame's console line carried it, checked: null unless it is an object whose
 * `before`, `selected`, `after` and `label` are strings and `secret` a boolean; a string past its
 * bound is cut (`before` keeps its end, the others their start).
 * @param {unknown} value
 * @returns {FieldText | null}
 */
export const fieldTextOf = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  const { before, selected, after, label, secret } = record;
  if (typeof before !== "string" || typeof selected !== "string" || typeof after !== "string" || typeof label !== "string" || typeof secret !== "boolean") return null;
  if (secret && /[^•]/.test(before + selected + after)) return null;
  return {
    before: before.slice(-BEFORE_MAX),
    selected: selected.slice(0, SIDE_MAX),
    after: after.slice(0, SIDE_MAX),
    secret,
    label: label.slice(0, SIDE_MAX),
  };
};
