// node-only
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  attachmentsOf,
  inboxItem,
  lastLine,
  messageAge,
  messagesOf,
  newInbound,
  parseTime,
  participantOf,
  replyWindow,
  selfIdOf,
  sortConversations,
  windowLabel,
  withDone,
} from "../social/lib/messages.js";

const ACCOUNT = "17841";
const NOW = Date.parse("2026-09-26T12:00:00Z");
const HOUR = 3_600_000;

const graphTime = (ms) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, "+0000");

const message = (id, from, hoursAgo, text, extra = {}) => ({
  id,
  created_time: graphTime(NOW - hoursAgo * HOUR),
  from: { id: from, username: from === ACCOUNT ? "studio" : "mari" },
  message: text,
  ...extra,
});

const thread = (messages, extra = {}) => ({
  id: "t1",
  participants: { data: [{ id: ACCOUNT, username: "studio" }, { id: "u1", username: "mari" }] },
  messages: { data: messages },
  ...extra,
});

test("parseTime reads Graph's offset without a colon", () => {
  assert.equal(parseTime("2026-09-26T10:00:00+0000"), Date.parse("2026-09-26T10:00:00Z"));
  assert.equal(parseTime("2026-09-26T10:00:00-0300"), Date.parse("2026-09-26T13:00:00Z"));
  assert.ok(Number.isNaN(parseTime("")));
});

test("messagesOf answers the thread oldest first", () => {
  const list = messagesOf(thread([message("b", ACCOUNT, 1, "later"), message("a", "u1", 2, "first")]));
  assert.deepEqual(list.map((entry) => entry.id), ["a", "b"]);
  assert.deepEqual(messagesOf(null), []);
});

test("replyWindow runs 24 hours from the last inbound message", () => {
  const messages = [message("a", "u1", 2, "hi"), message("b", ACCOUNT, 1, "hello")];
  assert.deepEqual(replyWindow(messages, ACCOUNT, NOW), { open: true, closesAt: new Date(NOW + 22 * HOUR).toISOString() });
  assert.deepEqual(replyWindow([message("a", "u1", 30, "hi")], ACCOUNT, NOW), {
    open: false,
    closesAt: new Date(NOW - 6 * HOUR).toISOString(),
  });
  assert.deepEqual(replyWindow([message("b", ACCOUNT, 1, "hello")], ACCOUNT, NOW), { open: false, closesAt: null });
});

test("windowLabel counts hours, then minutes, then says closed", () => {
  assert.equal(windowLabel({ open: true, closesAt: new Date(NOW + 22 * HOUR + 1000).toISOString() }, NOW), "Closes in 22h");
  assert.equal(windowLabel({ open: true, closesAt: new Date(NOW + 40 * 60_000).toISOString() }, NOW), "Closes in 40 min");
  assert.equal(windowLabel({ open: false, closesAt: null }, NOW), "Window closed");
});

test("lastLine prefixes the account's own message and names an attachment", () => {
  assert.equal(lastLine(thread([message("a", "u1", 2, "Can I bring a friend?")]), ACCOUNT), "Can I bring a friend?");
  assert.equal(lastLine(thread([message("a", "u1", 2, "hi"), message("b", ACCOUNT, 1, "Yes")]), ACCOUNT), "You: Yes");
  assert.equal(lastLine(thread([message("b", ACCOUNT, 1, "Yes")])), "Yes");
  const photo = message("c", "u1", 1, "", { attachments: { data: [{ image_data: { url: "https://cdn/x.jpg" } }] } });
  assert.equal(lastLine(thread([photo]), ACCOUNT), "Photo");
  assert.deepEqual(attachmentsOf(photo), [{ kind: "image", url: "https://cdn/x.jpg" }]);
  assert.equal(lastLine(thread([])), "");
});

test("participantOf answers the other person, by id or by the account's handle", () => {
  assert.deepEqual(participantOf(thread([]), ACCOUNT), { id: "u1", username: "mari" });
  const other = thread([], { participants: { data: [{ id: "scoped-self", username: "studio" }, { id: "u1", username: "mari" }] } });
  assert.deepEqual(participantOf(other, ACCOUNT, "@Studio"), { id: "u1", username: "mari" });
  assert.equal(selfIdOf(other, ACCOUNT, "studio"), "scoped-self");
  assert.equal(selfIdOf(other, ACCOUNT), ACCOUNT);
  const bare = { id: "t2", messages: { data: [message("a", "u1", 1, "hi")] } };
  assert.deepEqual(participantOf(bare, ACCOUNT), { id: "u1", username: "mari" });
  assert.deepEqual(participantOf(null, ACCOUNT), { id: "", username: "" });
});

test("sortConversations puts the latest thread first", () => {
  const list = [
    { id: "old", updated_time: graphTime(NOW - 5 * HOUR) },
    { id: "new", updated_time: graphTime(NOW - HOUR) },
    { id: "bare", messages: { data: [message("a", "u1", 3, "hi")] } },
  ];
  assert.deepEqual(sortConversations(list).map((entry) => entry.id), ["new", "bare", "old"]);
});

test("messageAge reads like the list's meta column", () => {
  assert.equal(messageAge(graphTime(NOW - 20_000), NOW), "now");
  assert.equal(messageAge(graphTime(NOW - 12 * 60_000), NOW), "12 min");
  assert.equal(messageAge(graphTime(NOW - 3 * HOUR), NOW), "3h");
  assert.equal(messageAge(graphTime(NOW - 50 * HOUR), NOW), "2d");
  assert.equal(messageAge(graphTime(NOW - 15 * 24 * HOUR), NOW), "2w");
  assert.equal(messageAge("", NOW), "");
});

test("inboxItem and withDone shape the inbox rows and the open count", () => {
  const profile = { id: "p1", handle: "studio" };
  const item = inboxItem({
    profile,
    accountId: ACCOUNT,
    conversation: thread([message("a", "u1", 2, "hi"), message("b", "u1", 1, "still there?")]),
    done: false,
    now: NOW,
  });
  assert.equal(item.profileId, "p1");
  assert.equal(item.selfId, ACCOUNT);
  assert.deepEqual(item.other, { id: "u1", username: "mari" });
  assert.equal(item.last?.id, "b");
  assert.equal(item.inbound, true);
  assert.equal(item.window.open, true);
  const next = withDone([item], ["t1"]);
  assert.equal(next.open, 0);
  assert.equal(next.items[0].done, true);
  assert.equal(withDone(next.items, []).open, 1);
});

test("newInbound keeps the other person's messages after the watermark", () => {
  const messages = [message("a", "u1", 3, "one"), message("b", ACCOUNT, 2, "mine"), message("c", "u1", 1, "two")];
  assert.deepEqual(newInbound(messages, ACCOUNT, null).map((entry) => entry.id), ["a", "c"]);
  assert.deepEqual(newInbound(messages, ACCOUNT, graphTime(NOW - 2 * HOUR)).map((entry) => entry.id), ["c"]);
});
