/**
 * @file The Browser's link sheet: a link held in a page, its text and address, and the rows that
 * open it in a new tab, behind the page or in private, save it to read later, copy it or share it.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";
import { hostOf } from "../lib/browser.js";
import { linkRows } from "../lib/held-link.js";

/**
 * @typedef {{
 *   type: "close" | "new-tab" | "background" | "private" | "read-later" | "copy" | "share",
 * }} LinkEvent
 */
class BrowserLink extends View.props({
  open: T.boolean({ defaultValue: false }),
  url: T.string({ defaultValue: "" }),
  linkTitle: T.string({ defaultValue: "" }),
  isPrivate: T.boolean({ defaultValue: false }),
}) {
  copied = signal(false);
  copyFailed = signal(false);
  _wasOpen = false;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _copyTimer = null;

  connected() {
    this.$own(() => {
      if (this._copyTimer !== null) clearTimeout(this._copyTimer);
    });
    return null;
  }

  updated() {
    if (this.open !== this._wasOpen) {
      if (this._copyTimer !== null) {
        clearTimeout(this._copyTimer);
        this._copyTimer = null;
      }
      if (this.open) {
        this.copied.value = false;
        this.copyFailed.value = false;
      }
    }
    this._wasOpen = this.open;
  }

  async _copy() {
    if (this.url.length === 0) return;
    this.copyFailed.value = false;
    try {
      await navigator.clipboard.writeText(this.url);
    } catch {
      this.copied.value = false;
      this.copyFailed.value = true;
      return;
    }
    this.copied.value = true;
    if (this._copyTimer !== null) clearTimeout(this._copyTimer);
    this._copyTimer = setTimeout(() => {
      this._copyTimer = null;
      this.copied.value = false;
      this.$emit("carlos-browser-link", /** @type {LinkEvent} */ ({ type: "close" }));
    }, 900);
  }

  /** @param {string} type @returns {string} */
  _label(type) {
    if (type === "new-tab") return this.isPrivate ? t("browser.link.newPrivateTab") : t("browser.link.newTab");
    if (type === "background") return t("browser.link.background");
    if (type === "private") return t("browser.link.private");
    if (type === "read-later") return t("browserLibrary.more.readLater");
    if (type === "copy") return this.copied.value ? t("browserShare.copied") : this.copyFailed.value ? t("browser.link.copyFailed") : t("browserShare.copyLink");
    return t("browserShare.share");
  }

  /** @param {string} type @returns {string} */
  _icon(type) {
    if (type === "new-tab") return "os-plus";
    if (type === "background") return "os-square";
    if (type === "private") return "os-shield";
    if (type === "read-later") return "os-clock";
    if (type === "copy") return "os-globe";
    return "os-share";
  }

  render() {
    const linkTitle = this.linkTitle.trim();
    const title = linkTitle.length > 0 ? linkTitle : hostOf(this.url);
    const caption = this.url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/\/$/, "");
    return html`
      <carlos-sheet class="more-sheet" ?open=${this.open} ?grip=${true} ?closable=${true} closeLabel=${t("browser.close")}
        title=${title} caption=${caption}
        @close=${() => this.$emit("carlos-browser-link", /** @type {LinkEvent} */ ({ type: "close" }))}>
        ${linkRows({ isPrivate: this.isPrivate }).map((type) => html`
          <lc-list-row class=${"more-row link-" + type} label=${this._label(type)} @select=${() => {
            if (type === "copy") {
              this.$emit("carlos-browser-link", /** @type {LinkEvent} */ ({ type: "copy" }));
              void this._copy();
            } else this.$emit("carlos-browser-link", /** @type {LinkEvent} */ ({ type }));
          }}><span slot="leading" class="more-icon"><lc-icon name=${this._icon(type)}></lc-icon></span></lc-list-row>
        `)}
      </carlos-sheet>
    `;
  }
}

View.register("carlos-browser-link", BrowserLink);
