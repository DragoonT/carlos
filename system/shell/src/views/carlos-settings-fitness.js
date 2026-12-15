/**
 * @file Settings › Privacy › Fitness: the apps that read or write the shared record, each with what
 * it reads and writes and a page of its own, all-day step counting, and deleting the record.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import fitness from "../controllers/fitness.js";
import preferences from "../controllers/preferences.js";
import { stepsOn, switchesFor, switchesFromKinds } from "../lib/fitness.js";
import { scopeOf } from "../lib/permissions.js";
import { actionItem, endBox, group, item, toggle, valueText } from "./carlos-settings-parts.js";

/** @import { Installed } from "../../../backend/contract.ts" */
/** @import { Kept } from "../lib/permissions.js" */

/** The permissions Settings › Privacy › Fitness lists an app for. */
const ACCESS = Object.freeze(["fitness:read", "fitness:write", "activity:read"]);

class SettingsFitness extends View {
  /** @param {ReadonlyArray<string>} kinds @returns {string} */
  kindList(kinds) {
    return kinds.map((kind) => t("fitness.kinds." + kind)).join(", ");
  }

  /** What an app reads and writes, as its row's line. @param {Installed} record @returns {string} */
  summary(record) {
    const parts = [];
    if (record.granted.includes("fitness:write")) {
      const writes = scopeOf(/** @type {Kept} */ (/** @type {unknown} */ (record)), "fitness:write").kinds.filter((kind) => kind !== "day");
      if (writes.length > 0) parts.push(t("fitness.settings.writes", { kinds: this.kindList(writes) }));
    }
    if (record.granted.includes("fitness:read")) {
      const reads = scopeOf(/** @type {Kept} */ (/** @type {unknown} */ (record)), "fitness:read").kinds;
      if (reads.length > 0) parts.push(t("fitness.settings.reads", { kinds: this.kindList(reads) }));
    }
    if (record.granted.includes("activity:read") && !record.granted.includes("fitness:read"))
      parts.push(t("fitness.settings.readsSteps"));
    return parts.join(" · ");
  }

  /** @param {Installed} record @returns {ReturnType<typeof html>} */
  appRow(record) {
    return html`<button type="button" data-app=${record.id}
      style="display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:10px 0;border:0;font:inherit;color:inherit;text-align:left;cursor:default;background:transparent"
      @click=${() => fitness.openAppPage(record.id)}>
      <carlos-app-mark style="--carlos-app-mark-size:40px;--carlos-app-mark-glyph-size:22px" .app=${record}></carlos-app-mark>
      <span style="flex:1;min-width:0">
        <span style="display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:var(--font-label)">${record.name}</span>
        <span style="display:block;color:var(--text-secondary);font:var(--font-caption)">${this.summary(record)}</span>
      </span>
      <lc-icon name="os-chevron" style="flex:none;color:var(--text-muted)"></lc-icon>
    </button>`;
  }

  /** @param {Installed} record @param {string} permission */
  kindsGroup(record, permission) {
    const kept = scopeOf(/** @type {Kept} */ (/** @type {unknown} */ (record)), permission);
    const shown = switchesFromKinds(kept.kinds, permission);
    return group(t(permission === "fitness:write" ? "fitness.settings.writesGroup" : "fitness.settings.readsGroup"),
      switchesFor(permission).map((entry) => {
        const label = t("fitness.groups." + entry.id);
        return key(entry.id, item(label, "", endBox(toggle(shown[entry.id] === true, label, false,
          () => void fitness.toggleScope(record.id, permission, entry.id, shown[entry.id] !== true)))));
      }));
  }

  /** @param {Installed} record @returns {ReturnType<typeof html>} */
  appPage(record) {
    const reads = record.granted.includes("fitness:read");
    const writes = record.granted.includes("fitness:write");
    const steps = record.uses.includes("activity:read");
    const stepsLabel = t("fitness.settings.stepsAccess");
    return html`
      <button type="button" style="display:flex;align-items:center;gap:6px;margin:0 0 12px;padding:0;border:0;background:transparent;color:var(--text-secondary);font:var(--font-label);cursor:default"
        @click=${() => fitness.closeAppPage()}>
        <lc-icon name="os-left" size="18"></lc-icon>${t("fitness.settings.back")}
      </button>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
        <carlos-app-mark style="--carlos-app-mark-size:48px;--carlos-app-mark-glyph-size:26px" .app=${record}></carlos-app-mark>
        <h2 style="margin:0;font:var(--font-title)">${record.name}</h2>
      </div>
      ${reads ? this.kindsGroup(record, "fitness:read") : nothing}
      ${writes ? this.kindsGroup(record, "fitness:write") : nothing}
      ${steps ? group(t("fitness.settings.stepsGroup"), [item(stepsLabel, t("fitness.settings.stepsAccessCaption"), endBox(toggle(record.granted.includes("activity:read"), stepsLabel, false, () => void fitness.toggleStepsAccess(record.id, !record.granted.includes("activity:read")))))]) : nothing}
      ${!reads && !writes && !steps ? html`<p class="settings-note">${t("fitness.settings.noAccess")}</p>` : nothing}
      ${actionItem(t("fitness.settings.removeAccess"), t("fitness.settings.removeAccessCaption"), valueText(t("fitness.settings.removeAccessAction")), () => void fitness.removeAccess(record.id))}
    `;
  }

  deleteSheet() {
    if (!fitness.deleteOpen.value) return nothing;
    return html`<carlos-sheet class="settings-sheet" ?open=${true} ?grip=${true}
      title=${t("fitness.settings.deleteTitle")} caption=${t("fitness.settings.deleteSheetCaption")}
      @close=${() => fitness.cancelDelete()}>
      <p class="settings-note">${t("fitness.settings.deleteBody")}</p>
      ${fitness.deleteError.value.length > 0 ? html`<div class="settings-error">${fitness.deleteError.value}</div>` : nothing}
      <div slot="actions" style="display:flex;justify-content:flex-end;gap:8px">
        <lc-button class="fitness-delete-cancel" @click=${() => fitness.cancelDelete()}>${t("fitness.settings.cancel")}</lc-button>
        <lc-button class="fitness-delete-confirm" primary ?disabled=${fitness.deleting.value} @click=${() => void fitness.deleteRecord()}>${fitness.deleting.value ? t("fitness.settings.deleting") : t("fitness.settings.deleteAction")}</lc-button>
      </div>
    </carlos-sheet>`;
  }

  render() {
    const open = fitness.openApp.value;
    const record = open.length > 0 ? apps.byId(open) : null;
    if (record !== null) return html`${this.appPage(record)}${this.deleteSheet()}`;
    const withAccess = apps.installed.value.filter((entry) => entry.uses.some((permission) => ACCESS.includes(permission)));
    const stepsLabel = t("fitness.settings.countSteps");
    return html`
      ${group(t("fitness.settings.apps"), withAccess.length === 0
        ? [item(t("fitness.settings.noApps"), "")]
        : withAccess.map((record) => key(record.id, this.appRow(record))))}
      ${group(t("fitness.settings.counting"), [
        item(stepsLabel, t("fitness.settings.countCaption"), endBox(toggle(stepsOn(preferences.saved.value), stepsLabel, false, () => void fitness.setSteps(!stepsOn(preferences.saved.value))))),
      ])}
      ${group(t("fitness.settings.record"), [
        actionItem(t("fitness.settings.delete"), t("fitness.settings.deleteCaption"), valueText(t("fitness.settings.deleteAction")), () => fitness.confirmDelete()),
      ])}
      ${this.deleteSheet()}
    `;
  }
}

View.register("carlos-settings-fitness", SettingsFitness);
