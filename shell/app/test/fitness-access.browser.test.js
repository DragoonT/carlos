import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import fitness from "../src/controllers/fitness.js";
import lock from "../src/controllers/lock.js";
import permissions from "../src/controllers/permissions.js";
import windows from "../src/controllers/windows.js";
import { act } from "../src/lib/actions.js";
import { windowId } from "../src/lib/installed.js";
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

/**
 * @param {string} id
 * @param {string[]} uses
 */
const installAndOpen = async (id, uses) => {
  await act("apps.install", {
    app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ ({ ...base, id, name: id, uses })),
    choice: { granted: [], refused: [], start: false, notifications: false },
  });
  await until(() => apps.byId(id) !== null);
  windows.open(windowId(id), { name: id, width: 400, height: 800 });
  windows.focus(windowId(id));
};

describe("the fitness access sheet, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
  });

  after(async () => {
    await page?.stop();
  });

  it("asks for the kinds, adds heart rate, and keeps the narrowed grant", async () => {
    await installAndOpen("runs", ["fitness:read"]);
    const asked = permissions.request({ app: "runs", permission: "fitness:read" });
    await opened().find("carlos-fitness-access");
    await opened().shows("runs wants to read your workouts");
    await until(() => fitness.access.value !== null);
    assert.deepEqual(fitness.access.value?.kinds, { workouts: true, heart: false, counts: false, steps: false });

    const heart = document.querySelector('carlos-fitness-access lc-switch[data-kind="heart"] input');
    assert.ok(heart instanceof HTMLInputElement);
    heart.click();

    const allow = document.querySelector(".fitness-access-allow");
    assert.ok(allow instanceof HTMLElement);
    allow.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    assert.equal(await asked, true);
    await until(() => apps.byId("runs")?.granted.includes("fitness:read") === true);
    const record = apps.byId("runs");
    assert.ok(record !== null);
    assert.deepEqual(scopeOf(record, "fitness:read").kinds, ["workout", "route", "pulse"]);
  });

  it("refuses a write sheet without recording a grant", async () => {
    await installAndOpen("gym", ["fitness:write"]);
    const asked = permissions.request({ app: "gym", permission: "fitness:write" });
    await opened().find("carlos-fitness-access");
    await opened().shows("gym wants to add to your fitness record");
    document.querySelector(".fitness-access-refuse")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    assert.equal(await asked, false);
    await until(() => apps.byId("gym")?.refused.includes("fitness:write") === true);
    assert.equal(apps.byId("gym")?.granted.includes("fitness:write"), false);
  });
});
