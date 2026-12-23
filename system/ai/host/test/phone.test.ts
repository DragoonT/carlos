/**
 * @file The `phone.ts` command against a fake phone that takes jobs over the sealed channel and
 * runs them with child_process: exit codes, binary output, quoting, push and pull of a 1.3 MB
 * random file with a quoted name, token reading, status, a lost answer, and ssh quoting.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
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
import { PhoneStore, PairingWindow } from "../pairing.ts";
import { loadOrCreateHostKey } from "../keys.ts";
import { createHost, type Host } from "../server.ts";
import type { ControlOptions } from "../control.ts";
import { FakeAgents } from "./fake.ts";
import { SessionPhone, openJson, sealJson } from "./phone.ts";
import {
  commandLine,
  parseSshAliases,
  runPhone,
  shellQuote,
} from "../phone.ts";

const TOKEN = "phone-token";
const PHONE_ID = "phone-1";

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

interface Reply {
  status: number;
  body: Record<string, unknown>;
}

class SealedChannel {
  private readonly base: string;
  private readonly channel: SessionPhone;
  private readonly session: Session;

  private constructor(base: string, channel: SessionPhone, session: Session) {
    this.base = base;
    this.channel = channel;
    this.session = session;
  }

  static async open(base: string, phoneKey: KeyPair, hostKey: KeyPair, phoneId: string): Promise<SealedChannel> {
    const channel = new SessionPhone(base);
    const hostPublic = await exportPublicKey(hostKey.publicKey);
    const session = await sessionInitiator(phoneKey, hostPublic, channel, phoneId);
    return new SealedChannel(base, channel, session);
  }

  async request(value: Record<string, unknown>): Promise<Reply> {
    const response = await fetch(this.base + "/v2/control", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ session: this.channel.sessionId, m: await sealJson(this.session, value) }),
    });
    const body = (await response.json()) as Record<string, unknown>;
    if (response.status !== 200 || typeof body["m"] !== "string") {
      return { status: response.status, body };
    }
    return { status: 200, body: await openJson(this.session, String(body["m"])) };
  }
}

interface Job {
  id: string;
  command: string;
  stdin: string;
  timeoutMs: number;
}

interface FakePhoneOptions {
  runJobs?: boolean;
  once?: boolean;
}

class FakePhone {
  private readonly base: string;
  private readonly phoneKey: KeyPair;
  private readonly hostKey: KeyPair;
  private readonly phoneId: string;
  private readonly options: FakePhoneOptions;
  private listen: SealedChannel | null = null;
  private report: SealedChannel | null = null;
  private reportTail: Promise<void> = Promise.resolve();
  private stopped = false;
  private readonly children = new Map<string, { child: ChildProcess; reason: string }>();

  constructor(base: string, hostKey: KeyPair, phoneKey: KeyPair, phoneId: string, options: FakePhoneOptions = {}) {
    this.base = base;
    this.hostKey = hostKey;
    this.phoneKey = phoneKey;
    this.phoneId = phoneId;
    this.options = options;
  }

  async start(): Promise<void> {
    this.listen = await SealedChannel.open(this.base, this.phoneKey, this.hostKey, this.phoneId);
    this.report = await SealedChannel.open(this.base, this.phoneKey, this.hostKey, this.phoneId);
    void this.loop();
  }

  stop(): void {
    this.stopped = true;
    for (const id of [...this.children.keys()]) this.killJob(id, "stopped");
  }

  private async loop(): Promise<void> {
    while (!this.stopped) {
      let reply: Reply;
      try {
        reply = await (this.listen as SealedChannel).request({
          op: "listen",
          mode: "home",
          until: 0,
          allowed: true,
          asked: false,
        });
      } catch {
        if (this.stopped) return;
        await sleep(5);
        continue;
      }
      if (reply.status !== 200) return;
      const cancel = Array.isArray(reply.body["cancel"]) ? (reply.body["cancel"] as unknown[]) : [];
      for (const id of cancel) if (typeof id === "string") this.killJob(id, "stopped");
      const jobs = Array.isArray(reply.body["jobs"]) ? (reply.body["jobs"] as unknown[]) : [];
      for (const entry of jobs) {
        if (typeof entry !== "object" || entry === null) continue;
        const record = entry as Record<string, unknown>;
        if (typeof record["id"] !== "string" || typeof record["command"] !== "string") continue;
        const job: Job = {
          id: record["id"],
          command: record["command"],
          stdin: typeof record["stdin"] === "string" ? record["stdin"] : "",
          timeoutMs: typeof record["timeoutMs"] === "number" ? record["timeoutMs"] : 60_000,
        };
        if (this.options.runJobs !== false) this.execute(job);
      }
      if (this.options.once === true) return;
    }
  }

  private sendEvents(events: Record<string, unknown>[]): void {
    const run = this.reportTail.then(async () => {
      try {
        const reply = await (this.report as SealedChannel).request({ op: "report", batch: randomUUID(), events });
        const unknown = Array.isArray(reply.body["unknown"]) ? (reply.body["unknown"] as unknown[]) : [];
        for (const id of unknown) if (typeof id === "string") this.killJob(id, "stopped");
      } catch {
        // the test is shutting down
      }
    });
    this.reportTail = run.then(
      () => undefined,
      () => undefined,
    );
  }

  private execute(job: Job): void {
    const child = spawn("/bin/sh", ["-c", job.command], { stdio: ["pipe", "pipe", "pipe"] });
    const entry = { child, reason: "" };
    this.children.set(job.id, entry);
    let ended = false;
    const timer = setTimeout(() => {
      entry.reason = "timeout";
      child.kill("SIGKILL");
    }, job.timeoutMs);
    this.sendEvents([{ id: job.id, kind: "start", data: "", code: 0, reason: "" }]);
    const input = Buffer.from(job.stdin, "base64");
    if (input.length > 0) child.stdin?.write(input);
    child.stdin?.end();
    child.stdout?.on("data", (chunk: Buffer) => {
      this.sendEvents([{ id: job.id, kind: "out", data: chunk.toString("base64"), code: 0, reason: "" }]);
    });
    child.stderr?.on("data", (chunk: Buffer) => {
      this.sendEvents([{ id: job.id, kind: "err", data: chunk.toString("base64"), code: 0, reason: "" }]);
    });
    child.on("error", () => {
      clearTimeout(timer);
      if (ended) return;
      ended = true;
      this.children.delete(job.id);
      this.sendEvents([{ id: job.id, kind: "exit", data: "", code: 127, reason: "failed" }]);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (ended) return;
      ended = true;
      this.children.delete(job.id);
      let exitCode = code ?? 1;
      if (entry.reason === "timeout" || entry.reason === "stopped") exitCode = 124;
      this.sendEvents([{ id: job.id, kind: "exit", data: "", code: exitCode, reason: entry.reason }]);
    });
  }

  private killJob(id: string, reason: string): void {
    const entry = this.children.get(id);
    if (entry === undefined) return;
    if (entry.reason.length === 0) entry.reason = reason;
    entry.child.kill("SIGKILL");
  }
}

interface SetupOptions {
  control?: ControlOptions;
  phone?: FakePhoneOptions | false;
}

interface Setup {
  host: Host;
  dir: string;
  phone: FakePhone | null;
  cleanup(): Promise<void>;
}

const setup = async (options: SetupOptions = {}): Promise<Setup> => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-phone-test-"));
  const hostKey = await loadOrCreateHostKey(dir);
  const phones = new PhoneStore(join(dir, "phones.json"));
  const phoneKey = await generateKeyPair();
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
    v2: {
      hostKey,
      phones,
      pairing,
      control: options.control ?? { holdMs: 500, listeningMs: 500, lostMs: 5000, askMs: 5000 },
    },
  });
  let phone: FakePhone | null = null;
  if (options.phone !== false) {
    phone = new FakePhone(host.url, hostKey, phoneKey, PHONE_ID, options.phone ?? {});
    await phone.start();
    let listening = false;
    for (let i = 0; i < 200; i += 1) {
      const response = await fetch(host.url + "/v1/control", {
        headers: { authorization: "Bearer " + TOKEN },
      });
      const body = (await response.json()) as { phones?: unknown[] };
      if (Array.isArray(body.phones) && body.phones.length > 0) {
        listening = true;
        break;
      }
      await sleep(5);
    }
    assert.equal(listening, true, "the fake phone is listening");
  }
  return {
    host,
    dir,
    phone,
    async cleanup(): Promise<void> {
      phone?.stop();
      await host.close();
      rmSync(dir, { recursive: true, force: true });
    },
  };
};

interface Invocation {
  code: number;
  out: Buffer;
  err: Buffer;
}

const invoke = async (
  host: Host,
  args: string[],
  env: Record<string, string | undefined> = { CARLOS_AI_HOST_TOKEN: TOKEN },
): Promise<Invocation> => {
  const out: Buffer[] = [];
  const err: Buffer[] = [];
  const code = await runPhone(["--port", String(host.port), ...args], {
    env,
    stdout: (chunk) => out.push(Buffer.from(chunk)),
    stderr: (chunk) => err.push(Buffer.from(chunk)),
  });
  return { code, out: Buffer.concat(out), err: Buffer.concat(err) };
};

test("run exits with the command's code, passes binary output byte for byte, and quotes arguments", async () => {
  const state = await setup();
  try {
    const exited = await invoke(state.host, [
      "run",
      "--",
      "sh",
      "-c",
      "printf 'out'; printf 'err' >&2; exit 7",
    ]);
    assert.equal(exited.code, 7);
    assert.deepEqual(exited.out, Buffer.from("out"));
    assert.deepEqual(exited.err, Buffer.from("err"));

    const binary = Buffer.from([0, 1, 2, 127, 128, 254, 255, 10, 13]);
    const bytes = await invoke(state.host, [
      "run",
      "--",
      "node",
      "-e",
      "process.stdout.write(Buffer.from([" + [...binary].join(",") + "]))",
    ]);
    assert.equal(bytes.code, 0);
    assert.deepEqual(bytes.out, binary);

    const single = await invoke(state.host, ["run", "--", "printf 'a b'"]);
    assert.equal(single.code, 0);
    assert.equal(single.out.toString("utf8"), "a b");

    const several = await invoke(state.host, ["run", "--", "printf", "%s", "a b'c"]);
    assert.equal(several.code, 0);
    assert.equal(several.out.toString("utf8"), "a b'c");
  } finally {
    await state.cleanup();
  }
});

test("push and pull a 1.3 MB random file whose remote name has spaces and a quote", async () => {
  const state = await setup();
  try {
    const data = randomBytes(1_300_000);
    const local = join(state.dir, "local input 'file'.bin");
    const remote = join(state.dir, "remote file 'with quote'.bin");
    const pulled = join(state.dir, "pulled file 'result'.bin");
    writeFileSync(local, data);

    const pushed = await invoke(state.host, ["push", local, remote]);
    assert.equal(pushed.code, 0, pushed.err.toString("utf8"));
    assert.deepEqual(readFileSync(remote), data);
    const leftovers = readdirSync(state.dir).filter((name) => name.includes(".carlos-"));
    assert.deepEqual(leftovers, []);

    const pulledResult = await invoke(state.host, ["pull", remote, pulled]);
    assert.equal(pulledResult.code, 0, pulledResult.err.toString("utf8"));
    assert.deepEqual(readFileSync(pulled), data);
  } finally {
    await state.cleanup();
  }
});

test("status lists the listening phone and the token file is read without being created", async () => {
  const state = await setup();
  try {
    const tokenDir = join(state.dir, "config");
    mkdirSync(tokenDir, { recursive: true });
    writeFileSync(join(tokenDir, "token"), TOKEN + "\n", { mode: 0o600 });
    const status = await invoke(state.host, ["status"], { CARLOS_AI_HOST_CONFIG: tokenDir });
    assert.equal(status.code, 0, status.err.toString("utf8"));
    const text = status.out.toString("utf8");
    assert.match(text, /phone-1/);
    assert.match(text, /Pixel/);

    const missingDir = join(state.dir, "missing-config");
    const missing = await runPhone(["--port", String(state.host.port), "status"], {
      env: { CARLOS_AI_HOST_CONFIG: missingDir },
      stdout: () => undefined,
      stderr: () => undefined,
    });
    assert.equal(missing, 255);
    assert.equal(existsSync(join(missingDir, "token")), false);
  } finally {
    await state.cleanup();
  }
});

test("a command that never ran exits 255 with a plain sentence on stderr", async () => {
  const state = await setup({ phone: false });
  try {
    const result = await invoke(state.host, ["run", "--", "echo", "hi"]);
    assert.equal(result.code, 255);
    assert.match(result.err.toString("utf8"), /no phone is listening/);
  } finally {
    await state.cleanup();
  }
});

test("a lost answer exits 255 and says it was lost", async () => {
  const state = await setup({
    phone: { runJobs: false, once: true },
    control: { holdMs: 120, listeningMs: 40, lostMs: 60, askMs: 500 },
  });
  try {
    const result = await invoke(state.host, ["run", "--", "sleep 10"]);
    assert.equal(result.code, 255);
    assert.match(result.err.toString("utf8"), /lost/);
  } finally {
    await state.cleanup();
  }
});

test("ssh aliases are checked and quoting is for sh", () => {
  assert.deepEqual(parseSshAliases(" pmos-usb , pmos-wifi "), ["pmos-usb", "pmos-wifi"]);
  assert.throws(() => parseSshAliases("-oProxyCommand=bad"), /start with -/);
  assert.equal(shellQuote("it's"), "'it'\\''s'");
  assert.equal(shellQuote("a b"), "'a b'");
  assert.equal(commandLine(["echo hi"]), "echo hi");
  assert.equal(commandLine(["echo", "a b", "it's"]), "'echo' 'a b' 'it'\\''s'");
});
