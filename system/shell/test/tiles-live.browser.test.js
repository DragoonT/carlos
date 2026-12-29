import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import home from "../src/controllers/home.js";
import homeLook from "../src/controllers/home-look.js";
import lock from "../src/controllers/lock.js";
import notifications from "../src/controllers/notifications.js";
import preferences from "../src/controllers/preferences.js";
import start from "../src/controllers/start.js";
import system from "../src/controllers/system.js";
import { TILES } from "../src/lib/home-look.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/**
 * @param {() => boolean} check
 * @param {string} what
 * @param {number} [timeout]
 */
const until = async (check, what, timeout = 6000) => {
  const end = Date.now() + timeout;
  while (!check()) {
    if (Date.now() >= end) throw new Error("timed out waiting: " + what);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/** @param {string} name */
const doorNamed = (name) => [...document.querySelectorAll("carlos-start carlos-tile-door")].find((door) => door.getAttribute("aria-label")?.startsWith(name) === true);

describe("the live tiles and counts on Start, on the demo backend", () => {
  before(async () => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = () => reject(new Error("the page's stylesheet did not load"));
      document.head.append(link);
    });
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
    lock.unlock();
    const menu = /** @type {HTMLElement} */ (document.querySelector("carlos-start"));
    Object.assign(menu.style, { right: "auto", bottom: "auto", width: "360px", height: "694px" });
    await homeLook.setHome(TILES);
    await preferences.save({
      homeArrangement: {
        version: 1,
        pages: [[{ id: "tile:me" }, { id: "tile:messages" }, { id: "files" }, { id: "tasks" }]],
        dock: ["phone", "camera", "messages", "files"],
      },
    });
    await until(() => document.querySelector("carlos-start") !== null && start.grid.value.steps > 0, "the grid is measured");
    await until(() => home.actions !== null, "the home's actions");
  });

  after(async () => {
    notifications.clear();
    home.workout.value = null;
    home.live.value = [];
    await preferences.save({ homeArrangement: null });
    await page?.stop();
  });

  it("draws each app's count on its door and in its aria-label", async () => {
    notifications.clear();
    for (let at = 0; at < 3; at += 1) notifications.notify({ app: "files", appName: "Files", title: "Copied", text: "a file" });
    await until(() => home.counts.value.files === 3, "the files count");
    await until(() => doorNamed("Files") !== undefined && doorNamed("Files")?.querySelector("[part~=carlos-tile-count]")?.textContent === "3", "the files door count");
    const files = doorNamed("Files");
    assert.equal(files?.getAttribute("aria-label"), "Files, 3 new");
    assert.equal(files?.querySelector("[part~=carlos-tile-count]")?.textContent, "3");
    const phoneCount = home.counts.value.phone ?? 0;
    assert.ok(phoneCount > 0, "the demo has a missed call");
    await until(() => document.querySelector('carlos-start .dock4 .sq[aria-label^="Phone"]') !== null, "the phone dock square");
    const phone = /** @type {HTMLElement} */ (document.querySelector('carlos-start .dock4 .sq[aria-label^="Phone"]'));
    assert.ok(phone.getAttribute("aria-label")?.includes(String(phoneCount)), "the dock says the missed calls");
    const taskCount = home.counts.value.tasks ?? 0;
    assert.ok(taskCount > 0, "the demo has tasks left");
    await until(() => doorNamed("Tasks")?.getAttribute("aria-label")?.includes(String(taskCount)) === true, "the tasks door count");
    assert.equal(doorNamed("Tasks")?.querySelector("[part~=carlos-tile-count]")?.textContent, String(taskCount > 99 ? "99+" : taskCount));
  });

  it("draws the workout with Pause and Lap buttons that call the action, each 44 px tall", async () => {
    /** @type {string[]} */
    const called = [];
    home.actions = {
      workout: async (action) => {
        called.push(action);
        return true;
      },
      live: () => undefined,
      notice: () => false,
    };
    home.workout.value = {
      app: "fitness",
      appName: "Fitness",
      kind: "run",
      state: "recording",
      title: "",
      figures: [{ label: "Distance", value: "5.42 km" }, { label: "Time", value: "31:08" }, { label: "Pace", value: "5:44 a km" }],
    };
    await until(() => document.querySelector("carlos-tile-workout") !== null, "the workout tile");
    const tile = /** @type {HTMLElement} */ (document.querySelector("carlos-tile-workout"));
    const buttons = [...tile.querySelectorAll("button")];
    assert.deepEqual(buttons.map((button) => button.getAttribute("aria-label")), ["Pause", "Lap"]);
    for (const button of buttons) assert.ok(button.getBoundingClientRect().height >= 44, button.getAttribute("aria-label") + " is at least 44 px tall");
    assert.ok(tile.textContent?.includes("5.42 km"));
    assert.ok(tile.textContent?.includes("31:08 · 5:44 a km"));
    buttons[0].click();
    buttons[1].click();
    assert.deepEqual(called, ["pause", "lap"]);
    home.workout.value = { .../** @type {NonNullable<typeof home.workout.value>} */ (home.workout.value), state: "paused" };
    await until(() => document.querySelector("carlos-tile-workout button")?.getAttribute("aria-label") === "Resume", "Resume");
    /** @type {HTMLElement} */ (document.querySelector("carlos-tile-workout button")).click();
    assert.deepEqual(called, ["pause", "lap", "resume"]);
  });

  it("draws an app's live line and its action calls the action", async () => {
    /** @type {Array<[string, string]>} */
    const called = [];
    home.actions = {
      workout: async () => false,
      live: (app, action) => {
        called.push([app, action]);
      },
      notice: () => false,
    };
    home.live.value = [{ app: "files", appName: "Files", label: "Files", text: "3 files copied", action: { id: "tidy", label: "Tidy" } }];
    await until(() => document.querySelector("carlos-tile-line")?.textContent?.includes("3 files copied") === true, "the line tile");
    const tile = /** @type {HTMLElement} */ (document.querySelector("carlos-tile-line"));
    assert.ok(tile.textContent?.includes("Files"));
    const action = tile.querySelector("button");
    assert.equal(action?.textContent?.trim(), "Tidy");
    /** @type {HTMLElement} */ (action).click();
    assert.deepEqual(called, [["files", "tidy"]]);
    home.live.value = [];
  });
});
