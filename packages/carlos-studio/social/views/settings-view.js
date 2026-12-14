/**
 * Studio Defaults: global settings applied to new content. Currently the
 * outro CTA appended to every new video & carousel. Autosaves.
 */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { getSettings, saveSettings } from "../lib/settings.js";
import { DEFAULT_SETTINGS, DEFAULT_ELEMENT_TOGGLES } from "../../lib/social-settings.js";
import { getActiveProfile } from "../lib/store.js";
import studio from "../../controllers/studio.js";
import { hasBacking } from "../lib/storage.js";
import { open } from "../../uri.js";
import social from "../controllers/social.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop, SocialSettings } from "../types.ts" */
/** @import { SocialProfile } from "../types.ts" */

export default defineComponent({
  tag: "social-settings-view",
  props: {
    _saveTimer: /** @type {Prop<ReturnType<typeof setTimeout> | undefined>} */ (T.object({ reactive: false })),
    uri: "",
    settings: /** @type {Prop<SocialSettings>} */ (T.object({ defaultValue: {} })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    loaded: false,
    saving: false,
    applying: false,
    appliedCount: -1,
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    await social.refresh();
    this.$own(() => clearTimeout(this._saveTimer));
    this.settings = hasBacking() ? await getSettings() : /** @type {any} */ (DEFAULT_SETTINGS);
    this.loaded = true;
  },

  /** @param {Partial<SocialSettings>} patch */
  _patch(patch) {
    this.settings = { ...this.settings, ...patch };
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 500);
  },

  /** @param {Partial<SocialSettings["cta"]>} patch */
  _patchCta(patch) {
    const s = this.settings;
    this.settings = { ...s, cta: { ...(s.cta || {}), ...patch } };
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 500);
  },

  /**
   * @param {string} role
   * @param {boolean} on
   */
  _patchElement(role, on) {
    const s = this.settings;
    this.settings = { ...s, elementDefaults: { ...(s.elementDefaults || {}), [role]: on } };
    this.appliedCount = -1;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 500);
  },

  async _applyToAll() {
    if (!hasBacking()) return;
    await this._save();
    this.applying = true;
    try {
      const toggles = /** @type {any} */ (this.settings)?.elementDefaults || {};
      const handle = /** @type {any} */ (this.settings)?.cta?.handle || (await getActiveProfile())?.handle || "";
      this.appliedCount = await studio.applyElementDefaults({ toggles, handle });
    } finally { this.applying = false; }
  },

  async _save() {
    if (!hasBacking()) return;
    this.saving = true;
    try { await saveSettings(/** @type {any} */ (this.settings)); }
    finally { this.saving = false; }
  },

  render() {
    const s = /** @type {any} */ (this.settings);
    const cta = s?.cta || DEFAULT_SETTINGS.cta;
    const profiles = /** @type {any[]} */ (this.profiles);
    const active = profiles.find((p) => p.id === s?.defaultProfileId) || profiles[0] || null;
    const el = s?.elementDefaults || DEFAULT_ELEMENT_TOGGLES;
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[680px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-5">
          <header class="flex flex-col gap-0.5">
            <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Defaults</h1>
            <p class="m-0 text-[13px] text-muted">Applied to every new video & carousel. Remove per project by deleting the CTA slide/overlay.</p>
          </header>

          <lc-card padding="md" gap="md">
            <div class="flex flex-col">
              <span class="text-sm font-semibold text-default">Account</span>
              <span class="text-[11px] text-muted">The profile you're creating for. Drives the CTA @handle, caption hashtags, and which profile new posts are assigned to.</span>
            </div>
            ${profiles.length ? html`
              <lc-select size="sm" fullWidth
                .value=${active?.id || ""}
                .options=${profiles.map((p) => ({ value: p.id, label: `${p.displayName || p.handle}${p.handle ? ` (@${p.handle})` : ""} · ${p.platform}` }))}
                @change=${(/** @type {any} */ e) => this._patch({ defaultProfileId: e.detail.value })}></lc-select>
              ${active?.defaultHashtags?.length ? html`
                <div class="text-[11px] text-muted">Default hashtags: ${active.defaultHashtags.map((/** @type {string} */ t) => `#${String(t).replace(/^#/, "")}`).join(" ")}</div>
              ` : ""}
            ` : html`
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs text-muted">No accounts yet.</span>
                <lc-button size="sm" variant="primary"
                  @click=${() => open("social://account/new")}>
                  Connect an account
                </lc-button>
              </div>
            `}
          </lc-card>

          <lc-card padding="md" gap="md">
            <div class="flex items-center justify-between gap-3">
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-default">Outro call-to-action</span>
                <span class="text-[11px] text-muted">A closing "follow / save" slide on carousels and an outro line on reels.</span>
              </div>
              <lc-switch
                ?checked=${cta.enabled !== false}
                @change=${(/** @type {any} */ e) => this._patchCta({ enabled: !!e.target.checked })}></lc-switch>
            </div>

            ${cta.enabled !== false ? html`
              <div class="flex flex-col gap-1.5">
                <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">CTA text</label>
                <lc-input size="sm" fullWidth placeholder="Follow for more 🌍"
                  .value=${cta.text || ""}
                  @input=${(/** @type {any} */ e) => this._patchCta({ text: e.detail.value })}></lc-input>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Handle override (optional)</label>
                <lc-input size="sm" fullWidth placeholder=${active?.handle || "yourhandle"}
                  .value=${cta.handle || ""}
                  @input=${(/** @type {any} */ e) => this._patchCta({ handle: e.detail.value })}></lc-input>
                <span class="text-[10px] text-muted">Shown as @handle under the CTA. Blank uses your account's handle${active?.handle ? ` (@${active.handle})` : ""}.</span>
              </div>
            ` : ""}
            ${this.saving ? html`<span class="text-[10px] text-muted">Saving…</span>` : ""}
          </lc-card>

          <lc-card padding="md" gap="md">
            <div class="flex flex-col">
              <span class="text-sm font-semibold text-default">Recurring slide elements</span>
              <span class="text-[11px] text-muted">A small title reminder and @handle repeated on every content slide. New carousels inherit these defaults; "Apply to all carousels" pushes them to existing ones too.</span>
            </div>
            <div class="flex items-center justify-between gap-3">
              <span class="text-[13px] text-default">Title reminder</span>
              <lc-switch
                ?checked=${el["title-reminder"] !== false}
                @change=${(/** @type {any} */ e) => this._patchElement("title-reminder", !!e.target.checked)}></lc-switch>
            </div>
            <div class="flex items-center justify-between gap-3">
              <span class="text-[13px] text-default">Branding (@handle)</span>
              <lc-switch
                ?checked=${el["branding"] !== false}
                @change=${(/** @type {any} */ e) => this._patchElement("branding", !!e.target.checked)}></lc-switch>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-[10px] text-muted">${this.appliedCount >= 0 ? `Applied to ${this.appliedCount} carousel${this.appliedCount === 1 ? "" : "s"}.` : ""}</span>
              <lc-button size="sm" variant="secondary" ?disabled=${this.applying}
                @click=${() => this._applyToAll()}>${this.applying ? "Applying…" : "Apply to all carousels"}</lc-button>
            </div>
          </lc-card>
        </div>
      </div>
    `;
  },
});
