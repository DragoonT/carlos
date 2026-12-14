import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { saveProfile, deleteProfile, newProfile } from "../lib/store.js";
import { postCountsByProfile } from "../lib/posts.js";
import { PLATFORMS, getPlatform } from "../lib/platforms.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";
import { dialogs } from "../../host/index.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";

/** @import { Prop } from "../types.ts" */
/** @import { Post, SocialProfile } from "../types.ts" */

const PLATFORM_OPTIONS = PLATFORMS.map((p) => ({ value: p.id, label: p.label }));

export default defineComponent({
  tag: "social-profiles-list-view",
  mixins: [withInstagramAccounts],
  props: {
    uri: "",
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    editing: /** @type {Prop<SocialProfile | null>} */ (T.object()),
    editorOpen: false,
    _connecting: false,
  },

  connected() {
    if (/[?&]new=1/.test(this.uri || "")) this._openNew();
  },

  _openNew() {
    this.editing = newProfile({ platform: "instagram" });
    this.editorOpen = true;
  },

  /** @param {SocialProfile} profile */
  _openEdit(profile) {
    this.editing = { ...profile };
    this.editorOpen = true;
  },

  async _save() {
    if (!this.editing?.handle?.trim()) return;
    await saveProfile(this.editing);
    this.editorOpen = false;
    this.editing = null;
  },

  async _connectInstagram() {
    if (this._connecting) return;
    this._connecting = true;
    try {
      const profile = await social.connectInstagram();
      open(`social://account/${profile.id}`);
    } catch (error) {
      dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
    } finally {
      this._connecting = false;
    }
  },

  /** @param {SocialProfile} profile */
  async _delete(profile) {
    if (!(await dialogs.confirm(`Delete profile "${profile.displayName || profile.handle}"?`))) return;
    await deleteProfile(profile.id);
  },

  /** @param {Partial<SocialProfile>} patch */
  _editPatch(patch) { this.editing = { .../** @type {SocialProfile} */ (this.editing), ...patch }; },

  _renderEditor() {
    if (!this.editorOpen || !this.editing) return "";
    const platform = getPlatform(this.editing.platform);
    return html`
      <lc-modal size="md" ?open=${this.editorOpen} @modal-close=${() => { this.editorOpen = false; this.editing = null; }}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${platform.icon} size="16"></lc-icon>
          ${this.editing.createdAt ? `Edit profile` : "New profile"}
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Platform</label>
            <lc-select size="sm" fullWidth .value=${this.editing.platform} .options=${PLATFORM_OPTIONS}
              @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._editPatch({ platform: e.detail.value })}></lc-select>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Handle</label>
            <lc-input type="text" size="sm" fullWidth placeholder="@yourhandle"
              .value=${this.editing.handle || ""}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._editPatch({ handle: e.detail.value })}></lc-input>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Display name</label>
            <lc-input type="text" size="sm" fullWidth placeholder="Your Brand"
              .value=${this.editing.displayName || ""}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._editPatch({ displayName: e.detail.value })}></lc-input>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Avatar URL (optional)</label>
            <lc-input type="text" size="sm" fullWidth placeholder="https://… or a library asset URI"
              .value=${this.editing.avatar || ""}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._editPatch({ avatar: e.detail.value })}></lc-input>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Default hashtags (comma-separated)</label>
            <lc-input type="text" size="sm" fullWidth placeholder="#brand, #creator"
              .value=${(this.editing.defaultHashtags || []).join(", ")}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._editPatch({ defaultHashtags: e.detail.value.split(",").map((/** @type {string} */ t) => t.trim()).filter(Boolean) })}></lc-input>
          </div>
          ${platform.captionLimit ? html`
            <div class="text-[11px] text-muted">
              ${platform.label} captions: up to ${platform.captionLimit.toLocaleString()} chars, ${platform.hashtagLimit} hashtags max.
            </div>
          ` : ""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${() => { this.editorOpen = false; this.editing = null; }}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${!this.editing.handle?.trim()} @click=${() => this._save()}>
            <lc-icon name="check" size="13"></lc-icon> Save
          </lc-button>
        </div>
      </lc-modal>
    `;
  },

  /** @param {SocialProfile} profile */
  _renderCard(profile) {
    const platform = getPlatform(profile.platform);
    const count = postCountsByProfile(this.posts)[profile.id] || 0;
    return html`
      <lc-card class="cursor-pointer overflow-hidden" hover gap="sm" @click=${() => this._openEdit(profile)}>
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-surface-light flex items-center justify-center flex-shrink-0 overflow-hidden"
            style=${profile.avatar ? `background-image:url(${profile.avatar});background-size:cover;background-position:center;` : ""}>
            ${profile.avatar ? "" : html`<lc-icon name=${platform.icon} size="20" class="text-primary"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-1.5">
              <lc-icon name=${platform.icon} size="12" class="text-muted"></lc-icon>
              <span class="text-xs uppercase tracking-wider text-muted font-semibold">${platform.label}</span>
            </div>
            <div class="text-sm font-semibold text-default truncate mt-0.5">${profile.handle || "(no handle)"}</div>
            <div class="text-[11px] text-muted truncate">${profile.displayName || ""}</div>
          </div>
          <div class="flex flex-col items-end gap-1">
            <lc-badge size="xs">${count} post${count === 1 ? "" : "s"}</lc-badge>
            ${social.connection(profile) === "connected" ? html`<lc-badge size="xs" variant="success">Connected</lc-badge>` : ""}
            <button class="text-muted hover:text-danger cursor-pointer p-1" title="Delete"
              @click=${(e) => { e.stopPropagation(); this._delete(profile); }}>
              <lc-icon name="trash-2" size="12"></lc-icon>
            </button>
          </div>
        </div>
      </lc-card>
    `;
  },

  render() {
    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[1200px] mx-auto px-8 pt-6 pb-16">
          <header class="mb-5 flex items-start justify-between gap-4">
            <div class="flex flex-col gap-0.5">
              <h1 class="m-0 text-2xl font-semibold text-default tracking-tight">Profiles</h1>
              <p class="m-0 text-[13px] text-muted">Manage the social accounts you publish to.</p>
            </div>
            <div class="flex items-center gap-2">
              <lc-button size="sm" variant="ghost"
                @click=${() => open("social://posts")}>
                <lc-icon name="arrow-left" size="13"></lc-icon> Back to posts
              </lc-button>
              ${social.available() ? html`
                <lc-button size="sm" ?disabled=${this._connecting} @click=${() => this._connectInstagram()}>
                  <lc-icon name="instagram" size="13"></lc-icon> ${this._connecting ? "Connecting…" : "Connect Instagram"}
                </lc-button>
              ` : ""}
              <lc-button size="sm" variant="primary" @click=${() => this._openNew()}>
                <lc-icon name="plus" size="13"></lc-icon> Add profile
              </lc-button>
            </div>
          </header>

          ${this.profiles.length === 0 ? html`
            <lc-empty-state icon="users" description="No profiles yet.">
              <lc-button size="sm" variant="primary" @click=${() => this._openNew()}>
                <lc-icon name="plus" size="13"></lc-icon> Add your first profile
              </lc-button>
            </lc-empty-state>
          ` : html`
            <div class="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
              ${this.profiles.map((p) => this._renderCard(p))}
            </div>
          `}

          ${this._renderEditor()}
        </div>
      </div>
    `;
  },
});
