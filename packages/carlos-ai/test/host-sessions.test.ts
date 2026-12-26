/**
 * @file The sessions client against a fake v2 host on `node:http`: snapshot and rows forwarding,
 * defensive parsing of summaries, requests and rows, a dropped malformed row, a refused answer
 * and a reopened session.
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
import { hostSessions } from "../host-sessions.ts";
import type { HostSessionSummary } from "../host-sessions.ts";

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

interface Reply {
  status?: number;
  body: unknown;
}

interface FakeHostOptions {
  phoneId: string;
  phoneKey: Bytes;
  onSessions(body: Record<string, unknown>): Reply;
}

interface FakeHost {
  url: string;
  phoneId: string;
  publicKey: string;
  forgetNext: boolean;
  sessionsOpened: number;
  requests: Record<string, unknown>[];
  closed: boolean;
  close(): Promise<void>;
}

const startFakeHost = async (options: FakeHostOptions): Promise<FakeHost> => {
  const staticKey: KeyPair = await generateKeyPair();
  const publicKey = encodeBase64(await exportPublicKey(staticKey.publicKey));
  let forgetNext = false;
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

      if (request.url === "/v2/sessions") {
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
        if (forgetNext) {
          forgetNext = false;
          sessions.delete(id);
          sendJson(response, 404, { ok: false, message: "no such session" });
          return;
        }
        requests.push(parsed);
        const reply = options.onSessions(parsed);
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
    get forgetNext() {
      return forgetNext;
    },
    set forgetNext(value: boolean) {
      forgetNext = value;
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

const sessionRows = [
  {
    key: "claude-s1",
    live: true,
    pid: 12,
    folder: "/home/me/app",
    project: "p1",
    projectName: "App",
    agent: "claude",
    harness: "claude-code",
    session: "s1",
    device: "",
    state: "waiting",
    title: "Fix it",
    task: "t1",
    turns: 3,
    outcome: "",
    assistant: false,
    model: "Claude Code · Opus",
    costUsd: 0.5,
    contextUsed: 10,
    contextSize: 200,
    activity: "Bash",
    activitySince: 100,
    lastActivity: "Read",
    startedMs: 50,
    updatedMs: 200,
    endedMs: 0,
    ended: false,
    approval: "auto",
  },
  { key: "", title: "dropped" },
];

const requestRows = [
  {
    session: "claude-s1",
    id: "r1",
    category: "permission",
    name: "Bash",
    summary: "Run tests",
    detail: "{}",
    questions: "[]",
    choices: ["Allow once", "Deny"],
    openedMs: 150,
  },
  { session: "claude-s1" },
];

const limitRows = [
  {
    agent: "claude",
    fiveHour: { usedPercent: 44, resetsAt: 1797868800 },
    sevenDay: { usedPercent: 24, resetsAt: 1798228800 },
    updatedMs: 123,
    extra: "dropped",
  },
  { agent: "opencode", fiveHour: { usedPercent: -1, resetsAt: 0 }, sevenDay: { usedPercent: -1, resetsAt: 0 }, updatedMs: 5 },
  { agent: "", fiveHour: { usedPercent: 1, resetsAt: 2 }, sevenDay: { usedPercent: 3, resetsAt: 4 }, updatedMs: 5 },
  { agent: "broken", fiveHour: { usedPercent: "x", resetsAt: 2 }, sevenDay: { usedPercent: 3, resetsAt: 4 }, updatedMs: 5 },
  { agent: "broken", fiveHour: { usedPercent: 1, resetsAt: 2 }, sevenDay: { usedPercent: 3 }, updatedMs: 5 },
  null,
];

const rowRows = [
  { id: "m1", kind: "message", at: 100, role: "user", text: "Hi", done: true },
  {
    id: "t1",
    kind: "tool",
    at: 200,
    call: "c1",
    name: "Edit",
    category: "edit",
    summary: "Edit a file",
    status: "done",
    input: { path: "a.txt" },
    result: { text: "ok", isError: false },
    patch: [{ oldStart: 1, newStart: 1, lines: ["-old", "+new"] }],
    todos: [{ text: "Write", state: "done" }],
  },
  {
    id: "p1",
    kind: "plan",
    at: 300,
    steps: ["One", { text: "Two", state: "done" }],
    state: "approved",
  },
  {
    id: "s1",
    kind: "subagent",
    at: 400,
    subagent: {
      agent: "claude",
      model: "Opus",
      calls: 2,
      duration: 500,
      status: "done",
      children: [{ id: "c1", kind: "message", at: 350, role: "agent", text: "child" }],
    },
  },
  { id: "bad", kind: "" },
  { kind: "message" },
  { id: "weird", kind: "tool", text: 5, result: { text: 7 }, patch: [{ oldStart: "x", lines: ["+", 9] }] },
];

describe("hostSessions", () => {
  it("reads a snapshot, drops malformed summaries and requests and forwards limits", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions(body) {
        if (body["op"] === "snapshot") {
          return {
            body: {
              ok: true,
              computer: { name: "Studio" },
              sessions: sessionRows,
              requests: requestRows,
              limits: limitRows,
              generatedMs: 1234,
            },
          };
        }
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const snapshot = await client.snapshot({ ended: 5, limit: 20 });
      assert.equal(snapshot.sessions[0]?.approval, "auto");
      assert.deepEqual(host.requests[0], { op: "snapshot", ended: 5, limit: 20 });
      assert.equal(snapshot.computer.name, "Studio");
      assert.equal(snapshot.generatedMs, 1234);
      assert.equal(snapshot.sessions.length, 1);
      assert.deepEqual(snapshot.sessions[0], {
        key: "claude-s1",
        live: true,
        pid: 12,
        folder: "/home/me/app",
        project: "p1",
        projectName: "App",
        agent: "claude",
        harness: "claude-code",
        session: "s1",
        device: "",
        state: "waiting",
        title: "Fix it",
        task: "t1",
        turns: 3,
        outcome: "",
        assistant: false,
        model: "Claude Code · Opus",
        costUsd: 0.5,
        contextUsed: 10,
        contextSize: 200,
        activity: "Bash",
        activitySince: 100,
        lastActivity: "Read",
        startedMs: 50,
        updatedMs: 200,
        endedMs: 0,
        ended: false,
        approval: "auto",
      } as HostSessionSummary);
      assert.equal(snapshot.requests.length, 1);
      assert.equal(snapshot.requests[0]?.id, "r1");
      assert.deepEqual(snapshot.requests[0]?.choices, ["Allow once", "Deny"]);
      assert.deepEqual(snapshot.limits, [
        {
          agent: "claude",
          fiveHour: { usedPercent: 44, resetsAt: 1797868800 },
          sevenDay: { usedPercent: 24, resetsAt: 1798228800 },
          updatedMs: 123,
        },
        { agent: "opencode", fiveHour: { usedPercent: -1, resetsAt: 0 }, sevenDay: { usedPercent: -1, resetsAt: 0 }, updatedMs: 5 },
      ] as import("../host-sessions.ts").HostSessionLimit[]);

      const empty = await client.snapshot();
      assert.deepEqual(host.requests[1], { op: "snapshot" });
      assert.equal(empty.sessions.length, 1);
      assert.deepEqual(empty.limits, snapshot.limits);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("reads a rows window, keeps patch lines and text as strings, and defaults numbers to 0", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions(body) {
        if (body["op"] === "rows") {
          return { body: { ok: true, revision: 4, seq: 9, rows: rowRows, hasMore: true, lastRowId: "t1" } };
        }
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const window = await client.rows("claude-s1", { before: "r9", limit: 30 });
      assert.deepEqual(host.requests[0], { op: "rows", target: "claude-s1", before: "r9", limit: 30 });
      assert.equal(window.revision, 4);
      assert.equal(window.seq, 9);
      assert.equal(window.hasMore, true);
      assert.equal(window.lastRowId, "t1");
      assert.deepEqual(window.rows.map((row) => row.id), ["m1", "t1", "p1", "s1", "weird"]);
      assert.equal(window.rows[0]?.role, "user");
      assert.equal(window.rows[0]?.text, "Hi");
      assert.equal(window.rows[0]?.done, true);
      const tool = window.rows[1];
      assert.equal(tool?.call, "c1");
      assert.equal(tool?.result?.text, "ok");
      assert.deepEqual(tool?.patch, [{ oldStart: 1, newStart: 1, lines: ["-old", "+new"] }]);
      assert.deepEqual(tool?.todos, [{ text: "Write", state: "done" }]);
      assert.deepEqual(window.rows[2]?.steps, [{ text: "One", state: "" }, { text: "Two", state: "done" }]);
      assert.equal(window.rows[3]?.subagent?.durationMs, 500);
      assert.equal(window.rows[3]?.subagent?.calls, 2);
      assert.equal(window.rows[3]?.subagent?.rows[0]?.id, "c1");
      const weird = window.rows[4];
      assert.equal(weird?.text, "");
      assert.equal(weird?.result?.text, "");
      assert.deepEqual(weird?.patch, [{ oldStart: 0, newStart: 0, lines: ["+"] }]);
      assert.equal(weird?.at, 0);

      const plain = await client.rows("claude-s1");
      assert.deepEqual(host.requests[1], { op: "rows", target: "claude-s1" });
      assert.equal(plain.rows.length, 5);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("sends a message and answers a request, forwarding only the given fields", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions(body) {
        if (body["op"] === "send") {
          return { body: { ok: true, delivered: false, queued: true, why: "queued behind a turn" } };
        }
        if (body["op"] === "answer") {
          return { body: { ok: true, answer: { ok: false, why: "no open request r1" } } };
        }
        if (body["op"] === "approval") {
          return { body: { ok: true, answer: { ok: body["mode"] === "full", why: body["mode"] === "full" ? "" : "refused" } } };
        }
        if (body["op"] === "suggest") {
          return {
            body: {
              ok: true,
              items: [
                { value: "/model", label: "/model", detail: "choose a model", confirm: "Sure?", extra: "dropped" },
                { value: "@src/a.ts", label: "@src/a.ts", detail: "" },
                { value: 5, label: "/bad", detail: "" },
                null,
              ],
            },
          };
        }
        if (body["op"] === "command") {
          return { body: { ok: true, answer: { ok: body["text"] === "/model", why: body["text"] === "/model" ? "" : "unknown command", said: body["text"] === "/model" ? "model set" : "" } } };
        }
        if (body["op"] === "offers") {
          return {
            body: {
              ok: true,
              offers: {
                settings: [
                  { id: "s1", title: "Title", value: "v", detail: "d", confirm: "yes", extra: "dropped" },
                  { id: "bad", title: "No value" },
                  null,
                ],
                pages: [{ id: "p1", title: "Page", value: "p", detail: "", confirm: "" }],
                actions: [{ id: "a1", title: "Action", value: "a", detail: "d", confirm: "Sure" }, 5],
              },
            },
          };
        }
        if (body["op"] === "page") {
          return {
            body: {
              ok: true,
              page: {
                ok: true,
                why: "",
                title: "Settings",
                info: "Info",
                nodes: [
                  { id: "n1", label: "Label", detail: "Detail", state: "on", folder: true, enabled: false, extra: "dropped" },
                  { id: "bad", label: "L", detail: "D", state: "on", folder: true, enabled: "yes" },
                  null,
                ],
                extra: "dropped",
              },
            },
          };
        }
        if (body["op"] === "item") {
          return {
            body: {
              ok: true,
              item: {
                ok: true,
                why: "",
                title: "Row",
                detail: "D",
                kind: "markdown",
                text: "# Hi",
                rows: [
                  { id: "r1", kind: "message", text: "Hi", extra: "dropped" },
                  { kind: "message", text: "no id" },
                ],
                extra: "dropped",
              },
            },
          };
        }
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const sent = await client.send("claude-s1", "Please fix it");
      assert.deepEqual(host.requests[0], { op: "send", target: "claude-s1", text: "Please fix it" });
      assert.deepEqual(sent, { delivered: false, queued: true, why: "queued behind a turn" });

      const answered = await client.answer("claude-s1", {
        id: "r1",
        choice: "Allow once",
        answers: [{ question: "Which?", labels: ["A"], text: "more" }],
        message: "go",
      });
      assert.deepEqual(host.requests[1], {
        op: "answer",
        target: "claude-s1",
        id: "r1",
        choice: "Allow once",
        message: "go",
        answers: [{ question: "Which?", labels: ["A"], text: "more" }],
      });
      assert.deepEqual(answered, { ok: false, why: "no open request r1" });

      const cancelled = await client.answer("claude-s1", { id: "r2", state: "cancelled" });
      assert.deepEqual(host.requests[2], { op: "answer", target: "claude-s1", id: "r2", state: "cancelled" });
      assert.deepEqual(cancelled, { ok: false, why: "no open request r1" });

      const allowed = await client.approval("claude-s1", "full");
      assert.deepEqual(host.requests[3], { op: "approval", target: "claude-s1", mode: "full" });
      assert.deepEqual(allowed, { ok: true, why: "" });
      const refusedMode = await client.approval("claude-s1", "plan");
      assert.deepEqual(host.requests[4], { op: "approval", target: "claude-s1", mode: "plan" });
      assert.deepEqual(refusedMode, { ok: false, why: "refused" });

      const suggestions = await client.suggest("claude-s1", "/mo");
      assert.deepEqual(host.requests[5], { op: "suggest", target: "claude-s1", text: "/mo" });
      assert.deepEqual(suggestions, [
        { value: "/model", label: "/model", detail: "choose a model", confirm: "Sure?" },
        { value: "@src/a.ts", label: "@src/a.ts", detail: "", confirm: "" },
      ]);

      const commanded = await client.command("claude-s1", "/model");
      assert.deepEqual(host.requests[6], { op: "command", target: "claude-s1", text: "/model" });
      assert.deepEqual(commanded, { ok: true, why: "", said: "model set" });
      const refusedCommand = await client.command("claude-s1", "/nope");
      assert.deepEqual(host.requests[7], { op: "command", target: "claude-s1", text: "/nope" });
      assert.deepEqual(refusedCommand, { ok: false, why: "unknown command", said: "" });

      const offered = await client.offers("claude-s1");
      assert.deepEqual(host.requests[8], { op: "offers", target: "claude-s1" });
      assert.deepEqual(offered, {
        settings: [{ id: "s1", title: "Title", value: "v", detail: "d", confirm: "yes" }],
        pages: [{ id: "p1", title: "Page", value: "p", detail: "", confirm: "" }],
        actions: [{ id: "a1", title: "Action", value: "a", detail: "d", confirm: "Sure" }],
      });

      const paged = await client.page("claude-s1", "settings");
      assert.deepEqual(host.requests[9], { op: "page", target: "claude-s1", page: "settings" });
      assert.deepEqual(paged, {
        ok: true,
        why: "",
        title: "Settings",
        info: "Info",
        nodes: [{ id: "n1", label: "Label", detail: "Detail", state: "on", folder: true, enabled: false }],
      });

      const nested = await client.page("claude-s1", "settings", "/home/me");
      assert.deepEqual(host.requests[10], { op: "page", target: "claude-s1", page: "settings", parent: "/home/me" });
      assert.equal(nested.title, "Settings");

      const item = await client.item("claude-s1", "settings", "r1");
      assert.deepEqual(host.requests[11], { op: "item", target: "claude-s1", page: "settings", row: "r1" });
      assert.equal(item.ok, true);
      assert.equal(item.why, "");
      assert.equal(item.title, "Row");
      assert.equal(item.detail, "D");
      assert.equal(item.kind, "markdown");
      assert.equal(item.text, "# Hi");
      assert.equal(item.rows.length, 1);
      assert.equal(item.rows[0]?.id, "r1");
      assert.equal(item.rows[0]?.text, "Hi");
      assert.equal(Object.prototype.hasOwnProperty.call(item.rows[0] ?? {}, "extra"), false);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("starts a session or the assistant, forwarding only the given fields", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions(body) {
        if (body["op"] === "start") {
          if (body["assistant"] === true) return { body: { ok: true, started: true, pid: 900, why: "" } };
          return { body: { ok: true, started: false, pid: 0, why: "no child command" } };
        }
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const started = await client.start({
        folder: "/home/me/app",
        prompt: "Fix it",
        agent: "codex",
        resume: "s1",
      });
      assert.deepEqual(host.requests[0], {
        op: "start",
        folder: "/home/me/app",
        prompt: "Fix it",
        agent: "codex",
        resume: "s1",
      });
      assert.deepEqual(started, { started: false, pid: 0, why: "no child command" });

      const assistant = await client.start({ assistant: true });
      assert.deepEqual(host.requests[1], { op: "start", assistant: true });
      assert.deepEqual(assistant, { started: true, pid: 900, why: "" });
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("throws the host's message for a sealed and for a plain refusal", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    let sealed = true;
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions() {
        if (sealed) return { body: { ok: false, message: "the hub refused it" } };
        return { status: 400, body: { ok: false, message: "missing target" } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      await assert.rejects(client.snapshot(), /the hub refused it/);
      sealed = false;
      await assert.rejects(client.rows("missing"), /missing target/);
    } finally {
      await host.close();
    }
  });

  it("defaults a malformed snapshot answer and reopens a forgotten session once", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onSessions() {
        return { body: { ok: true, sessions: "nope", requests: [1, 2] } };
      },
    });
    try {
      const client = hostSessions({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const snapshot = await client.snapshot();
      assert.deepEqual(snapshot, { computer: { name: "" }, sessions: [], requests: [], limits: [], generatedMs: 0 });
      assert.equal(host.sessionsOpened, 1);
      host.forgetNext = true;
      const retried = await client.snapshot();
      assert.deepEqual(retried.sessions, []);
      assert.equal(host.sessionsOpened, 2);
      assert.equal(host.requests.length, 2);
      await client.close();
    } finally {
      await host.close();
    }
  });
});
