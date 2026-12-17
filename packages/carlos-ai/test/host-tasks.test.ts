/**
 * @file The tasks client against a fake v2 host on `node:http`: projects, listing all tasks and one
 * project, add and update, a sealed and a plain `{ ok: false }` answer, a malformed row dropped, a
 * session the host forgot reopened once, and close.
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
import { hostTasks } from "../host-tasks.ts";
import type { HostProject, HostTask } from "../host-tasks.ts";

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

interface TaskReply {
  status?: number;
  body: unknown;
}

interface FakeHostOptions {
  phoneId: string;
  phoneKey: Bytes;
  onTasks(body: Record<string, unknown>): TaskReply;
}

interface FakeHost {
  url: string;
  phoneId: string;
  publicKey: string;
  forgetNextTask: boolean;
  sessionsOpened: number;
  requests: Record<string, unknown>[];
  closed: boolean;
  close(): Promise<void>;
}

/** A fake v2 host: one `/v2/session` handshake, sealed `/v2/tasks` and `/v2/close`. */
const startFakeHost = async (options: FakeHostOptions): Promise<FakeHost> => {
  const staticKey: KeyPair = await generateKeyPair();
  const publicKey = encodeBase64(await exportPublicKey(staticKey.publicKey));
  let forgetNextTask = false;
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

      if (request.url === "/v2/tasks") {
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
        if (forgetNextTask) {
          forgetNextTask = false;
          sessions.delete(id);
          sendJson(response, 404, { ok: false, message: "no such session" });
          return;
        }
        requests.push(parsed);
        const reply = options.onTasks(parsed);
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
    get forgetNextTask() {
      return forgetNextTask;
    },
    set forgetNextTask(value: boolean) {
      forgetNextTask = value;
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

const projectRows = [
  { id: "p1", name: "Work", open: 2, done: 1 },
  { name: "No id" },
  "not a project",
];

const taskRows = [
  {
    id: "t-1",
    project: "p1",
    title: "Write the docs",
    state: "doing",
    due: 1_800_000_000_000,
    hasTime: true,
    kind: "task",
    link: "https://example.com/1",
    note: "first",
    source: "carlos",
    createdMs: 100,
    updatedMs: 200,
  },
  { project: "p1", title: "No id" },
];

const taskOf = (id: string, state: string, title = "Write the docs"): Record<string, unknown> => ({
  id,
  project: "p1",
  title,
  state,
  due: 0,
  hasTime: false,
  kind: "",
  link: "",
  note: "",
  source: "carlos",
  createdMs: 300,
  updatedMs: 400,
});

describe("hostTasks", () => {
  it("reads projects and tasks, dropping malformed rows", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onTasks(body) {
        if (body["op"] === "projects") return { body: { ok: true, projects: projectRows } };
        if (body["op"] === "list") return { body: { ok: true, tasks: taskRows } };
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostTasks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      const projects = await client.projects();
      assert.deepEqual(projects, [{ id: "p1", name: "Work", open: 2, done: 1 }] as HostProject[]);
      assert.equal(host.sessionsOpened, 1);

      const all = await client.tasks();
      assert.deepEqual(all, [
        {
          id: "t-1",
          project: "p1",
          title: "Write the docs",
          state: "doing",
          due: 1_800_000_000_000,
          hasTime: true,
          kind: "task",
          link: "https://example.com/1",
          note: "first",
          source: "carlos",
          createdMs: 100,
          updatedMs: 200,
        },
      ] as HostTask[]);
      assert.deepEqual(host.requests[1], { op: "list" });

      const one = await client.tasks("p1");
      assert.equal(one.length, 1);
      assert.deepEqual(host.requests[2], { op: "list", project: "p1" });
      assert.equal(host.sessionsOpened, 1, "all calls shared one session");

      await client.close();
      assert.equal(host.closed, true);
    } finally {
      await host.close();
    }
  });

  it("adds and updates a task over the sealed wire", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onTasks(body) {
        if (body["op"] === "add") return { body: { ok: true, task: taskOf("t-1", "todo", stringOf(body["title"])) } };
        if (body["op"] === "update") return { body: { ok: true, task: taskOf(stringOf(body["id"]), stringOf(body["state"])) } };
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostTasks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      const added = await client.add({
        project: "p1",
        title: "Write",
        due: 1_800_000_000_000,
        hasTime: true,
        kind: "task",
        link: "https://example.com/1",
        note: "first",
      });
      assert.equal(added.id, "t-1");
      assert.equal(added.title, "Write");
      assert.deepEqual(host.requests[0], {
        op: "add",
        project: "p1",
        title: "Write",
        due: 1_800_000_000_000,
        hasTime: true,
        kind: "task",
        link: "https://example.com/1",
        note: "first",
      });

      const updated = await client.update({ project: "p1", id: "t-1", state: "doing", title: "Write today", due: 0, hasTime: false, note: "changed" });
      assert.equal(updated.state, "doing");
      assert.deepEqual(host.requests[1], {
        op: "update",
        project: "p1",
        id: "t-1",
        state: "doing",
        title: "Write today",
        due: 0,
        hasTime: false,
        note: "changed",
      });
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
      onTasks() {
        if (sealed) return { body: { ok: false, message: "the hub refused it" } };
        return { status: 400, body: { ok: false, message: "no task missing" } };
      },
    });
    try {
      const client = hostTasks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });

      await assert.rejects(client.projects(), /the hub refused it/);
      sealed = false;
      await assert.rejects(client.update({ project: "p1", id: "missing", state: "done" }), /no task missing/);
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
      onTasks(body) {
        if (body["op"] === "projects") return { body: { ok: true, projects: [{ id: "p1", name: "Work", open: 0, done: 0 }] } };
        return { body: { ok: true, tasks: [] } };
      },
    });
    try {
      const client = hostTasks({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      await client.projects();
      assert.equal(host.sessionsOpened, 1);

      host.forgetNextTask = true;
      const projects = await client.projects();
      assert.equal(projects.length, 1);
      assert.equal(host.sessionsOpened, 2, "the forgotten session was reopened once");
      assert.equal(host.requests.length, 2, "the request was retried once");

      await client.close();
    } finally {
      await host.close();
    }
  });
});
