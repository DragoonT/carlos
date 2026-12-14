/** @import { Post, SocialProfile } from "../types.ts" */
/** @import { Prop } from "../types.ts" */
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { rankPosts } from "../../lib/posts.js";
import social from "../controllers/social.js";
import { open } from "../../uri.js";
import { openContextMenu } from "../../views/context-menu.js";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "draft", label: "Drafts" },
  { id: "posted", label: "Posted" },
];

const LINKS = [
  { label: "Calendar", icon: "calendar-days", uri: "social://posts?view=calendar" },
  { label: "Experiments", icon: "flask-conical", uri: "social://experiments" },
  { label: "Results", icon: "chart-column", uri: "insights://results" },
  { label: "Defaults", icon: "sliders-horizontal", uri: "settings://project" },
];

export const newPost = async () => {
  const draft = social.newPost({ title: "New post" });
  await social.savePost(draft);
  open(`social://post/${draft.id}`);
};

export default defineComponent({
  tag: "social-sidebar",
  style: true,
  props: {
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    filter: T.string({ defaultValue: "all", sync: "local" }),
  },

  /** @param {MouseEvent} e */
  _showMenu(e) {
    openContextMenu(e, {
      anchor: /** @type {Element} */ (e.currentTarget),
      position: "bottom-right",
      items: [
        { label: "New post", icon: "send", action: () => newPost() },
        { label: "New account", icon: "user-plus", action: () => open("social://account/new") },
      ],
    });
  },

  _visible() {
    const posts = this.filter === "all" ? this.posts : this.posts.filter((p) => p.status === this.filter);
    return rankPosts(posts, 12);
  },

  /** @param {Post} post */
  _renderPost(post) {
    const status = social.status(post.status);
    const first = post.profileIds?.[0] ? this.profiles.find((p) => p.id === post.profileIds?.[0]) : null;
    return html`
      <button class="ss-post" data-post=${post.id} @click=${() => open(`social://post/${post.id}`)}>
        <lc-icon name=${status.icon} size="13" style="color:${status.color}"></lc-icon>
        <span class="ss-post-body">
          <span class="ss-post-title">${post.title || "(untitled)"}</span>
          <span class="ss-post-meta">${status.label}${first ? ` · @${first.handle.replace(/^@/, "")}` : ""}${(post.profileIds?.length || 0) > 1 ? ` +${(post.profileIds?.length || 0) - 1}` : ""}</span>
        </span>
      </button>
    `;
  },

  render() {
    const visible = this._visible();
    return html`
      <div class="ss-root">
        <lc-sidebar-section label="Posts" .count=${this.posts.length} ?fill=${true}>
          <lc-button slot="actions" size="xs" ghost icon="plus" @click=${(/** @type {MouseEvent} */ e) => this._showMenu(e)}>New</lc-button>
          <div class="ss-body">
            <div class="ss-chips">
              ${FILTERS.map((f) => html`
                <lc-tag size="sm" clickable ?selected=${this.filter === f.id} @click=${() => { this.filter = f.id; }}>${f.label}</lc-tag>
              `)}
            </div>
            ${visible.length
              ? html`<div class="ss-posts">${visible.map((post) => this._renderPost(post))}</div>`
              : html`
                <div class="ss-empty">
                  ${this.posts.length ? "No posts here." : "No posts yet."}
                  ${this.posts.length ? "" : html`<lc-button ghost size="sm" icon="send" class="mt-2" @click=${() => newPost()}>New post</lc-button>`}
                </div>
              `}
            ${this.posts.length > visible.length || this.posts.length > 12 ? html`
              <lc-button ghost size="sm" class="self-start" @click=${() => open("social://posts")}>See all ${this.posts.length}</lc-button>
            ` : ""}
          </div>
        </lc-sidebar-section>
        <lc-sidebar-section label="Accounts" .count=${this.profiles.length}>
          <lc-button slot="actions" size="xs" ghost icon="users" @click=${() => open("settings://project")}>Manage</lc-button>
          <div class="ss-body">
            ${this.profiles.length
              ? this.profiles.map((p) => html`
                <button class="ss-post" @click=${() => open(`social://account/${p.id}`)}>
                  <lc-icon name="at-sign" size="13"></lc-icon>
                  <span class="ss-post-body">
                    <span class="ss-post-title">${p.handle || p.displayName || "Account"}</span>
                    <span class="ss-post-meta">${p.platform || ""}</span>
                  </span>
                </button>
              `)
              : html`<div class="ss-empty">No accounts yet.</div>`}
          </div>
        </lc-sidebar-section>
        <div class="ss-links">
          ${LINKS.map((l) => html`
            <lc-button ghost size="sm" icon=${l.icon} @click=${() => open(l.uri)}>${l.label}</lc-button>
          `)}
        </div>
      </div>
    `;
  },
});
