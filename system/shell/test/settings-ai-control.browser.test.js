import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import carlosAi from "../src/controllers/carlos-ai.js";
import lock from "../src/controllers/lock.js";
import notifications from "../src/controllers/notifications.js";
import phoneControl from "../src/controllers/phone-control.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";
import { forgetPairing, savePairingRecord } from "../src/lib/carlos-keys.js";

/** @import { HostControl, HostControlListenAnswer, HostControlListenRequest, HostControlJob } from "@carlos/ai" */
/** @import { ControlEvent } from "../../backend/contract.ts" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;
const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/** @param {() => boolean} done @param {number} [timeout] @returns {Promise<void>} */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {string} host @param {string} group @param {string} name @returns {Promise<HTMLElement>} */
const option = async (host, group, name) => {
  const radiogroup = await opened().find(host + ' [role="radiogroup"][aria-label="' + group + '"]');
  const radio = [...radiogroup.querySelectorAll('[role="radio"]')].find((entry) => entry.textContent?.trim() === name);
  if (!(radio instanceof HTMLElement)) throw new Error("no option " + name + " in " + group);
  return radio;
};

/** @typedef {{ request: HostControlListenRequest, aborted: boolean, resolve: (answer: HostControlListenAnswer) => void }} ListenCall */
/** @typedef {{ id: string, command: string, stdin: string, timeoutMs: number }} RunCall */

/** @type {ListenCall[]} */
const listens = [];
/** @type {RunCall[]} */
const runs = [];
/** @type {string[]} */
const ops = [];
/** @type {((value: ControlEvent) => void) | null} */
let controlHandler = null;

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
      };
      listens.push(entry);
      const onAbort = () => {
        entry.aborted = true;
        cleanup();
        reject(new Error("aborted"));
      };
      if (signal?.aborted === true) onAbort();
      else {
        signal?.addEventListener("abort", onAbort, { once: true });
        cleanup = () => signal?.removeEventListener("abort", onAbort);
      }
    });
  },
  report() {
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
      return Promise.resolve();
    },
    controlStop: (/** @type {string} */ id) => {
      ops.push("stop:" + id);
      return Promise.resolve();
    },
    controlHold: () => Promise.resolve(),
  },
  on: (/** @type {"control"} */ _name, /** @type {(value: ControlEvent) => void} */ fn) => {
    controlHandler = fn;
    return () => {
      controlHandler = null;
    };
  },
};

/** @param {HostControlJob[]} jobs @returns {HostControlListenAnswer} */
const answer = (jobs = []) => ({ wants: false, reason: "", jobs, cancel: [] });

let cursor = 0;
/** @returns {Promise<ListenCall>} */
const nextListen = async () => {
  for (;;) {
    while (cursor < listens.length) {
      const entry = /** @type {ListenCall} */ (listens[cursor]);
      cursor += 1;
      if (entry.aborted) continue;
      return entry;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
};

const pairing = {
  id: "c-studio",
  url: "http://192.168.1.10:8765",
  hostKey: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE=",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-20T10:00:00.000Z",
};

describe("Settings › AI controls from the paired computer and the question sheet", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    await forgetPairing();
    await savePairingRecord(pairing);
    try {
      globalThis.localStorage?.removeItem("carlos.control");
    } catch {}
    lock.locked.value = false;
    notifications.clear();
    phoneControl.use({
      pairings: async () => [pairing],
      phoneKey: async () => /** @type {import("@carlos/pair").KeyPair} */ ({ publicKey: {}, privateKey: {} }),
      makeClient: () => client,
      backend: () => backend,
      notify: (options) => notifications.notify(options),
      dismiss: (id) => notifications.dismiss(id),
      permissions: {
        started: () => undefined,
        stopped: () => undefined,
      },
      log: () => undefined,
    });
    await phoneControl.start();
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("ai");
    await opened().find("carlos-settings-ai");
    await until(() => carlosAi.computers.value.length === 1);
  });

  after(async () => {
    await phoneControl.stop();
    await phoneControl.dispose();
    notifications.clear();
    try {
      globalThis.localStorage?.removeItem("carlos.control");
    } catch {}
    windows.close("settings");
    await forgetPairing();
    await page?.stop();
    page = null;
  });

  it("shows the group only with the paired computer, its choices, caption and the stop row", async () => {
    const root = await opened().find("carlos-settings-ai");
    await opened().settle();
    const text = root.textContent ?? "";
    assert.match(text, /Control from your computer/);
    assert.match(text, /Commands from your computer/);
    assert.match(text, /Off\. Your computer cannot run commands on this phone\./);

    (await option("carlos-settings-ai", "Commands from your computer", "Anywhere")).click();
    await until(() => phoneControl.mode.value === "anywhere");
    await opened().settle();
    assert.match(root.textContent ?? "", /Keeps this phone awake and ends by itself at \d{2}:\d{2}\./);
    assert.equal([...root.querySelectorAll("lc-button")].some((entry) => entry.textContent?.includes("Stop")), false);

    (await option("carlos-settings-ai", "Commands from your computer", "At home")).click();
    await until(() => phoneControl.mode.value === "home");
    await opened().settle();
    assert.match(root.textContent ?? "", /Only while this phone is on your home network\./);
  });

  it("asks in a sheet with the reason cut at 200 characters, refuses and allows", async () => {
    phoneControl.setMode("home");
    const first = await nextListen();
    const reason = "R".repeat(260);
    first.resolve({ wants: true, reason, jobs: [], cancel: [] });
    await until(() => phoneControl.asking.value !== null);
    const prompt = await opened().find("carlos-control-prompt");
    await opened().settle();
    const sheetText = prompt.textContent ?? "";
    assert.match(sheetText, /Studio wants to control this phone/);
    assert.match(sheetText, /It can run commands, read and change files until \d{2}:\d{2}\./);
    const reasonNode = prompt.querySelector(".control-reason");
    assert.equal(reasonNode?.textContent?.length, 200);
    const buttons = [...prompt.querySelectorAll("button")];
    const allow = buttons.find((entry) => entry.textContent?.trim() === "Allow");
    const refuse = buttons.find((entry) => entry.textContent?.trim() === "Don't allow");
    assert.ok(allow instanceof HTMLButtonElement);
    assert.ok(refuse instanceof HTMLButtonElement);

    refuse.click();
    await until(() => phoneControl.asking.value === null);
    assert.equal(ops.includes("refuse"), true);
    assert.equal(phoneControl.active.value, null);

    const second = await nextListen();
    second.resolve({ wants: true, reason: "Install updates", jobs: [], cancel: [] });
    await until(() => phoneControl.asking.value !== null);
    const again = await opened().find("carlos-control-prompt");
    await opened().settle();
    const allowAgain = [...again.querySelectorAll("button")].find((entry) => entry.textContent?.trim() === "Allow");
    assert.ok(allowAgain instanceof HTMLButtonElement);
    allowAgain.click();
    await until(() => phoneControl.active.value !== null);
    await opened().settle();
    const root = await opened().find("carlos-settings-ai");
    const stop = [...root.querySelectorAll("lc-button")].find((entry) => entry.textContent?.includes("Stop"));
    assert.ok(stop);
    assert.match(root.textContent ?? "", /Studio can control this phone/);
    assert.equal(notifications.items.value.some((item) => item.title === "Controlled by Studio"), true);
    const notice = notifications.items.value.find((item) => item.title === "Controlled by Studio");
    assert.equal(notice?.actions[0]?.label, "Stop");

    const third = await nextListen();
    assert.equal(third.request.allowed, true);
    third.resolve(answer([{ id: "j1", command: "uname -a", stdin: "", timeoutMs: 30000 }]));
    await until(() => runs.length === 1);
    await opened().settle();
    assert.match(root.textContent ?? "", /uname -a/);
    if (controlHandler !== null) controlHandler({ id: "j1", kind: "exit", data: "", code: 0, reason: "" });
    await until(() => phoneControl.ran.value[0]?.code === 0);
    await opened().settle();
    assert.match(root.textContent ?? "", /Exit 0/);

    phoneControl.stop();
    await until(() => phoneControl.mode.value === "off");
    await opened().settle();
    assert.equal([...root.querySelectorAll("lc-button")].some((entry) => entry.textContent?.includes("Stop")), false);
  });

  it("closes the question without allowing when the sheet is dismissed", async () => {
    phoneControl.setMode("home");
    const next = await nextListen();
    next.resolve({ wants: true, reason: "Not now", jobs: [], cancel: [] });
    await until(() => phoneControl.asking.value !== null);
    const prompt = await opened().find("carlos-control-prompt");
    await opened().settle();
    const scrim = prompt.querySelector('[part~="carlos-sheet-scrim"]');
    assert.ok(scrim instanceof HTMLElement);
    scrim.click();
    await until(() => phoneControl.asking.value === null);
    assert.equal(phoneControl.active.value, null);
    assert.equal(ops.includes("refuse"), true, "dismissing does not refuse");
  });
});
