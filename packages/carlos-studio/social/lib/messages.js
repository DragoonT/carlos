/**
 * Direct messages as the Messages page reads them: who the other person in a
 * thread is, its last line, the 24-hour reply window Instagram allows after
 * their last message, the inbox rows and their ages. Pure: every clock read
 * is a `now` argument.
 */

/** @import { InstagramConversation, InstagramMessage, InstagramParticipant } from "../types.ts" */
/** @import { SocialProfile } from "../types.ts" */

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/** How long after a person's last message Instagram lets the account answer. */
export const REPLY_WINDOW_MS = DAY_MS;

/**
 * A Graph time as epoch milliseconds: `2026-09-26T10:00:00+0000` gains the
 * colon its offset needs. `NaN` for a missing or unreadable time.
 * @param {string | null | undefined} iso
 * @returns {number}
 */
export const parseTime = (iso) => Date.parse(String(iso || "").replace(/([+-]\d{2})(\d{2})$/, "$1:$2"));

/**
 * The thread's messages, oldest first.
 * @param {Pick<InstagramConversation, "messages"> | null | undefined} conversation
 * @returns {InstagramMessage[]}
 */
export const messagesOf = (conversation) =>
  [...(conversation?.messages?.data ?? [])].sort((a, b) => (parseTime(a.created_time) || 0) - (parseTime(b.created_time) || 0));

/**
 * Whether the message came from the other person rather than the account.
 * @param {InstagramMessage} message
 * @param {string} accountId
 * @returns {boolean}
 */
export const isInbound = (message, accountId) => Boolean(message.from?.id) && message.from?.id !== accountId;

/**
 * The reply window: open until 24 hours after the last message the other
 * person sent. Without one from them it is closed and `closesAt` is `null`.
 * @param {InstagramMessage[]} messages
 * @param {string} accountId
 * @param {number} [now]
 * @returns {{ open: boolean, closesAt: string | null }}
 */
export const replyWindow = (messages, accountId, now = Date.now()) => {
  let last = Number.NEGATIVE_INFINITY;
  for (const message of messages) if (isInbound(message, accountId)) last = Math.max(last, parseTime(message.created_time) || Number.NEGATIVE_INFINITY);
  if (!Number.isFinite(last)) return { open: false, closesAt: null };
  const closes = last + REPLY_WINDOW_MS;
  return { open: now < closes, closesAt: new Date(closes).toISOString() };
};

/**
 * The window as the thread's pill says it: `Closes in 3h`, `Closes in 40 min`
 * or `Window closed`.
 * @param {{ open: boolean, closesAt: string | null }} window
 * @param {number} [now]
 * @returns {string}
 */
export const windowLabel = (window, now = Date.now()) => {
  if (!window.open || !window.closesAt) return "Window closed";
  const left = parseTime(window.closesAt) - now;
  return left < HOUR_MS ? `Closes in ${Math.max(1, Math.ceil(left / MINUTE_MS))} min` : `Closes in ${Math.floor(left / HOUR_MS)}h`;
};

/**
 * What a message shows as text: its words, else what it carries.
 * @param {InstagramMessage | null | undefined} message
 * @returns {string}
 */
export const messageText = (message) => {
  if (!message) return "";
  if (message.message) return message.message;
  const attachment = message.attachments?.data[0];
  if (!attachment) return "";
  if (attachment.video_data) return "Video";
  if (attachment.image_data) return "Photo";
  return "Attachment";
};

/**
 * The media a message carries, as the thread draws it.
 * @param {InstagramMessage} message
 * @returns {Array<{ kind: "image" | "video" | "file", url: string }>}
 */
export const attachmentsOf = (message) => {
  /** @type {Array<{ kind: "image" | "video" | "file", url: string }>} */
  const out = [];
  for (const attachment of message.attachments?.data ?? []) {
    const image = attachment.image_data?.url || attachment.image_data?.preview_url;
    const video = attachment.video_data?.preview_url || attachment.video_data?.url;
    if (image) out.push({ kind: "image", url: image });
    else if (video) out.push({ kind: "video", url: video });
    else if (attachment.file_url) out.push({ kind: "file", url: attachment.file_url });
  }
  return out;
};

/**
 * The thread's last message as its row shows it, `You: ` before one the
 * account sent.
 * @param {Pick<InstagramConversation, "messages"> | null | undefined} conversation
 * @param {string} [accountId]
 * @returns {string}
 */
export const lastLine = (conversation, accountId = "") => {
  const last = messagesOf(conversation).at(-1);
  if (!last) return "";
  const text = messageText(last);
  return accountId && !isInbound(last, accountId) ? `You: ${text}` : text;
};

/**
 * The other person in the thread: the participant who is not the account
 * (matched by id, or by handle when given), else the sender of an inbound
 * message.
 * @param {Pick<InstagramConversation, "participants" | "messages"> | null | undefined} conversation
 * @param {string} accountId
 * @param {string} [handle]
 * @returns {{ id: string, username: string }}
 */
export const participantOf = (conversation, accountId, handle = "") => {
  const own = handle.replace(/^@+/, "").toLowerCase();
  /** @param {InstagramParticipant | undefined} entry */
  const other = (entry) => Boolean(entry?.id) && entry?.id !== accountId && (!own || String(entry?.username || "").toLowerCase() !== own);
  const found = (conversation?.participants?.data ?? []).find(other) ?? messagesOf(conversation).map((message) => message.from).find(other);
  return { id: found?.id ?? "", username: found?.username ?? "" };
};

/**
 * The id the account goes by in the thread: the participant whose handle is
 * the account's, else `accountId`.
 * @param {Pick<InstagramConversation, "participants"> | null | undefined} conversation
 * @param {string} accountId
 * @param {string} [handle]
 * @returns {string}
 */
export const selfIdOf = (conversation, accountId, handle = "") => {
  const own = handle.replace(/^@+/, "").toLowerCase();
  const found = own ? conversation?.participants?.data.find((entry) => String(entry.username || "").toLowerCase() === own) : undefined;
  return found?.id || accountId;
};

/**
 * When the thread last moved: its `updated_time`, else its newest message.
 * @param {Pick<InstagramConversation, "updated_time" | "messages">} conversation
 * @returns {number}
 */
export const lastActivity = (conversation) =>
  parseTime(conversation.updated_time) || parseTime(messagesOf(conversation).at(-1)?.created_time) || 0;

/**
 * Threads newest first.
 * @template {Pick<InstagramConversation, "updated_time" | "messages">} C
 * @param {C[]} list
 * @returns {C[]}
 */
export const sortConversations = (list) => [...list].sort((a, b) => lastActivity(b) - lastActivity(a));

/**
 * How long ago, as the list's meta column says it: `now`, `12 min`, `3h`,
 * `2d`, `5w`.
 * @param {string | null | undefined} iso
 * @param {number} [now]
 * @returns {string}
 */
export const messageAge = (iso, now = Date.now()) => {
  const at = parseTime(iso);
  if (Number.isNaN(at)) return "";
  const ago = Math.max(0, now - at);
  if (ago < MINUTE_MS) return "now";
  if (ago < HOUR_MS) return `${Math.floor(ago / MINUTE_MS)} min`;
  if (ago < DAY_MS) return `${Math.floor(ago / HOUR_MS)}h`;
  if (ago < 7 * DAY_MS) return `${Math.floor(ago / DAY_MS)}d`;
  return `${Math.floor(ago / (7 * DAY_MS))}w`;
};

/**
 * One row of the inbox: the thread, the id the account goes by in it, who it
 * is with, its last message, whether that message waits on a reply, the reply
 * window, and whether it was marked done.
 * @param {{ profile: SocialProfile, accountId: string, conversation: InstagramConversation, done: boolean, now?: number }} input
 * @returns {{ profileId: string, profile: SocialProfile, selfId: string, conversation: InstagramConversation, other: { id: string, username: string }, last: InstagramMessage | null, inbound: boolean, window: { open: boolean, closesAt: string | null }, done: boolean }}
 */
export const inboxItem = ({ profile, accountId, conversation, done, now = Date.now() }) => {
  const selfId = selfIdOf(conversation, accountId, profile.handle);
  const messages = messagesOf(conversation);
  const last = messages.at(-1) ?? null;
  return {
    profileId: profile.id,
    profile,
    selfId,
    conversation,
    other: participantOf(conversation, selfId, profile.handle),
    last,
    inbound: Boolean(last && isInbound(last, selfId)),
    window: replyWindow(messages, selfId, now),
    done,
  };
};

/**
 * The inbox again with each row's `done` read from `doneIds`, and the count
 * of rows still open.
 * @template {{ conversation: { id: string }, done: boolean }} I
 * @param {I[]} items
 * @param {readonly string[]} doneIds
 * @returns {{ items: I[], open: number }}
 */
export const withDone = (items, doneIds) => {
  const done = new Set(doneIds);
  const next = items.map((item) => (item.done === done.has(item.conversation.id) ? item : { ...item, done: done.has(item.conversation.id) }));
  return { items: next, open: next.filter((item) => !item.done).length };
};

/**
 * The inbound messages newer than `seenAt`, oldest first.
 * @param {InstagramMessage[]} messages
 * @param {string} accountId
 * @param {string | null | undefined} seenAt
 * @returns {InstagramMessage[]}
 */
export const newInbound = (messages, accountId, seenAt) => {
  const since = seenAt ? parseTime(seenAt) : Number.NEGATIVE_INFINITY;
  return messages.filter((message) => isInbound(message, accountId) && parseTime(message.created_time) > since);
};
