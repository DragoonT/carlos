import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

/**
 * The phone's More sheet: Site information, Forward, Reload or Stop, New tab, Find in page, Reader, Downloads, Bookmark, Read later, History, Bookmarks, Site permissions and the
 * zoom row.
 * @typedef {{
 *   type: "close" | "forward" | "reload" | "new-tab" | "new-private" | "find" | "share" | "reader" | "downloads" | "bookmark" | "read-later" | "history" | "bookmarks" | "site-permissions" | "site-information" | "zoom" | "reset-zoom",
 *   value?: number,
 * }} MoreEvent
 */
class BrowserMore extends View.props({
  open: T.boolean({ defaultValue: false }),
  loading: T.boolean({ defaultValue: false }),
  canForward: T.boolean({ defaultValue: false }),
  zoom: T.number({ defaultValue: 1 }),
  host: T.string({ defaultValue: "" }),
  readable: T.boolean({ defaultValue: false }),
  bookmarked: T.boolean({ defaultValue: false }),
}) {
  render() {
    const zoom = this.zoom;
    return html`
      <carlos-sheet class="more-sheet" ?open=${this.open} ?grip=${true} ?closable=${true} closeLabel=${t("browser.close")} @close=${() => this.$emit("carlos-browser-more", { type: "close" })}>
        <lc-list-row class="more-row more-information" label=${t("browserSite.info")} hint=${this.host} ?disabled=${this.host.length === 0} @select=${() => this.$emit("carlos-browser-more", { type: "site-information" })}><span slot="leading" class="more-icon"><lc-icon name="os-lock"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-forward" label=${t("browser.menu.forward")} ?disabled=${!this.canForward} @select=${() => this.$emit("carlos-browser-more", { type: "forward" })}><span slot="leading" class="more-icon"><lc-icon name="os-right"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-reload" label=${this.loading ? t("browser.menu.stop") : t("browser.menu.reload")} @select=${() => this.$emit("carlos-browser-more", { type: "reload" })}><span slot="leading" class="more-icon"><lc-icon name=${"os-" + (this.loading ? "x" : "reload")}></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-newtab" label=${t("browser.menu.newTab")} @select=${() => this.$emit("carlos-browser-more", { type: "new-tab" })}><span slot="leading" class="more-icon"><lc-icon name="os-plus"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-newprivate" label=${t("browser.private.newTab")} @select=${() => this.$emit("carlos-browser-more", { type: "new-private" })}><span slot="leading" class="more-icon"><lc-icon name="os-shield"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-find" label=${t("browser.menu.find")} @select=${() => this.$emit("carlos-browser-more", { type: "find" })}><span slot="leading" class="more-icon"><lc-icon name="os-search"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-share" label=${t("browserShare.share")} ?disabled=${this.host.length === 0} @select=${() => this.$emit("carlos-browser-more", { type: "share" })}><span slot="leading" class="more-icon"><lc-icon name="os-share"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-reader" label=${t("browser.menu.reader")} ?disabled=${!this.readable} @select=${() => this.$emit("carlos-browser-more", { type: "reader" })}><span slot="leading" class="more-icon"><lc-icon name="os-doc"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-downloads" label=${t("browser.menu.downloads")} @select=${() => this.$emit("carlos-browser-more", { type: "downloads" })}><span slot="leading" class="more-icon"><lc-icon name="os-download"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-bookmark" label=${this.bookmarked ? t("browserLibrary.more.bookmarked") : t("browserLibrary.more.bookmark")} ?disabled=${this.host.length === 0} @select=${() => this.$emit("carlos-browser-more", { type: "bookmark" })}><span slot="leading" class="more-icon"><lc-icon name="os-star"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-readlater" label=${t("browserLibrary.more.readLater")} ?disabled=${this.host.length === 0} @select=${() => this.$emit("carlos-browser-more", { type: "read-later" })}><span slot="leading" class="more-icon"><lc-icon name="os-clock"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-history" label=${t("browserLibrary.more.history")} @select=${() => this.$emit("carlos-browser-more", { type: "history" })}><span slot="leading" class="more-icon"><lc-icon name="os-list"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-bookmarks" label=${t("browserLibrary.more.bookmarks")} @select=${() => this.$emit("carlos-browser-more", { type: "bookmarks" })}><span slot="leading" class="more-icon"><lc-icon name="os-star"></lc-icon></span></lc-list-row>
        <lc-list-row class="more-row more-site" label=${t("browser.menu.sitePermissions")} hint=${this.host} ?disabled=${this.host.length === 0} @select=${() => this.$emit("carlos-browser-more", { type: "site-permissions" })}><span slot="leading" class="more-icon"><lc-icon name="os-shield"></lc-icon></span></lc-list-row>
        <lc-list-row static class="more-row more-zoom" label=${t("browser.menu.zoom")}>
          <span slot="leading" class="more-icon"><lc-icon name="os-search"></lc-icon></span>
          <span slot="trailing" class="more-controls">
            <button type="button" class="more-step" aria-label=${t("browser.menu.zoomOut")} @click=${() => this.$emit("carlos-browser-more", { type: "zoom", value: -0.1 })}>−</button>
            <span class="more-value">${String(Math.round(zoom * 100)) + "%"}</span>
            <button type="button" class="more-step" aria-label=${t("browser.menu.zoomIn")} @click=${() => this.$emit("carlos-browser-more", { type: "zoom", value: 0.1 })}>+</button>
            <button type="button" class="more-reset" @click=${() => this.$emit("carlos-browser-more", { type: "reset-zoom" })}>${t("browser.menu.reset")}</button>
          </span>
        </lc-list-row>
      </carlos-sheet>
    `;
  }
}

View.register("carlos-browser-more", BrowserMore);
