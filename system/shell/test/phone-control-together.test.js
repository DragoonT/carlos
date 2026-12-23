/**
 * @file The computer controls the phone, with every real part but the screen: the AI host and its
 * `phone.ts` command, the sealed channel, this controller and the backend's command runner.
 */
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { after, before, describe, it } from "node:test";
import { encodeBase64, exportPublicKey, generateKeyPair } from "@carlos/pair";
import phoneControl from "../src/controllers/phone-control.js";
import lock from "../src/controllers/lock.js";

const at = (/** @type {string} */ path) => new URL(path, import.meta.url).href;
const ready = existsSync(new URL("../../ai/host/node_modules", import.meta.url));

/** @param {() => boolean} done @param {number} [ms] */
const until = async (done, ms = 5000) => {
  const end = Date.now() + ms;
  while (!done()) {
    if (Date.now() > end) throw new Error("the test did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

describe("the computer controls the phone, all parts together", { skip: ready ? false : "the AI host is not installed" }, () => {
  const folder = mkdtempSync(join(tmpdir(), "carlos-control-"));
  /** @type {any} */
  let host;
  /** @type {any} */
  let runner;
  /** @type {any} */
  let runPhone;
  /** @type {any} */
  let phones;
  /** @type {((value: any) => void) | null} */
  let heard = null;
  /** @type {string[]} */
  const ranOnPhone = [];

  /** @param {string[]} args */
  const phone = async (args) => {
    /** @type {Uint8Array[]} */
    const out = [];
    /** @type {Uint8Array[]} */
    const err = [];
    const began = Date.now();
    const code = await runPhone(["--port", String(host.port), ...args], {
      env: { CARLOS_AI_HOST_TOKEN: "t" },
      stdout: (/** @type {Uint8Array} */ chunk) => out.push(chunk),
      stderr: (/** @type {Uint8Array} */ chunk) => err.push(chunk),
    });
    return { code, out: Buffer.concat(out), err: Buffer.concat(err).toString("utf8"), ms: Date.now() - began };
  };

  before(async () => {
    const [{ createHost }, { PhoneStore, PairingWindow }, command, { PhoneControl }] = await Promise.all([
      import(at("../../ai/host/server.ts")),
      import(at("../../ai/host/pairing.ts")),
      import(at("../../ai/host/phone.ts")),
      import(at("../../backend/src/control.ts")),
    ]);
    runPhone = command.runPhone;
    const hostKey = await generateKeyPair();
    const phoneKey = await generateKeyPair();
    phones = new PhoneStore(join(folder, "phones.json"));
    phones.add({ id: "p1", name: "Phone", publicKey: encodeBase64(await exportPublicKey(phoneKey.publicKey)), pairedAt: "2026-12-23T00:00:00.000Z" });
    const pairing = new PairingWindow({ hostKey, phones, hostName: "Studio", askCode: () => new Promise(() => {}), say: () => {} });
    host = await createHost({ token: "t", start: () => { throw new Error("no agent here"); }, port: 0, v2: { hostKey, phones, pairing } });
    runner = new PhoneControl({ home: folder, emit: (/** @type {any} */ value) => heard?.(value), hold: () => ({ release() {} }) });
    await phoneControl.dispose();
    lock.locked.value = false;
    const kept = new Map();
    phoneControl.use({
      pairings: async () => [{ id: "c1", url: host.url, hostKey: encodeBase64(await exportPublicKey(hostKey.publicKey)), hostName: "Studio", phoneId: "p1", pairedAt: "2026-12-23T00:00:00.000Z" }],
      phoneKey: async () => phoneKey,
      storage: { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => void kept.set(key, value), removeItem: (key) => void kept.delete(key) },
      notify: () => "n1",
      dismiss: () => {},
      permissions: { started: () => {}, stopped: () => {} },
      log: () => {},
      backend: {
        call: {
          controlRun: (id, line, stdin, ms) => { ranOnPhone.push(line); runner.run(id, line, stdin, ms); },
          controlStop: (id) => runner.stop(id),
          controlHold: (ms) => runner.hold(ms),
        },
        on: (_name, fn) => { heard = fn; return () => { heard = null; }; },
      },
    });
    await phoneControl.start();
  });

  after(async () => {
    phoneControl.setMode("off");
    await phoneControl.dispose();
    runner?.close();
    await host?.close();
    rmSync(folder, { recursive: true, force: true });
  });

  const listening = async () => {
    for (let tries = 0; tries < 200; tries += 1) {
      if ((await phone(["status"])).out.toString().includes("p1")) return;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    throw new Error("the phone never listened");
  };

  it("runs nothing while control is off", async () => {
    const answer = await phone(["run", "--", "echo no"]);
    assert.equal(answer.code, 255);
    assert.match(answer.err, /no phone is listening/);
    assert.deepEqual(ranOnPhone, []);
  });

  it("asks, and Don't allow runs nothing", async () => {
    phoneControl.setMode("home");
    await listening();
    const asked = phone(["run", "--reason", "Fix the music", "--", "echo no"]);
    await until(() => phoneControl.asking.value !== null);
    assert.equal(phoneControl.asking.value?.name, "Studio");
    assert.equal(phoneControl.asking.value?.reason, "Fix the music");
    phoneControl.refuse();
    const answer = await asked;
    assert.equal(answer.code, 255);
    assert.match(answer.err, /refused/);
    assert.deepEqual(ranOnPhone, []);
  });

  it("runs at once after Allow, and the next one without asking", async () => {
    await listening();
    const asked = phone(["run", "--", "echo out; echo err >&2; exit 7"]);
    await until(() => phoneControl.asking.value !== null);
    const allowed = Date.now();
    phoneControl.allow();
    const answer = await asked;
    assert.ok(Date.now() - allowed < 3000, "Allow took " + String(Date.now() - allowed) + " ms");
    assert.deepEqual([answer.code, answer.out.toString(), answer.err], [7, "out\n", "err\n"]);
    const next = await phone(["run", "--", "pwd"]);
    assert.equal(next.out.toString().trim().endsWith(folder.split("/").at(-1) ?? "?"), true);
    assert.equal(phoneControl.asking.value, null);
    assert.equal(ranOnPhone.length, 2);
    assert.equal(phoneControl.ran.value[1]?.code, 7);
  });

  it("copies a file both ways byte for byte", async () => {
    const bytes = randomBytes(1_300_000);
    writeFileSync(join(folder, "from"), bytes);
    const remote = join(folder, "it's on the phone");
    const pushed = await phone(["push", join(folder, "from"), remote]);
    assert.equal(pushed.code, 0, pushed.err);
    assert.equal(readFileSync(remote).equals(bytes), true);
    const pulled = await phone(["pull", remote, join(folder, "back")]);
    assert.equal(pulled.code, 0, pulled.err);
    assert.equal(readFileSync(join(folder, "back")).equals(bytes), true);
  });

  it("several at once keep their output apart", async () => {
    const answers = await Promise.all([1, 2, 3].map((n) => phone(["run", "--", "for i in 1 2 3; do echo " + String(n) + "; sleep 0.05; done"])));
    assert.deepEqual(answers.map((answer) => answer.out.toString()), ["1\n1\n1\n", "2\n2\n2\n", "3\n3\n3\n"]);
  });

  it("Stop ends the running command and takes control away", async () => {
    const mark = join(folder, "after-stop");
    const running = phone(["run", "--", "sleep 2; touch '" + mark + "'"]);
    await until(() => phoneControl.ran.value[0]?.command.startsWith("sleep 2") === true && phoneControl.ran.value[0].code === null);
    await new Promise((resolve) => setTimeout(resolve, 100));
    const stopped = Date.now();
    phoneControl.stop();
    const answer = await running;
    assert.notEqual(answer.code, 0);
    assert.ok(Date.now() - stopped < 1500, "Stop took " + String(Date.now() - stopped) + " ms");
    assert.equal(phoneControl.mode.value, "off");
    assert.equal((await phone(["run", "--", "echo no"])).code, 255);
    await new Promise((resolve) => setTimeout(resolve, 2200));
    assert.equal(existsSync(mark), false, "the command went on after Stop");
  });

  it("a phone the computer forgot runs nothing more", async () => {
    phoneControl.setMode("home");
    await listening();
    const before = ranOnPhone.length;
    phones.forget("p1");
    const answer = await phone(["run", "--", "echo no"]);
    assert.equal(answer.code, 255);
    assert.equal(ranOnPhone.length, before);
  });
});
