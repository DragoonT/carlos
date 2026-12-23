import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import person from "../controllers/person.js";
import profile from "../controllers/profile.js";
import { actionItem, button, checkIcon, endBox, group, item } from "./carlos-settings-parts.js";

class SettingsYou extends View {
  connected() {
    profile.open();
    return null;
  }

  nameField() {
    return html`<div class="settings-item">
      <lc-input type="text" class="security-input" autocomplete="off" spellcheck="false" maxlength="60"
        placeholder=${t("onboarding.you.namePlaceholder")} aria-label=${t("onboarding.you.namePlaceholder")} .value=${profile.name.value}
        @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { profile.name.value = event.detail.value; }}
        @keydown=${(/** @type {KeyboardEvent} */ event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          void profile.saveName();
        }}></lc-input>
    </div>`;
  }

  photoGrid() {
    const photos = profile.photos.value;
    if (photos === null) return nothing;
    if (profile.loading.value) return html`<p class="settings-note">${t("settings.display.checking")}</p>`;
    if (photos.length === 0) return html`<p class="settings-note">${t("onboarding.photo.none")}</p>`;
    return html`<div class="settings-you-photos">
      ${photos.map((thumb) => key(thumb.name, html`
        <button type="button" class="settings-you-photo" aria-label=${t("onboarding.photo.label", { name: thumb.name })}
          ?disabled=${profile.busy.value} @click=${() => void profile.setPicture(thumb.data)}>
          <img src=${thumb.data} alt="">
        </button>`))}
    </div>`;
  }

  render() {
    const picture = person.picture.value;
    const choosing = profile.photos.value !== null;
    return html`
      ${profile.error.value.length > 0 ? html`<p class="settings-error">${profile.error.value}</p>` : nothing}
      ${group(t("settings.you.name"), [
        this.nameField(),
        item(t("settings.you.shown"), t("settings.you.shownCaption"),
          endBox(button(t("settings.you.save"), () => void profile.saveName(), { primary: true, disabled: profile.busy.value || !profile.changed() }))),
      ])}
      ${group(t("settings.you.picture"), [
        actionItem(t("onboarding.you.useBackground"), "", picture === null ? endBox(checkIcon()) : nothing, () => void profile.setPicture(null), profile.busy.value),
        actionItem(t("onboarding.you.choosePhoto"), "", picture !== null ? endBox(html`<img class="settings-you-picture" src=${picture} alt="">`) : nothing,
          () => { if (choosing) profile.closePhotos(); else void profile.openPhotos(); }, profile.busy.value),
      ])}
      ${this.photoGrid()}
    `;
  }
}

View.register("carlos-settings-you", SettingsYou);
