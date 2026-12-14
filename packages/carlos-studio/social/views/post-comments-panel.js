import { dialogs } from "../../host/index.js";
import social from "../controllers/social.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { loaded } from "@lightstart/components/feedback/async.js";

/** @import { CommentTarget, Post, Prop, SocialProfile } from "../types.ts" */
/** @import { InstagramComment } from "../types.ts" */

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {SocialProfile} profile */
const handleOf = (profile) => String(profile.handle || profile.displayName || "").replace(/^@+/, "");

/** @param {InstagramComment} comment */
const authorOf = (comment) => comment.username || comment.from?.username || "";

/** @param {string} mediaId */
const composerKey = (mediaId) => `new:${mediaId}`;

export default defineComponent({
  tag: "social-post-comments-panel",
  props: {
    post: /** @type {Prop<Post | null>} */ (T.object({ attribute: false, defaultValue: null })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ attribute: false, defaultValue: [] })),
    _active: "",
    _commentsEnabled: /** @type {Prop<Record<string, boolean>>} */ (T.object({ defaultValue: {} })),
    _reply: /** @type {Prop<{ open: string, drafts: Record<string, string> }>} */ (T.object({ defaultValue: { open: "", drafts: {} } })),
    _busy: "",
    _checked: /** @type {Prop<Set<string>>} */ (T.object({ reactive: false, defaultValue: () => new Set() })),
  },

  updated() {
    const post = this.post;
    const target = this._activeTarget();
    if (!post || !target) return;
    const key = `${post.id}:${target.mediaId}`;
    if (this._checked.has(key)) return;
    this._checked.add(key);
    return social.checkComments(post.id, target.profileId).catch(() => []);
  },

  /** @returns {CommentTarget[]} */
  _targets() {
    const post = this.post;
    if (!post || !social.available()) return [];
    /** @type {CommentTarget[]} */
    const targets = [];
    for (const [profileId, publication] of Object.entries(post.publications)) {
      const profile = this.profiles.find((entry) => entry.id === profileId);
      if (publication.mediaId && profile) targets.push({ profileId, mediaId: publication.mediaId, profile });
    }
    return targets;
  },

  /** @returns {CommentTarget | null} */
  _activeTarget() {
    const targets = this._targets();
    return targets.find((target) => target.profileId === this._active) || targets[0] || null;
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
   * @param {string} key
   * @param {string} text
   */
  _setDraft(key, text) {
    this._reply = { ...this._reply, drafts: { ...this._reply.drafts, [key]: text } };
  },

  /** @param {string} key */
  _clearDraft(key) {
    const drafts = Object.fromEntries(Object.entries(this._reply.drafts).filter(([entry]) => entry !== key));
    this._reply = { open: this._reply.open === key ? "" : this._reply.open, drafts };
  },

  /** @param {string} commentId */
  _toggleReply(commentId) {
    this._reply = { ...this._reply, open: this._reply.open === commentId ? "" : commentId };
  },

  /**
   * @param {CommentTarget} target
   * @param {boolean} enabled
   */
  async _setEnabled(target, enabled) {
    const post = this.post;
    if (!post) return;
    const previous = this._commentsEnabled[target.mediaId] ?? true;
    this._commentsEnabled = { ...this._commentsEnabled, [target.mediaId]: enabled };
    const answer = await this._run(`toggle:${target.mediaId}`, () => social.setCommentsEnabled(post.id, target.profileId, enabled));
    if (!answer) this._commentsEnabled = { ...this._commentsEnabled, [target.mediaId]: previous };
  },

  /** @param {CommentTarget} target */
  async _refresh(target) {
    const post = this.post;
    if (!post) return;
    await this._run(`refresh:${target.mediaId}`, () => social.checkComments(post.id, target.profileId));
  },

  /** @param {CommentTarget} target */
  async _comment(target) {
    const post = this.post;
    const key = composerKey(target.mediaId);
    const text = (this._reply.drafts[key] || "").trim();
    if (!post || !text) return;
    const sent = await this._run(`comment:${target.mediaId}`, () => social.createComment(post.id, target.profileId, text));
    if (sent) this._clearDraft(key);
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   */
  async _sendReply(target, comment) {
    const post = this.post;
    const text = (this._reply.drafts[comment.id] || "").trim();
    if (!post || !text) return;
    const sent = await this._run(`reply:${comment.id}`, () => social.replyComment(post.id, target.profileId, comment.id, text));
    if (sent) this._clearDraft(comment.id);
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   */
  async _hide(target, comment) {
    const post = this.post;
    if (!post) return;
    await this._run(`hide:${comment.id}`, () => social.hideComment(post.id, target.profileId, comment.id, !comment.hidden));
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   */
  async _delete(target, comment) {
    const post = this.post;
    if (!post) return;
    const author = authorOf(comment);
    const prompt = author ? `Delete the comment from @${author}? This cannot be undone.` : "Delete this comment? This cannot be undone.";
    if (!(await dialogs.confirm(prompt, { confirmLabel: "Delete" }))) return;
    await this._run(`delete:${comment.id}`, () => social.deleteComment(post.id, target.profileId, comment.id));
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   * @param {boolean} topLevel
   */
  _renderCommentActions(target, comment, topLevel) {
    const busy = Boolean(this._busy);
    return html`
      ${topLevel
        ? html`<lc-button size="xs" variant="ghost" @click=${() => this._toggleReply(comment.id)}>Reply</lc-button>`
        : ""}
      <lc-button size="xs" variant="ghost" ?disabled=${busy} @click=${() => this._hide(target, comment)}>${comment.hidden ? "Unhide" : "Hide"}</lc-button>
      <lc-button size="xs" variant="ghost" ?disabled=${busy} @click=${() => this._delete(target, comment)}>Delete</lc-button>
    `;
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   * @param {boolean} topLevel
   */
  _renderComment(target, comment, topLevel) {
    const author = authorOf(comment);
    return html`
      <lc-comment
        author=${author || "Instagram user"}
        at=${comment.timestamp || ""}
        body=${comment.text || ""}
        href=${author ? `https://www.instagram.com/${author}` : ""}
        ?concealed=${Boolean(comment.hidden)}
        .actions=${() => this._renderCommentActions(target, comment, topLevel)}
      ></lc-comment>
    `;
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   */
  _renderReplyComposer(target, comment) {
    const draft = this._reply.drafts[comment.id] || "";
    const author = authorOf(comment);
    return html`
      <div class="flex flex-col gap-1.5 pl-10">
        <lc-textarea rows="2" fullWidth placeholder=${author ? `Reply to @${author}` : "Reply"}
          .value=${draft}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setDraft(comment.id, e.detail.value)}></lc-textarea>
        <div class="flex items-center justify-end gap-1.5">
          <lc-button size="sm" variant="ghost" @click=${() => this._toggleReply(comment.id)}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${!draft.trim() || Boolean(this._busy)}
            @click=${() => this._sendReply(target, comment)}>Reply</lc-button>
        </div>
      </div>
    `;
  },

  /**
   * @param {CommentTarget} target
   * @param {InstagramComment} comment
   */
  _renderThread(target, comment) {
    const replies = comment.replies?.data || [];
    return html`
      <div class="flex flex-col gap-2">
        ${this._renderComment(target, comment, true)}
        ${this._reply.open === comment.id ? this._renderReplyComposer(target, comment) : ""}
        ${replies.length
          ? html`<div class="flex flex-col gap-2 pl-10">${replies.map((reply) => this._renderComment(target, reply, false))}</div>`
          : ""}
      </div>
    `;
  },

  /** @param {CommentTarget} target */
  _renderPanel(target) {
    const post = /** @type {Post} */ (this.post);
    const res = social.comments(post.id, target.profileId);
    const enabled = this._commentsEnabled[target.mediaId] ?? true;
    const busy = Boolean(this._busy);
    const draft = this._reply.drafts[composerKey(target.mediaId)] || "";
    const header = html`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <lc-switch size="sm" label="Comments enabled" ?checked=${enabled} ?disabled=${!res || busy}
          @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => this._setEnabled(target, e.detail.checked)}></lc-switch>
        <lc-button size="sm" variant="ghost" ?disabled=${!res || busy} @click=${() => this._refresh(target)}>
          <lc-icon name="refresh-cw" size="13"></lc-icon> Refresh
        </lc-button>
      </div>
    `;
    if (!res)
      return html`
        ${header}
        <span class="text-[11px] text-muted">Connect @${handleOf(target.profile)} to read the comments.</span>
      `;
    return html`
      ${header}
      ${loaded(res, (rows) => html`<div class="flex flex-col gap-3">${rows.map((comment) => this._renderThread(target, comment))}</div>`, {
        empty: () => html`<lc-empty-state size="sm" icon="message-circle" description="No comments yet."></lc-empty-state>`,
        loading: () => html`<div class="flex justify-center py-4"><lc-spinner size="sm"></lc-spinner></div>`,
        error: (error) => html`<lc-alert variant="error">${messageOf(error)}</lc-alert>`,
      })}
      <div class="flex flex-col gap-1.5">
        <lc-textarea rows="2" fullWidth placeholder="Add a comment"
          .value=${draft}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setDraft(composerKey(target.mediaId), e.detail.value)}></lc-textarea>
        <lc-button size="sm" variant="primary" class="self-end" ?disabled=${!draft.trim() || busy}
          @click=${() => this._comment(target)}>Comment</lc-button>
      </div>
    `;
  },

  render() {
    const targets = this._targets();
    const active = this._activeTarget();
    if (!active) return "";
    const index = targets.indexOf(active);
    return html`
      <div class="flex flex-col gap-3">
        ${targets.length > 1
          ? html`
            <lc-tabs variant="underline" .activeTab=${index}
              @tab-change=${(/** @type {CustomEvent<number>} */ e) => { this._active = targets[e.detail]?.profileId || ""; }}>
              ${targets.map((target) => html`<button slot="tab">@${handleOf(target.profile)}</button>`)}
              <div slot="panel" class="flex flex-col gap-3 pt-3">${this._renderPanel(active)}</div>
            </lc-tabs>
          `
          : html`<div class="flex flex-col gap-3">${this._renderPanel(active)}</div>`}
      </div>
    `;
  },
});
