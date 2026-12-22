/**
 * @file The markup of one key of the keyboard, drawn from the board model (`lib/keyboard-board.js`):
 * the blank, a character key or an action key, with its classes and attributes.
 */
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

/** @import { Key } from "../lib/keyboard-board.js" */

/** @typedef {ReturnType<typeof html>} Template */

/** @type {ReadonlyArray<string>} */
export const icons = ["os-backspace", "os-enter", "os-shift", "os-left", "os-down", "os-up", "os-right", "os-more"];

/**
 * @param {Key} key
 * @param {ReadonlyArray<string>} down
 * @returns {string}
 */
const classOf = (key, down) => {
  let name = "key";
  if (key.hint !== "") name += " d";
  if (key.set === "pad") name += " pad";
  else if (key.set === "emoji") name += " emoji";
  else if (key.set === "more") name += " more-key";
  else if (key.set === "extra") name += " xk-key";
  if (key.tone === "mod") name += " mod";
  else if (key.tone === "space") name += " space";
  else if (key.tone === "enter") name += " enter" + (key.word !== "" ? " word" : "");
  if (key.action === "shift") name += " shift" + (key.state === "once" ? " on" : key.state === "lock" ? " on lock" : "");
  if (key.set === "extra" && key.state !== "") name += " " + key.state;
  if (down.includes(key.id)) name += " down";
  return name;
};

/**
 * @param {Key} key
 * @param {ReadonlyArray<string>} down
 * @returns {Template}
 */
export const keyPart = (key, down) => {
  if (key.blank) return html`<span class="key pad blank" aria-hidden="true"></span>`;
  if (key.char !== null)
    return html`<button type="button" tabindex="-1" class=${classOf(key, down)} data-key=${key.id} data-base=${key.base} data-char=${key.char}>${key.text}${key.hint !== "" ? html`<sup>${key.hint}</sup>` : ""}</button>`;
  const content = key.icon !== "" ? html`<lc-icon name=${key.icon}></lc-icon>` : key.word !== "" ? t(key.word) : key.text;
  const label = key.label !== "" ? t(key.label) : key.name !== "" ? key.name : null;
  const pressed = key.action === "ctrl" || key.action === "alt" ? (key.state !== "" ? "true" : "false") : null;
  return html`<button type="button" tabindex="-1" class=${classOf(key, down)} data-action=${key.action} data-key=${key.id} data-repeat=${key.repeat ? "true" : "false"} data-enter=${key.action === "enter" ? key.enter : null} aria-label=${label} aria-pressed=${pressed}>${content}</button>`;
};
