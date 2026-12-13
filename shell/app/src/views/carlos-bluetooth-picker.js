/**
 * @file Apps' Web Bluetooth picker: an app asked for a device, the backend's scan sends the devices
 * it finds, and this sheet answers with the one the person picks, or none.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import bluetooth from "../controllers/bluetooth.js";

/** @import { BluetoothChoice } from "../../../contract.ts" */

/** The end of a device's address, for one Chromium names only by its id. @param {string} id @returns {string} */
const addressEnd = (id) => id.slice(-5);

/** @param {BluetoothChoice["devices"][number]} device */
const row = (device) => html`<button type="button" data-bluetooth=${device.id}
  style=${"display:flex;align-items:center;gap:14px;width:100%;min-height:56px;padding:0;border:0;font:inherit;color:inherit;text-align:left;cursor:pointer;background:transparent"}
  @click=${() => bluetooth.choose(device.id)}>
  <lc-icon name="os-bluetooth" size="20" style="flex:none;color:var(--text-secondary)"></lc-icon>
  <span style="flex:1;min-width:0">
    <span style="display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:300 20px/1.2 var(--font-family-base)">${device.name.length > 0 ? device.name : t("bluetooth.picker.unnamed")}</span>
    ${device.name.length === 0 ? html`<span style="display:block;color:var(--text-secondary);font:var(--font-caption)">${addressEnd(device.id)}</span>` : nothing}
  </span>
</button>`;

class BluetoothPicker extends View {
  render() {
    const choice = bluetooth.choice.value;
    if (choice === null) return nothing;
    const devices = choice.devices;
    return html`<carlos-sheet class="bluetooth-picker-sheet" ?open=${true} ?grip=${true}
      title=${t("bluetooth.picker.title", { app: choice.name })}
      caption=${t("bluetooth.picker.caption")}
      @close=${() => bluetooth.cancelChoice()}>
      ${devices.length > 0
        ? html`
            <div style="color:var(--text-secondary);font:var(--font-eyebrow);letter-spacing:var(--font-eyebrow-tracking);text-transform:uppercase;margin:16px 0 6px">${t("bluetooth.picker.nearby")}</div>
            <div style="display:flex;flex-direction:column;max-height:50vh;overflow:auto">
              ${devices.map((device) => key(device.id, row(device)))}
            </div>
          `
        : html`<p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("bluetooth.picker.looking")}</p>`}
      <p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("bluetooth.picker.note")}</p>
      <div slot="actions" style="display:flex;flex-direction:column;gap:8px">
        <lc-button class="bluetooth-picker-cancel" style="justify-content:center;width:100%" @click=${() => bluetooth.cancelChoice()}>${t("bluetooth.cancel")}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-bluetooth-picker", BluetoothPicker);
