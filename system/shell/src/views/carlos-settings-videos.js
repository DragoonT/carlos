/**
 * @file Settings › Videos: the two choices for how carlOS converts the videos this browser cannot
 * play, when one is opened and in the background while charging, and where the copies are kept.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import preferences from "../controllers/preferences.js";
import settings from "../controllers/settings.js";
import { convertsAhead, convertsOnOpen } from "../lib/settings.js";
import { endBox, group, item, toggle } from "./carlos-settings-parts.js";

class SettingsVideos extends View {
  render() {
    const saved = preferences.saved.value;
    const onOpen = convertsOnOpen(saved);
    const ahead = convertsAhead(saved);
    const onOpenLabel = t("settings.videos.convertOnOpen");
    const aheadLabel = t("settings.videos.convertAhead");
    return html`
      ${group("", [
        item(
          onOpenLabel,
          t("settings.videos.convertOnOpenCaption"),
          endBox(toggle(onOpen, onOpenLabel, false, () => void settings.setConvertOnOpen(!onOpen))),
        ),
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
