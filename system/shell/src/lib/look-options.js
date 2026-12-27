/**
 * @file A home's or a lock screen's own settings, which its record declares (`options`): the choices
 * saved, the ones a URL tries, and what each setting comes to.
 */

/** @import { LookOption } from "../../../backend/contract.ts" */

/**
 * Settings as saved: an object of option ids and choices (an older row kept them as a JSON string,
 * read the same way); anything else is {}.
 * @param {unknown} saved
 * @returns {Record<string, string>}
 */
export const savedOptionsOf = (saved) => {
  let value = saved;
  if (typeof saved === "string") {
    if (saved.length === 0) return {};
    try {
      value = JSON.parse(saved);
    } catch {
      return {};
    }
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  /** @type {Record<string, string>} */
  const out = {};
  for (const [id, choice] of Object.entries(value)) if (typeof choice === "string") out[id] = choice;
  return out;
};

/**
 * The settings a URL tries: "layout:words,marks:glyph" as an object; anything else is {}.
 * @param {unknown} text
 * @returns {Record<string, string>}
 */
export const argOptionsOf = (text) => {
  /** @type {Record<string, string>} */
  const out = {};
  if (typeof text !== "string") return out;
  for (const pair of text.split(",")) {
    const [id, choice] = pair.split(":").map((part) => part.trim());
    if (id !== undefined && choice !== undefined && id.length > 0 && choice.length > 0) out[id] = choice;
  }
  return out;
};

/**
 * Every setting offered, each the saved (or overridden) choice when it is one of its choices, else
 * its default.
 * @param {ReadonlyArray<LookOption>} options
 * @param {Record<string, string>} saved
 * @param {Record<string, string>} [overrides]
 * @returns {Record<string, string>}
 */
export const chosenOptionsOf = (options, saved, overrides = {}) => {
  /** @type {Record<string, string>} */
  const out = {};
  for (const option of options) {
    const known = (/** @type {unknown} */ value) => typeof value === "string" && option.choices.some((choice) => choice.id === value);
    const override = overrides[option.id];
    const kept = saved[option.id];
    out[option.id] = known(override) ? /** @type {string} */ (override) : known(kept) ? /** @type {string} */ (kept) : option.default;
  }
  return out;
};

/**
 * Whether a setting is a switch: its choices are "off" and "on", so Settings draws a toggle.
 * @param {LookOption} option
 * @returns {boolean}
 */
export const isSwitch = (option) => option.choices.length === 2 && ["off", "on"].every((id) => option.choices.some((choice) => choice.id === id));
