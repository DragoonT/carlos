/**
 * @file The providers pivot: each plugged-in provider in its colour with what it offers, how it
 * plays, and a switch that saves through the registry; then Add a provider, disabled for now.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import streaming from "../controllers/streaming.ts";
import { providerMark } from "../lib/films.ts";

class StreamingProviders extends View {
  static icons = ["plus"];

  connected() {
    return streaming.load();
  }

  /** @param {import("../providers/types.ts").Provider} provider */
  _offers(provider) {
    if (provider.id === "archive") return t("streaming.providers.offers.archive");
    return provider.playback === "files" ? t("streaming.providers.how.files") : t("streaming.providers.how.embed");
  }

  /** @param {import("../providers/types.ts").Provider} provider */
  _how(provider) {
    if (provider.id === "archive") return t("streaming.providers.how.archive");
    return provider.playback === "files" ? t("streaming.providers.how.files") : t("streaming.providers.how.embed");
  }

  render() {
    const providers = streaming.providerList();
    return html`<div class="st-place">
      <div class="st-scroll-body">
        <p class="st-lead">${t("streaming.providers.lead")}</p>
        ${providers.map((provider) => {
          const mark = providerMark(provider.id);
          return key(provider.id, html`<div class="st-provider" data-provider=${provider.id}>
            <span class="st-provider-mark" style=${"background:" + mark.background + ";color:" + mark.ink} aria-hidden="true">${mark.short}</span>
            <div class="st-provider-text">
              <div class="st-provider-name">${provider.name}</div>
              <div class="st-caption">${this._offers(provider)}</div>
              <div class="st-provider-how">${this._how(provider)}</div>
            </div>
            <lc-switch ?checked=${streaming.providerOn(provider.id)} aria-label=${t("streaming.providers.switchLabel", { name: provider.name })}
              @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ event) => streaming.setProviderOn(provider.id, event.detail.checked)}></lc-switch>
          </div>`);
        })}
        <button type="button" class="st-add-provider" disabled aria-disabled="true">
          <span class="st-add-mark" aria-hidden="true"><lc-icon name="plus" size="22"></lc-icon></span>
          <span class="st-add-text">
            <span class="st-add-title">${t("streaming.providers.addTitle")}</span>
            <span class="st-caption">${t("streaming.providers.addCaption")}</span>
          </span>
        </button>
        <div class="st-bottom-space"></div>
      </div>
    </div>`;
  }
}

View.register("streaming-providers", StreamingProviders);
