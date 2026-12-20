/**
 * @file The city search Settings' Weather and Location pages share: a field that rests between
 * queries, its busy and error lines, and the places Open-Meteo finds. The parent keeps the state
 * (`controllers/place-search.js`) and answers `place-search-query` and `place-search-pick`.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { actionItem, group } from "./carlos-settings-parts.js";

/** @typedef {{ id: string, name: string, latitude: number, longitude: number, label: string }} FoundPlace */

const PlaceSearchProps = View.props({
  query: T.string({ defaultValue: "" }),
  results: /** @type {import("@lightstart/light/types").TypeDefinition<FoundPlace[]>} */ (T.array({ defaultValue: [] })),
  searching: T.boolean({ defaultValue: false }),
  error: T.string({ defaultValue: "" }),
});

class PlaceSearchView extends PlaceSearchProps {
  render() {
    const results = this.results;
    return html`
      <div class="settings-weather-search">
        <lc-input class="settings-weather-input" type="text" autocomplete="off" spellcheck="false"
          placeholder=${t("settings.weather.searchPlaceholder")} aria-label=${t("settings.weather.searchPlaceholder")}
          .value=${this.query}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => this.$emit("place-search-query", String(event.detail.value ?? ""))}></lc-input>
      </div>
      ${this.searching
        ? html`<p class="settings-note">${t("settings.weather.searching")}</p>`
        : this.error.length > 0
          ? html`<p class="settings-error">${t("settings.weather.searchFailed")}</p>`
          : results.length === 0
            ? (this.query.trim().length >= 2 ? html`<p class="settings-note">${t("settings.weather.noResults")}</p>` : nothing)
            : group(t("settings.weather.resultsGroup"), results.map((entry) => key(entry.id,
              actionItem(entry.label, "", null, () => this.$emit("place-search-pick", entry)))))}
    `;
  }
}

View.register("carlos-place-search", PlaceSearchView);
