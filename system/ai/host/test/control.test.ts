/**
 * @file Phone control without and with HTTP: the held listen and its news, wants, asked and
 * allowed, refuse and stop, cancellations and lost jobs, limits, the sealed route, a phone
 * removed mid-session, and the loopback and bearer checks on `/v1/control`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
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
import { CONTROL_LIMITS, PhoneControl, type ControlOptions, type ListenAnswer, type RunEvent } from "../control.ts";
import { PhoneStore, PairingWindow } from "../pairing.ts";
import { loadOrCreateHostKey } from "../keys.ts";
import { createHost, type Host } from "../server.ts";
import { FakeAgents } from "./fake.ts";
import { EventLines } from "./lines.ts";
import { SessionPhone, openJson, sealJson } from "./phone.ts";

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

interface RunCollect {
  events: RunEvent[];
  handle: { cancel(): void };
}

const startRun = (control: PhoneControl, request: Record<string, unknown>): RunCollect => {
  const events: RunEvent[] = [];
  const handle = control.run(request, (event) => events.push(event));
  return { events, handle };
};

const last = (events: RunEvent[]): RunEvent => events[events.length - 1] as RunEvent;

const fast = (overrides: ControlOptions = {}): PhoneControl =>
  new PhoneControl({
    holdMs: 60,
    listeningMs: 40,
    lostMs: 90,
    askMs: 150,
    ...overrides,
  });

test("a listen holds and its news wakes it; a newer listen answers the older with nothing", async () => {
  const control = fast({ holdMs: 70 });
  try {
    // An empty listen is held for holdMs.
    const began = Date.now();
    const held = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    let settled = false;
    void held.then(() => {
      settled = true;
    });
    await sleep(20);
    assert.equal(settled, false);
    const waited: ListenAnswer = await held;
    assert.ok(Date.now() - began >= 55);
    assert.deepEqual(waited, { ok: true, wants: false, reason: "", jobs: [], cancel: [] });

    // A job while held and not asked is news.
    const listening = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    await sleep(5);
    const job = startRun(control, { command: "echo hi", reason: "to test" });
    const news = await listening;
    assert.deepEqual(news, { ok: true, wants: true, reason: "to test", jobs: [], cancel: [] });
    assert.deepEqual(job.events, [{ type: "waiting" }]);

    // While asked, a new job is not news; the listen returns at holdMs with wants true.
    const asked = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    let askedSettled = false;
    void asked.then(() => {
      askedSettled = true;
    });
    await sleep(10);
    assert.equal(askedSettled, false);
    assert.deepEqual(await asked, { ok: true, wants: true, reason: "to test", jobs: [], cancel: [] });

    // A newer listen answers the older one at once with nothing.
    const old = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    await sleep(5);
    const newer = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    const oldAt = Date.now();
    const oldAnswer = await old;
    assert.ok(Date.now() - oldAt < 40);
    assert.deepEqual(oldAnswer, { ok: true, wants: false, reason: "", jobs: [], cancel: [] });
    control.close();
    assert.equal((await newer).ok, true);
  } finally {
    control.close();
  }
});

test("wants, asked, allowed and one handover: jobs are empty unless allowed", async () => {
  const control = fast({ holdMs: 50 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    const input = Buffer.from("some stdin bytes\n");
    const job = startRun(control, {
      command: "cat",
      stdin: input.toString("base64"),
      timeoutMs: 1234,
    });
    const wants = await held;
    assert.equal(wants.ok, true);
    if (wants.ok) {
      assert.equal(wants.wants, true);
      assert.equal(wants.jobs.length, 0, "a job is not handed over before it is allowed");
    }
    const asked = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    assert.equal((await asked).ok, true);

    const allowed = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(allowed.ok, true);
    if (allowed.ok) {
      assert.equal(allowed.wants, false);
      assert.equal(allowed.jobs.length, 1);
      assert.equal(allowed.jobs[0]?.command, "cat");
      assert.equal(allowed.jobs[0]?.stdin, input.toString("base64"));
      assert.equal(allowed.jobs[0]?.timeoutMs, 1234);
    }
    const jobId = allowed.ok ? allowed.jobs[0]?.id ?? "" : "";
    assert.ok(jobId.length > 0);

    // The answer being lost and the phone listening again does not hand the job over twice.
    const again = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(again.ok, true);
    if (again.ok) assert.deepEqual(again.jobs, []);

    const started = control.report("p1", { batch: "b1", events: [{ id: jobId, kind: "start" }] });
    assert.deepEqual(started, { ok: true, unknown: [] });
    const output = control.report("p1", { batch: "b2",
      events: [
        { id: jobId, kind: "out", data: Buffer.from("out").toString("base64") },
        { id: jobId, kind: "err", data: Buffer.from("err").toString("base64") },
        { id: jobId, kind: "exit", code: 3, reason: "" },
      ],
    });
    assert.deepEqual(output, { ok: true, unknown: [] });
    assert.deepEqual(
      job.events.map((event) => event.type),
      ["waiting", "asking", "start", "out", "err", "exit"],
    );
    assert.deepEqual(last(job.events), { type: "exit", code: 3, reason: "" });
  } finally {
    control.close();
  }
});

test("refuse fails waiting jobs and leaves the next listen wanting nothing", async () => {
  const control = fast({ holdMs: 50 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    const job = startRun(control, { command: "rm -rf /tmp/never" });
    await held;
    const waiting = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    await sleep(5);
    assert.deepEqual(control.refuse("p1", { op: "refuse" }), { ok: true });
    const answered = await waiting;
    assert.equal(answered.ok, true);
    if (answered.ok) assert.equal(answered.wants, false);
    assert.equal(last(job.events).type, "error");
    const after = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(after.ok, true);
    if (after.ok) assert.deepEqual(after.jobs, []);
  } finally {
    control.close();
  }
});

test("stop fails every job and names a handed one in cancel", async () => {
  const control = fast({ holdMs: 50 });
  try {
    const firstListen = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const first = startRun(control, { command: "sleep 10" });
    const delivered = await firstListen;
    assert.equal(delivered.ok, true);
    const handedId = delivered.ok ? delivered.jobs[0]?.id ?? "" : "";
    assert.ok(handedId.length > 0);

    const secondListen = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    const second = startRun(control, { command: "sleep 20" });
    await secondListen;
    assert.deepEqual(control.stop("p1", { op: "stop" }), { ok: true });
    assert.equal(last(first.events).type, "error");
    assert.equal(last(second.events).type, "error");
    const after = await control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    assert.equal(after.ok, true);
    if (after.ok) {
      assert.deepEqual(after.cancel, [handedId]);
      assert.deepEqual(after.jobs, []);
      assert.equal(after.wants, false);
    }
  } finally {
    control.close();
  }
});

test("a job handed over with no event is lost after lostMs, once, and then cancelled", async () => {
  const control = fast({ holdMs: 50, listeningMs: 25, lostMs: 55 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const job = startRun(control, { command: "sleep 30" });
    const delivered = await held;
    assert.equal(delivered.ok, true);
    const id = delivered.ok ? delivered.jobs[0]?.id ?? "" : "";
    await sleep(110);
    assert.equal(last(job.events).type, "error");
    const lost = last(job.events);
    if (lost.type === "error") assert.match(lost.message, /lost/);
    const next = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(next.ok, true);
    if (next.ok) {
      assert.deepEqual(next.jobs, [], "a lost job is not repeated");
      assert.deepEqual(next.cancel, [id]);
    }
  } finally {
    control.close();
  }
});

test("a lost listen answer does not hand the job over again", async () => {
  const control = fast({ holdMs: 30, listeningMs: 20, lostMs: 70 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const job = startRun(control, { command: "sleep 40" });
    const first = await held;
    assert.equal(first.ok, true);
    if (first.ok) assert.equal(first.jobs.length, 1);
    const retry = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(retry.ok, true);
    if (retry.ok) assert.deepEqual(retry.jobs, []);
    await sleep(100);
    assert.equal(last(job.events).type, "error");
    assert.match(last(job.events).type === "error" ? (last(job.events) as { message: string }).message : "", /lost/);
  } finally {
    control.close();
  }
});

test("a job whose phone keeps listening but never says how it went is lost in time", async () => {
  const control = fast({ holdMs: 10, listeningMs: 500, lostMs: 40, minTimeoutMs: 1 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const job = startRun(control, { command: "true", timeoutMs: 20 });
    await held;
    for (let n = 0; n < 14 && last(job.events).type !== "error"; n += 1) {
      await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    }
    assert.deepEqual(last(job.events), { type: "error", message: "the job was lost" });
  } finally {
    control.close();
  }
});

test("the same report sent again is answered again and its output is not doubled", async () => {
  const control = fast({ holdMs: 30 });
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const job = startRun(control, { command: "echo hi" });
    const taken = await held;
    const id = taken.ok ? (taken.jobs[0]?.id ?? "") : "";
    const report = { batch: "once", events: [{ id, kind: "out", data: Buffer.from("hi").toString("base64") }, { id, kind: "exit", code: 0 }] };
    assert.deepEqual(control.report("p1", report), { ok: true, unknown: [] });
    assert.deepEqual(control.report("p1", report), { ok: true, unknown: [] });
    assert.equal(job.events.filter((event) => event.type === "out").length, 1);
    assert.equal(control.report("p1", { events: [] }).ok, false);
  } finally {
    control.close();
  }
});

test("a phone that allowed and went out of reach fails a waiting job in time", async () => {
  const control = fast({ holdMs: 10, listeningMs: 500, askMs: 40 });
  try {
    await control.listen("p1", { mode: "anywhere", until: 5, allowed: true, asked: false });
    const job = startRun(control, { command: "true" });
    await sleep(90);
    assert.deepEqual(last(job.events), { type: "error", message: "the phone did not take the job in time" });
  } finally {
    control.close();
  }
});

test("a phone that turned control off is not listening until it listens again", async () => {
  const control = fast({ holdMs: 10, listeningMs: 500 });
  try {
    await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    control.stop("p1");
    assert.deepEqual(control.phones(), []);
    const job = startRun(control, { command: "true" });
    assert.deepEqual(last(job.events), { type: "error", message: "no phone is listening" });
    await control.listen("p1", { mode: "home", until: 0, allowed: false, asked: false });
    assert.equal(control.phones().length, 1);
  } finally {
    control.close();
  }
});

test("a phone may report only on its own jobs: another phone's id is unknown", async () => {
  const control = fast();
  try {
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    const job = startRun(control, { command: "true" });
    const delivered = await held;
    assert.equal(delivered.ok, true);
    const id = delivered.ok ? delivered.jobs[0]?.id ?? "" : "";
    const foreign = control.report("p2", { batch: "b3", events: [{ id, kind: "start" }] });
    assert.deepEqual(foreign, { ok: true, unknown: [id] });
    assert.equal(job.events.some((event) => event.type === "start"), false);
    assert.deepEqual(control.report("p1", { batch: "b4", events: [{ id, kind: "start" }] }), {
      ok: true,
      unknown: [],
    });
    assert.equal(job.events.some((event) => event.type === "start"), true);
  } finally {
    control.close();
  }
});

test("limits are checked: command, stdin, timeout, four jobs and 4 MB output", async () => {
  const control = fast({ holdMs: 40, maxOutputBytes: 8 });
  try {
    const listening = control.listen("p1", { mode: "home", until: 0, allowed: false, asked: true });
    assert.deepEqual(startRun(control, { command: "x".repeat(64 * 1024 + 1) }).events, [
      { type: "error", message: "command must be at most 65536 bytes" },
    ]);
    const bigStdin = Buffer.alloc(512 * 1024 + 1).toString("base64");
    assert.equal(last(startRun(control, { command: "cat", stdin: bigStdin }).events).type, "error");
    assert.equal(last(startRun(control, { command: "true", stdin: "not base64!" }).events).type, "error");
    assert.equal(last(startRun(control, { command: "true", timeoutMs: 999 }).events).type, "error");
    assert.equal(last(startRun(control, { command: "true", timeoutMs: 600_001 }).events).type, "error");
    assert.equal(last(startRun(control, { command: "true", timeoutMs: 1000.5 }).events).type, "error");
    assert.equal(CONTROL_LIMITS.outputBytes, 4 * 1024 * 1024);
    assert.equal(CONTROL_LIMITS.jobs, 4);

    const jobs = [
      startRun(control, { command: "one" }),
      startRun(control, { command: "two" }),
      startRun(control, { command: "three" }),
      startRun(control, { command: "four" }),
    ];
    const fifth = startRun(control, { command: "five" });
    assert.equal(last(fifth.events).type, "error");
    const delivered = await control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.equal(delivered.ok, true);
    if (!delivered.ok) return;
    assert.equal(delivered.jobs.length, 4);
    assert.equal(delivered.jobs[0]?.timeoutMs, 60_000, "the default timeout is 60 seconds");
    assert.ok((await listening).ok);

    const id = delivered.jobs[0]?.id ?? "";
    control.report("p1", { batch: "b5", events: [{ id, kind: "out", data: Buffer.from("12345678").toString("base64") }] });
    control.report("p1", { batch: "b6", events: [{ id, kind: "out", data: Buffer.from("9").toString("base64") }] });
    assert.deepEqual(last(jobs[0]!.events), { type: "exit", code: -1, reason: "too-much" });
    assert.equal(jobs[0]!.events.filter((event) => event.type === "exit" || event.type === "error").length, 1);
  } finally {
    control.close();
  }
});

test("phones lists only listening phones with a name", async () => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-control-phones-"));
  try {
    const phones = new PhoneStore(join(dir, "phones.json"));
    const key = await generateKeyPair();
    phones.add({
      id: "p1",
      name: "Pixel",
      publicKey: encodeBase64(await exportPublicKey(key.publicKey)),
      pairedAt: new Date().toISOString(),
    });
    const control = fast({ phones, holdMs: 40 });
    const held = control.listen("p1", { mode: "home", until: 0, allowed: true, asked: false });
    assert.deepEqual(control.phones(), [
      { id: "p1", name: "Pixel", mode: "home", until: 0, allowed: true },
    ]);
    control.close();
    await held;
    assert.deepEqual(control.phones(), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

interface SealedRequest {
  status: number;
  body: Record<string, unknown>;
}

class SealedPhone {
  private readonly base: string;
  private readonly channel: SessionPhone;
  private readonly session: Session;

  private constructor(base: string, channel: SessionPhone, session: Session) {
    this.base = base;
    this.channel = channel;
    this.session = session;
  }

  static async open(base: string, phoneKey: KeyPair, hostKey: KeyPair, phoneId: string): Promise<SealedPhone> {
    const channel = new SessionPhone(base);
    const hostPublic = await exportPublicKey(hostKey.publicKey);
    const session = await sessionInitiator(phoneKey, hostPublic, channel, phoneId);
    return new SealedPhone(base, channel, session);
  }

  async send(value: Record<string, unknown>): Promise<SealedRequest> {
    const response = await fetch(this.base + "/v2/control", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ session: this.channel.sessionId, m: await sealJson(this.session, value) }),
    });
    const body = (await response.json()) as Record<string, unknown>;
    return { status: response.status, body };
  }

  async open(value: Record<string, unknown>): Promise<{ status: number; value: Record<string, unknown> }> {
    const reply = await this.send(value);
    if (reply.status !== 200 || typeof reply.body["m"] !== "string") {
      return { status: reply.status, value: reply.body };
    }
    return { status: 200, value: await openJson(this.session, String(reply.body["m"])) };
  }
}

interface Setup {
  host: Host;
  hostKey: KeyPair;
  phoneKey: KeyPair;
  phones: PhoneStore;
  dir: string;
  cleanup(): Promise<void>;
}

const setup = async (options?: {
  sourceAddress?: string;
  control?: ControlOptions;
  phoneId?: string;
}): Promise<Setup> => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-control-host-"));
  const hostKey = await loadOrCreateHostKey(dir);
  const phones = new PhoneStore(join(dir, "phones.json"));
  const phoneKey = await generateKeyPair();
  const id = options?.phoneId ?? "phone-1";
  phones.add({
    id,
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
    token: "control-token",
    start: fake.start,
    port: 0,
    sourceAddress: options?.sourceAddress,
    v2: {
      hostKey,
      phones,
      pairing,
      control: options?.control ?? { holdMs: 80, listeningMs: 50, lostMs: 120, askMs: 150 },
    },
  });
  return {
    host,
    hostKey,
    phoneKey,
    phones,
    dir,
    async cleanup(): Promise<void> {
      await host.close();
      rmSync(dir, { recursive: true, force: true });
    },
  };
};

const postRun = (host: Host, body: unknown, signal?: AbortSignal): Promise<Response> =>
  fetch(host.url + "/v1/control/run", {
    method: "POST",
    headers: { authorization: "Bearer control-token", "content-type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

test("/v1/control is loopback only and needs the bearer token", async () => {
  const local = await setup();
  const remote = await setup({ sourceAddress: "192.168.1.50" });
  try {
    const noToken = await fetch(local.host.url + "/v1/control");
    assert.equal(noToken.status, 401);
    const badToken = await fetch(local.host.url + "/v1/control", {
      headers: { authorization: "Bearer wrong" },
    });
    assert.equal(badToken.status, 401);
    const noTokenRun = await fetch(local.host.url + "/v1/control/run", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ command: "true" }),
    });
    assert.equal(noTokenRun.status, 401);
    const ok = await fetch(local.host.url + "/v1/control", {
      headers: { authorization: "Bearer control-token" },
    });
    assert.equal(ok.status, 200);
    assert.deepEqual(await ok.json(), { phones: [] });

    for (const request of [
      fetch(remote.host.url + "/v1/control", { headers: { authorization: "Bearer control-token" } }),
      fetch(remote.host.url + "/v1/control/run", {
        method: "POST",
        headers: { authorization: "Bearer control-token", "content-type": "application/json" },
        body: JSON.stringify({ command: "true" }),
      }),
    ]) {
      const response = await request;
      assert.equal(response.status, 403);
    }
  } finally {
    await local.cleanup();
    await remote.cleanup();
  }
});

test("a phone removed from phones.json mid-session gets 403 and its jobs end", async () => {
  const state = await setup();
  try {
    const listen = await SealedPhone.open(state.host.url, state.phoneKey, state.hostKey, "phone-1");
    const report = await SealedPhone.open(state.host.url, state.phoneKey, state.hostKey, "phone-1");
    const listening = listen.open({
      op: "listen",
      mode: "home",
      until: 0,
      allowed: true,
      asked: false,
    });
    await sleep(25);
    const response = await postRun(state.host, { command: "sleep 10" });
    assert.equal(response.status, 200);
    const lines = new EventLines(response);
    assert.deepEqual(await lines.next(), { type: "waiting" });

    const held = await listening;
    assert.equal(held.status, 200);
    assert.equal(held.value["ok"], true);
    const jobs = held.value["jobs"] as Array<Record<string, unknown>>;
    assert.equal(jobs.length, 1);

    assert.equal(state.phones.forget("phone-1"), true);
    const refused = await report.open({ op: "report", batch: "r1", events: [] });
    assert.equal(refused.status, 403);
    const ended = await lines.next();
    assert.equal(ended?.["type"], "error");
    assert.equal(await lines.next(), null);

    const again = await listen.open({
      op: "listen",
      mode: "home",
      until: 0,
      allowed: true,
      asked: false,
    });
    assert.equal(again.status, 403);
  } finally {
    await state.cleanup();
  }
});

test("a client hangup cancels the job and the phone is told in cancel", async () => {
  const state = await setup();
  try {
    const phone = await SealedPhone.open(state.host.url, state.phoneKey, state.hostKey, "phone-1");
    const abort = new AbortController();
    const listening = phone.open({
      op: "listen",
      mode: "home",
      until: 0,
      allowed: true,
      asked: false,
    });
    await sleep(25);
    const response = await postRun(state.host, { command: "sleep 20" }, abort.signal);
    assert.equal(response.status, 200);
    const lines = new EventLines(response);
    assert.deepEqual(await lines.next(), { type: "waiting" });

    const answer = await listening;
    const id = ((answer.value["jobs"] as Array<Record<string, unknown>>)[0] ?? {})["id"];
    assert.equal(typeof id, "string");
    abort.abort();
    await sleep(60);
    // Drain or ignore the aborted stream.
    void lines.next().catch(() => null);

    const next = await phone.open({
      op: "listen",
      mode: "home",
      until: 0,
      allowed: true,
      asked: false,
    });
    assert.equal(next.status, 200);
    assert.deepEqual(next.value["cancel"], [id]);
  } finally {
    await state.cleanup();
  }
});
