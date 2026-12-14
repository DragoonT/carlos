import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { timeAgo } from "@lightstart/components/utils/time-ago.js";
import { getProfile, saveProfile, deleteProfile, newProfile } from "../lib/store.js";
import { PLATFORMS, getPlatform } from "../lib/platforms.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";
import { dialogs } from "../../host/index.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop } from "../types.ts" */
/** @import { SocialProfile } from "../types.ts" */

const PLATFORM_OPTIONS = PLATFORMS.map((p) => ({ value: p.id, label: p.label }));

/** @type {Record<string, { label: string, variant: string }>} */
const CONNECTION_BADGES = {
  connected: { label: "Connected", variant: "success" },
  expired: { label: "Expired", variant: "warning" },
  revoked: { label: "Revoked", variant: "danger" },
  none: { label: "Not connected", variant: "default" },
};

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {number} n @param {string} noun */
const plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;

/** @param {string | null | undefined} iso */
const formatDay = (iso) => {
  const at = new Date(iso || "");
  return Number.isNaN(at.getTime()) ? "" : at.toLocaleDateString(undefined, { dateStyle: "medium" });
};

/**
 * The fields the Instagram connection writes to a profile, read from the
 * stored record so saving the form never undoes a connect, a disconnect or a
 * pull made since the page loaded.
 * @param {SocialProfile} profile
 * @returns {Pick<SocialProfile, "instagramAccountId" | "connectedAt" | "insightsPulledAt" | "followerSnapshots">}
 */
const connectionOf = (profile) => ({
  instagramAccountId: profile.instagramAccountId,
  connectedAt: profile.connectedAt,
  insightsPulledAt: profile.insightsPulledAt,
  followerSnapshots: profile.followerSnapshots,
});

const PERMISSIONS = [
  { term: "Profile and media", detail: "posts, reach, views" },
  { term: "Publishing", detail: "reels, carousels, images, stories" },
  { term: "Comments", detail: "read, reply, hide" },
  { term: "Messages", detail: "reply within 24 hours" },
];

const idFromUri = (/** @type {string} */ uri) => {
  const m = String(uri || "").match(/^social:\/\/account\/([^?]+)/);
  return m ? decodeURIComponent(m[1]) : "new";
};

export default defineComponent({
  tag: "social-account-view",
  style: true,
  mixins: [withInstagramAccounts],
  props: {
    _loadedUri: /** @type {Prop<string>} */ (T.object({ reactive: false, defaultValue: null })),
    uri: "",
    account: /** @type {Prop<SocialProfile>} */ (T.object()),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    loading: true,
    saving: false,
    _busy: "",
    _tokenOpen: false,
    _token: "",
    _isDefault: false,
    _byHand: false,
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    this._loadedUri = this.uri;
    await this._load();
  },

  updated() {
    if (this.uri === this._loadedUri) return;
    this._loadedUri = this.uri;
    return this._load();
  },

  async _load() {
    this.loading = true;
    const id = idFromUri(this.uri);
    this.account = id === "new"
      ? newProfile({ platform: "instagram" })
      : (await getProfile(id)) || newProfile({ platform: "instagram" });
    this._isDefault = id !== "new" && (await social.getSettings()).defaultProfileId === this.account.id;
    this.loading = false;
  },

  /** @param {boolean} checked */
  async _setDefault(checked) {
    const settings = await social.getSettings();
    const defaultProfileId = checked ? this.account.id : settings.defaultProfileId === this.account.id ? "" : settings.defaultProfileId;
    await social.saveSettings({ ...settings, defaultProfileId });
    this._isDefault = defaultProfileId === this.account.id;
  },

  /** @param {Partial<SocialProfile>} patch */
  _patch(patch) { this.account = { ...this.account, ...patch }; },

  async _save() {
    if (!this.account?.handle?.trim() || this.saving) return;
    this.saving = true;
    const wasNew = idFromUri(this.uri) === "new";
    const stored = wasNew ? null : await getProfile(this.account.id);
    const saved = await saveProfile(stored ? { ...this.account, ...connectionOf(stored) } : this.account);
    this.saving = false;
    this.account = { ...this.account, ...saved };
    if (wasNew) open(`social://account/${saved.id}`);
  },

  /**
   * The account as last written: the synced list's entry, unless this view
   * wrote a newer record itself and the list has not caught up.
   * @returns {SocialProfile}
   */
  _stored() {
    const entry = this.profiles.find((profile) => profile.id === this.account.id);
    return entry && (entry.updatedAt || "") >= (this.account.updatedAt || "") ? entry : this.account;
  },

  /**
   * @template R
   * @param {string} busy
   * @param {() => Promise<R>} work
   * @returns {Promise<R | null>}
   */
  async _run(busy, work) {
    if (this._busy) return null;
    this._busy = busy;
    try {
      return await work();
    } catch (error) {
      dialogs.message(messageOf(error), { kind: "error" });
      return null;
    } finally {
      this._busy = "";
    }
  },

  /** @param {SocialProfile} saved */
  _linked(saved) {
    this._token = "";
    this._tokenOpen = false;
    if (idFromUri(this.uri) !== "new") {
      this.account = { ...this.account, ...saved };
      return;
    }
    open(`social://account/${saved.id}`);
  },

  _profileIdForLink() {
    return idFromUri(this.uri) === "new" ? null : this.account.id;
  },

  async _connect() {
    const saved = await this._run("connect", () => social.connectInstagram({ profileId: this._profileIdForLink() }));
    if (saved) this._linked(saved);
  },

  async _connectWithToken() {
    const token = this._token.trim();
    if (!token) return;
    const saved = await this._run("token", () => social.connectInstagramWithToken(this._profileIdForLink(), token));
    if (saved) this._linked(saved);
  },

  async _replaceToken() {
    const token = this._token.trim();
    if (!token) return;
    const saved = await this._run("token", () => social.replaceInstagramToken(this.account.id, token));
    if (!saved) return;
    this._linked(saved);
    dialogs.message("The new token is in place.", { kind: "info" });
  },

  async _disconnect() {
    const handle = String(this.account.handle || "").replace(/^@+/, "");
    const prompt = `Disconnect @${handle} from Instagram? Posts queued for it are cancelled.`;
    if (!(await dialogs.confirm(prompt, { confirmLabel: "Disconnect" }))) return;
    const saved = await this._run("disconnect", () => social.disconnectInstagram(this.account.id));
    if (saved) this.account = { ...this.account, ...saved };
  },

  async _sync() {
    const result = await this._run("sync", () => social.syncInstagram(this.account.id));
    if (result)
      dialogs.message(`Added ${plural(result.created, "post")} from Instagram. Matched ${plural(result.matched, "existing post")}.`, { kind: "info" });
  },

  async _pull() {
    const result = await this._run("pull", () => social.pullInsights({ profileIds: [this.account.id] }));
    if (result) dialogs.message(`Updated insights for ${plural(result.posts, "post")}.`, { kind: "info" });
  },

  /** @param {string} accountId */
  async _enableMessages(accountId) {
    const error = await this._run("messages", () => social.enableMessages(accountId));
    if (error) dialogs.message(error, { kind: "error" });
  },

  /** @param {SocialProfile} live @param {string} accountId */
  _renderMessages(live, accountId) {
    if (social.messagesAvailable(live))
      return html`
        <div class="sa-section">
          <span class="sa-note">Direct messages are on for this account.</span>
          <lc-button size="sm" ghost icon="message-circle" @click=${() => open("social://messages")}>Open messages</lc-button>
        </div>
      `;
    return html`
      <div class="sa-section" data-enable-messages>
        <span class="sa-note">Reading and answering direct messages needs Meta's instagram_business_manage_messages permission. You sign in to Instagram once more to grant it.</span>
        <lc-button size="sm" icon="message-circle" ?disabled=${Boolean(this._busy)} @click=${() => this._enableMessages(accountId)}>
          ${this._busy === "messages" ? "Enabling…" : "Enable messages"}
        </lc-button>
      </div>
    `;
  },

  /** @param {{ replace?: boolean }} [options] */
  _renderTokenRow({ replace = false } = {}) {
    return html`
      <div class="sa-token">
        <lc-input class="sa-token-input" type="password" fullWidth placeholder="IGAA…"
          .value=${this._token}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._token = e.detail.value; }}></lc-input>
        <lc-button size="sm" data-token-submit ?disabled=${!this._token.trim() || Boolean(this._busy)} @click=${() => (replace ? this._replaceToken() : this._connectWithToken())}>
          ${this._busy === "token" ? (replace ? "Replacing…" : "Connecting…") : replace ? "Replace" : "Connect"}
        </lc-button>
      </div>
    `;
  },

  /** @param {{ replace?: boolean }} [options] */
  _renderTokenForm({ replace = false } = {}) {
    return html`
      <div class="sa-section sa-section-stack" data-token-form=${replace ? "replace" : "connect"}>
        <lc-button size="sm" ghost class="sa-toggle" icon=${this._tokenOpen ? "chevron-down" : "chevron-right"}
          @click=${() => { this._tokenOpen = !this._tokenOpen; }}>${replace ? "Replace the token" : "Paste a token"}</lc-button>
        ${this._tokenOpen ? html`
          <p class="sa-lead">${replace
            ? "A new long-lived token for this account, from the Meta dashboard. It takes the place of the one this browser holds."
            : "For testers of the Meta app. The token comes from the Meta dashboard."}</p>
          ${this._renderTokenRow({ replace })}
        ` : ""}
      </div>
    `;
  },

  _renderConnection() {
    const live = this._stored();
    const connection = social.connection(live);
    const badge = CONNECTION_BADGES[connection];
    const connected = connection === "connected";
    const account = this.accounts.find((entry) => entry.id === live.instagramAccountId) || null;
    const busy = Boolean(this._busy);
    const locale = document.documentElement.lang || "en";
    return html`
      <lc-card class="sa-card" icon="instagram" heading="Instagram connection" data-card="connection">
        <lc-badge slot="actions" soft size="xs" variant=${badge.variant}>${badge.label}</lc-badge>
        ${connected ? html`
          ${account?.expiresAt || live.insightsPulledAt ? html`
            <div class="sa-facts">
              ${account?.expiresAt ? html`<span>Token valid until ${formatDay(account.expiresAt)}.</span>` : ""}
              ${live.insightsPulledAt ? html`<span>Last pulled ${timeAgo(live.insightsPulledAt, locale)}.</span>` : ""}
            </div>
          ` : ""}
          <div class="sa-buttons">
            <lc-button size="sm" icon="refresh-cw" ?disabled=${busy} @click=${() => this._sync()}>
              ${this._busy === "sync" ? "Syncing…" : "Sync media"}
            </lc-button>
            <lc-button size="sm" icon="chart-line" ?disabled=${busy} @click=${() => this._pull()}>
              ${this._busy === "pull" ? "Pulling…" : "Pull insights"}
            </lc-button>
          </div>
          ${live.instagramAccountId ? this._renderMessages(live, live.instagramAccountId) : ""}
          ${this._renderTokenForm({ replace: true })}
        ` : html`
          <div class="sa-buttons">
            <lc-button size="sm" primary icon="instagram" ?disabled=${busy} @click=${() => this._connect()}>
              ${this._busy === "connect" ? "Connecting…" : connection === "none" ? "Connect Instagram" : "Reconnect"}
            </lc-button>
          </div>
          ${this._renderTokenForm()}
        `}
        ${live.instagramAccountId ? html`
          <div class="sa-section">
            <lc-button size="sm" ghost icon="unlink" ?disabled=${busy} @click=${() => this._disconnect()}>Disconnect</lc-button>
          </div>
        ` : ""}
      </lc-card>
    `;
  },

  async _delete() {
    if (!this.account?.id) return;
    if (!(await dialogs.confirm(`Delete account "${this.account.displayName || this.account.handle}"?`))) return;
    await deleteProfile(this.account.id);
    open("social://accounts");
  },

  /**
   * @param {string} label
   * @param {string | null | undefined} value
   * @param {keyof SocialProfile} key
   * @param {string} [placeholder]
   */
  _field(label, value, key, placeholder = "") {
    return html`
      <lc-input type="text" size="sm" fullWidth label=${label} placeholder=${placeholder}
        .value=${value || ""}
        @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ [key]: e.detail.value })}></lc-input>
    `;
  },

  /** @param {boolean} isNew */
  _renderDetails(isNew) {
    const a = this.account;
    const platform = getPlatform(a.platform);
    return html`
      <lc-card class="sa-card" icon="at-sign" heading="Details" data-card="details">
        <div class="sa-fields">
          <lc-select size="sm" fullWidth label="Platform" .value=${a.platform} .options=${PLATFORM_OPTIONS}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ platform: e.detail.value })}></lc-select>
          ${this._field("Handle", a.handle, "handle", "@yourhandle")}
          ${this._field("Display name", a.displayName, "displayName", "Your Brand")}
          ${this._field("Avatar URL", a.avatar, "avatar", "https://… or a library asset URI")}
          <lc-input class="sa-wide" type="text" size="sm" fullWidth label="Default hashtags" placeholder="#brand, #creator"
            .value=${(a.defaultHashtags || []).join(", ")}
            @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ defaultHashtags: e.detail.value.split(",").map((t) => t.trim()).filter(Boolean) })}></lc-input>
        </div>
        ${platform.captionLimit ? html`
          <span class="sa-note">${platform.label} captions: up to ${platform.captionLimit.toLocaleString()} chars, ${platform.hashtagLimit} hashtags max.</span>
        ` : ""}
        <div class="sa-save">
          ${isNew ? "" : html`
            <lc-switch size="sm" label="Use as default" ?checked=${this._isDefault}
              @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => this._setDefault(Boolean(e.detail.checked))}></lc-switch>
          `}
          <lc-button size="sm" primary icon="check" ?disabled=${!a.handle?.trim() || this.saving} @click=${() => this._save()}>
            ${this.saving ? "Saving…" : "Save"}
          </lc-button>
        </div>
      </lc-card>
    `;
  },

  _renderNew() {
    if (!social.available())
      return html`<div class="sa-grid" data-layout="new">${this._renderDetails(true)}</div>`;
    return html`
      <div class="sa-grid" data-layout="new">
        <lc-card class="sa-card" icon="instagram" heading="Log in with Instagram" data-card="login">
          <lc-badge slot="actions" soft size="xs" variant="success">Recommended</lc-badge>
          <p class="sa-lead">Instagram asks for these permissions once.</p>
          <ul class="sa-perms">
            ${PERMISSIONS.map(({ term, detail }) => html`
              <li class="sa-perm">
                <span class="sa-check"><lc-icon name="check" size="12"></lc-icon></span>
                <span><b>${term}</b> <span class="sa-dim">${detail}</span></span>
              </li>
            `)}
          </ul>
          <div class="sa-buttons sa-login">
            <lc-button size="sm" primary icon="instagram" ?disabled=${Boolean(this._busy)} @click=${() => this._connect()}>
              ${this._busy === "connect" ? "Connecting…" : "Log in with Instagram"}
            </lc-button>
          </div>
        </lc-card>
        <lc-card class="sa-card" icon="key" heading="Paste a token" data-card="token">
          <p class="sa-lead">For testers of the Meta app. The token comes from the Meta dashboard.</p>
          ${this._renderTokenRow()}
        </lc-card>
      </div>
      <lc-button size="sm" ghost class="sa-by-hand" data-by-hand icon=${this._byHand ? "chevron-down" : "chevron-right"}
        @click=${() => { this._byHand = !this._byHand; }}>Add by hand</lc-button>
      ${this._byHand ? html`<div class="sa-grid" data-layout="new">${this._renderDetails(true)}</div>` : ""}
    `;
  },

  _renderAccount() {
    const a = this.account;
    const platform = getPlatform(a.platform);
    const handle = String(a.handle || "").replace(/^@+/, "");
    const linked = a.platform === "instagram" && social.available();
    return html`
      <header class="sa-head">
        <lc-avatar size="lg" src=${a.avatar || ""} name=${a.displayName || handle}></lc-avatar>
        <div class="sa-head-text">
          <h1 class="sa-title">${handle ? `@${handle}` : "Account"}</h1>
          <span class="sa-sub">${platform.label} account</span>
        </div>
      </header>
      <div class="sa-grid" data-layout=${linked ? "account" : "single"}>
        ${linked ? this._renderConnection() : ""}
        ${this._renderDetails(false)}
      </div>
      <lc-button size="sm" ghost class="sa-delete" icon="trash-2" @click=${() => this._delete()}>Delete</lc-button>
    `;
  },

  render() {
    if (this.loading || !this.account) return html`<div class="sa-page"><span class="sa-note">Loading…</span></div>`;
    return html`
      <div class="sa-page">
        ${idFromUri(this.uri) === "new" ? this._renderNew() : this._renderAccount()}
      </div>
    `;
  },
});
