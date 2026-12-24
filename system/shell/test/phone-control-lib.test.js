import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CONTROL_HOUR_MS,
  LISTEN_BACKOFF_MS,
  MAX_RAN,
  addRan,
  allowPairing,
  allowedUntil,
  chooseMode,
  emptyState,
  expireState,
  finishRan,
  isConnectionFailure,
  listenBackoff,
  modeAfter,
  modeOf,
  nextAllowUntil,
  readRan,
  readState,
} from "../src/lib/phone-control.js";

describe("phone control state", () => {
  it("reads stored state defensively", () => {
    const now = 1_000_000;
    assert.deepEqual(readState(null, now), emptyState());
    assert.deepEqual(readState({ mode: "weird", until: now + 5000, allowed: { c1: now + 5000 } }, now), emptyState());
    assert.deepEqual(readState({ mode: "home", until: 123, allowed: { c1: now + 1000, c2: now - 1, c3: now + CONTROL_HOUR_MS + 1 } }, now), {
      mode: "home",
      until: 0,
      allowed: { c1: now + 1000 },
    });
    assert.equal(readState({ mode: "anywhere", until: now + CONTROL_HOUR_MS + 1 }, now).mode, "off");
    assert.equal(readState({ mode: "anywhere", until: now - 1 }, now).mode, "off");
    const stored = readState({ mode: "anywhere", until: now + 30_000, allowed: { c1: now + 60_000, c2: now + 10_000 } }, now);
    assert.deepEqual(stored, { mode: "anywhere", until: now + 30_000, allowed: { c1: now + 30_000, c2: now + 10_000 } });
  });

  it("chooses a mode at a time, with Anywhere ending an hour later", () => {
    const now = 5_000_000;
    assert.equal(modeOf("nope"), "off");
    const off = emptyState();
    const home = chooseMode(off, "home", now);
    assert.deepEqual(home, { mode: "home", until: 0, allowed: {} });
    const anywhere = chooseMode(home, "anywhere", now);
    assert.deepEqual(anywhere, { mode: "anywhere", until: now + CONTROL_HOUR_MS, allowed: {} });
    assert.deepEqual(chooseMode(anywhere, "off", now), emptyState());
    const kept = chooseMode({ mode: "home", until: 0, allowed: { c1: now + 1000 } }, "anywhere", now);
    assert.deepEqual(kept, { mode: "anywhere", until: now + CONTROL_HOUR_MS, allowed: { c1: now + 1000 } });
  });

  it("allows for at most an hour and never past Anywhere's end", () => {
    const now = 10_000;
    const home = { mode: /** @type {const} */ ("home"), until: 0, allowed: {} };
    const allowed = allowPairing(home, "c1", now);
    assert.equal(allowed.allowed.c1, now + CONTROL_HOUR_MS);
    assert.equal(allowedUntil(allowed, "c1", now), now + CONTROL_HOUR_MS);
    assert.equal(allowedUntil(allowed, "c1", now + CONTROL_HOUR_MS), 0);
    const anywhere = { mode: /** @type {const} */ ("anywhere"), until: now + 10 * 60 * 1000, allowed: {} };
    const capped = allowPairing(anywhere, "c1", now);
    assert.equal(capped.allowed.c1, now + 10 * 60 * 1000);
    assert.equal(nextAllowUntil(anywhere, "c1", now), now + 10 * 60 * 1000);
    assert.deepEqual(allowPairing(emptyState(), "c1", now), emptyState());
  });

  it("reports what is over at a time and settles the state", () => {
    const now = 20_000;
    const ended = expireState({ mode: "anywhere", until: now - 1, allowed: { c1: now + 50 } }, now);
    assert.equal(ended.endedMode, true);
    assert.deepEqual(ended.state, emptyState());
    assert.deepEqual(ended.endedAllowed, ["c1"]);
    const allowance = expireState({ mode: "home", until: 0, allowed: { c1: now - 1, c2: now + 500 } }, now);
    assert.equal(allowance.endedMode, false);
    assert.deepEqual(allowance.endedAllowed, ["c1"]);
    assert.deepEqual(allowance.state.allowed, { c2: now + 500 });
  });

  it("goes through the three modes a tap at a time", () => {
    assert.equal(modeAfter("off"), "home");
    assert.equal(modeAfter("home"), "anywhere");
    assert.equal(modeAfter("anywhere"), "off");
  });

  it("keeps the last fifty commands that ran, newest first", () => {
    let list = readRan([{ command: "old", at: 1, code: 0 }, { command: 5, at: 2 }]);
    assert.deepEqual(list.map((entry) => entry.command), ["old"]);
    for (let i = 1; i <= MAX_RAN + 5; i += 1) list = addRan(list, { id: String(i), command: "cmd " + i, at: 100 + i, code: null, reason: "" });
    assert.equal(list.length, MAX_RAN);
    assert.equal(list[0].command, "cmd " + (MAX_RAN + 5));
    const done = finishRan(list, String(MAX_RAN + 5), { code: 3, reason: "stopped" });
    assert.equal(done[0].code, 3);
    assert.equal(done[0].reason, "stopped");
  });

  it("waits 2, 5, 15 and 30 seconds after failed listens", () => {
    assert.deepEqual([...LISTEN_BACKOFF_MS], [2000, 5000, 15000, 30000]);
    assert.deepEqual([1, 2, 3, 4, 5, 20].map((failures) => listenBackoff(failures)), [2000, 5000, 15000, 30000, 30000, 30000]);
  });

  it("tells connection failures from host refusals", () => {
    assert.equal(isConnectionFailure(new Error("The AI host could not be reached: Failed to fetch")), true);
    assert.equal(isConnectionFailure(new Error("The AI host refused the control request.")), false);
  });
});
