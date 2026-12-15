import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import { apiLevels } from "../lib/api-levels.js";
import { group, item, valueText } from "./carlos-settings-parts.js";

class SettingsApi extends View {
  render() {
    const data = apiLevels(apps.installed.value);
    return html`
      ${group(null, [
        item(
          t("settings.api.serves", { level: data.level }),
          t("settings.api.servesCaption", { floor: data.floor, level: data.level }),
        ),
      ])}
      ${group(t("settings.api.levelsGroup"), data.levels.map((entry) => item(
        t("settings.api.level", { level: entry.level }),
        entry.summary,
        valueText(entry.released === null ? t("settings.api.notReleased") : t("settings.api.since", { version: entry.released })),
      )))}
      ${group(t("settings.api.appsGroup"), data.apps.length === 0
        ? [item(t("settings.api.noApps"), "")]
        : data.apps.map((entry) => item(
            entry.name,
            entry.runs ? "" : t("settings.api.newer"),
            valueText(t("settings.api.level", { level: entry.level })),
          )))}
      <p class="settings-note">${t("settings.api.note")} ${t("settings.api.docs")}</p>
    `;
  }
}

View.register("carlos-settings-api", SettingsApi);
