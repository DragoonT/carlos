import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";
import tab from "../src/models/tab.js";

/** @import { BrowserTab } from "../src/controllers/browser.js" */

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean | Promise<boolean>} done
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (done, timeout = 4000) => {
  const end = Date.now() + timeout;
  while (!(await done())) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

/**
 * A loaded tab of the test's own.
 * @param {string} url
 * @returns {Promise<BrowserTab>}
 */
const loadedTab = async (url) => {
  const created = browser.createTab(url);
  browser.loaded(created.id, created.url);
  await opened().settle();
  await until(() => browser.activeTab()?.loading === false);
  const fresh = browser.get(created.id);
  if (fresh === null) throw new Error("the tab went away");
  return fresh;
};

/**
 * @param {BrowserTab} target
 * @param {string} url
 * @param {string} text
 */
const report = (target, url, text) => browser.frameMessage(target.id, target.token + JSON.stringify({ hold: url, text }));

/**
 * @param {string} type
 * @returns {Promise<void>}
 */
const clickRow = async (type) => {
  const row = /** @type {HTMLElement} */ (await opened().find("carlos-browser-link .link-" + type + " [part~=lc-list-row-row]"));
  row.click();
  await opened().settle();
};

/** @param {string[]} ids */
const closeTabs = async (ids) => {
  for (const id of ids) if (browser.get(id) !== null) browser.closeTab(id);
  browser.closeHeldLink();
  browser.closeShare();
  await opened().settle();
};

describe("the Browser's link sheet, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    system.setModeChoice("phone");
    system.width.value = 390;
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("opens from a held link report with the link's title and address, and Back closes it", async () => {
    const source = await loadedTab("https://source.example/");
    report(source, "https://link.example/story", "The story");
    await opened().settle();
    assert.deepEqual(browser.heldLink.value, { url: "https://link.example/story", title: "The story", tabId: source.id });
    await opened().find("carlos-browser-link .more-sheet");
    await opened().shows("The story");
    await opened().shows("link.example/story");
    assert.equal(document.querySelector('carlos-browser-link [part~=carlos-sheet-caption]')?.textContent, "link.example/story");

    assert.equal(browser.back(), true);
    assert.equal(browser.heldLink.value, null);
    await opened().settle();
    await closeTabs([source.id]);
  });

  it("opens in a new tab next to the tab it came from and shows it", async () => {
    const source = await loadedTab("https://source.example/");
    const afterTab = await loadedTab("https://after.example/");
    browser.activate(source.id);
    await opened().settle();
    const at = browser.tabs.value.findIndex((entry) => entry.id === source.id);

    report(source, "https://link.example/story", "The story");
    await opened().settle();
    await clickRow("new-tab");

    const openedTab = browser.activeTab();
    assert.ok(openedTab !== null);
    assert.equal(openedTab.url, "https://link.example/story");
    assert.equal(openedTab.opener, source.id);
    assert.equal(browser.tabs.value.findIndex((entry) => entry.id === openedTab.id), at + 1);
    assert.equal(browser.heldLink.value, null);
    assert.equal(document.querySelector("carlos-browser-link carlos-sheet[open]"), null);
    await closeTabs([openedTab.id, afterTab.id, source.id]);
  });

  it("opens behind the page and keeps the page in front with the right active tab saved", async () => {
    const source = await loadedTab("https://behind.example/");
    const at = browser.tabs.value.findIndex((entry) => entry.id === source.id);
    report(source, "https://link.example/behind", "Behind");
    await opened().settle();
    await clickRow("background");

    assert.equal(browser.activeId.value, source.id);
    const openedTab = browser.tabs.value.find((entry) => entry.url === "https://link.example/behind");
    assert.ok(openedTab !== undefined);
    assert.equal(openedTab.opener, source.id);
    assert.equal(browser.tabs.value.findIndex((entry) => entry.id === openedTab.id), at + 1);
    await opened().settle();
    await until(async () => {
      const rows = await tab.getAll({});
      const active = rows.filter((row) => row.active === true);
      return active.length === 1 && active[0]?.url === "https://behind.example/";
    });
    await closeTabs([openedTab.id, source.id]);
  });

  it("opens in a private tab, and from a private tab every new tab stays private with fewer rows", async () => {
    const source = await loadedTab("https://source.example/");
    report(source, "https://link.example/private", "A private link");
    await opened().settle();
    await clickRow("private");
    const privateTab = browser.activeTab();
    assert.ok(privateTab !== null);
    assert.equal(privateTab.private, true);
    assert.match(privateTab.partition, /^private-/);
    assert.equal(privateTab.url, "https://link.example/private");
    assert.equal(privateTab.opener, source.id);

    report(privateTab, "https://link.example/second", "Second link");
    await opened().settle();
    await opened().shows("Open in new private tab");
    assert.equal(document.querySelector("carlos-browser-link .link-private"), null);
    assert.equal(document.querySelector("carlos-browser-link .link-read-later"), null);
    await clickRow("new-tab");
    const newTab = browser.activeTab();
    assert.ok(newTab !== null);
    assert.equal(newTab.private, true);
    assert.equal(newTab.partition, privateTab.partition);
    assert.equal(newTab.url, "https://link.example/second");

    report(newTab, "https://link.example/third", "Third link");
    await opened().settle();
    await clickRow("background");
    assert.equal(browser.activeId.value, newTab.id);
    const behind = browser.tabs.value.find((entry) => entry.url === "https://link.example/third");
    assert.ok(behind !== undefined);
    assert.equal(behind.private, true);
    assert.equal(behind.partition, privateTab.partition);
    await closeTabs([behind.id, newTab.id, privateTab.id, source.id]);
  });

  it("shares the link without Save as PDF and Back clears the shared link", async () => {
    const source = await loadedTab("https://source.example/");
    report(source, "https://link.example/share", "Share this");
    await opened().settle();
    await clickRow("share");
    assert.equal(browser.heldLink.value, null);
    assert.equal(browser.shareOpen.value, true);
    assert.deepEqual(browser.sharing.value, { url: "https://link.example/share", title: "Share this" });
    await opened().find("carlos-browser-share .share-sheet");
    await opened().shows("Share this");
    await opened().shows("Copy link");
    assert.equal(document.querySelector('carlos-browser-share [data-command="pdf"]'), null);

    assert.equal(browser.back(), true);
    assert.equal(browser.shareOpen.value, false);
    assert.equal(browser.sharing.value, null);
    await opened().settle();
    await closeTabs([source.id]);
  });

  it("returns to the opener when Back in the new tab has no history", async () => {
    const source = await loadedTab("https://source.example/");
    report(source, "https://link.example/opened", "Opened");
    await opened().settle();
    await clickRow("new-tab");
    const openedTab = browser.activeTab();
    assert.ok(openedTab !== null);
    assert.equal(openedTab.opener, source.id);

    assert.equal(browser.back(), true);
    await until(() => browser.get(openedTab.id) === null && browser.activeId.value === source.id);
    assert.equal(browser.heldLink.value, null);
    await closeTabs([source.id]);
  });

  it("ignores a wrong token, a javascript: address, a line from another tab and a desktop report", async () => {
    const source = await loadedTab("https://source.example/");
    const other = await loadedTab("https://other.example/");
    browser.activate(source.id);
    await opened().settle();

    browser.frameMessage(source.id, "wrong-token" + JSON.stringify({ hold: "https://bad.example/", text: "Bad" }));
    browser.frameMessage(source.id, other.token + JSON.stringify({ hold: "https://bad.example/", text: "Bad" }));
    report(source, "javascript:alert(1)", "Bad");
    report(other, "https://bad.example/other", "Bad");
    await opened().settle();
    assert.equal(browser.heldLink.value, null);

    system.setModeChoice("desktop");
    system.width.value = 1440;
    await opened().settle();
    report(source, "https://bad.example/desktop", "Bad");
    await opened().settle();
    assert.equal(browser.heldLink.value, null);
    system.setModeChoice("phone");
    system.width.value = 390;
    await opened().settle();
    await closeTabs([other.id, source.id]);
  });
});
