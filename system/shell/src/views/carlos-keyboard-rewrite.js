/**
 * @file Carlos's rewrite in the keyboard's bar: back to the keys, then the four ways to rewrite
 * the text, the chosen one in the ink. A tap is the board's press to read (the keyboard view
 * handles it).
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { REWRITES } from "../lib/keyboard-assist.js";

class KeyboardRewrite extends View.props({
  kind: T.string({ defaultValue: "fix" }),
}) {
  render() {
    return html`<div class="rewrite">
      <button type="button" tabindex="-1" class="rewrite-back" data-assist="keep" aria-label=${t("keyboard.assist.back")}><lc-icon name="os-left"></lc-icon></button>
      ${REWRITES.map((kind) => html`<button type="button" tabindex="-1" class=${kind === this.kind ? "on" : ""} data-rewrite=${kind} aria-pressed=${kind === this.kind ? "true" : "false"}>${t("keyboard.assist." + kind)}</button>`)}
    </div>`;
  }
}

View.register("carlos-keyboard-rewrite", KeyboardRewrite);
