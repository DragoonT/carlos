import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import computerTasks from "../src/controllers/computer-tasks.js";
import tasks from "../src/controllers/tasks.js";
import windows from "../src/controllers/windows.js";

/** @import { HostProject, HostTask, HostTaskAdd, HostTaskUpdate, HostTasks } from "@carlos/ai" */
/** @import { PairingRecord } from "../src/lib/carlos-keys.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @type {PairingRecord} */
const pairing = {
  id: "c-test",
  url: "http://192.168.15.57:8765",
  hostKey: "aG9zdA==",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-10T12:00:00.000Z",
};

/** @type {HostProject[]} */
const projectRows = [{ id: "p1", name: "Work", open: 1, done: 0 }];

/** @type {HostTask[]} */
const taskRows = [
  {
    id: "t1",
    project: "p1",
    title: "Write the tests",
    state: "todo",
    due: 0,
    hasTime: false,
    kind: "task",
    link: "",
    note: "",
    source: "",
    createdMs: 0,
    updatedMs: 0,
  },
];

/** @type {Array<{ op: string, change: HostTaskAdd | HostTaskUpdate }>} */
const calls = [];
let offline = false;

/** @type {HostTasks} */
const client = {
  async projects() {
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    return projectRows.map((row) => ({ ...row }));
  },
  async tasks(project) {
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    return taskRows.filter((row) => project === undefined || row.project === project).map((row) => ({ ...row }));
  },
  async add(change) {
    calls.push({ op: "add", change });
    const added = { ...taskRows[0], id: "t2", project: change.project, title: change.title, state: /** @type {const} */ ("todo"), due: change.due ?? 0, hasTime: change.hasTime === true, kind: "", link: "", note: "", source: "", createdMs: 0, updatedMs: 0 };
    taskRows.push(added);
    return added;
  },
  async update(change) {
    calls.push({ op: "update", change });
    if (offline) throw new Error("The AI host could not be reached: Failed to fetch");
    const found = taskRows.find((row) => row.id === change.id);
    if (found === undefined) throw new Error("no such task");
    if (change.state !== undefined) found.state = change.state;
    return { ...found };
  },
  async close() {},
};

const cache = (() => {
  /** @type {{ projects: HostProject[], tasks: HostTask[], syncedAt: number } | null} */
  let saved = null;
  return {
    async read() {
      return saved;
    },
    /** @param {{ projects: HostProject[], tasks: HostTask[], syncedAt: number }} value */
    async save(value) {
      saved = value;
    },
  };
})();

describe("the paired computer's tasks", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    computerTasks.use({
      pairing: async () => pairing,
      phoneKey: async () => /** @type {import("@carlos/pair").KeyPair} */ ({ publicKey: {}, privateKey: {} }),
      makeClient: () => client,
      cache,
    });
    windows.open("tasks");
    await opened().find("carlos-app-tasks");
  });

  after(async () => {
    windows.close("tasks");
    await page?.stop();
  });

  it("shows the computer's name and its projects' tasks under Tasks", async () => {
    await until(() => computerTasks.online.value && computerTasks.paired.value);
    const section = await opened().find("carlos-app-tasks carlos-tasks-computer");
    await opened().settle();
    assert.match(section.textContent ?? "", /Studio/);
    assert.match(section.textContent ?? "", /Work/);
    assert.match(section.textContent ?? "", /Write the tests/);
    assert.match(section.textContent ?? "", /Synced \d{2}:\d{2}/);
  });

  it("ticking sends update with done and refreshes", async () => {
    const section = await opened().find("carlos-app-tasks carlos-tasks-computer");
    const row = [...section.querySelectorAll("lc-list-row")].find((entry) => entry.textContent?.includes("Write the tests"));
    assert.ok(row instanceof HTMLElement);
    const box = row.querySelector("button.tasks-box");
    assert.ok(box instanceof HTMLElement);
    box.click();
    await until(() => calls.some((call) => call.op === "update" && /** @type {HostTaskUpdate} */ (call.change).id === "t1" && /** @type {HostTaskUpdate} */ (call.change).state === "done"));
    await until(() => computerTasks.tasks.value.find((row) => row.id === "t1")?.state === "done");
  });

  it("adds through the sheet to a computer project", async () => {
    tasks.openAddSheet();
    const sheet = await opened().find("carlos-tasks-sheet");
    await opened().settle();
    const chip = [...sheet.querySelectorAll("button.tasks-chip")].find((entry) => entry.getAttribute("aria-label") === "Work · Studio");
    assert.ok(chip instanceof HTMLButtonElement);
    chip.click();
    await until(() => tasks.sheet.value?.computerProject === "p1");
    await opened().settle();
    const current = await opened().find("carlos-tasks-sheet");
    const inputs = [...current.querySelectorAll("lc-input input")];
    const title = inputs[0];
    const time = inputs[1];
    assert.ok(title instanceof HTMLInputElement);
    assert.ok(time instanceof HTMLInputElement);
    title.value = "Ship the change";
    title.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    time.value = "09:30";
    time.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    await until(() => tasks.sheet.value?.title === "Ship the change" && tasks.sheet.value?.time === "09:30");
    const add = [...current.querySelectorAll("button.tasks-btn")].find((entry) => entry.getAttribute("aria-label") === "Add");
    assert.ok(add instanceof HTMLButtonElement);
    add.click();
    await until(() => calls.some((call) => call.op === "add" && /** @type {HostTaskAdd} */ (call.change).project === "p1" && /** @type {HostTaskAdd} */ (call.change).title === "Ship the change"));
    const added = /** @type {HostTaskAdd} */ (calls.find((call) => call.op === "add")?.change);
    assert.equal(added.hasTime, true);
    assert.equal(added.due, new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 9, 30, 0, 0).getTime());
  });

  it("a tick the computer cannot take turns the section offline", async () => {
    await until(() => computerTasks.online.value);
    offline = true;
    const section = await opened().find("carlos-app-tasks carlos-tasks-computer");
    const row = [...section.querySelectorAll("lc-list-row")].find((entry) => entry.textContent?.includes("Write the tests"));
    assert.ok(row instanceof HTMLElement);
    const box = row.querySelector("button.tasks-box");
    assert.ok(box instanceof HTMLButtonElement);
    box.click();
    await until(() => !computerTasks.online.value);
    await opened().settle();
    assert.match(section.textContent ?? "", /Offline, last synced \d{2}:\d{2}/);
    assert.match(computerTasks.error.value, /could not be reached/);
    offline = false;
    await computerTasks.refresh();
    await until(() => computerTasks.online.value);
  });

  it("shows the cached copy offline, with ticks disabled and the offline line", async () => {
    offline = true;
    windows.close("tasks");
    await opened().settle();
    windows.open("tasks");
    await opened().find("carlos-app-tasks");
    await until(() => computerTasks.paired.value && !computerTasks.online.value && computerTasks.syncedAt.value > 0);
    const section = await opened().find("carlos-app-tasks carlos-tasks-computer");
    await opened().settle();
    assert.match(section.textContent ?? "", /Write the tests/);
    assert.match(section.textContent ?? "", /Offline, last synced \d{2}:\d{2}/);
    const row = [...section.querySelectorAll("lc-list-row")].find((entry) => entry.textContent?.includes("Write the tests"));
    assert.ok(row instanceof HTMLElement);
    const box = row.querySelector("button.tasks-box");
    assert.ok(box instanceof HTMLButtonElement);
    assert.equal(box.disabled, true);
    const before = calls.filter((call) => call.op === "update").length;
    box.click();
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(calls.filter((call) => call.op === "update").length, before);

    tasks.openAddSheet();
    const sheet = await opened().find("carlos-tasks-sheet");
    await opened().settle();
    const chip = [...sheet.querySelectorAll("button.tasks-chip")].find((entry) => entry.getAttribute("aria-label") === "Work · Studio");
    assert.ok(chip instanceof HTMLButtonElement);
    assert.equal(chip.disabled, true);
  });
});
