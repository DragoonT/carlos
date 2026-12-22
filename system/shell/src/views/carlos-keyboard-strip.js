/**
 * @file The keyboard's suggestion strip: the words it offers above the keys, the likeliest in the
 * middle and a step brighter; a tap on one is the board's press to read and type. In a login field
 * it offers the site's saved logins and Strong password instead, each a button with its icon and
 * its whole text, the strong password in the accent. When the word looks misspelt, the first word
 * is the one typed in quotes to keep and the middle in the accent is its correction. Its first
 * cell brings the tools back.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

/** @import { LoginOfferEntry } from "../lib/passwords.js" */

class KeyboardStrip extends View.props({
  offers: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
  logins: /** @type {import("@lightstart/light/types").TypeDefinition<LoginOfferEntry[]>} */ (T.array({ defaultValue: [] })),
  shown: T.boolean({ defaultValue: false }),
  toggle: T.boolean({ defaultValue: false }),
  fix: T.boolean({ defaultValue: false }),
}) {
  _toggle() {
    return html`<button type="button" tabindex="-1" class="sugg-toggle" data-tools="true" aria-label=${t("keyboard.aria.showTools")}><lc-icon name="os-grid"></lc-icon></button>`;
  }

  render() {
    if (this.logins.length > 0)
      return html`
        <div class="sugg logins" data-shown=${this.shown ? "true" : "false"}>
          ${this.toggle ? this._toggle() : ""}
          ${this.logins.map((entry, index) => html`<button type="button" tabindex="-1" class=${entry.kind} data-offer=${String(index)}><lc-icon name=${entry.kind === "strong" ? "os-lock" : "os-user"}></lc-icon><span>${entry.text}</span></button>`)}
        </div>`;
    return html`
      <div class="sugg" data-shown=${this.shown ? "true" : "false"}>
        ${this.toggle ? this._toggle() : ""}
        ${this.offers.map((text, index) => {
          const keep = this.fix && index === 0 && text !== "";
          const change = this.fix && index === 1 && text !== "";
          if (keep)
            return html`<button type="button" tabindex="-1" class="kept" data-offer=${String(index)} aria-label=${t("keyboard.aria.keepWord", { word: text })}>“${text}”</button>`;
          if (change)
            return html`<button type="button" tabindex="-1" class="best fix" data-offer=${String(index)} aria-label=${t("keyboard.aria.fixWord", { word: text })}>${text}</button>`;
          return html`<button type="button" tabindex="-1" class=${index === 1 ? "best" : ""} data-offer=${String(index)}>${text}</button>`;
        })}
      </div>`;
  }
}

View.register("carlos-keyboard-strip", KeyboardStrip);
