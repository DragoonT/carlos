/**
 * @file The keyboard's extra keys row, in the suggestion strip's place: Esc, Tab, sticky Ctrl and
 * Alt, the four arrows that repeat while held, and the key to the more keys page. In Terminal it
 * has no toggle; elsewhere the keycap at its first end swaps back to suggestions.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { keyPart } from "./carlos-keyboard-parts.js";

class KeyboardExtra extends View.props({
  toggle: T.boolean({ defaultValue: false }),
  on: T.boolean({ defaultValue: true }),
  keys: /** @type {import("@lightstart/light/types").TypeDefinition<import("../lib/keyboard-board.js").Key[]>} */ (T.array({ attribute: false, defaultValue: [] })),
  down: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
}) {
  render() {
    return html`<div class="xk">
      ${this.toggle
        ? html`<button type="button" tabindex="-1" class=${"xk-toggle" + (this.on ? " on" : "")} data-toggle-extra="true" aria-label=${t(this.on ? "keyboard.aria.showSuggestions" : "keyboard.aria.showKeys")}><lc-icon name="os-keys"></lc-icon></button>`
        : ""}
      ${this.keys.map((key) => keyPart(key, this.down))}
    </div>`;
  }
}

View.register("carlos-keyboard-extra", KeyboardExtra);
