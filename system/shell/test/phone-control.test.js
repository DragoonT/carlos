import assert from "node:assert/strict";
import { describe, it } from "node:test";
import phoneControl from "../src/controllers/phone-control.js";
import lock from "../src/controllers/lock.js";

/** @import { HostControl, HostControlEvent, HostControlListenAnswer, HostControlListenRequest, HostControlJob } from "@carlos/ai" */
/** @import { ControlEvent } from "../../backend/contract.ts" */
/** @import { PairingRecord } from "../src/lib/carlos-keys.js" */

/** @typedef {{ at: number, fn: () => void }} FakeTimer */
/** @typedef {{ request: HostControlListenRequest, aborted: boolean, resolve: (answer: HostControlListenAnswer) => void, reject: (error: Error) => void }} ListenCall */
/** @typedef {{ events: HostControlEvent[][] }} ReportCall */
/** @typedef {{ id: string, command: string, stdin: string, timeoutMs: number }} RunCall */

/** @type {PairingRecord} */
const pairing = {
  id: "c1",
  url: "http://192.168.1.10:8765",
  hostKey: "aG9zdDE=",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-20T10:00:00.000Z",
};

/** @param {Partial<HostControlJob>} patch @returns {HostControlJob} */
const jobOf = (patch) => ({ id: patch.id ?? "j1", command: patch.command ?? "echo supersecret", stdin: patch.stdin ?? "", timeoutMs: patch.timeoutMs ?? 30000 });

/** @param {Partial<HostControlListenAnswer>} [patch] @returns {HostControlListenAnswer} */
const answerOf = (patch = {}) => ({ wants: false, reason: "", jobs: [], cancel: [], ...patch });

/** @param {number} ms @returns {Promise<void>} */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** @param {() => boolean} done @param {number} [timeout] @returns {Promise<void>} */
const until = async (done, timeout = 2000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the test did not get there in time");
    await wait(5);
  }
};

const memoryStorage = () => {
  /** @type {Map<string, string>} */
  const values = new Map();
  return {
    getItem: (/** @type {string} */ key) => values.get(key) ?? null,
    setItem: (/** @type {string} */ key, /** @type {string} */ value) => {
      values.set(key, value);
    },
    removeItem: (/** @type {string} */ key) => {
      values.delete(key);
    },
    read: (/** @type {string} */ key) => JSON.parse(values.get(key) ?? "null"),
  };
};

const fakeTimers = () => {
  let now = 1_000_000;
  let seq = 0;
  /** @type {Map<number, FakeTimer>} */
  const timers = new Map();
  /** @param {number} ms @returns {Promise<void>} */
  const advance = async (ms) => {
    const target = now + ms;
    for (;;) {
      const due = [...timers.entries()].filter(([, entry]) => entry.at <= target).sort((a, b) => a[1].at - b[1].at)[0];
      if (due === undefined) break;
      timers.delete(due[0]);
      now = Math.max(now, due[1].at);
      due[1].fn();
      await wait(0);
    }
    now = target;
    await wait(0);
  };
  return {
    timers,
    advance,
    api: {
      setTimeout: (/** @type {() => void} */ fn, /** @type {number} */ ms) => {
        const id = ++seq;
        timers.set(id, { at: now + ms, fn });
        return id;
      },
      clearTimeout: (/** @type {unknown} */ handle) => {
        timers.delete(Number(handle));
      },
      now: () => now,
    },
  };
};

const harness = async () => {
  await phoneControl.dispose();
  lock.locked.value = false;
  const storage = memoryStorage();
  const clock = fakeTimers();
  /** @type {ListenCall[]} */
  const listens = [];
  /** @type {HostControlEvent[][]} */
  const reports = [];
  /** @type {string[]} */
  const ops = [];
  /** @type {RunCall[]} */
  const runs = [];
  /** @type {string[]} */
  const stops = [];
  /** @type {number[]} */
  const holds = [];
  /** @type {string[]} */
  const order = [];
  /** @type {Array<{ title: string, text?: string, actions?: Array<{ label?: string, primary?: boolean }> }>} */
  const notices = [];
  /** @type {string[]} */
  const dismissed = [];
  /** @type {Array<{ kind: string, key?: string, permission?: string, who?: string }>} */
  const signs = [];
  /** @type {string[]} */
  const logs = [];
  /** @type {((value: ControlEvent) => void) | null} */
  let handler = null;
  let failOutOnce = false;
  let noticeSeq = 0;

  /** @type {HostControl} */
  const client = {
    listen(request, signal) {
      return new Promise((resolve, reject) => {
        /** @type {() => void} */
        let cleanup = () => {};
        const entry = {
          request,
          aborted: false,
          resolve: (/** @type {HostControlListenAnswer} */ value) => {
            cleanup();
            resolve(value);
          },
          reject: (/** @type {Error} */ error) => {
            cleanup();
            reject(error);
          },
        };
        listens.push(entry);
        const onAbort = () => {
          entry.aborted = true;
          entry.reject(new Error("aborted"));
        };
        if (signal?.aborted === true) onAbort();
        else {
          signal?.addEventListener("abort", onAbort, { once: true });
          cleanup = () => signal?.removeEventListener("abort", onAbort);
        }
      });
    },
    report(events) {
      reports.push(events.map((event) => ({ ...event })));
      order.push("report:" + events.map((event) => event.kind).join(","));
      if (failOutOnce && events.some((event) => event.kind === "out")) {
        failOutOnce = false;
        return Promise.reject(new Error("The AI host could not be reached: Failed to fetch"));
      }
      return Promise.resolve([]);
    },
    refuse() {
      ops.push("refuse");
      return Promise.resolve();
    },
    stop() {
      ops.push("stop");
      return Promise.resolve();
    },
    close() {
      ops.push("close");
      return Promise.resolve();
    },
  };

  const backend = {
    call: {
      controlRun: (/** @type {string} */ id, /** @type {string} */ command, /** @type {string} */ stdin, /** @type {number} */ timeoutMs) => {
        runs.push({ id, command, stdin, timeoutMs });
        order.push("run:" + id);
        return Promise.resolve();
      },
      controlStop: (/** @type {string} */ id) => {
        stops.push(id);
        return Promise.resolve();
      },
      controlHold: (/** @type {number} */ ms) => {
        holds.push(ms);
        return Promise.resolve();
      },
    },
    on: (/** @type {"control"} */ _name, /** @type {(value: ControlEvent) => void} */ fn) => {
      handler = fn;
      return () => {
        handler = null;
      };
    },
  };

  const emit = (/** @type {ControlEvent} */ value) => {
    if (handler !== null) handler(value);
  };

  phoneControl.use({
    pairings: async () => [pairing],
    phoneKey: async () => /** @type {import("@carlos/pair").KeyPair} */ ({ publicKey: {}, privateKey: {} }),
    makeClient: () => client,
    backend: () => backend,
    timers: clock.api,
    storage,
    notify: (options) => {
      noticeSeq += 1;
      notices.push({ title: options.title ?? "", text: options.text, actions: options.actions });
      return "n" + noticeSeq;
    },
    dismiss: (id) => {
      dismissed.push(id);
    },
    permissions: {
      started: (key, who, permission) => {
        signs.push({ kind: "started", key, permission, who });
      },
      stopped: (key, permission) => {
        signs.push({ kind: "stopped", key, permission });
      },
    },
    log: (/** @type {string} */ _level, /** @type {string} */ text) => {
      logs.push(text);
    },
  });
  await phoneControl.start();

  let cursor = 0;
  const nextListen = async () => {
    for (;;) {
      while (cursor < listens.length) {
        const entry = /** @type {ListenCall} */ (listens[cursor]);
        cursor += 1;
        if (entry.aborted) continue;
        return entry;
      }
      await wait(5);
    }
  };

  const allowAndRun = async (/** @type {HostControlJob[]} */ jobs) => {
    phoneControl.setMode("home");
    const first = await nextListen();
    first.resolve(answerOf({ wants: true, reason: "Update the packages" }));
    await until(() => phoneControl.asking.value !== null);
    phoneControl.allow();
    const second = await nextListen();
    assert.equal(second.request.allowed, true);
    second.resolve(answerOf({ jobs }));
    await until(() => runs.length > 0);
  };

  return {
    storage,
    clock,
    listens,
    reports,
    ops,
    runs,
    stops,
    holds,
    order,
    notices,
    dismissed,
    signs,
    logs,
    client,
    emit,
    nextListen,
    allowAndRun,
    setFailOutOnce: () => {
      failOutOnce = true;
    },
  };
};

describe("the phone control controller", () => {
  it("runs nothing when the pairing is not allowed or the id was seen", async () => {
    const h = await harness();
    try {
      phoneControl.setMode("home");
      const first = await h.nextListen();
      assert.deepEqual(first.request, { mode: "home", until: 0, allowed: false, asked: false });
      first.resolve(answerOf({ jobs: [jobOf({ id: "j1" })] }));
      const second = await h.nextListen();
      await wait(20);
      assert.equal(h.runs.length, 0, "a job while not allowed runs nothing");

      second.resolve(answerOf({ wants: true, reason: "Please" }));
      await until(() => phoneControl.asking.value !== null);
      assert.equal(phoneControl.asking.value?.name, "Studio");
      assert.equal(phoneControl.asking.value?.reason, "Please");
      assert.equal(phoneControl.active.value, null);

      phoneControl.allow();
      const third = await h.nextListen();
      third.resolve(answerOf({ jobs: [jobOf({ id: "same" }), jobOf({ id: "same" })] }));
      await until(() => h.runs.length === 1);
      await wait(20);
      assert.equal(h.runs.length, 1, "the same id runs once");
      assert.equal(phoneControl.ran.value[0]?.command, "echo supersecret");
      assert.equal(h.signs.some((entry) => entry.kind === "started" && entry.key === "system:control"), true);
      assert.equal(h.holds.some((ms) => ms > 0), true);
      assert.equal(h.notices.some((notice) => notice.title === "Controlled by Studio"), true);
      assert.equal(h.logs.some((line) => line.includes("supersecret")), false, "the journal never holds the command");
    } finally {
      await phoneControl.dispose();
    }
  });

  it("reports start before running and then output in order", async () => {
    const h = await harness();
    try {
      await h.allowAndRun([jobOf({ id: "j1" })]);
      assert.deepEqual(h.order.slice(0, 2), ["report:start", "run:j1"]);
      assert.equal(h.reports[0]?.[0]?.kind, "start");
      h.emit({ id: "j1", kind: "out", data: "aGk=", code: 0, reason: "" });
      h.emit({ id: "j1", kind: "err", data: "b2s=", code: 0, reason: "" });
      h.emit({ id: "j1", kind: "exit", data: "", code: 0, reason: "" });
      await until(() => h.reports.length >= 2);
      await until(() => phoneControl.ran.value[0]?.code === 0);
      const events = h.reports.flat();
      assert.deepEqual(events.map((event) => event.kind), ["start", "out", "err", "exit"]);
      assert.equal(events.find((event) => event.kind === "exit")?.code, 0);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("stops at the end of an allowance and at the end of Anywhere", async () => {
    const h = await harness();
    try {
      await h.allowAndRun([jobOf({ id: "j1" })]);
      await h.clock.advance(60 * 60 * 1000);
      await until(() => h.stops.includes("j1"));
      assert.equal(phoneControl.mode.value, "home", "an allowance ending leaves At home on");
      assert.equal(phoneControl.active.value, null);
      assert.equal(h.ops.includes("stop"), true);
      assert.equal(h.holds[h.holds.length - 1], 0);
      assert.equal(h.signs.some((entry) => entry.kind === "stopped" && entry.key === "system:control"), true);

      phoneControl.setMode("off");
      phoneControl.setMode("anywhere");
      const want = await h.nextListen();
      assert.equal(want.request.mode, "anywhere");
      want.resolve(answerOf({ wants: true }));
      await until(() => phoneControl.asking.value !== null);
      phoneControl.allow();
      const withJobs = await h.nextListen();
      assert.equal(withJobs.request.allowed, true);
      withJobs.resolve(answerOf({ jobs: [jobOf({ id: "j2" })] }));
      await until(() => h.runs.some((run) => run.id === "j2"));
      await h.clock.advance(60 * 60 * 1000);
      await until(() => phoneControl.mode.value === "off");
      assert.equal(h.stops.includes(""), true);
      assert.equal(phoneControl.active.value, null);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("stops running commands and turns off on Stop mode Off", async () => {
    const h = await harness();
    try {
      await h.allowAndRun([jobOf({ id: "j1" })]);
      phoneControl.setMode("off");
      await until(() => h.stops.includes(""));
      assert.equal(phoneControl.mode.value, "off");
      assert.equal(phoneControl.active.value, null);
      assert.equal(h.ops.includes("stop"), true);
      assert.equal(h.notices.length >= 1, true);
      assert.equal(h.dismissed.length >= 1, true);
      assert.equal(h.holds[h.holds.length - 1], 0);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("delays the question while locked and posts one notice", async () => {
    const h = await harness();
    try {
      lock.locked.value = true;
      phoneControl.setMode("home");
      const first = await h.nextListen();
      first.resolve(answerOf({ wants: true, reason: "A reason" }));
      await until(() => h.notices.some((notice) => notice.title === "Studio wants to control this phone"));
      await wait(20);
      const hiddenAsk = phoneControl.asking.value;
      assert.equal(hiddenAsk, null);
      assert.equal(h.notices.filter((notice) => notice.title === "Studio wants to control this phone").length, 1);
      lock.locked.value = false;
      await until(() => phoneControl.asking.value !== null);
      const askNow = phoneControl.asking.value;
      assert.ok(askNow !== null);
      assert.equal(askNow.reason, "A reason");
      assert.equal(h.dismissed.length >= 1, true);
    } finally {
      lock.locked.value = false;
      await phoneControl.dispose();
    }
  });

  it("refuses the question and turns nothing on", async () => {
    const h = await harness();
    try {
      phoneControl.setMode("home");
      const first = await h.nextListen();
      first.resolve(answerOf({ wants: true }));
      await until(() => phoneControl.asking.value !== null);
      phoneControl.refuse();
      await until(() => h.ops.includes("refuse"));
      assert.equal(phoneControl.asking.value, null);
      assert.equal(phoneControl.active.value, null);
      assert.equal(h.runs.length, 0);
      assert.equal(h.signs.some((entry) => entry.kind === "started"), false);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("asks again only after a minute when the person says not now", async () => {
    const h = await harness();
    try {
      phoneControl.setMode("home");
      const first = await h.nextListen();
      first.resolve(answerOf({ wants: true }));
      await until(() => phoneControl.asking.value !== null);
      phoneControl.dismissAsk();
      const during = await h.nextListen();
      assert.equal(phoneControl.asking.value, null);
      assert.equal(phoneControl.active.value, null);
      assert.equal(during.request.asked, true);

      await h.clock.advance(60 * 1000);
      const after = await h.nextListen();
      assert.equal(after.request.asked, false);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("takes the question away when the computer no longer asks", async () => {
    const h = await harness();
    try {
      phoneControl.setMode("home");
      (await h.nextListen()).resolve(answerOf({ wants: true }));
      await until(() => phoneControl.asking.value !== null);
      (await h.nextListen()).resolve(answerOf());
      await until(() => phoneControl.asking.value === null);
      const after = await h.nextListen();
      assert.equal(after.request.asked, false);
      assert.equal(after.request.allowed, false);
    } finally {
      await phoneControl.dispose();
    }
  });

  it("does not take Allow while the phone is locked", async () => {
    const h = await harness();
    try {
      phoneControl.setMode("home");
      (await h.nextListen()).resolve(answerOf({ wants: true }));
      await until(() => phoneControl.asking.value !== null);
      lock.locked.value = true;
      phoneControl.allow();
      assert.equal(phoneControl.active.value, null);
    } finally {
      lock.locked.value = false;
      await phoneControl.dispose();
    }
  });

  it("retries a failed report with the same events, in order", async () => {
    const h = await harness();
    try {
      await h.allowAndRun([jobOf({ id: "j1" })]);
      h.setFailOutOnce();
      h.emit({ id: "j1", kind: "out", data: "aGk=", code: 0, reason: "" });
      await until(() => h.reports.some((events) => events[0]?.kind === "out"));
      h.emit({ id: "j1", kind: "exit", data: "", code: 0, reason: "" });
      await h.clock.advance(1000);
      await until(() => h.reports.filter((events) => events[0]?.kind === "out").length === 2);
      await until(() => h.reports.some((events) => events[0]?.kind === "exit"));
      const outReports = h.reports.filter((events) => events[0]?.kind === "out");
      assert.deepEqual(outReports[0], outReports[1], "the retried report carries the same events");
      const flattened = h.reports.flat().map((event) => event.kind);
      assert.deepEqual(flattened, ["start", "out", "out", "exit"]);
    } finally {
      await phoneControl.dispose();
    }
  });
});
