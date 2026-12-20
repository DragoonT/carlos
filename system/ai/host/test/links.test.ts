/**
 * @file The links routes against a fake lightcode hub on the loopback: every op through `/v1/links`,
 * one op sealed through a paired phone's `/v2/session` and `/v2/links`, the fields the host sends,
 * the fields it drops, bad requests, a cover as base64 and its refusals, and a hub that is not
 * installed.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type IncomingMessage, type Server } from "node:http";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  encodeBase64,
  exportPublicKey,
  generateKeyPair,
  sessionInitiator,
  type KeyPair,
  type Session,
} from "@carlos/pair";
import { createHost, type Host } from "../server.ts";
import { LightcodeHub, HUB_NOT_RUNNING } from "../lightcode-hub.ts";
import { PairingWindow, PhoneStore } from "../pairing.ts";
import { loadOrCreateHostKey } from "../keys.ts";
import { FakeAgents } from "./fake.ts";
import { SessionPhone, openJson, sealJson } from "./phone.ts";

const TOKEN = "host-token";
const HUB_TOKEN = "hub-token";
const PHONE_ID = "phone-1";
const COVER_BYTES = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);

interface Received {
  method: string;
  path: string;
  body: Record<string, unknown> | null;
}

const readJson = (req: IncomingMessage): Promise<Record<string, unknown> | null> =>
  new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      try {
        const value: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        resolve(typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : null);
      } catch {
        resolve(null);
      }
    });
  });

class FakeHub {
  readonly token = HUB_TOKEN;
  readonly received: Received[] = [];
  readonly covers = new Map<string, { type: string; bytes: Uint8Array }>();
  links: Record<string, unknown>[] = [];
  port = 0;
  private server: Server | null = null;
  private counter = 0;

  async start(root: string): Promise<void> {
    mkdirSync(join(root, "hub"), { recursive: true });
    this.server = createServer((req, res) => {
      void this.route(req, res);
    });
    await new Promise<void>((resolve) => this.server?.listen(0, "127.0.0.1", () => resolve()));
    const address = this.server.address();
    this.port = address !== null && typeof address === "object" ? address.port : 0;
    writeFileSync(
      join(root, "hub", "hub.json"),
      JSON.stringify({ pid: process.pid, port: this.port, token: this.token, startedMs: Date.now(), build: "test" }),
    );
  }

  async stop(): Promise<void> {
    const server = this.server;
    this.server = null;
    if (server === null) return;
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }

  private async route(req: IncomingMessage, res: ServerResponseLike): Promise<void> {
    if (req.headers.authorization !== "Bearer " + this.token) {
      this.reply(res, 401, { error: "unauthorized" });
      return;
    }
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const body = req.method === "POST" ? await readJson(req) : null;
    this.received.push({ method: req.method ?? "GET", path: url.pathname + url.search, body });
    if (req.method === "GET" && url.pathname === "/api/state") {
      this.reply(res, 200, { pid: process.pid, startedMs: Date.now(), lightcodes: [] });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/links") {
      this.reply(res, 200, { links: this.links });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/links/cover") {
      const cover = this.covers.get(url.searchParams.get("id") ?? "");
      if (cover === undefined) {
        this.reply(res, 404, { error: "no cover" });
        return;
      }
      this.replyBytes(res, 200, cover.type, cover.bytes);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/links/add") {
      this.counter += 1;
      const now = Date.now();
      const note = typeof body?.["note"] === "string" && body["note"].length > 0 ? String(body["note"]) : "";
      const link: Record<string, unknown> = {
        id: "l-" + String(this.counter),
        rev: 1,
        url: body?.["url"] ?? "",
        title: body?.["title"] ?? "",
        description: "",
        image: "",
        siteName: "",
        cover: false,
        fetchedMs: now,
        notes: note.length > 0 ? [{ id: "n-" + String(this.counter), text: note, createdMs: now, updatedMs: now }] : [],
        tags: body?.["tags"] ?? [],
        list: body?.["list"] ?? "",
        state: "unread",
        by: body?.["by"] ?? "",
        source: body?.["source"] ?? "",
        createdMs: now,
        updatedMs: now,
      };
      this.links.push(link);
      this.reply(res, 200, link);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/links/remove") {
      const id = String(body?.["id"] ?? "");
      const current = this.links.findIndex((l) => l["id"] === id);
      if (current < 0) {
        this.reply(res, 404, { error: "no link " + id });
        return;
      }
      this.links.splice(current, 1);
      this.covers.delete(id);
      this.reply(res, 200, { ok: true, id });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/links/update") {
      const id = String(body?.["id"] ?? "");
      const current = this.links.find((l) => l["id"] === id);
      if (current === undefined) {
        this.reply(res, 400, { error: "no link " + id });
        return;
      }
      const now = Date.now();
      const link: Record<string, unknown> = { ...current, rev: Number(current["rev"] ?? 1) + 1, by: body?.["by"] ?? "", updatedMs: now };
      for (const key of ["url", "title", "tags", "list", "state"]) {
        if (body !== null && Object.prototype.hasOwnProperty.call(body, key)) link[key] = body[key];
      }
      const notes = Array.isArray(link["notes"]) ? [...(link["notes"] as Record<string, unknown>[])] : [];
      if (body !== null && typeof body["addNote"] === "string" && body["addNote"].length > 0) {
        notes.push({ id: "n-added", text: body["addNote"], createdMs: now, updatedMs: now });
      }
      if (body !== null) {
        const edit = body["editNote"];
        if (typeof edit === "object" && edit !== null) {
          const editRecord = edit as Record<string, unknown>;
          const index = notes.findIndex((note) => note["id"] === editRecord["id"]);
          if (index >= 0) notes[index] = { ...notes[index], text: editRecord["text"], updatedMs: now };
        }
        if (typeof body["removeNote"] === "string") {
          const remove = notes.findIndex((note) => note["id"] === body["removeNote"]);
          if (remove >= 0) notes.splice(remove, 1);
        }
      }
      link["notes"] = notes;
      this.links[this.links.indexOf(current)] = link;
      this.reply(res, 200, link);
      return;
    }
    this.reply(res, 404, { error: "not found" });
  }

  private reply(res: ServerResponseLike, status: number, value: unknown): void {
    const body = JSON.stringify(value);
    res.writeHead(status, { "content-type": "application/json", "content-length": Buffer.byteLength(body) });
    res.end(body);
  }

  private replyBytes(res: ServerResponseLike, status: number, type: string, bytes: Uint8Array): void {
    const body = Buffer.from(bytes);
    res.writeHead(status, { "content-type": type, "content-length": body.length });
    res.end(body);
  }
}

interface ServerResponseLike {
  writeHead(status: number, headers: Record<string, string | number>): void;
  end(body?: string | Buffer): void;
}

interface Setup {
  host: Host;
  root: string;
  hub: FakeHub;
  cleanup: () => Promise<void>;
}

const tempRoot = (): string => mkdtempSync(join(import.meta.dirname, ".tmp-links-"));

const setup = async (hub: FakeHub): Promise<Setup> => {
  const root = tempRoot();
  await hub.start(root);
  const fake = new FakeAgents();
  const host = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, waitMs: 1000 }),
  });
  const cleanup = async (): Promise<void> => {
    await host.close();
    await hub.stop();
    rmSync(root, { recursive: true, force: true });
  };
  return { host, root, hub, cleanup };
};

const post = (host: Host, path: string, body: unknown, token = TOKEN): Promise<Response> =>
  fetch(host.url + path, {
    method: "POST",
    headers: { authorization: "Bearer " + token, "content-type": "application/json" },
    body: JSON.stringify(body),
  });

test("every op goes through /v1/links and sends only the listed fields", async () => {
  const hub = new FakeHub();
  const state = await setup(hub);
  try {
    const empty = await post(state.host, "/v1/links", { op: "list" });
    assert.equal(empty.status, 200);
    assert.deepEqual(await empty.json(), { ok: true, links: [] });

    const added = await post(state.host, "/v1/links", {
      op: "add",
      url: "https://example.com/1",
      title: "Example",
      note: "the first one",
      tags: ["read", "work"],
      list: "inbox",
      by: "user",
      source: "user",
      state: "read",
      extra: "dropped",
    });
    assert.equal(added.status, 200);
    const addAnswer = (await added.json()) as { ok: boolean; link: Record<string, unknown> };
    assert.equal(addAnswer.ok, true);
    assert.equal(addAnswer.link["id"], "l-1");
    assert.deepEqual(addAnswer.link["notes"], [
      { id: "n-1", text: "the first one", createdMs: addAnswer.link["createdMs"], updatedMs: addAnswer.link["createdMs"] },
    ]);
    const addSent = hub.received.find((r) => r.path === "/api/links/add");
    assert.ok(addSent !== undefined);
    assert.equal(addSent.body?.["by"], "carlos");
    assert.equal(addSent.body?.["source"], "carlos");
    assert.equal(addSent.body?.["url"], "https://example.com/1");
    assert.equal(addSent.body?.["title"], "Example");
    assert.equal(addSent.body?.["note"], "the first one");
    assert.deepEqual(addSent.body?.["tags"], ["read", "work"]);
    assert.equal(addSent.body?.["list"], "inbox");
    assert.equal(Object.prototype.hasOwnProperty.call(addSent.body, "state"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(addSent.body, "extra"), false);

    const updated = await post(state.host, "/v1/links", {
      op: "update",
      id: "l-1",
      url: "https://example.com/updated",
      title: "Example today",
      tags: ["read"],
      list: "later",
      state: "archived",
      addNote: "second",
      editNote: { id: "n-1", text: "changed", extra: "dropped" },
      removeNote: "n-2",
      by: "user",
      source: "user",
      note: "dropped",
      extra: "dropped",
    });
    assert.equal(updated.status, 200);
    const updateAnswer = (await updated.json()) as { ok: boolean; link: Record<string, unknown> };
    assert.equal(updateAnswer.ok, true);
    assert.equal(updateAnswer.link["state"], "archived");
    assert.equal(updateAnswer.link["url"], "https://example.com/updated");
    const updateSent = hub.received.find((r) => r.path === "/api/links/update");
    assert.ok(updateSent !== undefined);
    assert.equal(updateSent.body?.["by"], "carlos");
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "source"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "note"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "extra"), false);
    assert.equal(updateSent.body?.["title"], "Example today");
    assert.deepEqual(updateSent.body?.["tags"], ["read"]);
    assert.equal(updateSent.body?.["list"], "later");
    assert.equal(updateSent.body?.["addNote"], "second");
    assert.deepEqual(updateSent.body?.["editNote"], { id: "n-1", text: "changed" });
    assert.equal(updateSent.body?.["removeNote"], "n-2");

    const listed = await post(state.host, "/v1/links", { op: "list" });
    assert.equal(listed.status, 200);
    assert.deepEqual(await listed.json(), { ok: true, links: hub.links });
    const listSent = hub.received.filter((r) => r.path === "/api/links").pop();
    assert.equal(listSent?.method, "GET");

    hub.covers.set("l-1", { type: "image/jpeg", bytes: COVER_BYTES });
    const cover = await post(state.host, "/v1/links", { op: "cover", id: "l-1" });
    assert.equal(cover.status, 200);
    assert.deepEqual(await cover.json(), {
      ok: true,
      type: "image/jpeg",
      data: Buffer.from(COVER_BYTES).toString("base64"),
    });
    const coverSent = hub.received.filter((r) => r.path.startsWith("/api/links/cover")).pop();
    assert.equal(coverSent?.method, "GET");
    assert.equal(coverSent?.path, "/api/links/cover?id=l-1");

    const none = await post(state.host, "/v1/links", { op: "cover", id: "missing" });
    assert.equal(none.status, 400);
    assert.deepEqual(await none.json(), { ok: false, message: "no cover for link missing" });

    const removed = await post(state.host, "/v1/links", { op: "remove", id: "l-1", by: "user", extra: "dropped" });
    assert.equal(removed.status, 200);
    assert.deepEqual(await removed.json(), { ok: true, id: "l-1" });
    const removeSent = hub.received.find((r) => r.path === "/api/links/remove");
    assert.ok(removeSent !== undefined);
    assert.deepEqual(removeSent.body, { id: "l-1", by: "carlos" });
    assert.equal(hub.links.some((link) => link["id"] === "l-1"), false);
    assert.equal(hub.covers.has("l-1"), false);

    const listedAfter = await post(state.host, "/v1/links", { op: "list" });
    assert.equal(listedAfter.status, 200);
    assert.deepEqual(await listedAfter.json(), { ok: true, links: [] });

    const again = await post(state.host, "/v1/links", { op: "remove", id: "l-1" });
    assert.equal(again.status, 404);
    assert.deepEqual(await again.json(), { ok: false, message: "no link l-1" });
  } finally {
    await state.cleanup();
  }
});

test("a cover over 2 MB is refused", async () => {
  const hub = new FakeHub();
  const state = await setup(hub);
  try {
    hub.covers.set("l-1", { type: "image/jpeg", bytes: new Uint8Array(2 * 1024 * 1024 + 1) });
    const response = await post(state.host, "/v1/links", { op: "cover", id: "l-1" });
    assert.equal(response.status, 400);
    const body = (await response.json()) as { ok: boolean; message: string };
    assert.equal(body.ok, false);
    assert.match(body.message, /2 MB/);
  } finally {
    await state.cleanup();
  }
});

test("a bad op, state, tags or editNote is refused with 400", async () => {
  const hub = new FakeHub();
  const state = await setup(hub);
  try {
    const unknown = await post(state.host, "/v1/links", { op: "nope" });
    assert.equal(unknown.status, 400);
    const unknownBody = (await unknown.json()) as { ok: boolean; message: string };
    assert.equal(unknownBody.ok, false);
    assert.match(unknownBody.message, /op/);

    const badState = await post(state.host, "/v1/links", { op: "update", id: "l-1", state: "done" });
    assert.equal(badState.status, 400);
    const badStateBody = (await badState.json()) as { ok: boolean; message: string };
    assert.equal(badStateBody.ok, false);
    assert.match(badStateBody.message, /state/);

    const badTags = await post(state.host, "/v1/links", { op: "add", url: "https://example.com/1", tags: "read" });
    assert.equal(badTags.status, 400);
    const badTagsBody = (await badTags.json()) as { ok: boolean; message: string };
    assert.equal(badTagsBody.ok, false);
    assert.match(badTagsBody.message, /tags/);

    const mixedTags = await post(state.host, "/v1/links", { op: "add", url: "https://example.com/1", tags: ["read", 7] });
    assert.equal(mixedTags.status, 400);

    const badEdit = await post(state.host, "/v1/links", {
      op: "update",
      id: "l-1",
      editNote: { id: "n-1", text: 7 },
    });
    assert.equal(badEdit.status, 400);
    const badEditBody = (await badEdit.json()) as { ok: boolean; message: string };
    assert.equal(badEditBody.ok, false);
    assert.match(badEditBody.message, /editNote\.text/);

    const badEditShape = await post(state.host, "/v1/links", { op: "update", id: "l-1", editNote: "n-1" });
    assert.equal(badEditShape.status, 400);

    const missingCoverId = await post(state.host, "/v1/links", { op: "cover", id: "" });
    assert.equal(missingCoverId.status, 400);

    const missingRemoveId = await post(state.host, "/v1/links", { op: "remove", id: "" });
    assert.equal(missingRemoveId.status, 400);

    const refused = await post(state.host, "/v1/links", { op: "update", id: "missing", state: "read" });
    assert.equal(refused.status, 400);
    assert.deepEqual(await refused.json(), { ok: false, message: "no link missing" });
  } finally {
    await state.cleanup();
  }
});

test("no hub file and no lightcode on PATH gives the not-installed message", async () => {
  const root = tempRoot();
  const empty = join(root, "empty");
  mkdirSync(empty);
  const savedPath = process.env["PATH"];
  process.env["PATH"] = empty;
  const fake = new FakeAgents();
  const host = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, spawnHub: () => undefined, waitMs: 100 }),
  });
  try {
    const response = await post(host, "/v1/links", { op: "list" });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false, message: HUB_NOT_RUNNING });
  } finally {
    await host.close();
    process.env["PATH"] = savedPath;
    rmSync(root, { recursive: true, force: true });
  }
});

test("a paired phone sends a sealed links request through /v2/links", async () => {
  const root = tempRoot();
  const hub = new FakeHub();
  await hub.start(root);
  const hostKey = await loadOrCreateHostKey(root);
  const phones = new PhoneStore(join(root, "phones.json"));
  const phoneKey: KeyPair = await generateKeyPair();
  phones.add({
    id: PHONE_ID,
    name: "Pixel",
    publicKey: encodeBase64(await exportPublicKey(phoneKey.publicKey)),
    pairedAt: new Date().toISOString(),
  });
  const pairing = new PairingWindow({
    hostKey,
    phones,
    hostName: "test-host",
    askCode: () => new Promise<string>(() => undefined),
    say: () => undefined,
  });
  const fake = new FakeAgents();
  const host = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, waitMs: 1000 }),
    v2: { hostKey, phones, pairing },
  });
  try {
    const channel = new SessionPhone(host.url);
    const hostPublic = await exportPublicKey(hostKey.publicKey);
    const session: Session = await sessionInitiator(phoneKey, hostPublic, channel, PHONE_ID);
    const response = await fetch(host.url + "/v2/links", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        session: channel.sessionId,
        m: await sealJson(session, {
          op: "add",
          url: "https://example.com/sealed",
          title: "From the phone",
          tags: ["sealed"],
          note: "sealed",
        }),
      }),
    });
    assert.equal(response.status, 200);
    const body = (await response.json()) as Record<string, unknown>;
    const answer = await openJson(session, String(body["m"]));
    assert.equal(answer["ok"], true);
    assert.equal((answer["link"] as Record<string, unknown>)["title"], "From the phone");
    assert.equal(((answer["link"] as Record<string, unknown>)["notes"] as Record<string, unknown>[])[0]?.["text"], "sealed");
    const sent = hub.received.find((r) => r.path === "/api/links/add");
    assert.equal(sent?.body?.["by"], "carlos");
    assert.equal(sent?.body?.["source"], "carlos");
    assert.equal(sent?.body?.["url"], "https://example.com/sealed");
    assert.deepEqual(sent?.body?.["tags"], ["sealed"]);

    const removedResponse = await fetch(host.url + "/v2/links", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        session: channel.sessionId,
        m: await sealJson(session, { op: "remove", id: "l-1" }),
      }),
    });
    assert.equal(removedResponse.status, 200);
    const removedBody = (await removedResponse.json()) as Record<string, unknown>;
    const removedAnswer = await openJson(session, String(removedBody["m"]));
    assert.deepEqual(removedAnswer, { ok: true, id: "l-1" });
    const removeSent = hub.received.find((r) => r.path === "/api/links/remove");
    assert.deepEqual(removeSent?.body, { id: "l-1", by: "carlos" });
  } finally {
    await host.close();
    await hub.stop();
    rmSync(root, { recursive: true, force: true });
  }
});
