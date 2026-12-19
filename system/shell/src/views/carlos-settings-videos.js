/**
 * @file Settings › Videos: converting the videos this browser cannot play in the background while
 * charging, and where the copies are kept.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import preferences from "../controllers/preferences.js";
import settings from "../controllers/settings.js";
import { convertsAhead } from "../lib/settings.js";
import { endBox, group, item, toggle } from "./carlos-settings-parts.js";

class SettingsVideos extends View {
  render() {
    const saved = preferences.saved.value;
    const ahead = convertsAhead(saved);
    const aheadLabel = t("settings.videos.convertAhead");
    return html`
      ${group("", [
        item(
          aheadLabel,
          t("settings.videos.convertAheadCaption"),
          endBox(toggle(ahead, aheadLabel, false, () => void settings.setConvertAhead(!ahead))),
        ),
      ])}
      <p class="settings-note settings-videos-note">${t("settings.videos.note")}</p>
    `;
  }
}

View.register("carlos-settings-videos", SettingsVideos);
