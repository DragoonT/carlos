import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { signal } from "@lightstart/light/signals";
import browser from "../controllers/browser.js";
import clock from "../controllers/clock.js";
import library from "../controllers/library.js";
import { colourFor, hostOf, letterFor } from "../lib/browser.js";
import { groupByDay } from "../lib/library.js";

/** @import { BookmarkRow } from "../models/bookmark.js" */
/** @import { VisitRow } from "../models/visit.js" */
/** @typedef {"history" | "bookmarks" | "readLater"} LibraryView */
/** @typedef {VisitRow | BookmarkRow} LibraryRow */

/** @param {number} at @returns {string} */
const timeOf = (at) => {
  const date = new Date(at);
  return String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
};

class BrowserLibrary extends View {
  query = signal("");
  clearing = signal(false);

  /** @param {number} sinceMs */
  _clear(sinceMs) {
    void library.clearHistory(sinceMs);
    this.clearing.value = false;
  }

  _clearToday() {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    this._clear(date.getTime());
  }

  /** @param {LibraryRow} row @param {LibraryView} view */
  _open(row, view) {
    if (view === "readLater") void library.markRead(row.id);
    if (browser.activeTab() === null) browser.openTab(row.url);
    else browser.navigate(row.url);
    browser.closeLibrary();
  }

  /**
   * @param {import("../lib/library.js").DayGroup} group
   * @returns {string}
   */
  _dayLabel(group) {
    if (group.kind === "today") return t("browserLibrary.today");
    if (group.kind === "yesterday") return t("browserLibrary.yesterday");
    return new Date(group.at).toLocaleDateString(undefined, { day: "numeric", month: "long" });
  }

  /** @param {LibraryRow} row @param {LibraryView} view */
  _row(row, view) {
    const host = row.host.length > 0 ? row.host : hostOf(row.url).replace(/^www\./, "");
    const address = row.url.length > 0 ? row.url : "https://" + host;
    const color = colourFor(address);
    const letter = letterFor(address);
    const title = row.title.length > 0 ? row.title : host;
    return html`
      <div class="lib-row" role="button" tabindex="0" aria-label=${t("browserLibrary.open", { title })}
        @click=${() => this._open(row, view)}
        @keydown=${(/** @type {KeyboardEvent} */ event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          this._open(row, view);
        }}>
        <span class="lib-fav" style=${"background:" + color + ";color:#fff"}>${letter}</span>
        <span class="lib-grow">
          <span class="lib-title">${title}</span>
          <span class="lib-sub">${host}</span>
        </span>
        <span class="lib-time">${timeOf(row.at)}</span>
        <button type="button" class="lib-remove" aria-label=${t("browserLibrary.remove")} @click=${(/** @type {MouseEvent} */ event) => {
          event.stopPropagation();
          void library.remove(row.id);
        }}><lc-icon name="os-x"></lc-icon></button>
      </div>
    `;
  }

  /** @param {LibraryView} view */
  _searchPlaceholder(view) {
    if (view === "bookmarks") return t("browserLibrary.search.bookmarks");
    if (view === "readLater") return t("browserLibrary.search.readLater");
    return t("browserLibrary.search.history");
  }

  render() {
    const view = browser.libraryView.value;
    const query = this.query.value;
    const found = library.search(query);
    const rows = view === "history" ? found.visits : view === "bookmarks" ? found.bookmarks : found.readLater;
    const now = clock.now.value.getTime();
    const options = [
      { value: "history", label: t("browserLibrary.pivots.history") },
      { value: "bookmarks", label: t("browserLibrary.pivots.bookmarks") },
      { value: "readLater", label: t("browserLibrary.pivots.readLater") },
    ];
    return html`
      <div class="library-page">
        <lc-segmented class="pivots" block aria-label=${t("browserLibrary.title")} .options=${options} value=${view}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => {
            browser.libraryView.value = /** @type {LibraryView} */ (event.detail.value);
          }}></lc-segmented>
        <div class="lib-search">
          <lc-icon name="os-search"></lc-icon>
          <input type="text" spellcheck="false" autocomplete="off" aria-label=${t("browserLibrary.search.aria")}
            placeholder=${this._searchPlaceholder(view)} .value=${query}
            @input=${(/** @type {Event} */ event) => {
              this.query.value = /** @type {HTMLInputElement} */ (event.target).value;
            }} />
        </div>
        <div class="lib-list">
          ${rows.length === 0
            ? html`<lc-empty-state description=${query.trim().length > 0 ? t("browserLibrary.empty.search") : t("browserLibrary.empty." + view)}></lc-empty-state>`
            : view === "history"
              ? groupByDay(/** @type {VisitRow[]} */ (rows), now).map((group) => html`
                  <div class="lib-day">
                    <div class="lib-day-head">${this._dayLabel(group)}</div>
                    ${group.rows.map((row) => key(row.id, this._row(/** @type {VisitRow} */ (row), view)))}
                  </div>
                `)
              : rows.map((row) => key(row.id, this._row(/** @type {BookmarkRow} */ (row), view)))}
        </div>
        ${view === "history"
          ? html`
              <div class="lib-clear">
                ${this.clearing.value
                  ? html`
                      <div class="lib-clear-hint">${t("browserLibrary.clear.hint")}</div>
                      <div class="lib-clear-actions">
                        <button type="button" class="lib-clear-choice" @click=${() => this._clear(Date.now() - 60 * 60 * 1000)}>${t("browserLibrary.clear.hour")}</button>
                        <button type="button" class="lib-clear-choice" @click=${() => this._clearToday()}>${t("browserLibrary.clear.today")}</button>
                        <button type="button" class="lib-clear-choice lib-clear-all" @click=${() => this._clear(0)}>${t("browserLibrary.clear.all")}</button>
                        <button type="button" class="lib-clear-choice lib-clear-cancel" @click=${() => {
                          this.clearing.value = false;
                        }}>${t("browserLibrary.clear.cancel")}</button>
                      </div>
                    `
                  : html`<button type="button" class="lib-clear-btn" @click=${() => {
                      this.clearing.value = true;
                    }}>${t("browserLibrary.clear.label")}</button>`}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

View.register("carlos-browser-library", BrowserLibrary);
