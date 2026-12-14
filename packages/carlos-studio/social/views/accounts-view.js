import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { timeAgo } from "@lightstart/components/utils/time-ago.js";
import { getPlatform } from "../lib/platforms.js";
import { postCountsByProfile } from "../lib/posts.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Post, Prop, SocialProfile } from "../types.ts" */

/** @type {Record<string, { label: string, variant: string }>} */
const CONNECTION = {
  connected: { label: "Connected", variant: "success" },
  none: { label: "Not connected", variant: "default" },
  expired: { label: "Expired", variant: "warning" },
};

export default defineComponent({
  tag: "social-accounts-view",
  style: true,
  mixins: [withInstagramAccounts],
  props: {
    uri: "",
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    instagramSyncedAt: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {}, sync: "social" })),
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    return social.refresh();
  },

  /** @param {SocialProfile} profile */
  _connection(profile) {
    if (profile.platform !== "instagram" || !social.available()) return null;
    const state = social.connection(profile);
    return CONNECTION[state] ?? { label: state, variant: "warning" };
  },

  _columns() {
    const counts = postCountsByProfile(this.posts);
    return [
      {
        name: "Account",
        sortValue: (/** @type {SocialProfile} */ profile) => profile.handle,
        render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) => html`
          <span class="sav-account">
            <span class="sav-avatar" style=${profile.avatar ? `background-image:url(${profile.avatar})` : ""}>
              ${profile.avatar ? "" : html`<lc-icon name=${getPlatform(profile.platform).icon} size="16"></lc-icon>`}
            </span>
            <span class="sav-names">
              <strong>@${profile.handle}</strong>
              ${profile.displayName ? html`<span>${profile.displayName}</span>` : ""}
            </span>
          </span>`,
      },
      { name: "Platform", sortValue: (/** @type {SocialProfile} */ profile) => profile.platform, render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) => getPlatform(profile.platform).label },
      {
        name: "Instagram",
        sortValue: (/** @type {SocialProfile} */ profile) => this._connection(profile)?.label ?? "",
        render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) => {
          const state = this._connection(profile);
          return state ? html`<lc-badge size="sm" soft variant=${state.variant}>${state.label}</lc-badge>` : "";
        },
      },
      {
        name: "Messages",
        sortValue: (/** @type {SocialProfile} */ profile) => (social.available() && social.messagesAvailable(profile) ? 1 : 0),
        render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) =>
          this._connection(profile)?.label === "Connected" ? (social.messagesAvailable(profile) ? "On" : "Off") : "",
      },
      {
        name: "Synced",
        sortValue: (/** @type {SocialProfile} */ profile) => this.instagramSyncedAt[profile.id] ?? "",
        render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) => (this.instagramSyncedAt[profile.id] ? timeAgo(this.instagramSyncedAt[profile.id]) : ""),
      },
      { name: "Posts", align: "right", sortValue: (/** @type {SocialProfile} */ profile) => counts[profile.id] ?? 0, render: (/** @type {unknown} */ _v, /** @type {SocialProfile} */ profile) => String(counts[profile.id] ?? 0) },
    ];
  },

  render() {
    return html`
      <div class="sav-page">
        <lc-data-table
          data-social-accounts
          .columns=${this._columns()}
          .rows=${this.profiles}
          .selectRow=${(/** @type {SocialProfile} */ profile) => open(`social://account/${profile.id}`)}
          emptyMessage="No accounts yet."
        ></lc-data-table>
      </div>
    `;
  },
});
