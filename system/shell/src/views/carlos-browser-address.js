import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import tools from "../controllers/tools.js";
import windows from "../controllers/windows.js";
import browser from "../controllers/browser.js";
import { splitAddress } from "../lib/address.js";

/**
 * The Browser's address field: the site's status and address, and the search field it becomes
 * when focused.
 * @typedef {{ type: "focus" | "input" | "blur" | "submit", value?: string }} AddressEvent
 */
class BrowserAddress extends View.props({
  url: T.string({ defaultValue: "" }),
  focused: T.boolean({ defaultValue: false }),
  text: T.string({ defaultValue: "" }),
  isPrivate: T.boolean({ defaultValue: false }),
}) {
  _focused = false;

  updated() {
    const input = /** @type {HTMLInputElement | null} */ (this.$(".address-field input"));
    if (this.focused && !this._focused) input?.focus();
    this._focused = this.focused;
  }

  render() {
    const url = this.url;
    const parts = splitAddress(url);
    const insecure = parts !== null && parts.scheme === "http";
    const toolCount = tools.front.value.length;
    const showsTools = toolCount > 0 && windows.front.value === "browser";
    return html`
      <div class=${"address-field" + (this.isPrivate ? " private" : "")} @mousedown=${(/** @type {MouseEvent} */ event) => {
        if (/** @type {Element} */ (event.target).closest("input") !== null) return;
        event.preventDefault();
        this.$emit("carlos-browser-address", { type: "focus" });
      }}>
        <button type="button" class=${"addr-status addr-site" + (insecure ? " insecure" : "")} ?hidden=${url.length === 0}
          aria-label=${t("browserSite.info")} title=${t("browserSite.info")}
          @mousedown=${(/** @type {MouseEvent} */ event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          @click=${(/** @type {MouseEvent} */ event) => {
            event.stopPropagation();
            browser.openSite();
          }}>
          ${parts !== null && parts.secure
            ? html`<lc-icon name="os-lock"></lc-icon>`
            : insecure
              ? t("browser.address.notSecure")
              : parts !== null
                ? parts.scheme
                : nothing}
        </button>
        <div class="addr-display" ?hidden=${this.focused}>
          <span class=${"addr-host" + (url.length === 0 ? " placeholder" : "")}>${url.length === 0 ? t("browser.address.placeholder") : parts !== null ? parts.host : url}</span>
          <span class="addr-rest">${parts !== null ? parts.rest : ""}</span>
        </div>
        <lc-search class="addr-field" ?hidden=${!this.focused} .query=${this.text} placeholder=${t("browser.address.placeholder")}
          aria-label=${t("browser.address.aria")} spellcheck="false"
          @search-input=${(/** @type {CustomEvent<string>} */ event) => this.$emit("carlos-browser-address", { type: "input", value: event.detail })}
          @focusin=${(/** @type {FocusEvent} */ event) => {
            if (!this.focused) this.$emit("carlos-browser-address", { type: "focus" });
            if (event.target instanceof HTMLInputElement) event.target.select();
          }}
          @focusout=${() => this.$emit("carlos-browser-address", { type: "blur" })}
          @keydown=${(/** @type {KeyboardEvent} */ event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              this.$emit("carlos-browser-address", { type: "blur" });
              return;
            }
            if (event.key !== "Enter") return;
            event.preventDefault();
            this.$emit("carlos-browser-address", { type: "submit" });
          }}></lc-search>
        ${showsTools
          ? html`<button type="button" class="addr-tools" aria-label=${t("tools.mark", { n: toolCount })} title=${t("tools.title")}
              @mousedown=${(/** @type {MouseEvent} */ event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
              @click=${(/** @type {MouseEvent} */ event) => {
                event.stopPropagation();
                tools.openPane();
              }}>
              <lc-icon name="os-wrench"></lc-icon>
              <span>${String(toolCount)}</span>
            </button>`
          : nothing}
      </div>
    `;
  }
}

View.register("carlos-browser-address", BrowserAddress);
