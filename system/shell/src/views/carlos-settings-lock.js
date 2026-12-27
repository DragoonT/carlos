/**
 * @file Settings' Lock screen page: the typeface lock screens and homes draw with, the chosen lock
 * screen's own settings (its record's `options`), and what the lock may show. Which lock screen, and its colours, are Settings › Look's (the layout and the theme).
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import lockLook from "../controllers/lock-look.js";
import pin from "../controllers/pin.js";
import { FONTS, fontOf } from "../lib/appearance.js";
import { isSwitch } from "../lib/look-options.js";
import { button, endBox, group, item, toggle } from "./carlos-settings-parts.js";

/** @import { LookOption } from "../../../backend/contract.ts" */
/** @import { Template } from "./carlos-settings-parts.js" */

class SettingsLock extends View {
  connected() {
    void pin.refresh();
    return null;
  }

  /** The PIN row: set one when the lock is a swipe, else change or remove it. @returns {Template} */
  pinRow() {
    const required = pin.required.value;
    return item(t("settings.lock.pin"), required
      ? t("settings.lock.pinCaptionSet")
      : t("settings.lock.pinCaptionNone"),
    endBox(required
      ? html`${button(t("settings.lock.changePin"), () => pin.open("change"))} ${button(t("settings.lock.removePin"), () => pin.open("remove"))}`
      : button(t("settings.lock.setPin"), () => pin.open("set"))));
  }

  /** @param {string} title @param {ReadonlyArray<unknown>} nodes @returns {Template} */
  section(title, nodes) {
    return html`
      <div class="look-section">
        <div class="settings-eyebrow">${title}</div>
        ${nodes}
      </div>
    `;
  }

  /** @param {{ id: string, name: string, family: string }} font @param {string} chosen @returns {Template} */
  fontButton(font, chosen) {
    const on = font.id === chosen;
    return html`
      <button type="button" class=${"lock-font" + (on ? " on" : "")} aria-label=${font.name} aria-pressed=${on ? "true" : "false"}
        style=${"font-family: \"" + font.family + "\", sans-serif"}
        @click=${() => void lockLook.setFont(font.id)}>
        <span class="lock-font-aa">Aa</span>
        <span class="lock-font-name">${font.name}</span>
      </button>
    `;
  }

  /**
   * @param {string} label
   * @param {string} choice
   * @param {ReadonlyArray<readonly [string, string]>} options
   * @param {(value: string) => void} pick
   * @returns {Template}
   */
  choice(label, choice, options, pick) {
    return html`
      <lc-segmented class="lock-seg" label=${label} .options=${options.map(([value, name]) => ({ value, label: name }))} value=${choice}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => pick(String(event.detail.value))}></lc-segmented>
    `;
  }

  /** @param {string} lock @param {LookOption} option @returns {Template} */
  option(lock, option) {
    const chosen = lockLook.options.value[option.id] ?? option.default;
    const pick = (/** @type {string} */ id) => void lockLook.setOption(lock, option.id, id);
    return item(option.name, "", endBox(isSwitch(option)
      ? toggle(chosen === "on", option.name, false, () => pick(chosen === "on" ? "off" : "on"))
      : this.choice(option.name, chosen, option.choices.map((entry) => /** @type {const} */ ([entry.id, entry.name])), pick)));
  }

  /** The chosen lock screen's own settings, under its name. */
  lookOptions() {
    const look = lockLook.look.value;
    const options = look?.lock?.options ?? [];
    return look === null || options.length === 0 ? nothing : group(look.name, options.map((entry) => this.option(look.id, entry)));
  }

  render() {
    const currentFont = fontOf(lockLook.font.value);
    const privacy = lockLook.privacy.value;
    const rows = [
      item(t("settings.lock.messages"), t("settings.lock.messagesCaption"), endBox(this.choice(t("settings.lock.messages"), privacy.messages,
        [["names", t("settings.lock.names")], ["count", t("settings.lock.howMany")]], (value) => void lockLook.setPrivacy({ messages: value === "names" ? "names" : "count" })))),
      item(t("settings.lock.nextTask"), t("settings.lock.nextTaskCaption"), endBox(this.choice(t("settings.lock.nextTask"), privacy.task,
        [["title", t("settings.lock.title")], ["count", t("settings.lock.howMany")]], (value) => void lockLook.setPrivacy({ task: value === "count" ? "count" : "title" })))),
      item(t("settings.lock.weather"), t("settings.lock.weatherCaption"), endBox(toggle(privacy.weather, t("settings.lock.weather"), false, () => void lockLook.setPrivacy({ weather: !privacy.weather })))),
      item(t("settings.lock.playing"), t("settings.lock.playingCaption"), endBox(toggle(privacy.music, t("settings.lock.playing"), false, () => void lockLook.setPrivacy({ music: !privacy.music })))),
      item(t("settings.lock.live"), t("settings.lock.liveCaption"), endBox(toggle(privacy.live, t("settings.lock.live"), false, () => void lockLook.setPrivacy({ live: !privacy.live })))),
    ];
    return html`
      ${group(t("settings.lock.securityGroup"), [this.pinRow()])}
      ${this.lookOptions()}
      ${this.section(t("settings.lock.typefaceGroup"), [
        html`
          <div class="lock-fonts">
            ${FONTS.map((font) => key(font.id, this.fontButton(font, currentFont)))}
          </div>
        `,
      ])}
      ${group(t("settings.lock.onLockGroup"), rows)}
      <carlos-settings-pin></carlos-settings-pin>
    `;
  }
}

View.register("carlos-settings-lock", SettingsLock);
