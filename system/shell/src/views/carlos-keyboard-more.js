/**
 * @file The keyboard's more keys page, opened by the extra keys row's ⋯ in the letter rows' place:
 * Home, End, PgUp, PgDn, Ins and Del, then F1 to F12, then the letters, symbols, space and Enter.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

const ROWS = [
  [
    { key: "Home", caption: "Home", aria: "home" },
    { key: "End", caption: "End", aria: "end" },
    { key: "PageUp", caption: "PgUp", aria: "pageUp" },
    { key: "PageDown", caption: "PgDn", aria: "pageDown" },
    { key: "Insert", caption: "Ins", aria: "insert" },
    { key: "Delete", caption: "Del", aria: "delete" },
  ],
  [1, 2, 3, 4, 5, 6].map((n) => ({ key: "F" + String(n), caption: "F" + String(n), aria: "" })),
  [7, 8, 9, 10, 11, 12].map((n) => ({ key: "F" + String(n), caption: "F" + String(n), aria: "" })),
];

class KeyboardMore extends View.props({
  enter: T.string({ defaultValue: "enter" }),
  down: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
}) {
  /** @param {{ key: string, caption: string, aria: string }} item */
  _key(item) {
    const action = "key:" + item.key;
    const key = "action:" + action;
    const label = item.aria === "" ? item.caption : t("keyboard.aria." + item.aria);
    return html`<button type="button" tabindex="-1" class=${"key more-key" + (this.down.includes(key) ? " down" : "")} data-action=${action} data-key=${key} data-repeat="false" aria-label=${label}>${item.caption}</button>`;
  }

  /**
   * @param {string} action
   * @param {string} caption
   * @param {string} label
   */
  _mod(action, caption, label) {
    const key = "action:" + action;
    return html`<button type="button" tabindex="-1" class=${"key wide mod" + (this.down.includes(key) ? " down" : "")} data-action=${action} data-key=${key} data-repeat="false" aria-label=${label}>${caption}</button>`;
  }

  render() {
    return html`
      ${ROWS.map((row) => html`<div class="keyrow">${row.map((item) => this._key(item))}</div>`)}
      <div class="keyrow">
        ${this._mod("letters", "abc", t("keyboard.aria.letters"))}
        ${this._mod("symbols", "&123", t("keyboard.aria.numbersSymbols"))}
        <button type="button" tabindex="-1" class=${"key space" + (this.down.includes("action:space") ? " down" : "")} data-action="space" data-key="action:space" data-repeat="false">${t("keyboard.space")}</button>
        <carlos-keyboard-enter .enter=${this.enter} .down=${this.down}></carlos-keyboard-enter>
      </div>
    `;
  }
}

View.register("carlos-keyboard-more", KeyboardMore);
