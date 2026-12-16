/**
 * @file Settings › Hotspot: the switch, the name other devices see, the hidden password with
 * Change's sheet, turning off on its own, who is connected while it is on, and Share the hotspot's
 * sheet with the Wi-Fi code. The state and the actions are the hotspot controller's; the password
 * is asked for only while a sheet is open.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import hotspot from "../controllers/hotspot.js";
import {
  hotspotCaption,
  hotspotClientHint,
  hotspotClientName,
  hotspotDisconnectText,
  wifiQrValue,
} from "../lib/hotspot.js";
import { actionItem, button, endBox, group, item, toggle, valueText } from "./carlos-settings-parts.js";
/** @import { Hotspot, HotspotClient } from "@carlos/models/device.ts" */
/** @import { Sheet } from "../controllers/hotspot.js" */
/** @import { Template } from "./carlos-settings-parts.js" */

class SettingsHotspot extends View {
  connected() {
    void hotspot.enter();
    return null;
  }

  disconnected() {
    hotspot.leave();
  }

  /** @param {Hotspot} state @returns {Template} */
  nameRow(state) {
    return item(
      t("settings.hotspot.name"),
      t("settings.hotspot.nameCaption"),
      html`<lc-input class="hotspot-name" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="32"
        aria-label=${t("settings.hotspot.name")} .value=${state.name}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => void hotspot.setName(event.detail.value)}></lc-input>`,
    );
  }

  /** @returns {Template} */
  passwordRow() {
    return item(
      t("settings.hotspot.password"),
      t("settings.hotspot.passwordCaption"),
      endBox(valueText("••••••••••"), button(t("settings.hotspot.change"), () => void hotspot.openChange())),
    );
  }

  /** @param {HotspotClient} client @returns {Template} */
  clientRow(client) {
    return html`<lc-list-row class="settings-row hotspot-client" data-client=${client.mac}
      label=${hotspotClientName(client)} hint=${hotspotClientHint(client)}>
      <span slot="leading" part="lc-list-row-badge"><lc-icon name="os-mobile" size="18"></lc-icon></span>
    </lc-list-row>`;
  }

  /**
   * @param {Hotspot} state
   * @param {Sheet} sheet
   * @returns {Template}
   */
  shareSheet(state, sheet) {
    const code = sheet.password.length > 0 ? wifiQrValue(state.name, sheet.password) : "";
    return html`<carlos-sheet class="settings-sheet hotspot-sheet" ?open=${true} ?grip=${true}
      title=${t("settings.hotspot.shareTitle", { name: state.name })}
      caption=${t("settings.hotspot.shareIntro")}
      @close=${() => hotspot.closeSheet()}>
      ${sheet.loading ? html`<p class="settings-note hotspot-sheet-note">${t("settings.hotspot.checking")}</p>` : nothing}
      ${sheet.error.length > 0 ? html`<div class="settings-error">${sheet.error}</div>` : nothing}
      ${code.length > 0 ? html`
        <qr-code class="hotspot-qr" value=${code} size="200" label=${t("settings.hotspot.shareLabel", { name: state.name })}></qr-code>
        <div class="hotspot-join">
          <span>${t("settings.hotspot.name")}</span><b>${state.name}</b>
          <span>${t("settings.hotspot.password")}</span><b>${sheet.password}</b>
        </div>
        <p class="settings-note hotspot-sheet-note">${t("settings.hotspot.shareLaptop", { name: state.name })}</p>
      ` : nothing}
      <div slot="actions" style="display:flex;justify-content:flex-end;gap:8px">
        ${button(t("settings.hotspot.done"), () => hotspot.closeSheet())}
      </div>
    </carlos-sheet>`;
  }

  /**
   * @param {Hotspot} state
   * @param {Sheet} sheet
   * @returns {Template}
   */
  changeSheet(state, sheet) {
    const disconnecting = state.on && state.clients.length > 0 ? hotspotDisconnectText(state.clients) : "";
    return html`<carlos-sheet class="settings-sheet hotspot-sheet" ?open=${true} ?grip=${true}
      title=${t("settings.hotspot.changeTitle")}
      caption=${t("settings.hotspot.passwordRule")}
      @close=${() => hotspot.closeSheet()}>
      <lc-input class="hotspot-password" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="63"
        aria-label=${t("settings.hotspot.password")} .value=${sheet.draft} ?disabled=${sheet.loading}
        @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => hotspot.setDraft(event.detail.value)}></lc-input>
      <div class="hotspot-sheet-row">${button(t("settings.hotspot.makeUp"), () => hotspot.makeUp(), { disabled: sheet.loading })}</div>
      ${sheet.error.length > 0 ? html`<div class="settings-error">${sheet.error}</div>` : nothing}
      ${disconnecting.length > 0 ? html`<p class="settings-note hotspot-sheet-note">${disconnecting}</p>` : nothing}
      <div slot="actions" style="display:flex;justify-content:flex-end;gap:8px">
        ${button(t("settings.hotspot.cancel"), () => hotspot.closeSheet())}
        ${button(sheet.busy ? t("settings.hotspot.saving") : t("settings.hotspot.save"), () => void hotspot.savePassword(), { primary: true, disabled: sheet.busy || sheet.loading })}
      </div>
    </carlos-sheet>`;
  }

  render() {
    const state = hotspot.state.value;
    const sheet = hotspot.sheet.value;
    const error = hotspot.error.value;
    const errorLine = error.length > 0 ? html`<p class="settings-error">${error}</p>` : nothing;
    if (state === null)
      return html`${errorLine}${error.length === 0 ? html`<p class="settings-note hotspot-note">${t("settings.hotspot.checking")}</p>` : nothing}`;
    if (state.present !== true)
      return html`${errorLine}<p class="settings-note hotspot-note">${t("settings.hotspot.unavailable")}</p>`;
    const noData = state.problem === "no-mobile-data";
    const noSim = state.problem === "no-sim";
    const failed = state.problem === "failed";
    const disabled = noData || noSim;
    const wifiNetwork = hotspot.wifiNetwork.value;
    return html`
      ${errorLine}
      ${failed ? html`<p class="settings-error">${t("settings.hotspot.failed")}</p>` : nothing}
      ${group(null, [
        item(t("settings.hotspot.title"), hotspotCaption(state, hotspot.carrier.value),
          endBox(toggle(state.on, t("settings.hotspot.title"), hotspot.busy.value || disabled, () => void hotspot.setOn(!state.on)))),
        this.nameRow(state),
        this.passwordRow(),
        item(t("settings.hotspot.autoOff"), t("settings.hotspot.autoOffCaption"),
          endBox(toggle(state.autoOff, t("settings.hotspot.autoOff"), hotspot.busy.value, () => void hotspot.setAutoOff(!state.autoOff)))),
      ])}
      ${noData
        ? html`
            <p class="settings-note hotspot-note">${t("settings.hotspot.noDataNote")}</p>
            <div class="hotspot-action">${button(t("settings.hotspot.turnOnMobileData"), () => void hotspot.turnOnMobileData(), { primary: true, disabled: hotspot.busy.value })}</div>
          `
        : noSim
          ? html`<p class="settings-note hotspot-note">${t("settings.hotspot.noSimNote")}</p>`
          : state.on
            ? html`
                ${state.clients.length === 0
                  ? html`<p class="settings-note hotspot-note hotspot-nobody">${t("settings.hotspot.nobodyYet")}</p>`
                  : group(t("settings.hotspot.connected"), state.clients.map((client) => key(client.mac, this.clientRow(client))))}
                <div class="hotspot-share">${group(null, [actionItem(t("settings.hotspot.share"), t("settings.hotspot.shareCaption"), valueText(t("settings.hotspot.shareAction")), () => void hotspot.openShare())])}</div>
              `
            : html`
                <p class="settings-note hotspot-note">${wifiNetwork.length > 0
                  ? t("settings.hotspot.offNote", { network: wifiNetwork })
                  : t("settings.hotspot.offNoteNoWifi")}</p>
              `}
      ${sheet === null ? nothing : sheet.kind === "share" ? this.shareSheet(state, sheet) : this.changeSheet(state, sheet)}
    `;
  }
}

View.register("carlos-settings-hotspot", SettingsHotspot);
