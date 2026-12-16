import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { colourFor, hostForTab, letterFor } from "../lib/browser.js";

/** @import { BrowserTab } from "../controllers/browser.js" */
/** @import { DownloadItem } from "../lib/browser.js" */

/**
 * The phone's tabs page: the tabs and downloads pivots, the tabs as cards, the downloads list
 * and New tab.
 * @typedef {{
 *   type: "view" | "activate" | "close" | "new" | "new-private" | "icon-failed" | "library",
 *   id?: string,
 *   view?: "tabs" | "private" | "downloads",
 * }} TabsPageEvent
 */
class BrowserTabsPage extends View.props({
  open: T.boolean({ defaultValue: false }),
  view: T.string({ defaultValue: "tabs" }),
  tabs: /** @type {import("@lightstart/light/types").TypeDefinition<BrowserTab[]>} */ (T.array({ defaultValue: [] })),
  activeId: T.string({ defaultValue: "" }),
  downloads: /** @type {import("@lightstart/light/types").TypeDefinition<DownloadItem[]>} */ (T.array({ defaultValue: [] })),
}) {
  /** @param {BrowserTab} tab */
  _favicon(tab) {
    if (tab.iconUrl.length > 0)
      return html`<span class="fav"><img class="favimg" width="16" height="16" alt="" src=${tab.iconUrl} @error=${() => this.$emit("carlos-browser-tabs-page", { type: "icon-failed", id: tab.id })} /></span>`;
    const letter = letterFor(tab.url);
    if (letter.length === 0) return html`<span class="fav"><lc-icon name="os-globe"></lc-icon></span>`;
    return html`<span class="fav" style=${"background:" + colourFor(tab.url) + ";color:#fff"}>${letter}</span>`;
  }

  /** @param {BrowserTab} tab */
  _card(tab) {
    return html`
      <div class=${"tab-card" + (tab.id === this.activeId ? " on" : "")} @click=${() => this.$emit("carlos-browser-tabs-page", { type: "activate", id: tab.id })}>
        <div class="tab-card-head">
          ${this._favicon(tab)}
          <span class="title">${tab.title.length > 0 ? tab.title : t("browser.newTab")}</span>
          <button type="button" class="tab-card-close" aria-label=${t("browser.tab.close")} @click=${(/** @type {Event} */ event) => {
            event.stopPropagation();
            this.$emit("carlos-browser-tabs-page", { type: "close", id: tab.id });
          }}>×</button>
        </div>
        <div class="tab-card-body">${tab.url.length > 0 ? hostForTab(tab.url) : t("browser.newTab")}</div>
      </div>
    `;
  }

  render() {
    const normal = this.tabs.filter((tab) => tab.private !== true);
    const privateTabs = this.tabs.filter((tab) => tab.private === true);
    return html`
      <div class=${"tabs-page" + (this.view === "private" ? " private" : "")} ?hidden=${!this.open}>
        <lc-segmented class="pivots" block aria-label=${t("browser.toolbar.tabs")} .options=${[{ value: "tabs", label: t("browser.toolbar.tabs") }, { value: "private", label: t("browser.private.title") }, { value: "downloads", label: t("browser.downloads.title") }]} value=${this.view}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => this.$emit("carlos-browser-tabs-page", { type: "view", view: /** @type {"tabs" | "private" | "downloads"} */ (event.detail.value) })}></lc-segmented>
        <div class="tab-cards tabs-cards" ?hidden=${this.view !== "tabs"}>${normal.map((tab) => key(tab.id, this._card(tab)))}</div>
        <div class="private-pane" ?hidden=${this.view !== "private"}>
          <div class="private-head">
            <div class="private-title">${t("browser.private.empty")}</div>
            <p class="private-body">${t("browser.private.body")}</p>
          </div>
          <div class="tab-cards private-cards">${privateTabs.map((tab) => key(tab.id, this._card(tab)))}</div>
        </div>
        <div class="downloads-list" ?hidden=${this.view !== "downloads"}>
          ${this.downloads.length === 0
            ? html`<lc-empty-state description=${t("browser.downloads.emptyShort")}></lc-empty-state>`
            : this.downloads.map((item) => key(item.id, html`<carlos-browser-download-row .item=${item}></carlos-browser-download-row>`))}
        </div>
        <button type="button" class="tabs-library" ?hidden=${this.view !== "tabs"} @click=${() => this.$emit("carlos-browser-tabs-page", { type: "library" })}><lc-icon name="os-clock"></lc-icon>${t("browserLibrary.pivots.history")}</button>
        <button type="button" class="tabs-new" ?hidden=${this.view !== "tabs"} @click=${() => this.$emit("carlos-browser-tabs-page", { type: "new" })}><lc-icon name="os-plus"></lc-icon>${t("browser.newTab")}</button>
        <button type="button" class="tabs-new-private" ?hidden=${this.view !== "private"} @click=${() => this.$emit("carlos-browser-tabs-page", { type: "new-private" })}><lc-icon name="os-shield"></lc-icon>${t("browser.private.newTab")}</button>
      </div>
    `;
  }
}

View.register("carlos-browser-tabs-page", BrowserTabsPage);
