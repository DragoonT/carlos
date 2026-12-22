/**
 * @file The keyboard's line: the text being typed around the caret, in a field of the keyboard's
 * own, always in the same place and size whatever the app's own field looks like. A password shows as dots and an empty field its
 * own label. When the text before the caret is longer than the line, its start gives way and "…"
 * shows there. While translation is on, the line ends with a chip naming the two languages; a tap
 * swaps them.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

/** @import { FieldText } from "../lib/field-text.js" */

class KeyboardLine extends View.props({
  text: /** @type {import("@lightstart/light/types").TypeDefinition<FieldText | null>} */ (T.object({ attribute: false, defaultValue: null })),
  chip: /** @type {import("@lightstart/light/types").TypeDefinition<{ from: string, to: string } | null>} */ (T.object({ attribute: false, defaultValue: null })),
  state: T.string({ defaultValue: "" }),
}) {
  static $methodHooks = true;

  /** @type {boolean} */
  _wider = false;

  updated() {
    const text = /** @type {HTMLElement | null} */ (this.$(".line-text"));
    const before = /** @type {HTMLElement | null} */ (this.$(".line-before"));
    const wider = text !== null && before !== null && text.getBoundingClientRect().width > before.getBoundingClientRect().width + 0.5;
    if (wider === this._wider) return;
    this._wider = wider;
    void this.$requestUpdate();
  }

  _chip() {
    const chip = this.chip;
    if (chip === null) return "";
    if (this.state === "failed")
      return html`<button type="button" tabindex="-1" class="line-chip failed" data-translate-retry="true">${t("keyboard.translate.failed")}</button>`;
    return html`<button type="button" tabindex="-1" class=${"line-chip" + (this.state === "waiting" ? " waiting" : "")} data-translate-swap="true" aria-label=${t("keyboard.translate.swap", { from: chip.from, to: chip.to })}><span>${chip.from}</span><lc-icon name="os-chevron"></lc-icon><span>${chip.to}</span></button>`;
  }

  render() {
    const text = this.text;
    if (text === null) return html`<div class="line" aria-hidden="true"><div class="line-box">${this._chip()}</div></div>`;
    const empty = text.before === "" && text.selected === "" && text.after === "";
    return html`
      <div class="line" aria-hidden="true">
        <div class="line-box">
          ${this._wider ? html`<span class="line-more">…</span>` : ""}
          <span class="line-before"><span class="line-text">${text.before}</span></span>
          ${text.selected !== "" ? html`<span class="line-selected">${text.selected}</span>` : ""}
          ${text.selected === "" ? html`<span class="line-caret"></span>` : ""}
          ${empty && text.label !== "" ? html`<span class="line-label">${text.label}</span>` : html`<span class="line-after">${text.after}</span>`}
          ${this._chip()}
        </div>
      </div>
    `;
  }
}

View.register("carlos-keyboard-line", KeyboardLine);
