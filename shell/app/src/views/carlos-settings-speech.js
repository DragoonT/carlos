/**
 * @file Settings › Speech: the engine transcription runs on, and the model it reads, downloaded from
 * Hugging Face or removed. The transcription itself stays on the phone.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import speech from "../controllers/speech-model.js";
import { formatBytes } from "../lib/browser.js";
import { button, group, item, valueText } from "./carlos-settings-parts.js";

/** @typedef {ReturnType<typeof html>} Template */

class SettingsSpeech extends View {
  connected() {
    void speech.refresh();
    return null;
  }

  /** @returns {string} */
  engineLine() {
    const state = speech.state.value;
    if (state === null) return t("settings.speech.engineChecking");
    if (!state.binary) return t("settings.speech.engineMissing");
    return state.engine === "whisper" ? t("settings.speech.engineWhisper") : t("settings.speech.engineParakeet");
  }

  /** @returns {Template} */
  modelRow() {
    const state = speech.state.value;
    if (state === null) return html``;
    const size = formatBytes(state.model.size);
    if (state.downloading !== null) {
      const pct = state.downloading.pct;
      return item(
        t("settings.speech.model"),
        t("settings.speech.modelCaption", { size }),
        html`<div class="settings-speech-download">
          <div class="settings-speech-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${String(pct)}><i style=${"width:" + String(pct) + "%"}></i></div>
          <div class="settings-speech-actions">
            ${valueText(String(pct) + "%")}
            ${button(t("settings.speech.cancel"), () => void speech.cancel())}
          </div>
        </div>`,
      );
    }
    if (state.model.present) {
      return item(
        t("settings.speech.model"),
        t("settings.speech.modelReady", { size }),
        button(t("settings.speech.remove"), () => void speech.remove()),
      );
    }
    return item(
      t("settings.speech.model"),
      t("settings.speech.modelMissing", { size }),
      button(t("settings.speech.download"), () => void speech.download(), { primary: true }),
    );
  }

  render() {
    const error = speech.error.value;
    return html`
      <p class="settings-note settings-speech-intro">${t("settings.speech.intro")}</p>
      ${group("", [
        item(t("settings.speech.engine"), this.engineLine(), nothing),
        speech.state.value === null ? nothing : this.modelRow(),
      ])}
      ${error.length > 0 ? html`<p class="settings-error">${error}</p>` : nothing}
      <p class="settings-note settings-speech-note">${t("settings.speech.note")}</p>
    `;
  }
}

View.register("carlos-settings-speech", SettingsSpeech);
