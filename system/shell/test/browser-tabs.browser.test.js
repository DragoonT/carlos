import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import { Browser } from "../src/controllers/browser.js";
import browser from "../src/controllers/browser.js";
import tab from "../src/models/tab.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;
/** @type {Browser | null} */
let restarted = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean | Promise<boolean>} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 5000) => {
  const end = Date.now() + timeout;
  while (!(await done())) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
};

describe("the Browser's open tabs, kept in the tab model", () => {
  before(async () => {
    (/** @type {{ HTMLControlledFrameElement?: unknown }} */ (globalThis)).HTMLControlledFrameElement = function HTMLControlledFrameElement() {};
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    system.setModeChoice("phone");
    system.width.value = 390;
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
    await until(() => browser.restored.value && browser.tabs.value.length > 0);
  });

  after(async () => {
    await restarted?.dispose();
    delete (/** @type {{ HTMLControlledFrameElement?: unknown }} */ (globalThis)).HTMLControlledFrameElement;
    await page?.stop();
  });

  it("writes the normal tabs, restores their order and active tab in a new controller, and never writes a private tab", async () => {
    const first = browser.activeTab();
    if (first === null) throw new Error("the Browser opened no tab");
    const icon = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
    browser.navigateTo(first.id, "https://one.example/");
    browser.loaded(first.id, "https://one.example/");
    browser.setMeta(first.id, "One Title", icon);
    browser.setZoomFor(first.id, 1.5);
    await opened().settle();

    const second = browser.createTab("https://two.example/");
    browser.loaded(second.id, "https://two.example/");
    browser.setMeta(second.id, "Two Title", "");
    browser.activate(first.id);
    await opened().settle();

    const secret = browser.newPrivateTab();
    browser.navigateTo(secret.id, "https://secret.example/");
    browser.loaded(secret.id, "https://secret.example/");
    browser.setMeta(secret.id, "Secret", "");
    await opened().settle();

    await until(async () => {
      const rows = await tab.getAll({});
      return rows.length === 2 && rows.some((row) => row.title === "One Title") && rows.some((row) => row.title === "Two Title");
    });

    const rows = await tab.getAll({});
    const ordered = [...rows].sort((left, right) => Number(left.order) - Number(right.order));
    assert.deepEqual(ordered.map((row) => row.url), ["https://one.example/", "https://two.example/"]);
    assert.deepEqual(ordered.map((row) => row.active), [true, false]);
    assert.equal(ordered[0]?.pageTitle, "One Title");
    assert.equal(ordered[0]?.iconUrl, icon);
    assert.equal(ordered[0]?.zoom, 1.5);
    assert.deepEqual(ordered[0]?.history, ["https://one.example/"]);
    assert.equal(ordered[0]?.historyAt, 0);
    assert.equal(rows.some((row) => String(row.url).includes("secret.example")), false, "the private tab is never written");
    assert.equal(rows.some((row) => "private" in row), false);

    restarted = new Browser();
    await restarted.start();
    assert.equal(restarted.restored.value, true);
    assert.deepEqual(restarted.tabs.value.map((entry) => entry.url), ["https://one.example/", "https://two.example/"]);
    assert.equal(restarted.activeTab()?.url, "https://one.example/");
    assert.equal(restarted.activeTab()?.title, "One Title");
    assert.equal(restarted.activeTab()?.pageTitle, "One Title");
    assert.equal(restarted.activeTab()?.iconUrl, icon);
    assert.equal(restarted.activeTab()?.zoom, 1.5);
    assert.deepEqual(restarted.activeTab()?.history, ["https://one.example/"]);
    assert.equal(restarted.activeTab()?.historyAt, 0);
    for (const entry of restarted.tabs.value) {
      assert.equal(entry.partition, "persist:web");
      assert.equal(entry.private, undefined);
      assert.notEqual(entry.token, browser.tabs.value.find((old) => old.url === entry.url)?.token);
    }
  });
});
