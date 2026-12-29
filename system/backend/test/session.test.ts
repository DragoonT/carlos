import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Args } from "../host/service.ts";
import { RunResult } from "../host/run.ts";
import { powerOff, restart, sessionService, type Run, outputsAre } from "../src/session.ts";

const result = (status: number | null): RunResult => new RunResult(status ?? -1, "", "", false);

describe("session power", () => {
  it("asks logind to reboot", async () => {
    const calls: { command: string; args: string[] }[] = [];
    const run: Run = (command, args) => {
      calls.push({ command, args });
      return Promise.resolve(result(0));
    };
    assert.equal(await restart({ run }), true);
    assert.deepEqual(calls, [{ command: "systemctl", args: ["reboot"] }]);
  });

  it("asks logind to power off", async () => {
    const calls: { command: string; args: string[] }[] = [];
    const run: Run = (command, args) => {
      calls.push({ command, args });
      return Promise.resolve(result(0));
    };
    assert.equal(await powerOff({ run }), true);
    assert.deepEqual(calls, [{ command: "systemctl", args: ["poweroff"] }]);
  });

  it("answers false when logind refuses", async () => {
    const run: Run = () => Promise.resolve(result(1));
    assert.equal(await restart({ run }), false);
    assert.equal(await powerOff({ run }), false);
  });

  it("answers false when systemctl is missing or the run throws", async () => {
    const missing: Run = () => Promise.resolve(result(null));
    assert.equal(await restart({ run: missing }), false);
    const broken: Run = () => Promise.reject(new Error("no systemctl"));
    assert.equal(await powerOff({ run: broken }), false);
  });

  it("asks elogind through loginctl where systemctl is missing (Alpine with OpenRC)", async () => {
    const calls: string[] = [];
    const run: Run = (command, args) => {
      calls.push(command + " " + args.join(" "));
      return Promise.resolve(result(command === "loginctl" ? 0 : null));
    };
    assert.equal(await powerOff({ run }), true);
    assert.deepEqual(calls, ["systemctl poweroff", "loginctl poweroff"]);
  });

  it("exposes the session service with restart on it", async () => {
    const calls: { command: string; args: string[] }[] = [];
    const run: Run = (command, args) => {
      calls.push({ command, args });
      return Promise.resolve(result(0));
    };
    const service = sessionService({ run });
    assert.equal(service.name, "session");
    assert.deepEqual(service.methods.map((entry) => entry.name), ["setScreen", "leaveSession", "restart", "powerOff"]);
    assert.equal(await service.methods[2]?.invoke(new Args([])), true);
    assert.deepEqual(calls, [{ command: "systemctl", args: ["reboot"] }]);
  });
});

describe("the screen's state from sway's outputs", () => {
  const panel = (power: boolean) => ({ name: "DSI-1", active: true, power });
  const disabled = { name: "Unknown-1", active: false, power: false };

  it("leaves out a disabled output, so a phone with a second one beside its panel is on when the panel is", () => {
    assert.equal(outputsAre(true, [panel(true), disabled]), true);
    assert.equal(outputsAre(false, [panel(true), disabled]), false);
    assert.equal(outputsAre(true, [panel(false), disabled]), false);
    assert.equal(outputsAre(false, [panel(false), disabled]), true);
  });

  it("asks every output in use", () => {
    assert.equal(outputsAre(true, [panel(true), { name: "HDMI-A-1", active: true, power: true }]), true);
    assert.equal(outputsAre(true, [panel(true), { name: "HDMI-A-1", active: true, power: false }]), false);
  });

  it("takes an output that does not say whether it is active as in use, and reads dpms where power is missing", () => {
    assert.equal(outputsAre(true, [{ name: "DSI-1", power: true }]), true);
    assert.equal(outputsAre(true, [{ name: "DSI-1", power: false }]), false);
    assert.equal(outputsAre(true, [{ name: "DSI-1", active: true, dpms: true }]), true);
  });

  it("is neither on nor off with no output in use, or no list", () => {
    for (const outputs of [[], [disabled], null, {}, [null]]) {
      assert.equal(outputsAre(true, outputs), false);
      assert.equal(outputsAre(false, outputs), false);
    }
  });
});
