/**
 * @file The Add sheet (design/homes, HomeAdd): the live tiles, then the apps not on a page, with
 * a search field over both. Each live tile is on Start or has a + button; each app has a + button.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import homeAdd from "../controllers/home-add.js";

/** @import { AddAppRow, AddLiveRow } from "../lib/home-add.js" */

/** @param {AddLiveRow} row */
const liveRow = (row) => html`<lc-list-row static class="home-add-row" data-row-id=${row.id} label=${row.name} hint=${row.hint}>
  <span slot="leading" class="home-add-glyph" aria-hidden="true"><lc-icon name=${row.glyph} size="20"></lc-icon></span>
  ${row.here
    ? html`<span slot="trailing" class="home-add-here">${t("home.add.here")}</span>`
    : html`<button slot="trailing" type="button" class="home-add-add" data-add-id=${row.id}
        aria-label=${t("home.add.add", { name: row.name })} @click=${() => void homeAdd.add(row.id)}>
        <lc-icon name="os-plus" size="18"></lc-icon>
      </button>`}
</lc-list-row>`;

/** @param {AddAppRow} row */
const appRow = (row) => html`<lc-list-row static class="home-add-row" data-row-id=${row.id} label=${row.name}>
  ${row.record !== undefined
    ? html`<carlos-app-mark slot="leading" class="home-add-mark" .app=${row.record}></carlos-app-mark>`
    : html`<span slot="leading" class="home-add-folder" aria-hidden="true"><lc-icon name="os-folder" size="20"></lc-icon></span>`}
  <button slot="trailing" type="button" class="home-add-add" data-add-id=${row.id}
    aria-label=${t("home.add.add", { name: row.name })} @click=${() => void homeAdd.add(row.id)}>
    <lc-icon name="os-plus" size="18"></lc-icon>
  </button>
</lc-list-row>`;

class HomeAddView extends View {
  render() {
    if (!homeAdd.open.value) return nothing;
    const { live, apps } = homeAdd.rows.value;
    const error = homeAdd.error.value;
    return html`<carlos-sheet class="home-add-sheet" ?open=${true} ?grip=${true} title=${t("home.add.title")}
      @close=${() => homeAdd.close()}>
      <lc-input class="home-add-find" type="search" autocomplete="off" spellcheck="false"
        placeholder=${t("home.add.find")} aria-label=${t("home.add.find")} .value=${homeAdd.query.value}
        @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => homeAdd.setQuery(event.detail.value)}></lc-input>
      ${error.length === 0 ? nothing : html`<div class="home-add-error" role="alert">${error}</div>`}
      <div class="home-add-list">
        ${live.length === 0 ? nothing : html`<h2 class="home-add-heading">${t("home.add.live")}</h2>${live.map((row) => key(row.id, liveRow(row)))}`}
        ${apps.length === 0 ? nothing : html`<h2 class="home-add-heading">${t("home.add.apps")}</h2>${apps.map((row) => key(row.id, appRow(row)))}`}
        ${live.length === 0 && apps.length === 0 ? html`<p class="home-add-empty">${t("home.add.nothing")}</p>` : nothing}
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-home-add", HomeAddView);
