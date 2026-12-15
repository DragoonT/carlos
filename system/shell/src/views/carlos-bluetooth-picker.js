/**
 * @file Apps' Bluetooth picker: an app asked for a device, the scan finds the ones nearby, and this
 * sheet answers with the one the person picks, or none.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import bluetooth from "../controllers/bluetooth.js";

/** @import { BluetoothAppFound } from "../../../backend/contract.ts" */

/** The end of a device's address, for one BlueZ gives no name to. @param {string} id @returns {string} */
const addressEnd = (id) => id.slice(-5);

/**
 * Under a device's name: its signal when this scan heard it, "Paired" for a paired one it did not
 * (the backend sorts those at -999), and the end of the address for a device with no name.
 * @param {BluetoothAppFound} device
 */
const caption = (device) => {
  if (device.name.length === 0) return addressEnd(device.id);
  if (device.rssi <= -999) return t("bluetooth.picker.paired");
  return t("bluetooth.signal", { value: Math.round(device.rssi) });
};

/** @param {BluetoothAppFound} device */
const row = (device) => html`<button type="button" data-bluetooth=${device.id}
  style=${"display:flex;align-items:center;gap:14px;width:100%;min-height:56px;padding:0;border:0;font:inherit;color:inherit;text-align:left;cursor:default;background:transparent"}
  @click=${() => bluetooth.pickApp(device.id)}>
  <lc-icon name="os-bluetooth" size="20" style="flex:none;color:var(--text-secondary)"></lc-icon>
  <span style="flex:1;min-width:0">
    <span style="display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:300 20px/1.2 var(--font-family-base)">${device.name.length > 0 ? device.name : t("bluetooth.picker.unnamed")}</span>
    <span style="display:block;color:var(--text-secondary);font:var(--font-caption)">${caption(device)}</span>
  </span>
</button>`;

class BluetoothPicker extends View {
  render() {
    const pick = bluetooth.appPick.value;
    if (pick === null) return nothing;
    const devices = bluetooth.appFound.value;
    const scanning = bluetooth.appScanning.value;
    return html`<carlos-sheet class="bluetooth-picker-sheet" ?open=${true} ?grip=${true}
      title=${t("bluetooth.picker.title", { app: pick.appName })}
      caption=${t("bluetooth.picker.caption")}
      @close=${() => bluetooth.cancelAppPick()}>
      ${devices.length > 0
        ? html`
            <div style="color:var(--text-secondary);font:var(--font-eyebrow);letter-spacing:var(--font-eyebrow-tracking);text-transform:uppercase;margin:16px 0 6px">${t("bluetooth.picker.nearby")}</div>
            <div style="display:flex;flex-direction:column;max-height:50vh;overflow:auto">
              ${devices.map((device) => key(device.id, row(device)))}
            </div>
          `
        : html`<p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${scanning ? t("bluetooth.picker.looking") : t("bluetooth.picker.empty")}</p>`}
      ${bluetooth.appError.value.length > 0 ? html`<p style="margin:16px 0 0;color:var(--color-danger);font:var(--font-caption)">${bluetooth.appError.value}</p>` : nothing}
      <p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("bluetooth.picker.note")}</p>
      <div slot="actions" style="display:flex;flex-direction:column;gap:8px">
        ${scanning ? nothing : html`<lc-button class="bluetooth-picker-again" @click=${() => bluetooth.scanAppAgain()}>${t("bluetooth.picker.lookAgain")}</lc-button>`}
        <lc-button class="bluetooth-picker-cancel" style="justify-content:center;width:100%" @click=${() => bluetooth.cancelAppPick()}>${t("bluetooth.cancel")}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-bluetooth-picker", BluetoothPicker);
