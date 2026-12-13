/**
 * @file The system's Bluetooth pairing sheet: the agent asks through `bluetoothAsk`, and this
 * sheet shows the passkey to compare or asks for a PIN, and answers through `bluetoothAnswer`.
 * Closing it answers no.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import bluetooth from "../controllers/bluetooth.js";
import { button } from "./carlos-settings-parts.js";

class BluetoothPair extends View {
  /** The PIN or passkey being typed, kept across the sheet's redraws. */
  _pin = "";
  _askId = "";

  render() {
    const ask = bluetooth.ask.value;
    if (ask === null) {
      this._askId = "";
      this._pin = "";
      return nothing;
    }
    if (ask.askId !== this._askId) {
      this._askId = ask.askId;
      this._pin = "";
    }
    const name = ask.name.length > 0 ? ask.name : t("bluetooth.unknownDevice");
    const confirm = ask.kind === "confirm" && typeof ask.passkey === "number";
    const digits = confirm ? String(ask.passkey).padStart(6, "0").split("") : [];
    return html`<carlos-sheet class="bluetooth-pair" ?open=${true} ?grip=${true}
      title=${t("bluetooth.pairTitle", { name })} @close=${() => void bluetooth.closeAsk()}>
      ${confirm
        ? html`
            <p class="bluetooth-pair-caption">${t("bluetooth.passkeyQuestion")}</p>
            <div class="bluetooth-passkey" aria-label=${digits.join("")}>
              ${digits.map((digit) => html`<span class="bluetooth-passkey-digit">${digit}</span>`)}
            </div>
            <p class="bluetooth-pair-note">${t("bluetooth.pairConfirmCaption")}</p>
          `
        : html`
            <p class="bluetooth-pair-caption">${t("bluetooth.pinCaption")}</p>
            <lc-input class="bluetooth-pin" type="text" inputmode="numeric" autocomplete="off" spellcheck="false"
              aria-label=${t("bluetooth.pinLabel")} .value=${this._pin}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => {
                this._pin = event.detail.value;
              }}
              @keydown=${(/** @type {KeyboardEvent} */ event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                void bluetooth.answer(true, this._pin);
              }}></lc-input>
          `}
      ${bluetooth.askError.value.length > 0 ? html`<p class="settings-error">${bluetooth.askError.value}</p>` : nothing}
      <div slot="actions" class="bluetooth-pair-actions">
        ${confirm
          ? html`
              ${button(t("bluetooth.no"), () => void bluetooth.answer(false), { disabled: bluetooth.busy.value })}
              ${button(t("bluetooth.yes"), () => void bluetooth.answer(true), { primary: true, disabled: bluetooth.busy.value })}
            `
          : html`
              ${button(t("bluetooth.cancel"), () => void bluetooth.answer(false))}
              ${button(t("bluetooth.pair"), () => void bluetooth.answer(true, this._pin), { primary: true, disabled: this._pin.trim().length === 0 })}
            `}
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-bluetooth-pair", BluetoothPair);
