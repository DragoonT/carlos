import { dialogs } from "../../host/index.js";
import { runningExtensions } from "@lightstart/app";
import social from "../controllers/social.js";
import { whenStudioReady } from "../../ready.js";
import { crm } from "../lib/units.js";
import { open } from "../../uri.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { loaded } from "@lightstart/components/feedback/async.js";
import { assetUrls } from "../../host/assets.js";
import { COMMENT_TABS, commentAge, groupByPost, isOpen, itemsForTab } from "../lib/comments.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";

/** @import { CommentItem, CommentsInbox, Post, Prop, SavedReply, SocialProfile } from "../types.ts" */

const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif)$/i;

/** @type {Record<string, string>} */
const TAB_LABEL = { unanswered: "Unanswered", all: "All", hidden: "Hidden" };

/** @type {Record<string, string>} */
const EMPTY_TEXT = {
  unanswered: "Every comment has an answer.",
  all: "No comments on the posts of the last 90 days.",
  hidden: "No hidden comments.",
};

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {CommentItem} item */
const authorOf = (item) => item.comment.username || item.comment.from?.username || "";

/** @param {SocialProfile} profile */
const handleOf = (profile) => String(profile.handle || profile.displayName || "").replace(/^@+/, "");

/** @param {CommentItem} item */
const itemKey = (item) => `${item.postId}:${item.profileId}:${item.comment.id}`;

/** @param {string | undefined} at */
const isoOf = (at) => {
  const ms = Date.parse(at || "");
  return Number.isFinite(ms) ? new Date(ms).toISOString() : new Date().toISOString();
};

/** @param {Post} post */
const thumbUriOf = (post) => post.coverUri || post.assets.find((uri) => IMAGE_RE.test(uri)) || "";

/** @param {string} id */
const installed = (id) => runningExtensions.value.includes(id);
const canMessage = () => typeof (/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (social))).sendMessage === "function";

export default defineComponent({
  tag: "social-comments-view",
  style: true,
  mixins: [withInstagramAccounts],
  props: {
    scope: T.string({ defaultValue: "all", sync: "social" }),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    savedReplies: /** @type {Prop<SavedReply[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    _tab: "unanswered",
    _target: "",
    _mode: "public",
    _draft: "",
    _busy: "",
    _thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    _newReply: /** @type {Prop<{ title: string, text: string } | null>} */ (T.object({ defaultValue: null })),
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    if (!social.available()) return;
    this.$own(social.commentsInbox().subscribe((inbox) => {
      if (inbox) this._loadThumbs(inbox.items);
    }));
    return this._check();
  },

  async _check() {
    await social.syncRecent().catch((error) => console.warn("[social] syncing Instagram posts failed:", error));
    await Promise.allSettled(social.commentTargets().map(({ post, profile }) => social.checkComments(post.id, profile.id)));
    await social.commentsInbox().refresh().catch(() => null);
  },

  /** @param {CommentItem[]} items */
  async _loadThumbs(items) {
    /** @type {Map<string, Post>} */
    const missing = new Map();
    for (const { post } of items) if (!(post.id in this._thumbs)) missing.set(post.id, post);
    if (!missing.size) return;
    const posts = [...missing.values()];
    const urls = await assetUrls(posts.map(thumbUriOf).filter(Boolean));
    const next = { ...this._thumbs };
    for (const post of posts) next[post.id] = urls[thumbUriOf(post)] || post.remoteMedia?.thumbnailUrl || "";
    this._thumbs = next;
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

  /**
   * @param {CommentItem} item
   * @param {string} mode
   */
  _select(item, mode) {
    this._target = itemKey(item);
    this._mode = mode;
    requestAnimationFrame(() => /** @type {HTMLTextAreaElement | null} */ (this.querySelector("[data-reply-text] textarea"))?.focus());
  },

  /** @param {CommentsInbox} inbox */
  _selected(inbox) {
    return inbox.items.find((item) => itemKey(item) === this._target) || null;
  },

  /**
   * @param {CommentsInbox} inbox
   * @param {string} mode
   */
  async _send(inbox, mode) {
    const item = this._selected(inbox);
    const text = this._draft.trim();
    if (!item || !text) return;
    const sent = await this._run(`send:${itemKey(item)}`, () =>
      (mode === "private"
        ? social.replyPrivately(item.postId, item.profileId, item.comment.id, text)
        : social.replyComment(item.postId, item.profileId, item.comment.id, text)
      ).then(() => true),
    );
    if (!sent) return;
    this._draft = "";
    this._target = "";
    dialogs.message(mode === "private" ? `Sent @${authorOf(item)} a private reply.` : `Replied to @${authorOf(item)}.`, { kind: "info" });
  },

  /** @param {CommentItem} item */
  _hide(item) {
    return this._run(`hide:${itemKey(item)}`, () => social.hideComment(item.postId, item.profileId, item.comment.id, !item.hidden));
  },

  /** @param {CommentItem} item */
  _addContact(item) {
    const handle = authorOf(item);
    return this._run(`contact:${itemKey(item)}`, async () => {
      const contact = await crm.upsertContactFromInteraction({
        platform: "instagram",
        handle,
        igUserId: item.comment.from?.id,
        accountId: item.profileId,
        kind: "comment",
        at: isoOf(item.comment.timestamp),
        text: item.comment.text || "",
      });
      dialogs.message(`Added @${handle} to contacts.`, { kind: "info" });
      return contact;
    });
  },

  /** @param {SavedReply} reply */
  _use(reply) {
    this._draft = reply.text;
  },

  async _saveReply() {
    const draft = this._newReply;
    if (!draft?.title.trim() || !draft.text.trim()) return;
    const saved = await this._run("save-reply", () => social.saveReply({ title: draft.title.trim(), text: draft.text.trim() }));
    if (saved) this._newReply = null;
  },

  /** @param {CommentItem} item */
  _renderActions(item) {
    const busy = Boolean(this._busy);
    const showAccount = this.scope === "all" && this.profiles.length > 1;
    return html`
      <span class="cv-context">
        ${showAccount ? html`<lc-badge soft dot size="xs">@${handleOf(item.profile)}</lc-badge>` : ""}
        <span>on ${item.post.title || "a post"}</span>
        ${this._tab !== "unanswered" && item.answered ? html`<lc-badge soft size="xs" variant="success">Answered</lc-badge>` : ""}
      </span>
      <lc-button size="xs" ghost data-action="reply" @click=${() => this._select(item, "public")}>Reply</lc-button>
      ${canMessage()
        ? html`<lc-button size="xs" ghost data-action="reply-private" @click=${() => this._select(item, "private")}>Reply privately</lc-button>`
        : ""}
      <lc-button size="xs" ghost data-action="hide" ?disabled=${busy} @click=${() => this._hide(item)}>${item.hidden ? "Unhide" : "Hide"}</lc-button>
      ${installed("crm")
        ? html`<lc-button size="xs" ghost data-action="contact" ?disabled=${busy} @click=${() => this._addContact(item)}>Add to contacts</lc-button>`
        : ""}
    `;
  },

  /** @param {CommentItem} item */
  _renderRow(item) {
    const author = authorOf(item);
    const thumb = this._thumbs[item.postId];
    return html`
      <div class="cv-row" data-comment=${item.comment.id} ?data-selected=${itemKey(item) === this._target}>
        <lc-comment
          author=${author || "Instagram user"}
          at=${item.comment.timestamp || ""}
          body=${item.comment.text || ""}
          href=${author ? `https://www.instagram.com/${author}` : ""}
          ?concealed=${item.hidden}
          .actions=${() => this._renderActions(item)}
        ></lc-comment>
        <button class="cv-thumb" title=${item.post.title || ""} @click=${() => open(`social://post/${item.postId}?tab=comments`)}>
          ${thumb ? html`<img src=${thumb} alt="" />` : html`<lc-icon name="image" size="16"></lc-icon>`}
        </button>
      </div>
    `;
  },

  /** @param {CommentsInbox} inbox */
  _renderList(inbox) {
    const rows = itemsForTab(inbox.items, this._tab);
    return html`
      <lc-card class="cv-list" icon="message-circle" heading=${TAB_LABEL[this._tab] || "Comments"} padding="none">
        <span slot="actions" class="cv-muted">Newest first</span>
        ${rows.length
          ? rows.map((item) => this._renderRow(item))
          : html`<lc-empty-state size="sm" icon="message-circle" description=${EMPTY_TEXT[this._tab] || ""}></lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {CommentsInbox} inbox */
  _renderReply(inbox) {
    const item = this._selected(inbox);
    const author = item ? authorOf(item) : "";
    const busy = Boolean(this._busy);
    const ready = Boolean(item && this._draft.trim()) && !busy;
    return html`
      <lc-card class="cv-reply" icon="reply" heading=${item ? `Reply to ${author || "the comment"}` : "Reply"}>
        ${item
          ? html`<p class="cv-quote">${item.comment.text || ""} <span class="cv-muted">${commentAge(item.comment.timestamp, Date.now())}</span></p>`
          : html`<p class="cv-muted">Pick a comment to reply to.</p>`}
        <lc-textarea data-reply-text rows="5" fullWidth placeholder="Write a reply" .value=${this._draft}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._draft = e.detail.value; }}></lc-textarea>
        <div class="cv-buttons">
          <lc-button size="sm" data-send="public" ?primary=${this._mode !== "private"} ?disabled=${!ready}
            @click=${() => this._send(inbox, "public")}>Reply</lc-button>
          ${canMessage()
            ? html`<lc-button size="sm" data-send="private" ?primary=${this._mode === "private"} ?disabled=${!ready}
                @click=${() => this._send(inbox, "private")}>Reply privately</lc-button>`
            : ""}
        </div>
      </lc-card>
    `;
  },

  _renderSaved() {
    const draft = this._newReply;
    return html`
      <lc-card class="cv-saved" icon="bookmark" heading="Saved replies" padding="none">
        ${draft ? "" : html`<lc-button slot="actions" size="xs" ghost icon="plus" data-add-reply @click=${() => { this._newReply = { title: "", text: "" }; }}>Add</lc-button>`}
        ${this.savedReplies.map((reply) => html`
          <lc-list-row flat class="cv-saved-row" data-saved-reply=${reply.id} label=${reply.title} hint=${reply.text}>
            <span slot="trailing" class="cv-buttons">
              <lc-button size="xs" ghost data-use @click=${(/** @type {Event} */ e) => { e.stopPropagation(); this._use(reply); }}>Use</lc-button>
              <lc-button size="xs" ghost iconOnly icon="trash-2" title="Remove"
                @click=${(/** @type {Event} */ e) => { e.stopPropagation(); social.removeReply(reply.id); }}></lc-button>
            </span>
          </lc-list-row>
        `)}
        ${draft
          ? html`
            <div class="cv-form" data-reply-form>
              <lc-input size="sm" fullWidth placeholder="Title" .value=${draft.title}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._newReply = { ...draft, title: e.detail.value }; }}></lc-input>
              <lc-textarea rows="3" fullWidth placeholder="The reply" .value=${draft.text}
                @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._newReply = { ...draft, text: e.detail.value }; }}></lc-textarea>
              <div class="cv-buttons">
                <lc-button size="sm" primary ?disabled=${!draft.title.trim() || !draft.text.trim() || Boolean(this._busy)} @click=${() => this._saveReply()}>Save</lc-button>
                <lc-button size="sm" ghost @click=${() => { this._newReply = null; }}>Cancel</lc-button>
              </div>
            </div>
          `
          : this.savedReplies.length
            ? ""
            : html`<lc-empty-state size="sm" icon="bookmark" description="Save the answers you give often."></lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {CommentsInbox} inbox */
  _renderNotice(inbox) {
    const groups = groupByPost(inbox.items.filter(isOpen));
    if (!groups.length) return "";
    const counts = groups.map((group) => `${group.items.length} on ${group.post.title || "a post"}`).join(", ");
    const oldest = groups.flatMap((group) => group.items).at(-1);
    const waited = oldest ? commentAge(oldest.comment.timestamp, Date.now()) : "";
    return html`<lc-alert class="cv-notice" variant="info">Unanswered: ${counts}.${waited ? ` The oldest has waited ${waited}.` : ""}</lc-alert>`;
  },

  /** @param {CommentsInbox} inbox */
  _renderTabs(inbox) {
    /** @type {Record<string, number>} */
    const counts = { unanswered: inbox.unanswered, hidden: inbox.hidden };
    return html`
      <lc-segmented size="sm" class="cv-tabs" .value=${this._tab}
        .options=${COMMENT_TABS.map((tab) => ({ value: tab, label: counts[tab] ? `${TAB_LABEL[tab]} ${counts[tab]}` : TAB_LABEL[tab] }))}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._tab = e.detail.value; }}></lc-segmented>
    `;
  },

  /** @param {CommentsInbox} inbox */
  _renderInbox(inbox) {
    return html`
      <div class="cv-top">${this._renderTabs(inbox)}</div>
      <div class="cv-grid">
        ${this._renderList(inbox)}
        <div class="cv-side">
          ${this._renderReply(inbox)}
          ${this._renderSaved()}
          ${this._renderNotice(inbox)}
        </div>
      </div>
    `;
  },

  _renderUnavailable() {
    if (!social.available())
      return html`<lc-empty-state icon="message-circle" title="No Instagram here" description="This app does not include Instagram."></lc-empty-state>`;
    return html`
      <lc-empty-state icon="message-circle" title="Connect an account" description="Connect an Instagram account to read and answer its comments.">
        <lc-button primary size="sm" @click=${() => open("social://account/new")}>Add account</lc-button>
      </lc-empty-state>
    `;
  },

  render() {
    const connected = this.accounts.length > 0 && this.profiles.some((profile) => social.connection(profile) === "connected");
    return html`
      <div class="cv-inner">
        ${connected
          ? loaded(social.commentsInbox(), (inbox) => this._renderInbox(inbox), {
              error: (error) => html`<lc-alert variant="error">${messageOf(error)}</lc-alert>`,
            })
          : this._renderUnavailable()}
      </div>
    `;
  },
});
