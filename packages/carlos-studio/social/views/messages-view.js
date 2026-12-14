/**
 * The Messages page: the direct-message threads of the accounts in scope,
 * the picked thread with its reply window and a composer, the person it is
 * with as a contact, and the saved replies one click away.
 */
import { dialogs } from "../../host/index.js";
import { runningExtensions } from "@lightstart/app";
import social from "../controllers/social.js";
import { whenStudioReady } from "../../ready.js";
import { crm } from "../lib/units.js";
import { open } from "../../uri.js";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { loaded } from "@lightstart/components/feedback/async.js";
import {
  attachmentsOf,
  isInbound,
  lastLine,
  messageAge,
  messagesOf,
  messageText,
  parseTime,
  replyWindow,
  windowLabel,
} from "../lib/messages.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";

/** @import { Prop, SavedReply, SocialProfile } from "../types.ts" */
/** @import { Contact } from "../types.ts" */
/** @import { InstagramConversationDetail, InstagramMessage } from "../types.ts" */
/** @import { inboxItem } from "../lib/messages.js" */

const HOUR_MS = 3_600_000;
const URGENT_MS = 4 * HOUR_MS;

const TABS = [
  { value: "open", label: "Open" },
  { value: "done", label: "Done" },
];

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {number} n @param {string} noun */
const plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;

/** @param {string | null | undefined} handle */
const bare = (handle) => String(handle || "").replace(/^@+/, "").toLowerCase();

/** @param {string | null | undefined} graphTime */
const isoOf = (graphTime) => {
  const at = parseTime(graphTime);
  return Number.isNaN(at) ? "" : new Date(at).toISOString();
};

/** @param {{ open: boolean, closesAt: string | null }} reply */
const windowVariant = (reply) => {
  if (!reply.open || !reply.closesAt) return "default";
  return parseTime(reply.closesAt) - Date.now() <= URGENT_MS ? "danger" : "warning";
};

export default defineComponent({
  tag: "social-messages-view",
  style: true,
  mixins: [withInstagramAccounts],
  props: {
    uri: "",
    scope: T.string({ defaultValue: "all", sync: "social" }),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    savedReplies: /** @type {Prop<SavedReply[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    messagesDone: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    tab: "open",
    selected: "",
    _draft: "",
    _busy: "",
    _contactsAt: 0,
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    if (!social.available()) return;
    return social.checkMessages().catch(() => []);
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

  /** @param {ReturnType<typeof inboxItem>} item */
  _select(item) {
    if (this.selected === item.conversation.id) return;
    this.selected = item.conversation.id;
    this._draft = "";
  },

  /** @param {ReturnType<typeof inboxItem>} item */
  async _send(item) {
    const text = this._draft.trim();
    if (!text) return;
    const sent = await this._run("send", () => social.sendMessage(item.profileId, item.other.id, text));
    if (sent) this._draft = "";
  },

  /** @param {ReturnType<typeof inboxItem>} item */
  _done(item) {
    if (item.done) social.reopenConversation(item.conversation.id);
    else social.markConversationDone(item.conversation.id);
  },

  /** @param {ReturnType<typeof inboxItem>} item @returns {Contact | null} */
  _contactOf(item) {
    if (!runningExtensions.value.includes("crm")) return null;
    const handle = bare(item.other.username);
    const contacts = /** @type {Contact[]} */ (crm.listContacts());
    return (
      contacts.find((contact) => item.other.id && contact.igUserId === item.other.id) ??
      contacts.find((contact) => handle && contact.platform === "instagram" && bare(contact.handle) === handle) ??
      null
    );
  },

  /** @param {ReturnType<typeof inboxItem>} item @param {InstagramMessage[]} messages */
  async _addContact(item, messages) {
    const said = [...messages].reverse().find((message) => isInbound(message, item.selfId)) ?? null;
    const saved = await this._run("contact", () =>
      crm.upsertContactFromInteraction({
        platform: "instagram",
        handle: item.other.username,
        igUserId: item.other.id,
        accountId: item.profileId,
        kind: "message",
        at: isoOf(said?.created_time) || new Date().toISOString(),
        text: messageText(said),
      }),
    );
    if (saved) this._contactsAt = Date.now();
  },

  _renderEnable() {
    const connected = this.profiles.find((profile) => social.connection(profile) === "connected") ?? null;
    return html`
      <div class="smv-empty">
        <lc-empty-state icon="message-circle" title="No messages here yet"
          description=${connected
            ? "Enable messages on the account page. Instagram asks once for the permission to read and answer direct messages."
            : "Connect an Instagram account, then enable messages on its account page."}>
          <lc-button variant="primary" @click=${() => open(`social://account/${connected ? connected.id : "new"}`)}>
            ${connected ? `Open @${bare(connected.handle)}` : "Connect an account"}
          </lc-button>
        </lc-empty-state>
      </div>
    `;
  },

  /** @param {ReturnType<typeof inboxItem>} item @param {boolean} active */
  _renderRow(item, active) {
    const handle = item.other.username || "Instagram user";
    return html`
      <lc-list-row flat data-conversation=${item.conversation.id} ?selected=${active} ?unread=${item.inbound && !item.done}
        label=${handle} hint=${lastLine(item.conversation, item.selfId)}
        meta=${messageAge(item.last?.created_time || item.conversation.updated_time)}
        @select=${() => this._select(item)}>
        <lc-avatar slot="leading" size="sm" name=${handle}></lc-avatar>
      </lc-list-row>
    `;
  },

  /** @param {{ kind: "image" | "video" | "file", url: string }} media @param {boolean} outbound */
  _renderMedia(media, outbound) {
    return html`
      <div class=${outbound ? "smv-media smv-media-out" : "smv-media"}>
        ${media.kind === "file"
          ? html`<lc-link href=${media.url} label="Attachment" external></lc-link>`
          : html`<lc-image src=${media.url} alt=${media.kind === "video" ? "Video" : "Photo"}></lc-image>`}
      </div>
    `;
  },

  /** @param {ReturnType<typeof inboxItem>} item @param {InstagramMessage} message */
  _renderMessage(item, message) {
    const outbound = !isInbound(message, item.selfId);
    const media = attachmentsOf(message).map((entry) => this._renderMedia(entry, outbound));
    const text = message.message || "";
    if (!outbound)
      return html`
        ${text ? html`<lc-comment class="smv-in" data-message=${message.id} author=${message.from?.username || item.other.username} at=${isoOf(message.created_time)} body=${text}></lc-comment>` : nothing}
        ${media}
      `;
    return html`
      ${text ? html`
        <div class="smv-out" data-message=${message.id} data-outbound>
          <p class="smv-out-text">${text}</p>
          <span class="smv-out-time">${messageAge(message.created_time)}</span>
        </div>` : nothing}
      ${media}
    `;
  },

  /** @param {ReturnType<typeof inboxItem>} item @param {InstagramConversationDetail | null} detail */
  _renderThreadCard(item, detail) {
    const messages = messagesOf(detail ?? item.conversation);
    const reply = replyWindow(messages, item.selfId);
    const handle = item.other.username || "Instagram user";
    const busy = Boolean(this._busy);
    return html`
      <lc-card class="smv-thread" padding="none" gap="none" data-thread=${item.conversation.id}>
        <div slot="header" class="smv-thread-head">
          <lc-avatar size="sm" name=${handle}></lc-avatar>
          <div class="smv-thread-who">
            <span class="smv-thread-name">${handle}</span>
            <span class="smv-thread-account"><lc-badge dot size="sm" variant="primary"></lc-badge>@${bare(item.profile.handle)}</span>
          </div>
          <span class="smv-spacer"></span>
          <lc-badge soft dot size="sm" data-window variant=${windowVariant(reply)}>${windowLabel(reply)}</lc-badge>
          <lc-button size="sm" ghost data-done ?disabled=${busy} @click=${() => this._done(item)}>
            <lc-icon name=${item.done ? "rotate-ccw" : "check"} size="13"></lc-icon> ${item.done ? "Reopen" : "Done"}
          </lc-button>
        </div>
        <div class="smv-bubbles">
          ${detail ? messages.map((message) => this._renderMessage(item, message)) : html`<div class="smv-loading"><lc-spinner size="sm"></lc-spinner></div>`}
        </div>
        <div class="smv-compose">
          ${reply.open ? nothing : html`<p class="smv-closed">Instagram lets you answer within 24 hours of their last message. The window opens again when they write.</p>`}
          <div class="smv-compose-row">
            <lc-textarea class="smv-input" rows="2" resize="none" fullWidth placeholder="Write a message"
              .value=${this._draft}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this._draft = e.detail.value; }}></lc-textarea>
            <lc-button variant="primary" data-send ?disabled=${!reply.open || !this._draft.trim() || busy} @click=${() => this._send(item)}>
              ${this._busy === "send" ? "Sending…" : "Send"}
            </lc-button>
          </div>
        </div>
      </lc-card>
    `;
  },

  /** @param {ReturnType<typeof inboxItem>} item */
  _renderThread(item) {
    const res = social.conversation(item.profileId, item.conversation.id);
    return loaded(res, (detail) => this._renderThreadCard(item, detail), {
      loading: () => this._renderThreadCard(item, null),
      error: (error) => html`
        <lc-card class="smv-thread" padding="md" data-thread=${item.conversation.id}>
          <lc-alert variant="error">${messageOf(error)}</lc-alert>
        </lc-card>`,
    });
  },

  /** @param {ReturnType<typeof inboxItem>} item */
  _renderContact(item) {
    const handle = item.other.username || "Instagram user";
    const withCrm = runningExtensions.value.includes("crm");
    const contact = this._contactOf(item);
    const thread = social.conversation(item.profileId, item.conversation.id).peek();
    const summary = contact
      ? `${plural(contact.interactions?.comments ?? 0, "comment")}, ${plural(contact.interactions?.messages ?? 0, "message")}.`
      : withCrm ? "Not in your contacts yet." : `Writes to @${bare(item.profile.handle)}.`;
    return html`
      <lc-card class="smv-contact" padding="md" gap="sm" data-contact>
        <lc-avatar size="lg" name=${handle}></lc-avatar>
        <span class="smv-contact-name">${contact?.name || handle}</span>
        <span class="smv-muted">${summary}</span>
        ${contact?.tags?.length ? html`<div class="smv-tags">${contact.tags.map((tag) => html`<lc-tag size="xs">${tag}</lc-tag>`)}</div>` : nothing}
        ${crm && !contact ? html`
          <lc-button size="sm" data-add-contact ?disabled=${Boolean(this._busy)}
            @click=${() => this._addContact(item, messagesOf(thread ?? item.conversation))}>Add to contacts</lc-button>` : nothing}
        ${contact ? html`<lc-badge soft size="sm" variant="success">In contacts</lc-badge>` : nothing}
      </lc-card>
    `;
  },

  _renderQuickReplies() {
    return html`
      <lc-card class="smv-replies" icon="zap" heading="Quick replies" padding="none">
        ${this.savedReplies.length
          ? this.savedReplies.map((reply) => html`
            <lc-list-row flat data-reply=${reply.id} label=${reply.title} hint=${reply.text} @select=${() => { this._draft = reply.text; }}>
              <lc-button slot="trailing" size="xs" ghost
                @click=${(/** @type {Event} */ e) => { e.stopPropagation(); this._draft = reply.text; }}>Use</lc-button>
            </lc-list-row>`)
          : html`<lc-empty-state size="sm" icon="zap" description="Save replies in Defaults to answer in one click."></lc-empty-state>`}
      </lc-card>
    `;
  },

  /** @param {{ items: Array<ReturnType<typeof inboxItem>>, open: number, errors: Array<{ profileId: string, handle: string, message: string }> }} inbox */
  _renderInbox(inbox) {
    const done = this.tab === "done";
    const rows = inbox.items.filter((item) => item.done === done);
    const current = rows.find((item) => item.conversation.id === this.selected) ?? rows[0] ?? null;
    return html`
      ${inbox.errors.map((entry) => html`<lc-alert variant="error">@${bare(entry.handle)}: ${entry.message}</lc-alert>`)}
      <div class="smv-grid">
        <lc-card class="smv-list" icon="message-circle" heading="Conversations" padding="none">
          <lc-badge slot="actions" soft size="sm" data-count>${rows.length}</lc-badge>
          ${rows.length
            ? rows.map((item) => this._renderRow(item, item === current))
            : html`<lc-empty-state size="sm" icon=${done ? "check-check" : "inbox"} description=${done ? "Nothing marked done yet." : "No open conversations."}></lc-empty-state>`}
        </lc-card>
        ${current
          ? this._renderThread(current)
          : html`<lc-card class="smv-thread smv-thread-empty" padding="md"><lc-empty-state size="sm" icon="message-circle" description="Pick a conversation to read it."></lc-empty-state></lc-card>`}
        <div class="smv-side">
          ${current ? this._renderContact(current) : nothing}
          ${this._renderQuickReplies()}
        </div>
      </div>
    `;
  },

  render() {
    if (!social.available())
      return html`<div class="smv-empty"><lc-empty-state icon="message-circle" title="Messages" description="This app does not include Instagram."></lc-empty-state></div>`;
    if (!social.messagingProfiles().length) return this._renderEnable();
    return html`
      <div class="smv-page">
        <div class="smv-head">
          <lc-segmented size="sm" .options=${TABS} value=${this.tab}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.tab = e.detail.value; }}></lc-segmented>
          <span class="smv-spacer"></span>
          <lc-button size="sm" ghost data-refresh ?disabled=${Boolean(this._busy)} @click=${() => this._run("refresh", () => social.checkMessages())}>
            <lc-icon name="refresh-cw" size="13"></lc-icon> ${this._busy === "refresh" ? "Refreshing…" : "Refresh"}
          </lc-button>
        </div>
        ${loaded(social.messagesInbox(), (inbox) => this._renderInbox(inbox), {
          loading: () => html`<div class="smv-loading"><lc-spinner></lc-spinner></div>`,
          error: (error) => html`<lc-alert variant="error">${messageOf(error)}</lc-alert>`,
        })}
      </div>
    `;
  },
});
