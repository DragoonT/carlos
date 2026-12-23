import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { PhoneControl, controlService } from "../src/control.ts";
import { Args } from "../host/service.ts";
import type { ControlEvent } from "../contract.ts";
import type { SuspendHold } from "../src/suspend.ts";

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const waitFor = async (check: () => boolean, ms = 3000): Promise<void> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (check()) return;
    await delay(5);
  }
  throw new Error("timed out waiting for the condition");
};

const waitExit = async (events: ControlEvent[], id: string, ms = 5000): Promise<ControlEvent> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const done = events.find((event) => event.id === id && event.kind === "exit");
    if (done !== undefined) return done;
    await delay(5);
  }
  throw new Error("timed out waiting for the exit of " + id);
};

const bytesOf = (events: ControlEvent[], id: string, kind: "out" | "err"): Buffer =>
  Buffer.concat(events.filter((event) => event.id === id && event.kind === kind).map((event) => Buffer.from(event.data, "base64")));

const makeHome = (): string => mkdtempSync(join(tmpdir(), "os-control-"));

describe("phone control commands", () => {
  it("sends stdout and stderr apart and reports the exit code", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      control.run("a", "printf 'hello'; printf 'oops' >&2; exit 7", "", 5000);
      const exit = await waitExit(events, "a");
      assert.equal(exit.code, 7);
      assert.equal(exit.reason, "");
      assert.equal(bytesOf(events, "a", "out").toString("utf8"), "hello");
      assert.equal(bytesOf(events, "a", "err").toString("utf8"), "oops");
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("passes binary bytes through cat without treating them as text", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      const input = Buffer.alloc(256);
      for (let value = 0; value < 256; value += 1) input[value] = value;
      control.run("bin", "cat", input.toString("base64"), 5000);
      const exit = await waitExit(events, "bin");
      assert.equal(exit.code, 0);
      assert.equal(exit.reason, "");
      assert.deepEqual(bytesOf(events, "bin", "out"), input);
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("writes 512 KB of stdin to the command", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      const input = Buffer.alloc(512 * 1024, 0x61);
      control.run("big", "wc -c", input.toString("base64"), 5000);
      const exit = await waitExit(events, "big");
      assert.equal(exit.code, 0);
      assert.equal(exit.reason, "");
      assert.equal(Number(bytesOf(events, "big", "out").toString("utf8").trim()), 512 * 1024);
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("stops a command on time with reason timeout", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      control.run("t", "sleep 5", "", 1000);
      const exit = await waitExit(events, "t", 4000);
      assert.equal(exit.code, -1);
      assert.equal(exit.reason, "timeout");
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("stops a shell and the grandchild it started", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      control.run("s", "sleep 30 & echo $!; wait", "", 10000);
      await waitFor(() => bytesOf(events, "s", "out").toString("utf8").trim().length > 0);
      const pid = Number(bytesOf(events, "s", "out").toString("utf8").trim());
      assert.ok(pid > 0);
      control.stop("s");
      const exit = await waitExit(events, "s", 3000);
      assert.equal(exit.code, -1);
      assert.equal(exit.reason, "stopped");
      await waitFor(() => {
        try {
          process.kill(pid, 0);
          return false;
        } catch {
          return true;
        }
      }, 3000);
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("stops a command that writes too much with reason too-much", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      control.run("m", "yes", "", 10000);
      const exit = await waitExit(events, "m", 8000);
      assert.equal(exit.code, -1);
      assert.equal(exit.reason, "too-much");
      const output = events.filter((event) => event.id === "m" && (event.kind === "out" || event.kind === "err"));
      assert.ok(output.length > 0);
      for (const event of output) assert.ok(Buffer.from(event.data, "base64").length <= 48 * 1024, "an event is over 48 KB");
      assert.ok(bytesOf(events, "m", "out").length <= 4 * 1024 * 1024);
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("ends on the shell's exit even while a grandchild holds the pipes", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      const started = Date.now();
      control.run("g", "sleep 3 & echo $!; echo hi", "", 5000);
      const exit = await waitExit(events, "g", 2000);
      const elapsed = Date.now() - started;
      assert.ok(elapsed < 1000, "the exit took " + String(elapsed) + " ms");
      assert.equal(exit.code, 0);
      assert.equal(exit.reason, "");
      const text = bytesOf(events, "g", "out").toString("utf8");
      assert.ok(text.includes("hi"));
      const pid = Number(text.split("\n")[0]);
      if (pid > 0) {
        try {
          process.kill(pid, "SIGKILL");
        } catch {
          // The grandchild may have finished already.
        }
      }
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("refuses bad ids, commands, stdin and a fifth command", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      assert.throws(() => control.run("", "true", "", 1000), /id/);
      control.run("busy", "sleep 2", "", 5000);
      assert.throws(() => control.run("busy", "true", "", 1000), /already/);
      control.stop("busy");
      await waitExit(events, "busy");
      assert.throws(() => control.run("e", "   ", "", 1000), /empty/);
      assert.throws(() => control.run("e", "x".repeat(64 * 1024 + 1), "", 1000), /64 KB/);
      assert.throws(() => control.run("e", "true", "not base64!", 1000), /base64/);
      assert.throws(() => control.run("e", "true", "abc", 1000), /base64/);
      const huge = Buffer.alloc(512 * 1024 + 1).toString("base64");
      assert.throws(() => control.run("e", "true", huge, 1000), /512 KB/);
      for (let index = 0; index < 4; index += 1) control.run("f" + String(index), "sleep 3", "", 5000);
      assert.throws(() => control.run("f4", "true", "", 1000), /four/);
      control.stop("");
      await waitExit(events, "f0");
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("sends exactly one exit event, including for failed starts and external signals", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value) });
    try {
      control.run("x", "printf hi; exit 0", "", 5000);
      const normal = await waitExit(events, "x");
      assert.equal(normal.code, 0);
      assert.equal(normal.reason, "");
      await delay(50);
      assert.equal(events.filter((event) => event.id === "x" && event.kind === "exit").length, 1);

      control.run("sig", "kill -TERM $$", "", 5000);
      const signalled = await waitExit(events, "sig");
      assert.equal(signalled.code, 143);
      assert.equal(signalled.reason, "");

      const failedEvents: ControlEvent[] = [];
      const broken = new PhoneControl({ home: "/nonexistent/carlos-control-home", emit: (value) => failedEvents.push(value) });
      broken.run("n", "true", "", 1000);
      const failed = await waitExit(failedEvents, "n");
      assert.equal(failed.code, -1);
      assert.equal(failed.reason, "failed");
      await delay(50);
      assert.equal(failedEvents.filter((event) => event.id === "n" && event.kind === "exit").length, 1);
      broken.close();
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });
});

describe("phone control hold and close", () => {
  it("replaces, releases and times a hold on suspend", async () => {
    const home = makeHome();
    const made: { why: string; released: boolean; hold: SuspendHold }[] = [];
    const control = new PhoneControl({
      home,
      emit: () => undefined,
      hold: (why) => {
        let entry: { why: string; released: boolean; hold: SuspendHold };
        const hold: SuspendHold = { release: () => { entry.released = true; } };
        entry = { why, released: false, hold };
        made.push(entry);
        return hold;
      },
    });
    try {
      control.hold(60);
      assert.equal(made.length, 1);
      assert.equal(made[0]?.why, "your computer controls this phone");
      assert.equal(made[0]?.released, false);

      control.hold(60);
      assert.equal(made.length, 2);
      assert.equal(made[0]?.released, true);
      assert.equal(made[1]?.released, false);

      control.hold(0);
      assert.equal(made[1]?.released, true);

      control.hold(40);
      await delay(120);
      assert.equal(made[2]?.released, true);

      control.hold(60000);
      assert.equal(made[3]?.released, false);
      control.close();
      assert.equal(made[3]?.released, true);
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("close stops every command and releases the hold", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const holds: { released: boolean }[] = [];
    const control = new PhoneControl({
      home,
      emit: (value) => events.push(value),
      hold: () => {
        const entry = { released: false };
        holds.push(entry);
        return { release: () => { entry.released = true; } };
      },
    });
    try {
      control.run("c1", "sleep 30", "", 10000);
      control.run("c2", "sleep 30", "", 10000);
      control.hold(60000);
      await delay(50);
      control.close();
      const first = await waitExit(events, "c1", 3000);
      const second = await waitExit(events, "c2", 3000);
      assert.equal(first.reason, "stopped");
      assert.equal(first.code, -1);
      assert.equal(second.reason, "stopped");
      assert.equal(second.code, -1);
      assert.equal(holds[0]?.released, true);
      await delay(50);
      assert.equal(events.filter((event) => event.id === "c1" && event.kind === "exit").length, 1);
      assert.equal(events.filter((event) => event.id === "c2" && event.kind === "exit").length, 1);
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });

  it("exposes the control service methods and event", async () => {
    const home = makeHome();
    const events: ControlEvent[] = [];
    const control = new PhoneControl({ home, emit: (value) => events.push(value), hold: () => ({ release: () => undefined }) });
    try {
      const service = controlService(control);
      assert.equal(service.name, "control");
      assert.deepEqual(service.methods.map((entry) => entry.name), ["controlRun", "controlStop", "controlHold"]);
      assert.deepEqual(service.events, ["control"]);
      await service.methods[0]?.invoke(new Args(["svc", "printf ok", "", 5000]));
      await waitExit(events, "svc");
      assert.equal(bytesOf(events, "svc", "out").toString("utf8"), "ok");
      await service.methods[1]?.invoke(new Args([""]));
      await service.methods[2]?.invoke(new Args([0]));
    } finally {
      control.close();
      rmSync(home, { recursive: true, force: true });
    }
  });
});
