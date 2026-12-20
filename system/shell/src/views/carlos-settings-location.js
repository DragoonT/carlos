/**
 * @file Settings › Location: the system switch, where position comes from (the GPS or a place
 * searched through Open-Meteo), what is using location now, the location uses in the last 24
 * hours, and the installed apps and Browser sites allowed to use it. Every row for an allowed app
 * or site opens the permissions the shell already offers for it (`docs/permissions.md`).
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import browser from "../controllers/browser.js";
import locationSwitch from "../controllers/location.js";
import permissions from "../controllers/permissions.js";
import placeSearch from "../controllers/place-search.js";
import preferences from "../controllers/preferences.js";
import store from "../controllers/store.js";
import { relativeTime } from "../lib/settings.js";
import { actionItem, button, choices, endBox, group, item, toggle } from "./carlos-settings-parts.js";

/** @import { Installed } from "../../../backend/contract.ts" */
/** @import { FoundPlace } from "../lib/weather.js" */
/** @import { Template } from "./carlos-settings-parts.js" */

/** @typedef {{ granted: string[], refused: string[] }} Kept */
/** @typedef {{ [origin: string]: Kept }} SitePermissions */

class SettingsLocation extends View {
  /** @param {Installed} record */
  _appRow(record) {
    return key(record.id, actionItem(record.name, t("settings.location.allowedApp"),
      endBox(html`<lc-icon name="os-right"></lc-icon>`), () => store.openPermissions(record.id)));
  }

  /** @param {string} origin */
  _siteRow(origin) {
    return key("site:" + origin, actionItem(origin, t("settings.location.allowedSite"),
      endBox(html`<lc-icon name="os-right"></lc-icon>`), () => browser.openSitePermissionsFor(origin)));
  }

  /** @returns {Template} */
  _using() {
    const using = permissions.inUse.value.filter((entry) => entry.permission === "location");
    return group(t("settings.location.usingNow"), using.length === 0
      ? [item(t("settings.location.noneUsing"), "")]
      : using.map((entry) => key(entry.key + "\u0000" + entry.permission, item(entry.who, t("settings.location.using")))));
  }

  /** @returns {Template} */
  _recent() {
    const recent = permissions.recent.value.filter((entry) => entry.permission === "location");
    return group(t("settings.location.recent"), recent.length === 0
      ? [item(t("settings.location.noneRecent"), "")]
      : recent.map((entry) => key(entry.key + "\u0000" + entry.permission + "\u0000" + String(entry.at),
        item(entry.who, t("settings.location.used", { when: relativeTime(entry.at) })))));
  }

  /** @returns {Template} */
  _allowed() {
    const allowedApps = apps.installed.value.filter((record) => record.granted.includes("location"));
    const all = /** @type {SitePermissions} */ (preferences.saved.value?.sitePermissions ?? {});
    const allowedSites = Object.keys(all)
      .filter((origin) => all[origin].granted.includes("location"))
      .sort();
    if (allowedApps.length === 0 && allowedSites.length === 0)
      return group(t("settings.location.allowed"), [item(t("settings.location.noneAllowed"), "")]);
    return group(t("settings.location.allowed"), [
      ...allowedApps.map((record) => this._appRow(record)),
      ...allowedSites.map((origin) => this._siteRow(origin)),
    ]);
  }

  /** Save a picked place; on a machine without GPS this also picks the "place" source. @param {FoundPlace} found */
  async _pickPlace(found) {
    if (locationSwitch.source.value !== "place") await locationSwitch.setSource("place");
    await locationSwitch.setPlace({ name: found.name, latitude: found.latitude, longitude: found.longitude });
    placeSearch.clear();
  }

  /** @param {string} value */
  _pickSource(value) {
    void locationSwitch.setSource(value === "place" ? "place" : "gps");
  }

  /** The "Where you are" choice and the place search when a place is chosen. */
  _where() {
    const gpsAvailable = locationSwitch.gpsAvailable.value;
    const source = locationSwitch.source.value;
    const selected = gpsAvailable && source !== "place" ? "gps" : "place";
    const options = gpsAvailable
      ? [
        { value: "gps", label: t("settings.location.sourceGps") },
        { value: "place", label: t("settings.location.sourcePlace") },
      ]
      : [{ value: "place", label: t("settings.location.sourcePlace") }];
    const place = locationSwitch.place.value;
    const noGps = gpsAvailable ? "" : html`<p class="settings-note">${t("settings.location.noGps")}</p>`;
    const chosen = place === null ? "" : group(t("settings.location.placeGroup"), [
      item(place.name, t("settings.location.chosenPlace"),
        endBox(button(t("settings.location.change"), () => void locationSwitch.setPlace(null)))),
    ]);
    const search = selected !== "place" ? "" : html`
      ${chosen}
      ${group(t("settings.location.placeSearchGroup"), [
        html`<p class="settings-note">${t("settings.location.searchNote")}</p>`,
        html`<carlos-place-search .query=${placeSearch.query.value} .results=${placeSearch.results.value} .searching=${placeSearch.searching.value} .error=${placeSearch.searchError.value}
          @place-search-query=${(/** @type {CustomEvent<string>} */ event) => placeSearch.setQuery(event.detail)}
          @place-search-pick=${(/** @type {CustomEvent<FoundPlace>} */ event) => void this._pickPlace(event.detail)}></carlos-place-search>`,
      ])}
    `;
    return html`
      <div class="settings-location-where">${choices(t("settings.location.where"), options, selected, (value) => this._pickSource(value))}</div>
      ${noGps}
      ${search}
    `;
  }

  render() {
    const on = locationSwitch.on.value;
    return html`
      ${group(null, [
        item(
          t("settings.location.switch"),
          t("settings.location.switchCaption"),
          toggle(on, t("settings.location.switch"), false, () => void locationSwitch.setOn(!on)),
        ),
      ])}
      ${this._where()}
      ${this._using()}
      ${this._recent()}
      ${this._allowed()}
    `;
  }
}

View.register("carlos-settings-location", SettingsLocation);
