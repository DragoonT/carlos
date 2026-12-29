import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
import lock from "../src/controllers/lock.js";
import navigation, { LAYER } from "../src/controllers/navigation.js";
import search from "../src/controllers/search.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";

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

/** Opens Search and taps the app's cell. @param {string} name */
const tapInSearch = async (name) => {
  search.open();
  search.query.value = name;
  /** @returns {HTMLButtonElement | undefined} */
  const cell = () => /** @type {HTMLButtonElement[]} */ ([...document.querySelectorAll("carlos-search .search-cell")]).find((one) => one.textContent?.trim() === name);
  await until(() => cell() !== undefined, name + " in Search");
  cell()?.click();
};

describe("an app opened from Search, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
    lock.unlock();
    await until(() => apps.list.value.some((entry) => entry.installed !== undefined), "the demo's installed apps");
  });

  after(async () => {
    await page?.stop();
  });

  for (const kind of ["installed", "built in"]) {
    it("closes Search and takes its Back layer down, for an app " + kind, async () => {
      const entry = apps.list.value.find((one) => (kind === "installed" ? one.installed !== undefined && one.installed.kind === "light" : one.app === "settings"));
      assert.ok(entry !== undefined, "the demo has one");
      await tapInSearch(entry.name);
      await until(() => windows.front.value !== null, entry.name + " in front");
      assert.equal(search.shown.value, false, "Search is closed");
      assert.equal(navigation.ordered().some((layer) => layer.priority === LAYER.search), false, "Back goes to the app, not to Search");
      navigation.home();
      await until(() => windows.front.value === null, "Start in front");
    });
  }
});
