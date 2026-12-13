import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import fitness from "../src/controllers/fitness.js";
import lock from "../src/controllers/lock.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";
import workout from "../src/models/workout.js";
import { act } from "../src/lib/actions.js";
import { scopeOf } from "../src/lib/permissions.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 4000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const base = {
  kind: /** @type {const} */ ("light"),
  description: "A Light app in a bundle.",
  icon: { name: "", url: "", file: "", text: "R", ink: false },
  color: "#4d5b70",
  categories: [],
  layouts: /** @type {("phone" | "desktop")[]} */ (["phone", "desktop"]),
  entry: "https://example.com/runs/",
  window: null,
  adapter: null,
  version: "1.0.0",
  lock: null,
  home: null,
  source: /** @type {const} */ ("catalogue"),
  tested: [],
};

const install = async () => {
  await act("apps.install", {
    app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ ({ ...base, id: "runs", name: "Runs", uses: ["fitness:read"] })),
    choice: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ ({
      granted: ["fitness:read"],
      refused: [],
      scopes: { "fitness:read": { kinds: ["workout", "route"], since: 0 } },
      start: false,
      notifications: false,
    })),
  });
  await until(() => apps.byId("runs") !== null);
};

const openFitness = async () => {
  windows.open("settings");
  await opened().find("carlos-app-settings");
  settings.setPage("fitness");
  await until(() => settings.page.value === "fitness");
  await opened().settle();
  await until(() => document.querySelector("carlos-settings-fitness") !== null);
};

describe("Settings › Privacy › Fitness, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
    await install();
  });

  after(async () => {
    await page?.stop();
  });

  it("lists the app with what it reads and opens its page of switches", async () => {
    await openFitness();
    await opened().shows("Apps with access");
    await opened().shows("Runs");
    await opened().shows("Reads workouts, routes");
    document.querySelector('[data-app="runs"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await until(() => fitness.openApp.value === "runs");
    await opened().settle();

    const heart = document.querySelector('carlos-settings-fitness lc-switch[data-kind="heart"] input');
    assert.equal(heart, null, "the detail's switches are named by their labels, not the sheet's ids");

    const labels = [...document.querySelectorAll("carlos-settings-fitness lc-setting-row")].map((row) => row.getAttribute("label"));
    assert.ok(labels.includes("Heart rate"));
    const heartRow = [...document.querySelectorAll("carlos-settings-fitness lc-setting-row")].find((row) => row.getAttribute("label") === "Heart rate");
    heartRow?.querySelector("input")?.click();
    await until(() => scopeOf(apps.byId("runs"), "fitness:read").kinds.includes("pulse"));
  });

  it("deletes every row of the record after a confirm", async () => {
    await workout.add({ app: "runs", kind: "run", start: 1, end: 2, seconds: 1, movingSeconds: 1 });
    assert.ok((await workout.count({})) > 0);
    fitness.closeAppPage();
    await opened().settle();
    const row = [...document.querySelectorAll("carlos-settings-fitness lc-setting-row")].find((entry) => entry.getAttribute("label") === "Delete the fitness record");
    assert.ok(row !== undefined);
    row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await until(() => fitness.deleteOpen.value === true);
    await opened().settle();
    const confirm = document.querySelector(".fitness-delete-confirm");
    assert.ok(confirm instanceof HTMLElement);
    confirm.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await until(() => fitness.deleteOpen.value === false);
    assert.equal(await workout.count({}), 0);
  });
});
