/**
 * @file The system's Bluetooth picker: another app asks for a heart-rate sensor, this sheet scans
 * for the Heart Rate Profile, and the app gets only the one the person pairs.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import fitness from "../controllers/fitness.js";
import { heartDeviceName, heartPickerState } from "../lib/fitness.js";

/** @import { HeartDevice } from "../../../backend/contract.ts" */

/**
 * A sensor's line under its name: paired sensors say they broadcast, then the signal and battery.
 * @param {HeartDevice} device
 * @returns {string}
 */
const detailOf = (device) => {
  const parts = [];
  if (device.paired) parts.push(t("fitness.picker.broadcasting"));
  if (Number.isFinite(device.rssi)) parts.push(t("fitness.picker.signal", { value: Math.round(device.rssi) }));
  parts.push(device.battery >= 0 ? t("fitness.picker.battery", { value: Math.round(device.battery) }) : t("fitness.picker.noBattery"));
  return parts.join(" · ");
};

/** @param {HeartDevice} device @param {boolean} selected */
const row = (device, selected) => html`<button type="button" data-heart=${device.id}
  style=${"display:flex;align-items:center;gap:14px;width:100%;min-height:56px;padding:0;border:0;font:inherit;color:inherit;text-align:left;cursor:default;background:" + (selected ? "var(--color-primary-soft)" : "transparent")}
  @click=${() => fitness.selectHeart(device.id)}>
  <lc-icon name="os-bluetooth" size="20" style="flex:none;color:var(--text-secondary)"></lc-icon>
  <span style="flex:1;min-width:0">
    <span style="display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:300 20px/1.2 var(--font-family-base)">${heartDeviceName(device) || t("fitness.picker.unknown")}</span>
    <span style="display:block;color:var(--text-secondary);font:var(--font-caption)">${detailOf(device)}</span>
  </span>
  <span style=${"display:grid;place-items:center;flex:none;width:20px;height:20px;border:2px solid " + (selected ? "var(--color-primary)" : "var(--text-muted)") + ";border-radius:50%"}>
    ${selected ? html`<span style="width:10px;height:10px;border-radius:50%;background:var(--color-primary)"></span>` : nothing}
  </span>
</button>`;

class HeartPicker extends View {
  render() {
    const request = fitness.heartRequest.value;
    if (request === null) return nothing;
    const devices = fitness.heartDevices.value;
    const state = heartPickerState({ scanning: fitness.heartScanning.value, devices, error: fitness.heartError.value });
    return html`<carlos-sheet class="heart-picker-sheet" ?open=${true} ?grip=${true}
      title=${t("fitness.picker.title", { app: request.appName })}
      caption=${t("fitness.picker.caption", { app: request.appName })}
      @close=${() => fitness.cancelHeart()}>
      ${devices.length > 0 ? html`
        <div style="color:var(--text-secondary);font:var(--font-eyebrow);letter-spacing:var(--font-eyebrow-tracking);text-transform:uppercase;margin:16px 0 6px">${t("fitness.picker.nearby")}</div>
        <div style="display:flex;flex-direction:column;max-height:50vh;overflow:auto">
          ${devices.map((device) => key(device.id, row(device, fitness.heartSelected.value === device.id)))}
        </div>
      ` : nothing}
      ${state === "scanning" ? html`<p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("fitness.picker.scanning")}</p>` : nothing}
      ${state === "empty" ? html`
        <p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("fitness.picker.empty")}</p>
        <div style="margin-top:8px"><lc-button class="heart-picker-again" @click=${() => fitness.scanAgain()}>${t("fitness.picker.scanAgain")}</lc-button></div>
      ` : nothing}
      ${fitness.heartError.value.length > 0 ? html`<p style="margin:16px 0 0;color:var(--color-danger);font:var(--font-caption)">${fitness.heartError.value}</p>` : nothing}
      <p style="margin:16px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("fitness.picker.note")}</p>
      <div slot="actions" style="display:flex;flex-direction:column;gap:8px">
        ${state === "error" ? html`<lc-button class="heart-picker-again" @click=${() => fitness.scanAgain()}>${t("fitness.picker.scanAgain")}</lc-button>` : nothing}
        <lc-button class="heart-picker-pair" primary style="justify-content:center;width:100%" ?disabled=${fitness.heartSelected.value.length === 0 || fitness.heartPairing.value || state === "scanning"} @click=${() => void fitness.pairHeart()}>${fitness.heartPairing.value ? t("fitness.picker.pairing") : t("fitness.picker.pair")}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-heart-picker", HeartPicker);
