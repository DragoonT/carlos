/**
 * @file The keyboard's extra keys row, in the suggestion strip's place: Esc, Tab, sticky Ctrl and
 * Alt, the four arrows that repeat while held, and the key to the more keys page. In Terminal it
 * has no toggle; elsewhere the keycap at its first end swaps back to suggestions.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

class KeyboardExtra extends View.props({
  toggle: T.boolean({ defaultValue: false }),
  on: T.boolean({ defaultValue: true }),
  ctrl: T.string({ defaultValue: "off" }),
  alt: T.string({ defaultValue: "off" }),
  down: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
}) {
  /**
   * @param {string} action
   * @param {import("@lightstart/light/html").TemplateValue} content
   * @param {string} key
   * @param {string} label
   * @param {boolean} repeat
   * @param {string} extra
   */
  _action(action, content, key, label, repeat = false, extra = "") {
    return html`<button type="button" tabindex="-1" class=${"key xk-key" + extra + (this.down.includes(key) ? " down" : "")} data-action=${action} data-key=${key} data-repeat=${repeat ? "true" : "false"} aria-label=${label}>${content}</button>`;
  }

  /**
   * @param {"ctrl" | "alt"} which
   * @param {string} caption
   * @param {string} label
   */
  _modifier(which, caption, label) {
    const state = which === "ctrl" ? this.ctrl : this.alt;
    const mark = state === "once" ? " once" : state === "lock" ? " lock" : "";
    const key = "action:" + which;
    return html`<button type="button" tabindex="-1" class=${"key xk-key mod-key" + mark + (this.down.includes(key) ? " down" : "")} data-action=${which} data-key=${key} data-repeat="false" aria-label=${label} aria-pressed=${state === "off" ? "false" : "true"}>${caption}</button>`;
  }

  render() {
    return html`<div class="xk">
      ${this.toggle
        ? html`<button type="button" tabindex="-1" class=${"xk-toggle" + (this.on ? " on" : "")} data-toggle-extra="true" aria-label=${t(this.on ? "keyboard.aria.showSuggestions" : "keyboard.aria.showKeys")}><lc-icon name="os-keys"></lc-icon></button>`
        : ""}
      ${this._action("key:Escape", "Esc", "action:key:Escape", t("keyboard.aria.escape"))}
      ${this._action("key:Tab", "Tab", "action:key:Tab", t("keyboard.aria.tab"))}
      ${this._modifier("ctrl", "Ctrl", t("keyboard.aria.control"))}
      ${this._modifier("alt", "Alt", t("keyboard.aria.alt"))}
      ${this._action("key:ArrowLeft", html`<lc-icon name="os-left"></lc-icon>`, "action:key:ArrowLeft", t("keyboard.aria.left"), true)}
      ${this._action("key:ArrowDown", html`<lc-icon name="os-down"></lc-icon>`, "action:key:ArrowDown", t("keyboard.aria.down"), true)}
      ${this._action("key:ArrowUp", html`<lc-icon name="os-up"></lc-icon>`, "action:key:ArrowUp", t("keyboard.aria.up"), true)}
      ${this._action("key:ArrowRight", html`<lc-icon name="os-right"></lc-icon>`, "action:key:ArrowRight", t("keyboard.aria.right"), true)}
      ${this._action("more", html`<lc-icon name="os-more"></lc-icon>`, "action:more", t("keyboard.aria.more"))}
    </div>`;
  }
}

View.register("carlos-keyboard-extra", KeyboardExtra);
