/**
 * Instagram direct messages for the social unit: each connected profile's
 * threads, one thread with its latest messages, an inbox over the profiles in
 * scope with each thread's 24-hour reply window, replies, a per-device Done
 * list, and a notification when new messages arrive. A profile reads its
 * messages once its account holds the messages scope, or was connected from a
 * pasted token, which is used as is.
 */

import { defineMixin } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import {
  inboxItem,
  lastActivity,
  messagesOf,
  messageText,
  newInbound,
  replyWindow,
  sortConversations,
  withDone,
} from "../lib/messages.js";

/** @import { SocialController } from "../../controllers/controller-types.d.ts" */
/** @import { InstagramConversation, InstagramConversationDetail, InstagramMessage, Resource, SendMessageResult, SocialProfile } from "../types.ts" */

const MAX_CONVERSATIONS = 50;
const LIST_FIELDS = "id,updated_time,participants,messages.limit(10){id,created_time,from,to,message,attachments}";
const WINDOW_CLOSED = "The reply window closed 24 hours after their last message. Instagram lets you answer once they write again.";

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {string} profileId @param {string} id */
const threadKey = (profileId, id) => `${profileId}:${id}`;

export const messaging = defineMixin(/** @satisfies {ThisType<SocialController>} */ ({
  props: {
    messagesDone: /** @type {string[]} */ ([]),
    messagesSeen: /** @type {Record<string, string>} */ ({}),
    messagesOpen: 0,
  },
  sync: { messagesDone: { to: "local", key: "social_messages_done" }, messagesSeen: { to: "local", key: "social_messages_seen" } },
  _conversationResources: /** @type {Map<string, Resource<InstagramConversation[]>>} */ (new Map()),
  _threadResources: /** @type {Map<string, Resource<InstagramConversationDetail>>} */ (new Map()),
  _inbox: /** @type {Resource<{ items: Array<{ profileId: string, profile: SocialProfile, selfId: string, conversation: InstagramConversation, other: { id: string, username: string }, last: InstagramMessage | null, inbound: boolean, window: { open: boolean, closesAt: string | null }, done: boolean }>, open: number, errors: Array<{ profileId: string, handle: string, message: string }> }> | null} */ (null),
  _inboxKey: "",

  async connected() {
    this.$own([
      () => {
        for (const res of [...this._conversationResources.values(), ...this._threadResources.values()]) res.dispose();
        this._inbox?.dispose();
      },
      this.$state.subscribe("scope", () => this._watchInbox()),
      this.$state.subscribe("profiles", () => this._watchInbox()),
      this.$state.subscribe("instagramAccounts", () => this._watchInbox()),
    ]);
  },

  /**
   * Re-read the inbox when the profiles it covers change: the scope moved, a
   * profile connected or disconnected, or an account gained the scope.
   * @returns {void}
   */
  _watchInbox() {
    const key = this.messagingProfiles().map((profile) => `${profile.id}:${profile.instagramAccountId}`).join(",");
    if (key === this._inboxKey) return;
    this._inboxKey = key;
    this._inbox?.invalidate();
  },

  /**
   * Whether the profile can read and send direct messages: connected, and its
   * account holds the messages scope or came from a pasted token.
   * @param {Pick<SocialProfile, "instagramAccountId"> | null | undefined} profile
   * @returns {boolean}
   */
  messagesAvailable(profile) {
    if (!profile?.instagramAccountId || this.connection(profile) !== "connected") return false;
    return this._instagram?.canMessage(profile.instagramAccountId) ?? false;
  },

  /** @returns {SocialProfile[]} the profiles in scope whose messages can be read */
  messagingProfiles() {
    if (!this.available()) return [];
    return this.scopedProfiles().filter((profile) => this.messagesAvailable(profile));
  },

  /**
   * The profile's threads, newest first, up to 50, each with its latest
   * messages nested.
   * @param {string} profileId
   * @returns {Resource<InstagramConversation[]>}
   */
  conversations(profileId) {
    const cached = this._conversationResources.get(profileId);
    if (cached) return cached;
    const created = resource(
      async () => {
        const api = this._requireInstagram();
        const { accountId } = this._connectedProfile(profileId);
        /** @type {InstagramConversation[]} */
        const list = [];
        /** @type {string | undefined} */
        let after;
        do {
          const page = await api.messages(accountId, { fields: LIST_FIELDS, ...(after ? { after } : {}) });
          list.push(...page.data);
          after = page.after ?? undefined;
        } while (after && list.length < MAX_CONVERSATIONS);
        return sortConversations(list.slice(0, MAX_CONVERSATIONS));
      },
      { name: `social:conversations:${profileId}`, ready: false },
    );
    this._conversationResources.set(profileId, created);
    return created;
  },

  /**
   * One thread with its latest messages.
   * @param {string} profileId
   * @param {string} id
   * @returns {Resource<InstagramConversationDetail>}
   */
  conversation(profileId, id) {
    const key = threadKey(profileId, id);
    const cached = this._threadResources.get(key);
    if (cached) return cached;
    const created = resource(
      async () => {
        const api = this._requireInstagram();
        const { accountId } = this._connectedProfile(profileId);
        return await api.conversation(accountId, id);
      },
      { name: `social:conversation:${key}`, ready: false },
    );
    this._threadResources.set(key, created);
    return created;
  },

  /**
   * Every thread of the profiles in scope that can message, newest first,
   * with its reply window and Done state; `open` counts the rows not done,
   * and `errors` names a profile whose threads could not be read.
   * @returns {Resource<{ items: Array<{ profileId: string, profile: SocialProfile, selfId: string, conversation: InstagramConversation, other: { id: string, username: string }, last: InstagramMessage | null, inbound: boolean, window: { open: boolean, closesAt: string | null }, done: boolean }>, open: number, errors: Array<{ profileId: string, handle: string, message: string }> }>}
   */
  messagesInbox() {
    if (this._inbox) return this._inbox;
    const created = resource(
      async () => {
        const now = Date.now();
        /** @type {Array<ReturnType<typeof inboxItem>>} */
        const items = [];
        /** @type {Array<{ profileId: string, handle: string, message: string }>} */
        const errors = [];
        for (const profile of this.messagingProfiles())
          try {
            const list = await this.conversations(profile.id).refresh();
            const accountId = String(profile.instagramAccountId);
            for (const conversation of list) items.push(inboxItem({ profile, accountId, conversation, done: false, now }));
          } catch (error) {
            errors.push({ profileId: profile.id, handle: profile.handle, message: messageOf(error) });
          }

        items.sort((a, b) => lastActivity(b.conversation) - lastActivity(a.conversation));
        const marked = withDone(items, this.messagesDone);
        this.messagesOpen = marked.open;
        return { ...marked, errors };
      },
      { name: "social:messages", ready: false },
    );
    this._inbox = created;
    return created;
  },

  /**
   * Read the inbox and every open thread again.
   * @returns {Promise<void>}
   */
  async refreshMessages() {
    for (const res of this._threadResources.values()) res.invalidate();
    await this.messagesInbox().refresh();
  },

  /**
   * Send `text` to `recipientId` from the profile's account, then read the
   * thread and the inbox again. Refuses a thread whose reply window closed.
   * @param {string} profileId
   * @param {string} recipientId
   * @param {string} text
   * @returns {Promise<SendMessageResult>}
   */
  async sendMessage(profileId, recipientId, text) {
    const api = this._requireInstagram();
    const body = text.trim();
    if (!body) throw new Error("Write a message to send.");
    const { accountId } = this._connectedProfile(profileId);
    const item = this._inbox?.peek()?.items.find((entry) => entry.profileId === profileId && entry.other.id === recipientId) ?? null;
    const thread = item ? this._threadResources.get(threadKey(profileId, item.conversation.id))?.peek() : undefined;
    if (item && !replyWindow(messagesOf(thread ?? item.conversation), item.selfId).open) throw new Error(WINDOW_CLOSED);
    const result = await api.sendMessage(accountId, recipientId, body);
    if (item) await this.conversation(profileId, item.conversation.id).refresh();
    await this.messagesInbox().refresh();
    return result;
  },

  /** @param {string} id @returns {void} */
  markConversationDone(id) {
    if (!this.messagesDone.includes(id)) this.messagesDone = [...this.messagesDone, id];
    this._applyDone();
  },

  /** @param {string} id @returns {void} */
  reopenConversation(id) {
    this.messagesDone = this.messagesDone.filter((entry) => entry !== id);
    this._applyDone();
  },

  /** @returns {void} */
  _applyDone() {
    const inbox = this._inbox;
    const current = inbox?.peek();
    if (!inbox || !current) return;
    const next = withDone(current.items, this.messagesDone);
    this.messagesOpen = next.open;
    inbox.mutate(() => ({ ...current, ...next }));
  },

  /**
   * Read the inbox and the open threads again, and post one notification for
   * the messages that arrived since the last check. A thread marked done that
   * gets a new message is open again. The first check only records where the
   * threads stand.
   * @returns {Promise<InstagramMessage[]>}
   */
  async checkMessages() {
    if (!this.available()) return [];
    await this.refreshMessages();
    const inbox = this.messagesInbox().peek();
    if (!inbox) return [];
    const first = !Object.keys(this.messagesSeen).length;
    const seen = { ...this.messagesSeen };
    /** @type {Array<{ handle: string, message: InstagramMessage }>} */
    const fresh = [];
    /** @type {string[]} */
    const reopened = [];
    for (const item of inbox.items) {
      const id = item.conversation.id;
      const incoming = newInbound(messagesOf(item.conversation), item.selfId, seen[id]);
      const newest = incoming.at(-1);
      if (!newest?.created_time) continue;
      seen[id] = newest.created_time;
      if (first) continue;
      for (const message of incoming) fresh.push({ handle: item.other.username, message });
      if (item.done) reopened.push(id);
    }
    if (Object.keys(seen).some((id) => seen[id] !== this.messagesSeen[id])) this.messagesSeen = seen;
    if (reopened.length) {
      this.messagesDone = this.messagesDone.filter((id) => !reopened.includes(id));
      this._applyDone();
    }
    if (fresh.length) {
      const handles = [...new Set(fresh.map((entry) => entry.handle).filter(Boolean))];
      const latest = fresh[fresh.length - 1];
      const body = handles.length === 1 ? `@${handles[0]}: ${messageText(latest.message)}` : `From ${handles.map((handle) => `@${handle}`).join(", ")}`;
      this._notify("info", fresh.length === 1 ? "1 new message" : `${fresh.length} new messages`, body);
    }
    return fresh.map((entry) => entry.message);
  },
}));

export default messaging;
