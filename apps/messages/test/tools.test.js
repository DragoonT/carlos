import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { messagesTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/messages.js").ConversationEntry} ConversationEntry */
/** @typedef {import("../src/lib/messages.js").MessageEntry} MessageEntry */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @type {ConversationEntry} */
const ana = { id: "+5511999990001", number: "+5511999990001", name: "Ana Souza", last: "Combinado!", at: 3000, unread: 0, provider: "sms", handle: "tel:+5511999990001", person: "p1", draft: "" };
/** @type {ConversationEntry} */
const joao = { id: "app:whatsapp:tel:+5511999990002", number: "app:whatsapp:tel:+5511999990002", name: "João Lima", last: "Vou sim", at: 2000, unread: 0, provider: "app:whatsapp", handle: "tel:+5511999990002", person: "p2", draft: "" };

/** @param {string} id @param {string} number @param {string} text @param {boolean} mine @param {number} at @returns {MessageEntry} */
const message = (id, number, text, mine, at) => ({ id, number, text, at, mine, state: "sent", read: true, provider: "sms" });

/** @param {ConversationEntry[]} [conversations] @param {MessageEntry[]} [messages] @returns {{ sent: { id: string, text: string }[], source: import("../src/lib/tools.js").MessagesSource }} */
const source = (conversations = [ana, joao], messages = [message("m1", ana.id, "Oi!", false, 1000), message("m2", ana.id, "Chegou sim", false, 2000), message("m3", ana.id, "Combinado!", true, 3000)]) => {
  /** @type {{ id: string, text: string }[]} */
  const sent = [];
  return {
    sent,
    source: {
      conversations: { value: conversations },
      messages: { value: messages },
      error: { value: "" },
      nameOf: (entry) => (entry.name.length > 0 ? entry.name : entry.number),
      thread: (id) => messages.filter((entry) => entry.number === id),
      sendText: async (id, text) => {
        sent.push({ id, text });
        return true;
      },
    },
  };
};

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @returns {{ signal: AbortSignal }} */
const options = () => ({ signal: new AbortController().signal });

describe("Messages' tools", () => {
  it("reads the latest messages of a conversation found by name or number", async () => {
    const read = tool(messagesTools(source().source), "read_conversation");
    assert.deepEqual(read.annotations, { readOnly: true, untrustedContent: true });

    const byName = /** @type {{ conversation: unknown, messages: unknown[] }} */ (await read.execute({ with: "ana souza", limit: 2 }, options()));
    assert.deepEqual(fields(byName.conversation), { id: "+5511999990001", name: "Ana Souza", number: "+5511999990001" });
    assert.deepEqual(byName.messages.map((entry) => fields(entry)["text"]), ["Chegou sim", "Combinado!"]);
    assert.deepEqual(fields(byName.messages[1]), { from: "me", mine: true, text: "Combinado!", at: new Date(3000).toISOString() });
    assert.equal(fields(byName.messages[0])["from"], "Ana Souza");

    const byNumber = /** @type {{ conversation: unknown, messages: unknown[] }} */ (await read.execute({ with: "+55 11 99999-0001" }, options()));
    assert.deepEqual(fields(byNumber.conversation)["id"], "+5511999990001");
    assert.equal(byNumber.messages.length, 3);

    const byWhatsappName = /** @type {{ conversation: unknown }} */ (await read.execute({ with: "João Lima" }, options()));
    assert.deepEqual(fields(byWhatsappName.conversation)["id"], "app:whatsapp:tel:+5511999990002");

    const missing = /** @type {{ conversation: unknown, messages: unknown[] }} */ (await read.execute({ with: "Nobody" }, options()));
    assert.deepEqual(missing, { conversation: null, messages: [] });
  });

  it("sends a text to a conversation found by name or number", async () => {
    const { sent, source: controller } = source();
    const send = tool(messagesTools(controller), "send_message");
    assert.deepEqual(send.annotations, { readOnly: false, consequential: true });

    const answer = fields(await send.execute({ to: "Ana Souza", text: "Até mais" }, options()));
    assert.deepEqual(answer, { sent: true, error: "" });
    assert.deepEqual(sent, [{ id: ana.id, text: "Até mais" }]);

    await send.execute({ to: "+55 11 99999-0002", text: "Oi" }, options());
    assert.deepEqual(sent[1], { id: joao.id, text: "Oi" });

    await assert.rejects(async () => {
      await send.execute({ to: "Nobody", text: "Oi" }, options());
    }, /no conversation/);
  });
});
