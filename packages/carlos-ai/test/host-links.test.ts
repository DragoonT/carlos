/**
 * @file The links client against a fake v2 host on `node:http`: listing links with notes, add and
 * update with note changes, a cover and a link without one, a sealed and a plain `{ ok: false }`
 * answer, a malformed row dropped, a session the host forgot reopened once, and close.
 */
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";
import { describe, it } from "node:test";
import {
  decodeBase64,
  encodeBase64,
  exportPublicKey,
  generateKeyPair,
  sessionResponder,
} from "../../carlos-pair/index.ts";
import type { Bytes, KeyPair, MessageChannel, Session } from "../../carlos-pair/index.ts";
import { hostLinks } from "../host-links.ts";
import type { HostLink } from "../host-links.ts";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringOf = (value: unknown): string => (typeof value === "string" ? value : "");

const bodyOf = async (request: IncomingMessage): Promise<string> => {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString("utf8");
};

const sendJson = (response: ServerResponse, status: number, body: unknown): void => {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(body));
};

class HostChannel implements MessageChannel {
  #incoming: Bytes[] = [];
  #incomingWaiters: ((message: Bytes) => void)[] = [];
  #outgoing: Bytes[] = [];
  #outgoingWaiters: ((message: Bytes) => void)[] = [];

  async send(bytes: Bytes): Promise<void> {
    const waiter = this.#outgoingWaiters.shift();
    if (waiter === undefined) this.#outgoing.push(bytes.slice());
    else waiter(bytes.slice());
  }

  receive(): Promise<Bytes> {
    const ready = this.#incoming.shift();
    if (ready !== undefined) return Promise.resolve(ready);
    return new Promise((resolve) => this.#incomingWaiters.push(resolve));
  }

  push(bytes: Bytes): void {
    const waiter = this.#incomingWaiters.shift();
    if (waiter === undefined) this.#incoming.push(bytes);
    else waiter(bytes);
  }

  take(): Promise<Bytes> {
    const ready = this.#outgoing.shift();
    if (ready !== undefined) return Promise.resolve(ready);
    return new Promise((resolve) => this.#outgoingWaiters.push(resolve));
  }
}

interface LinkReply {
  status?: number;
  body: unknown;
}

interface FakeHostOptions {
  phoneId: string;
  phoneKey: Bytes;
  onLinks(body: Record<string, unknown>): LinkReply;
}

interface FakeHost {
  url: string;
  phoneId: string;
  publicKey: string;
  forgetNextLink: boolean;
  sessionsOpened: number;
  requests: Record<string, unknown>[];
  closed: boolean;
  close(): Promise<void>;
}

/** A fake v2 host: one `/v2/session` handshake, sealed `/v2/links` and `/v2/close`. */
const startFakeHost = async (options: FakeHostOptions): Promise<FakeHost> => {
  const staticKey: KeyPair = await generateKeyPair();
  const publicKey = encodeBase64(await exportPublicKey(staticKey.publicKey));
  let forgetNextLink = false;
  let sessionsOpened = 0;
  const sessions = new Map<string, Session>();
  const requests: Record<string, unknown>[] = [];

  const openMessage = async (session: Session, body: Record<string, unknown>): Promise<Record<string, unknown> | null> => {
    try {
      const plain = await session.receive.open(decodeBase64(stringOf(body["m"])));
      return recordOf(JSON.parse(decoder.decode(plain)));
    } catch {
      return null;
    }
  };

  const server = createServer(async (request, response) => {
    try {
      const raw = await bodyOf(request);
      const body = recordOf(raw.length === 0 ? {} : JSON.parse(raw));

      if (request.url === "/v2/session") {
        const channel = new HostChannel();
        const run = sessionResponder(staticKey, new Map([[options.phoneId, options.phoneKey]]), channel);
        channel.push(decodeBase64(stringOf(body["m"])));
        const second = await channel.take();
        let session: Session;
        try {
          session = await run;
        } catch {
          sendJson(response, 403, { ok: false, message: "unknown phone" });
          return;
        }
        const id = randomUUID();
        sessions.set(id, session);
        sessionsOpened += 1;
        sendJson(response, 200, { session: id, m: encodeBase64(second) });
        return;
      }

      if (request.url === "/v2/links") {
        const id = stringOf(body["session"]);
        const session = sessions.get(id);
        if (session === undefined) {
          sendJson(response, 404, { ok: false, message: "no such session" });
          return;
        }
        const parsed = await openMessage(session, body);
        if (parsed === null) {
          sendJson(response, 400, { ok: false, message: "the message did not open" });
          return;
        }
        if (forgetNextLink) {
          forgetNextLink = false;
          sessions.delete(id);
          sendJson(response, 404, { ok: false, message: "no such session" });
          return;
        }
        requests.push(parsed);
        const reply = options.onLinks(parsed);
        const status = reply.status ?? 200;
        if (status !== 200) {
          sendJson(response, status, reply.body);
          return;
        }
        const sealed = await session.send.seal(encoder.encode(JSON.stringify(reply.body)));
        sendJson(response, 200, { m: encodeBase64(sealed) });
        return;
      }

      if (request.url === "/v2/close") {
        const id = stringOf(body["session"]);
        const session = sessions.get(id);
        if (session === undefined) {
          sendJson(response, 404, { ok: false, message: "no such session" });
          return;
        }
        await openMessage(session, body);
        sessions.delete(id);
        host.closed = true;
        const sealed = await session.send.seal(encoder.encode(JSON.stringify({ ok: true })));
        sendJson(response, 200, { m: encodeBase64(sealed) });
        return;
      }

      sendJson(response, 404, { ok: false, message: "not found" });
    } catch (error) {
      if (!response.headersSent) {
        sendJson(response, 500, { ok: false, message: error instanceof Error ? error.message : String(error) });
      } else {
        response.end();
      }
    }
  });

  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address !== null && typeof address !== "string");

  const host: FakeHost = {
    url: `http://127.0.0.1:${address.port}`,
    phoneId: options.phoneId,
    publicKey,
    get forgetNextLink() {
      return forgetNextLink;
    },
    set forgetNextLink(value: boolean) {
      forgetNextLink = value;
    },
    get sessionsOpened() {
      return sessionsOpened;
    },
    requests,
    closed: false,
    async close() {
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };

  return host;
};

const linkOf = (
  id: string,
  state: string,
  title = "Example",
  tags: unknown = ["read"],
  notes: unknown = [],
  cover = true,
): Record<string, unknown> => ({
  id,
  rev: 1,
  url: "https://example.com/1",
  title,
  description: "A page",
  image: "https://example.com/og.png",
  siteName: "Example",
  cover,
  fetchedMs: 123,
  notes,
  tags,
  list: "inbox",
  state,
  by: "carlos",
  source: "carlos",
  createdMs: 300,
  updatedMs: 400,
});

const linkRows = [
  {
    id: "l-1",
    rev: 2,
    url: "https://example.com/1",
    title: "Example",
    description: "A page",
    image: "https://example.com/og.png",
    siteName: "Example",
    cover: true,
    fetchedMs: 123,
    notes: [
      { id: "n-1", text: "first", createdMs: 10, updatedMs: 20 },
      { id: "n-2", text: "second", createdMs: 30, updatedMs: 40 },
      { text: "no id" },
    ],
    tags: ["read", "work"],
    list: "inbox",
    state: "read",
    by: "carlos",
    source: "carlos",
    createdMs: 100,
    updatedMs: 200,
  },
  { url: "https://example.com/no-id" },
  "not a link",
];

describe("hostLinks", () => {
  it("reads links and notes, dropping malformed rows", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks(body) {
        if (body["op"] === "list") return { body: { ok: true, links: linkRows } };
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      const links = await client.links();
      assert.deepEqual(links, [
        {
          id: "l-1",
          url: "https://example.com/1",
          title: "Example",
          description: "A page",
          image: "https://example.com/og.png",
          siteName: "Example",
          hasCover: true,
          fetchedMs: 123,
          notes: [
            { id: "n-1", text: "first", createdMs: 10, updatedMs: 20 },
            { id: "n-2", text: "second", createdMs: 30, updatedMs: 40 },
          ],
          tags: ["read", "work"],
          list: "inbox",
          state: "read",
          source: "carlos",
          createdMs: 100,
          updatedMs: 200,
        },
      ] as HostLink[]);
      assert.deepEqual(host.requests[0], { op: "list" });
      assert.equal(host.sessionsOpened, 1);

      const more = await client.links();
      assert.equal(more.length, 1);
      assert.equal(host.sessionsOpened, 1, "all calls shared one session");

      await client.close();
      assert.equal(host.closed, true);
    } finally {
      await host.close();
    }
  });

  it("adds and updates a link over the sealed wire", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks(body) {
        if (body["op"] === "add") {
          return {
            body: {
              ok: true,
              link: linkOf("l-1", "unread", stringOf(body["title"]), body["tags"], [
                { id: "n-1", text: stringOf(body["note"]), createdMs: 1, updatedMs: 2 },
              ]),
            },
          };
        }
        if (body["op"] === "update") {
          return {
            body: {
              ok: true,
              link: linkOf(stringOf(body["id"]), stringOf(body["state"]), stringOf(body["title"]), body["tags"], [
                { id: "n-1", text: "changed", createdMs: 1, updatedMs: 3 },
                { id: "n-2", text: "second", createdMs: 4, updatedMs: 5 },
              ], false),
            },
          };
        }
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      const added = await client.add({
        url: "https://example.com/1",
        title: "Example",
        note: "first",
        tags: ["read", "work"],
        list: "inbox",
      });
      assert.equal(added.id, "l-1");
      assert.equal(added.title, "Example");
      assert.equal(added.hasCover, true);
      assert.deepEqual(added.notes, [{ id: "n-1", text: "first", createdMs: 1, updatedMs: 2 }]);
      assert.deepEqual(host.requests[0], {
        op: "add",
        url: "https://example.com/1",
        title: "Example",
        note: "first",
        tags: ["read", "work"],
        list: "inbox",
      });

      const updated = await client.update({
        id: "l-1",
        url: "https://example.com/2",
        title: "Example today",
        tags: [],
        list: "later",
        state: "archived",
        addNote: "second",
        editNote: { id: "n-1", text: "changed" },
        removeNote: "n-2",
      });
      assert.equal(updated.state, "archived");
      assert.equal(updated.hasCover, false);
      assert.equal(updated.notes.length, 2);
      assert.deepEqual(host.requests[1], {
        op: "update",
        id: "l-1",
        url: "https://example.com/2",
        title: "Example today",
        tags: [],
        list: "later",
        state: "archived",
        addNote: "second",
        editNote: { id: "n-1", text: "changed" },
        removeNote: "n-2",
      });
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("reads a cover's bytes and answers null when the link has none", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const bytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks(body) {
        if (body["op"] !== "cover") return { status: 400, body: { ok: false, message: "unexpected op" } };
        if (body["id"] === "l-1") {
          return { body: { ok: true, type: "image/jpeg", data: encodeBase64(bytes) } };
        }
        return { body: { ok: false, message: "no cover for link " + stringOf(body["id"]) } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      const cover = await client.cover("l-1");
      assert.ok(cover !== null);
      assert.equal(cover.type, "image/jpeg");
      assert.deepEqual(cover.data, bytes);
      assert.deepEqual(host.requests[0], { op: "cover", id: "l-1" });

      const none = await client.cover("missing");
      assert.equal(none, null);
      assert.deepEqual(host.requests[1], { op: "cover", id: "missing" });
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("throws the host's message for a sealed and for a plain ok:false answer", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    let sealed = true;
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks() {
        if (sealed) return { body: { ok: false, message: "the hub refused it" } };
        return { status: 400, body: { ok: false, message: "no link missing" } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      await assert.rejects(client.links(), /the hub refused it/);
      sealed = false;
      await assert.rejects(client.update({ id: "missing", state: "read" }), /no link missing/);
    } finally {
      await host.close();
    }
  });

  it("removes a link over the sealed wire", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks(body) {
        if (body["op"] === "remove") return { body: { ok: true, id: body["id"] } };
        if (body["op"] === "list") return { body: { ok: false, message: "no link l-1" } };
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      await client.remove("l-1");
      assert.deepEqual(host.requests[0], { op: "remove", id: "l-1" });
      await assert.rejects(client.links(), /no link l-1/);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("reopens a session the host forgot once", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onLinks(body) {
        if (body["op"] === "list") return { body: { ok: true, links: [linkOf("l-1", "unread")] } };
        return { body: { ok: true, link: linkOf("l-1", "unread") } };
      },
    });
    try {
      const client = hostLinks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      await client.links();
      assert.equal(host.sessionsOpened, 1);

      host.forgetNextLink = true;
      const links = await client.links();
      assert.equal(links.length, 1);
      assert.equal(host.sessionsOpened, 2, "the forgotten session was reopened once");
      assert.equal(host.requests.length, 2, "the request was retried once");

      await client.close();
    } finally {
      await host.close();
    }
  });
});
