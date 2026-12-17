/**
 * @file The tasks routes against a fake lightcode hub on the loopback: every op through `/v1/tasks`,
 * one op sealed through a paired phone's `/v2/session` and `/v2/tasks`, the fields the host sends,
 * the fields it drops, a bad request, a hub that is not installed, one started on demand, and a
 * stale state file whose port refuses.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type IncomingMessage, type Server } from "node:http";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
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
import { LightcodeHub, HUB_DID_NOT_ANSWER, HUB_NOT_RUNNING, type SpawnHub } from "../lightcode-hub.ts";
import { PairingWindow, PhoneStore } from "../pairing.ts";
import { loadOrCreateHostKey } from "../keys.ts";
import { FakeAgents } from "./fake.ts";
import { SessionPhone, openJson, sealJson } from "./phone.ts";

const TOKEN = "host-token";
const HUB_TOKEN = "hub-token";
const PHONE_ID = "phone-1";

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
  tasks: Record<string, unknown>[] = [];
  projects: Record<string, unknown>[] = [{ id: "p1", name: "Work", open: 1, done: 0 }];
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
    if (req.method === "GET" && url.pathname === "/api/projects") {
      this.reply(res, 200, { projects: this.projects });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/tasks") {
      const project = url.searchParams.get("project") ?? "";
      const tasks = project.length === 0 ? this.tasks : this.tasks.filter((t) => t["project"] === project);
      this.reply(res, 200, { tasks });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/tasks/add") {
      this.counter += 1;
      const now = Date.now();
      const task: Record<string, unknown> = {
        id: "t-" + String(this.counter),
        rev: 1,
        project: body?.["project"] ?? "",
        title: body?.["title"] ?? "",
        state: "todo",
        sessions: [],
        by: body?.["by"] ?? "",
        note: body?.["note"] ?? "",
        due: body?.["due"] ?? 0,
        hasTime: body?.["hasTime"] === true,
        kind: body?.["kind"] ?? "",
        link: body?.["link"] ?? "",
        source: body?.["source"] ?? "",
        createdMs: now,
        updatedMs: now,
      };
      this.tasks.push(task);
      this.reply(res, 200, task);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/tasks/update") {
      const id = String(body?.["id"] ?? "");
      const current = this.tasks.find((t) => t["id"] === id);
      if (current === undefined) {
        this.reply(res, 400, { error: "no task " + id });
        return;
      }
      const task: Record<string, unknown> = { ...current, rev: Number(current["rev"] ?? 1) + 1, by: body?.["by"] ?? "", updatedMs: Date.now() };
      for (const key of ["title", "state", "note", "due", "hasTime"]) {
        if (body !== null && Object.prototype.hasOwnProperty.call(body, key)) task[key] = body[key];
      }
      this.tasks[this.tasks.indexOf(current)] = task;
      this.reply(res, 200, task);
      return;
    }
    this.reply(res, 404, { error: "not found" });
  }

  private reply(res: ServerResponseLike, status: number, value: unknown): void {
    const body = JSON.stringify(value);
    res.writeHead(status, { "content-type": "application/json", "content-length": Buffer.byteLength(body) });
    res.end(body);
  }
}

interface ServerResponseLike {
  writeHead(status: number, headers: Record<string, string | number>): void;
  end(body: string): void;
}

interface Setup {
  host: Host;
  root: string;
  hub: FakeHub;
  cleanup: () => Promise<void>;
}

const setup = async (hub: FakeHub): Promise<Setup> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-ai-host-tasks-"));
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

test("every op goes through /v1/tasks and sends only the listed fields", async () => {
  const hub = new FakeHub();
  const state = await setup(hub);
  try {
    const projects = await post(state.host, "/v1/tasks", { op: "projects" });
    assert.equal(projects.status, 200);
    assert.deepEqual(await projects.json(), { ok: true, projects: hub.projects });

    const added = await post(state.host, "/v1/tasks", {
      op: "add",
      project: "p1",
      title: "Write the docs",
      due: 1_800_000_000_000,
      hasTime: true,
      kind: "task",
      link: "https://example.com/1",
      note: "the first one",
      by: "user",
      source: "user",
      sessions: ["s-1"],
      extra: "dropped",
    });
    assert.equal(added.status, 200);
    const addAnswer = (await added.json()) as { ok: boolean; task: Record<string, unknown> };
    assert.equal(addAnswer.ok, true);
    assert.equal(addAnswer.task["id"], "t-1");
    const addSent = hub.received.find((r) => r.path === "/api/tasks/add");
    assert.ok(addSent !== undefined);
    assert.equal(addSent.body?.["by"], "carlos");
    assert.equal(addSent.body?.["source"], "carlos");
    assert.equal(addSent.body?.["project"], "p1");
    assert.equal(addSent.body?.["title"], "Write the docs");
    assert.equal(addSent.body?.["due"], 1_800_000_000_000);
    assert.equal(addSent.body?.["hasTime"], true);
    assert.equal(addSent.body?.["kind"], "task");
    assert.equal(addSent.body?.["link"], "https://example.com/1");
    assert.equal(addSent.body?.["note"], "the first one");
    assert.equal(Object.prototype.hasOwnProperty.call(addSent.body, "sessions"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(addSent.body, "extra"), false);

    const updated = await post(state.host, "/v1/tasks", {
      op: "update",
      project: "p1",
      id: "t-1",
      state: "doing",
      title: "Write the docs today",
      due: 0,
      hasTime: false,
      note: "changed",
      source: "user",
      kind: "dropped",
    });
    assert.equal(updated.status, 200);
    const updateAnswer = (await updated.json()) as { ok: boolean; task: Record<string, unknown> };
    assert.equal(updateAnswer.ok, true);
    assert.equal(updateAnswer.task["state"], "doing");
    const updateSent = hub.received.find((r) => r.path === "/api/tasks/update");
    assert.ok(updateSent !== undefined);
    assert.equal(updateSent.body?.["by"], "carlos");
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "source"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "kind"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(updateSent.body, "sessions"), false);

    const every = await post(state.host, "/v1/tasks", { op: "list" });
    assert.equal(every.status, 200);
    assert.deepEqual(await every.json(), { ok: true, tasks: hub.tasks });
    const everySent = hub.received.filter((r) => r.path.startsWith("/api/tasks")).pop();
    assert.equal(everySent?.path, "/api/tasks");

    const one = await post(state.host, "/v1/tasks", { op: "list", project: "p1" });
    assert.equal(one.status, 200);
    assert.deepEqual(await one.json(), { ok: true, tasks: hub.tasks });
    assert.equal(hub.received[hub.received.length - 1]?.path, "/api/tasks?project=p1");
  } finally {
    await state.cleanup();
  }
});

test("a bad op or a wrong field type is refused with 400", async () => {
  const hub = new FakeHub();
  const state = await setup(hub);
  try {
    const unknown = await post(state.host, "/v1/tasks", { op: "nope" });
    assert.equal(unknown.status, 400);
    const unknownBody = (await unknown.json()) as { ok: boolean; message: string };
    assert.equal(unknownBody.ok, false);
    assert.match(unknownBody.message, /op/);

    const wrongType = await post(state.host, "/v1/tasks", { op: "add", project: "p1", title: 7 });
    assert.equal(wrongType.status, 400);
    const wrongBody = (await wrongType.json()) as { ok: boolean; message: string };
    assert.equal(wrongBody.ok, false);
    assert.match(wrongBody.message, /title/);

    const refused = await post(state.host, "/v1/tasks", { op: "update", project: "p1", id: "missing", state: "done" });
    assert.equal(refused.status, 400);
    assert.deepEqual(await refused.json(), { ok: false, message: "no task missing" });
  } finally {
    await state.cleanup();
  }
});

test("no hub file and no lightcode on PATH gives the not-installed message", async () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-ai-host-tasks-"));
  const empty = join(root, "empty");
  mkdirSync(empty);
  const savedPath = process.env["PATH"];
  process.env["PATH"] = empty;
  let spawned = false;
  const spawnHub: SpawnHub = () => {
    spawned = true;
  };
  const fake = new FakeAgents();
  const host = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, spawnHub, waitMs: 100 }),
  });
  try {
    const response = await post(host, "/v1/tasks", { op: "projects" });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false, message: HUB_NOT_RUNNING });
    assert.equal(spawned, false);
  } finally {
    await host.close();
    process.env["PATH"] = savedPath;
    rmSync(root, { recursive: true, force: true });
  }
});

test("a hub starts on demand when lightcode is on PATH", async () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-ai-host-tasks-"));
  const bin = join(root, "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "lightcode"), "#!/bin/sh\nexit 0\n");
  chmodSync(join(bin, "lightcode"), 0o755);
  const savedPath = process.env["PATH"];
  process.env["PATH"] = bin + ":" + (savedPath ?? "");
  const hub = new FakeHub();
  const spawned: { command: string; args: string[] }[] = [];
  const spawnHub: SpawnHub = (command, args) => {
    spawned.push({ command, args });
    void hub.start(root);
  };
  const fake = new FakeAgents();
  const host = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, spawnHub, waitMs: 2000 }),
  });
  try {
    const response = await post(host, "/v1/tasks", { op: "projects" });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, projects: hub.projects });
    assert.equal(spawned.length, 1);
    assert.ok(spawned[0]?.args.includes("--hub"));
  } finally {
    await host.close();
    await hub.stop();
    process.env["PATH"] = savedPath;
    rmSync(root, { recursive: true, force: true });
  }
});

test("a stale hub.json whose port refuses does not confuse the client", async () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-ai-host-tasks-"));
  mkdirSync(join(root, "hub"), { recursive: true });
  const dead = createServer();
  await new Promise<void>((resolve) => dead.listen(0, "127.0.0.1", () => resolve()));
  const address = dead.address();
  const deadPort = address !== null && typeof address === "object" ? address.port : 0;
  await new Promise<void>((resolve) => dead.close(() => resolve()));
  writeFileSync(
    join(root, "hub", "hub.json"),
    JSON.stringify({ pid: 999999, port: deadPort, token: HUB_TOKEN, startedMs: 1, build: "test" }),
  );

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
    const response = await post(host, "/v1/tasks", { op: "projects" });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false, message: HUB_NOT_RUNNING });
  } finally {
    await host.close();
    process.env["PATH"] = savedPath;
    rmSync(root, { recursive: true, force: true });
  }

  const bin = join(root, "bin");
  mkdirSync(bin, { recursive: true });
  writeFileSync(join(bin, "lightcode"), "#!/bin/sh\nexit 0\n");
  chmodSync(join(bin, "lightcode"), 0o755);
  process.env["PATH"] = bin;
  const other = await createHost({
    token: TOKEN,
    start: fake.start,
    port: 0,
    lightcodeHub: new LightcodeHub({ root, spawnHub: () => undefined, waitMs: 100 }),
  });
  try {
    const response = await post(other, "/v1/tasks", { op: "projects" });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false, message: HUB_DID_NOT_ANSWER });
  } finally {
    await other.close();
    process.env["PATH"] = savedPath;
    rmSync(root, { recursive: true, force: true });
  }
});

test("a paired phone sends a sealed tasks request through /v2/tasks", async () => {
  const root = mkdtempSync(join(tmpdir(), "carlos-ai-host-tasks-"));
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
    const response = await fetch(host.url + "/v2/tasks", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        session: channel.sessionId,
        m: await sealJson(session, {
          op: "add",
          project: "p1",
          title: "From the phone",
          due: 1_700_000_000_000,
          hasTime: false,
          note: "sealed",
        }),
      }),
    });
    assert.equal(response.status, 200);
    const body = (await response.json()) as Record<string, unknown>;
    const answer = await openJson(session, String(body["m"]));
    assert.equal(answer["ok"], true);
    assert.equal((answer["task"] as Record<string, unknown>)["title"], "From the phone");
    const sent = hub.received.find((r) => r.path === "/api/tasks/add");
    assert.equal(sent?.body?.["by"], "carlos");
    assert.equal(sent?.body?.["source"], "carlos");
    assert.equal(sent?.body?.["title"], "From the phone");
  } finally {
    await host.close();
    await hub.stop();
    rmSync(root, { recursive: true, force: true });
  }
});
