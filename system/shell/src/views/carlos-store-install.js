import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import store from "../controllers/store.js";
import { askedUses, labelOf } from "../lib/permissions.js";
import { useSwitches } from "../lib/store.js";

/** @typedef {ReturnType<typeof html>} Template */

/**
 * @param {string} label
 * @param {string} caption
 * @param {boolean} on
 * @param {(on: boolean) => void} change
 * @param {string} key
 * @returns {Template}
 */
const option = (label, caption, on, change, key) => html`<lc-list-row static class="store-optrow" data-option=${key} label=${label} hint=${caption}>
  <button slot="trailing" type="button" class=${"store-toggle" + (on ? " on" : "")} role="switch" aria-checked=${on ? "true" : "false"} aria-label=${label} @click=${() => change(!on)}></button>
</lc-list-row>`;

class StoreInstall extends View {
  static $methodHooks = true;

  connected() {
    const busy = () => {
      const sheet = store.sheet.value;
      return sheet !== null && (store.isInstalling(sheet.app.id) || store.isUpdating(sheet.app.id));
    };
    const key = (/** @type {KeyboardEvent} */ event) => {
      if (event.key !== "Escape" || !busy()) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const block = (/** @type {Event} */ event) => {
      if (!busy()) return;
      const target = event.target;
      if (target instanceof Element && target.closest('[part~="carlos-sheet-scrim"], [part~="carlos-sheet-grip"]') !== null) event.stopPropagation();
    };
    document.addEventListener("keydown", key, true);
    this.addEventListener("click", block, true);
    this.addEventListener("pointerdown", block, true);
    this.$own(() => {
      document.removeEventListener("keydown", key, true);
      this.removeEventListener("click", block, true);
      this.removeEventListener("pointerdown", block, true);
    });
  }

  render() {
    const sheet = store.sheet.value;
    if (sheet === null) return nothing;
    const app = sheet.app;
    const update = sheet.existing !== null;
    const busy = store.isInstalling(app.id) || store.isUpdating(app.id);
    const uses = useSwitches(app);
    const asked = askedUses(app.uses);
    return html`<carlos-sheet ?open=${true} ?grip=${true} ?data-busy=${busy}
      title=${update ? t("store.install.updateTitle", { name: app.name }) : t("store.install.installTitle", { name: app.name })}
      caption=${update ? t("store.install.updateCaption") : t("store.install.installCaption")}
      @close=${() => store.closeSheet()}>
      <div class="store-sheet-tile"><carlos-store-tile .app=${app} .interactive=${false}></carlos-store-tile></div>
      ${option(t("store.install.pinToStart"), t("store.install.pinToStartCaption"), sheet.start, (on) => store.setSheetToggle("start", on), "start")}
      ${app.uses.includes("notifications")
        ? option(t("store.install.notifications"), t("store.install.notificationsCaption"), sheet.notifications, (on) => store.setSheetToggle("notifications", on), "notifications")
        : nothing}
      ${app.adapter === null
        ? nothing
        : option(t("store.install.phoneLayout"), t("store.install.phoneLayoutCaption"), sheet.phone, (on) => store.setSheetToggle("phone", on), "phone")}
      ${uses.map((use) => option(use.label, use.caption, sheet.granted.includes(use.use), (on) => store.setSheetUse(use.use, on), use.use))}
      ${asked.length === 0 ? nothing : html`<p class="store-sheet-ask">${t("store.install.mayAsk", { list: asked.map(labelOf).join(", ") })}</p>`}
      ${sheet.error.length === 0 ? nothing : html`<div class="store-error">${sheet.error}</div>`}
      <div slot="actions" class="store-sheet-actions">
        <button type="button" class="store-btn" data-action="cancel" ?disabled=${busy} @click=${() => store.closeSheet()}>${t("store.install.cancel")}</button>
        <button type="button" class="store-btn primary" data-action="confirm" ?disabled=${busy} @click=${() => void store.confirmSheet()}>
          ${busy ? html`<carlos-busy-ring ?busy=${true}><lc-icon name=${update ? "os-reload" : "os-download"} size="16"></lc-icon></carlos-busy-ring>` : nothing}
          <span>${busy ? (update ? t("store.installed.updating") : t("store.install.installing")) : (update ? t("store.install.update") : t("store.install.install"))}</span>
        </button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-store-install", StoreInstall);
