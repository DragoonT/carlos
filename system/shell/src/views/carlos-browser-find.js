import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { findLabel } from "../lib/browser-find.js";

class BrowserFind extends View.props({
  query: T.string({ defaultValue: "" }),
  count: T.number({ defaultValue: 0 }),
  active: T.number({ defaultValue: -1 }),
}) {
  render() {
    const label = findLabel({ count: this.count, active: this.active });
    const text = label.values ? t(label.key, label.values) : t(label.key);
    return html`
      <div class="findbar" role="search" aria-label=${t("browserFind.title")}
        style="display:flex;align-items:center;gap:4px;padding:8px 6px;background:var(--color-bar)">
        <div class="find-field" style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;height:44px;padding:0 12px;background:var(--color-field)">
          <lc-icon name="os-search"></lc-icon>
          <lc-input class="find-input" type="text" autocomplete="off" spellcheck="false"
            placeholder=${t("browserFind.placeholder")} aria-label=${t("browserFind.placeholder")}
            .value=${this.query}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => this.$emit("find-input", event.detail.value)}></lc-input>
          <span class="find-count" aria-live="polite" style="margin-left:auto;white-space:nowrap;font-variant-numeric:tabular-nums">${text}</span>
        </div>
        <button type="button" class="find-button" aria-label=${t("browserFind.next")}
          style="display:grid;place-items:center;width:44px;height:44px" @click=${() => this.$emit("find-next")}><lc-icon name="os-down"></lc-icon></button>
        <button type="button" class="find-button" aria-label=${t("browserFind.previous")}
          style="display:grid;place-items:center;width:44px;height:44px" @click=${() => this.$emit("find-prev")}><lc-icon name="os-up"></lc-icon></button>
        <button type="button" class="find-button" aria-label=${t("browserFind.close")}
          style="display:grid;place-items:center;width:44px;height:44px" @click=${() => this.$emit("find-close")}><lc-icon name="os-x"></lc-icon></button>
      </div>
    `;
  }
}

View.register("carlos-browser-find", BrowserFind);
