import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { colourFor, letterFor } from "../lib/browser.js";
import { markOf } from "../lib/mark.js";

/** @import { Installed } from "../../../backend/contract.ts" */
/** @import { BookmarkRow } from "../models/bookmark.js" */

/**
 * A new tab's page: the search field, the person's bookmarked sites, the next two pages to read
 * later, or the installed apps' tiles until there are bookmarks.
 * @typedef {{ type: "open", value: string }} NewTabEvent
 */
class BrowserNewTab extends View.props({
  apps: /** @type {import("@lightstart/light/types").TypeDefinition<Installed[]>} */ (T.array({ defaultValue: [] })),
  bookmarks: /** @type {import("@lightstart/light/types").TypeDefinition<BookmarkRow[]>} */ (T.array({ defaultValue: [] })),
  readLater: /** @type {import("@lightstart/light/types").TypeDefinition<BookmarkRow[]>} */ (T.array({ defaultValue: [] })),
  empty: T.boolean({ defaultValue: true }),
}) {
  /** @param {Installed} record */
  _tile(record) {
    const mark = markOf(record);
    const text = mark.image.length === 0 && mark.glyph.length === 0;
    return html`
      <button type="button" class="nt-tile" style=${"--carlos-tile:" + mark.color} title=${record.entry} @click=${() => this.$emit("carlos-browser-newtab", { type: "open", value: record.entry })}>
        <span class="glyph" style=${text ? "font:600 30px 'Noto Sans', sans-serif;color:" + (mark.ink ? "#15171c" : "#fff") : ""}>
          <carlos-app-mark bare .app=${record}></carlos-app-mark>
        </span>
        <span class="name">${record.name}</span>
      </button>
    `;
  }

  /** @param {BookmarkRow} row */
  _site(row) {
    const color = colourFor(row.url);
    const letter = letterFor(row.url);
    return html`
      <button type="button" class="nt-site" title=${row.title || row.host} @click=${() => this.$emit("carlos-browser-newtab", { type: "open", value: row.url })}>
        <span class="nt-mark" style=${"background:" + color + ";color:#fff"}>${letter}</span>
        <span class="nt-site-name">${row.title || row.host || row.url}</span>
      </button>
    `;
  }

  /** @param {BookmarkRow} row */
  _readLater(row) {
    const color = colourFor(row.url);
    const letter = letterFor(row.url);
    return html`
      <button type="button" class="nt-lrow" @click=${() => this.$emit("carlos-browser-newtab", { type: "open", value: row.url })}>
        <span class="nt-fav" style=${"background:" + color + ";color:#fff"}>${letter}</span>
        <span class="nt-lrow-text">
          <span class="nm">${row.title || row.host || row.url}</span>
          <span class="sub">${row.host}</span>
        </span>
      </button>
    `;
  }

  render() {
    const bookmarks = this.bookmarks;
    const readLater = this.readLater.slice(0, 2);
    return html`
      <div class="newtab" ?hidden=${!this.empty}>
        <div class="nt-search">
          <lc-icon name="os-search"></lc-icon>
          <input type="text" spellcheck="false" autocomplete="off" placeholder=${t("browser.address.placeholder")} aria-label=${t("browser.address.placeholder")}
            @keydown=${(/** @type {KeyboardEvent} */ event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              const input = /** @type {HTMLInputElement} */ (event.target);
              const value = input.value;
              input.value = "";
              this.$emit("carlos-browser-newtab", { type: "open", value });
            }} />
        </div>
        ${bookmarks.length > 0
          ? html`
              <div class="nt-eyebrow">${t("browserLibrary.start.yourSites")}</div>
              <div class="nt-sites">${bookmarks.map((row) => this._site(row))}</div>
            `
          : html`<div class="nt-tiles">${this.apps.map((record) => this._tile(record))}</div>`}
        ${readLater.length > 0
          ? html`
              <div class="nt-eyebrow">${t("browserLibrary.start.readLater")}</div>
              <div class="nt-read">${readLater.map((row) => this._readLater(row))}</div>
            `
          : nothing}
      </div>
    `;
  }
}

View.register("carlos-browser-newtab", BrowserNewTab);
