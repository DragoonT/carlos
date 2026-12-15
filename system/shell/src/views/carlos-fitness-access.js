/**
 * @file The access sheet for the shared fitness record: the app asks to read it or add to it, the
 * person ticks the kinds it may see or write, and Allow keeps the narrowed grant.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import fitness from "../controllers/fitness.js";
import permissions from "../controllers/permissions.js";
import { switchesFor } from "../lib/fitness.js";

/** @typedef {import("../lib/fitness.js").ScopeSwitch} ScopeSwitch */

class FitnessAccess extends View {
  /** @param {ScopeSwitch} entry @param {boolean} on */
  row(entry, on) {
    const label = t("fitness.groups." + entry.id);
    return html`<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:48px">
      <span style="font:var(--font-label)">${label}</span>
      <lc-switch data-kind=${entry.id} ?checked=${on} aria-label=${label}
        @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ event) => fitness.setAccessSwitch(entry.id, event.detail.checked)}></lc-switch>
    </div>`;
  }

  render() {
    const prompt = permissions.prompt.value;
    const access = fitness.access.value;
    if (prompt === null || access === null) return nothing;
    const write = prompt.permission.id === "fitness:write";
    const title = write
      ? t("fitness.access.addTitle", { app: prompt.who })
      : t("fitness.access.readTitle", { app: prompt.who });
    const caption = write ? t("fitness.access.writeCaption", { app: prompt.who }) : t("fitness.access.readCaption", { app: prompt.who });
    return html`<carlos-sheet class="fitness-access-sheet" ?open=${true} ?grip=${true}
      title=${title} caption=${caption} @close=${() => void permissions.answer("dismiss")}>
      <div style="display:flex;align-items:center;gap:14px;margin:18px 0 4px">
        ${prompt.app !== null
          ? html`<carlos-app-mark style="--carlos-app-mark-size:44px;--carlos-app-mark-glyph-size:24px" .app=${prompt.app}></carlos-app-mark>`
          : html`<span style="display:grid;place-items:center;width:44px;height:44px;background:var(--color-surface);color:var(--text-secondary)"><lc-icon name="os-globe" size="24"></lc-icon></span>`}
        <span style="color:var(--text-secondary);font:var(--font-caption)">${write ? t("fitness.access.addNote") : t("fitness.access.readNote")}</span>
      </div>
      ${switchesFor(prompt.permission.id).map((entry) => this.row(entry, access.kinds[entry.id] === true))}
      ${write ? nothing : html`<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;min-height:48px;margin-top:4px">
        <span>
          <span style="display:block;font:var(--font-label)">${t("fitness.access.earlier")}</span>
          <span style="display:block;color:var(--text-secondary);font:var(--font-caption)">${access.earlier ? t("fitness.access.earlierOn") : t("fitness.access.earlierOff")}</span>
        </span>
        <lc-switch data-kind="earlier" ?checked=${access.earlier} aria-label=${t("fitness.access.earlier")}
          @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ event) => fitness.setAccessEarlier(event.detail.checked)}></lc-switch>
      </div>`}
      <p style="margin:14px 0 0;color:var(--text-secondary);font:var(--font-caption)">${t("fitness.access.settingsNote")}</p>
      <div slot="actions" style="display:flex;gap:8px;margin-top:8px">
        <lc-button class="fitness-access-refuse" style="flex:1;justify-content:center" @click=${() => void permissions.answer("refuse")}>${t("fitness.access.refuse")}</lc-button>
        <lc-button class="fitness-access-allow" primary style="flex:1;justify-content:center" @click=${() => void fitness.allowAccess()}>${t("fitness.access.allow")}</lc-button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-fitness-access", FitnessAccess);
