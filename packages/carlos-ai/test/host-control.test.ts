/**
 * @file The control client against a fake v2 host on `node:http`: listen parses the answer and drops
 * malformed jobs, report sends events and reads unknown ids, refuse and stop send their ops, and
 * close ends both sessions.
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
import { hostControl } from "../host-control.ts";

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
  onControl(body: Record<string, unknown>): Reply;
}

interface FakeHost {
  url: string;
  phoneId: string;
  publicKey: string;
  sessionsOpened: number;
  requests: Record<string, unknown>[];
  closed: number;
  close(): Promise<void>;
}

const startFakeHost = async (options: FakeHostOptions): Promise<FakeHost> => {
  const staticKey: KeyPair = await generateKeyPair();
  const publicKey = encodeBase64(await exportPublicKey(staticKey.publicKey));
  let sessionsOpened = 0;
  let closed = 0;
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

      if (request.url === "/v2/control") {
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
        requests.push(parsed);
        const reply = options.onControl(parsed);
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
        closed += 1;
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

  return {
    url: `http://127.0.0.1:${address.port}`,
    phoneId: options.phoneId,
    publicKey,
    get sessionsOpened() {
      return sessionsOpened;
    },
    requests,
    get closed() {
      return closed;
    },
    async close() {
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
};

describe("hostControl", () => {
  it("parses a listen answer, dropping malformed jobs and bad cancels", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onControl(body) {
        assert.equal(body["op"], "listen");
        assert.equal(body["mode"], "anywhere");
        assert.equal(body["until"], 5000);
        assert.equal(body["allowed"], false);
        assert.equal(body["asked"], true);
        return {
          body: {
            ok: true,
            wants: true,
            reason: "Update the packages",
            jobs: [
              { id: "j1", command: "ls -la", stdin: "aGVsbG8=", timeoutMs: 30000 },
              { id: "", command: "no id", stdin: "", timeoutMs: 10 },
              { id: "j2", command: 7, stdin: "", timeoutMs: 10 },
              { id: "j3", command: "bad stdin", stdin: "not base64!", timeoutMs: 10 },
              { id: "j4", command: "no time", stdin: "", timeoutMs: -1 },
              "not a job",
            ],
            cancel: ["old", "", 5],
          },
        };
      },
    });
    try {
      const client = hostControl({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      const answer = await client.listen({ mode: "anywhere", until: 5000, allowed: false, asked: true });
      assert.deepEqual(answer, {
        wants: true,
        reason: "Update the packages",
        jobs: [{ id: "j1", command: "ls -la", stdin: "aGVsbG8=", timeoutMs: 30000 }],
        cancel: ["old"],
      });
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("gives up a listen at once when told, and still hands over the job in its late answer", async () => {
    const phoneKey = await generateKeyPair();
    let asks = 0;
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: await exportPublicKey(phoneKey.publicKey),
      onControl() {
        asks += 1;
        const jobs = asks === 1 ? [{ id: "late", command: "true", stdin: "", timeoutMs: 1000 }] : [];
        return { body: { ok: true, wants: false, reason: "", jobs, cancel: [] } };
      },
    });
    try {
      let release: () => void = () => undefined;
      const slow = new Promise<void>((resolve) => {
        release = resolve;
      });
      let first = true;
      // As the phone's relay: it ignores the abort signal and answers when it answers.
      const relayed = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
        const response = await fetch(input, { ...init, signal: null });
        if (String(input).endsWith("/v2/control") && first) {
          first = false;
          await slow;
        }
        return response;
      };
      const late: string[] = [];
      const client = hostControl(
        { url: host.url, phoneId: host.phoneId, staticKey: phoneKey, hostKey: host.publicKey, fetch: relayed },
        { onLate: (answer) => late.push(...answer.jobs.map((job) => job.id)) },
      );
      const stop = new AbortController();
      const held = client.listen({ mode: "home", until: 0, allowed: true, asked: false }, stop.signal);
      setTimeout(() => stop.abort(), 30);
      await assert.rejects(held, /aborted/);
      const next = await client.listen({ mode: "home", until: 0, allowed: true, asked: false });
      assert.deepEqual(next.jobs, []);
      assert.deepEqual(late, []);
      release();
      await new Promise((resolve) => setTimeout(resolve, 50));
      assert.deepEqual(late, ["late"]);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("gives up on a way that went silent, in words the phone takes for a lost connection", async () => {
    const phoneKey = await generateKeyPair();
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: await exportPublicKey(phoneKey.publicKey),
      onControl: () => ({ body: { ok: true, unknown: [] } }),
    });
    try {
      let silent = true;
      const relayed = async (input: string | URL | Request, init?: RequestInit): Promise<Response> =>
        silent ? new Promise<Response>(() => undefined) : fetch(input, init);
      const client = hostControl(
        { url: host.url, phoneId: host.phoneId, staticKey: phoneKey, hostKey: host.publicKey, fetch: relayed },
        { requestLimitMs: 500 },
      );
      await assert.rejects(client.report([], "b1"), /could not be reached/);
      silent = false;
      assert.deepEqual(await client.report([], "b1"), []);
      await client.close();
    } finally {
      await host.close();
    }
  });

  it("reports events, reads unknown ids, refuses and stops", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onControl(body) {
        if (body["op"] === "listen") return { body: { ok: true, wants: false, reason: "", jobs: [], cancel: [] } };
        if (body["op"] === "report") {
          return { body: { ok: true, unknown: ["gone", 4] } };
        }
        if (body["op"] === "refuse" || body["op"] === "stop") return { body: { ok: true } };
        return { status: 400, body: { ok: false, message: "unexpected op" } };
      },
    });
    try {
      const client = hostControl({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      await client.listen({ mode: "home", until: 0, allowed: false, asked: false });
      const events = [
        { id: "j1", kind: "start", data: "", code: 0, reason: "" },
        { id: "j1", kind: "out", data: "aGk=", code: 0, reason: "" },
      ] as const;
      const unknown = await client.report(events.map((event) => ({ ...event })), "b1");
      assert.deepEqual(unknown, ["gone"]);
      assert.deepEqual(host.requests[1], { op: "report", batch: "b1", events });
      await client.refuse();
      await client.stop();
      assert.deepEqual(host.requests.slice(2), [{ op: "refuse" }, { op: "stop" }]);
      assert.equal(host.sessionsOpened, 2, "one session listens and one reports");
      await client.close();
      assert.equal(host.closed, 2);
    } finally {
      await host.close();
    }
  });

  it("throws the host's refusal message", async () => {
    const phoneKey = await generateKeyPair();
    const phonePublic = await exportPublicKey(phoneKey.publicKey);
    const host = await startFakeHost({
      phoneId: "phone-1",
      phoneKey: phonePublic,
      onControl() {
        return { body: { ok: false, message: "the phone is not paired" } };
      },
    });
    try {
      const client = hostControl({
        url: host.url,
        phoneId: host.phoneId,
        staticKey: phoneKey,
        hostKey: host.publicKey,
        fetch: globalThis.fetch,
      });
      await assert.rejects(client.listen({ mode: "home", until: 0, allowed: true, asked: false }), /the phone is not paired/);
      await client.close();
    } finally {
      await host.close();
    }
  });
});
