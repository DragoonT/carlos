/**
 * @file Messages' WebMCP tools: reading a conversation with a person or number and sending a
 * text, over the controller's live conversations and messages, its name lookup and its existing
 * send path.
 */
import T from "@lightstart/light/types";
import { conversationIdForHandle, digitsOf } from "./messages.js";

/** @import { ConversationEntry, MessageEntry } from "./messages.js" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ conversations: { value: ConversationEntry[] }, messages: { value: MessageEntry[] }, error: { value: string }, nameOf: (entry: ConversationEntry) => string, thread: (id: string) => MessageEntry[], sendText: (id: string, text: string) => Promise<boolean> }} MessagesSource */

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @param {number} fallback @returns {number} */
const limitOf = (value, fallback) => {
  const limit = fieldsOf(value)["limit"];
  if (typeof limit !== "number" || !Number.isFinite(limit) || limit < 1) return fallback;
  return Math.min(Math.floor(limit), MAX_LIMIT);
};

/** @param {string} left @param {string} right @returns {boolean} */
const sameNumber = (left, right) => {
  const a = digitsOf(left);
  const b = digitsOf(right);
  if (a.length === 0 || b.length === 0) return false;
  if (a === b) return true;
  return a.length >= 8 && b.length >= 8 && a.slice(-8) === b.slice(-8);
};

/** @param {MessagesSource} messages @param {string} to @returns {ConversationEntry | null} */
const conversationFor = (messages, to) => {
  const needle = to.trim().toLowerCase();
  if (needle.length === 0) return null;
  for (const entry of messages.conversations.value) {
    const name = messages.nameOf(entry).trim().toLowerCase();
    if (name === needle || entry.name.trim().toLowerCase() === needle) return entry;
  }
  if (digitsOf(to).length === 0) return null;
  for (const entry of messages.conversations.value)
    if (sameNumber(entry.number, to) || sameNumber(entry.handle, to) || sameNumber(entry.id, to)) return entry;
  return null;
};

/** @param {MessageEntry} message @param {string} name @returns {{ from: string, mine: boolean, text: string, at: string }} */
const lineOf = (message, name) => ({
  from: message.mine ? "me" : name,
  mine: message.mine,
  text: message.text,
  at: new Date(message.at).toISOString(),
});

/**
 * Messages' tools: read a conversation and send a text.
 * @param {MessagesSource} messages
 * @returns {Tool[]}
 */
export const messagesTools = (messages) => [
  {
    name: "read_conversation",
    title: "Read a conversation",
    description: "Read the latest messages of a conversation with a person or phone number.",
    input: { with: T.string({ required: true }), limit: T.number() },
    annotations: { readOnly: true, untrustedContent: true },
    execute: (input) => {
      const fields = fieldsOf(input);
      const to = stringAt(fields, "with").trim();
      const limit = limitOf(fields, DEFAULT_LIMIT);
      const entry = conversationFor(messages, to);
      if (entry === null && digitsOf(to).length === 0) return { conversation: null, messages: [] };
      const id = entry === null ? conversationIdForHandle(to) : entry.id;
      const name = entry === null ? to : messages.nameOf(entry);
      const thread = messages.thread(id).slice(-limit);
      if (entry === null && thread.length === 0) return { conversation: null, messages: [] };
      return {
        conversation: { id, name, number: entry === null ? to : entry.number },
        messages: thread.map((message) => lineOf(message, name)),
      };
    },
  },
  {
    name: "send_message",
    title: "Send a message",
    description: "Send a text to a phone number or to a person the phone has a conversation with.",
    input: { to: T.string({ required: true }), text: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: true },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const to = stringAt(fields, "to").trim();
      const text = stringAt(fields, "text");
      const entry = conversationFor(messages, to);
      if (entry === null && digitsOf(to).length === 0) throw new Error(`Messages has no conversation with "${to}".`);
      const id = entry === null ? conversationIdForHandle(to) : entry.id;
      const sent = await messages.sendText(id, text);
      return { sent, error: sent ? "" : messages.error.value };
    },
  },
];
