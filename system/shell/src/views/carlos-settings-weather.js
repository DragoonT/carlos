/**
 * @file Settings' Weather page: off, a city found through Open-Meteo's geocoding, or the phone's
 * own position. Its city search is the shared place-search view and controller.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import preferences from "../controllers/preferences.js";
import weather from "../controllers/weather.js";
import { choices, group, item } from "./carlos-settings-parts.js";

class SettingsWeather extends View {
  /** The chosen mode and place, with its defaults. */
  place() {
    const saved = preferences.saved.value?.weather;
    const mode = saved?.mode === "city" ? "city" : saved?.mode === "off" ? "off" : "here";
    return {
      mode,
      name: typeof saved?.name === "string" ? saved.name : "",
      latitude: typeof saved?.latitude === "number" ? saved.latitude : 0,
      longitude: typeof saved?.longitude === "number" ? saved.longitude : 0,
    };
  }

  /** @param {string} value */
  pickMode(value) {
    if (value === "off") void weather.turnOff();
    else if (value === "here") void weather.useHere();
    else void weather.chooseCity();
  }

  /** The city search: the field, its rest, and the places it finds. */
  citySection() {
    const place = this.place();
    const kept = place.mode === "city" && place.name.length > 0
      ? item(t("settings.weather.cityGroup"), t("settings.weather.chosen", { name: place.name }), null)
      : nothing;
    return html`
      ${group(t("settings.weather.cityGroup"), [
        html`<carlos-place-search .query=${weather.query.value} .results=${weather.results.value} .searching=${weather.searching.value} .error=${weather.searchError.value}
          @place-search-query=${(/** @type {CustomEvent<string>} */ event) => weather.setQuery(event.detail)}
          @place-search-pick=${(/** @type {CustomEvent<import("../lib/weather.js").FoundPlace>} */ event) => void weather.pickCity(event.detail)}></carlos-place-search>`,
        kept,
      ])}
    `;
  }

  render() {
    const place = this.place();
    const mode = choices(t("settings.weather.mode"), [
      { value: "off", label: t("settings.weather.off") },
      { value: "city", label: t("settings.weather.city") },
      { value: "here", label: t("settings.weather.here") },
    ], place.mode, (value) => this.pickMode(value));
    const here = place.mode === "here"
      ? html`<p class="settings-note">${t("settings.weather.hereNote")}</p>`
      : nothing;
    const off = place.mode === "off"
      ? html`<p class="settings-note">${t("settings.weather.offNote")}</p>`
      : nothing;
    const denied = weather.locationAllowed.value
      ? nothing
      : html`<p class="settings-error">${t("settings.weather.locationNotAllowed")}</p><p class="settings-note">${t("settings.weather.locationNotAllowedNote")}</p>`;
    const hint = weather.needsPlace.value
      ? html`<p class="settings-note settings-weather-set-place">${t("settings.weather.setPlace")}</p>`
      : nothing;
    return html`
      <div class="settings-weather-mode">${mode}</div>
      ${hint}
      ${off}
      ${denied}
      ${place.mode === "city" ? this.citySection() : nothing}
      ${here}
    `;
  }
}

View.register("carlos-settings-weather", SettingsWeather);
