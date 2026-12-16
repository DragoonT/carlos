import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import tools from "../src/controllers/tools.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";
import { frameKey } from "../src/lib/tools-front.js";

/** @import { WebMcpTool } from "../../backend/contract.ts" */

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

describe("private tabs, on the demo backend", () => {
  before(async () => {
    (/** @type {{ HTMLControlledFrameElement?: unknown }} */ (globalThis)).HTMLControlledFrameElement = function HTMLControlledFrameElement() {};
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    system.setModeChoice("phone");
    system.width.value = 390;
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    delete (/** @type {{ HTMLControlledFrameElement?: unknown }} */ (globalThis)).HTMLControlledFrameElement;
    await page?.stop();
  });

  it("opens in an in-memory partition, is listed only under private, and has no tools in front for Carlos", async () => {
    const normal = browser.tabs.value[0];
    const tab = browser.newPrivateTab();
    assert.equal(tab.private, true);
    browser.navigateTo(tab.id, "https://secret.example/");
    await opened().settle();
    await until(() => document.querySelector('carlos-browser-frame [data-tab="' + tab.id + '"]') !== null);
    browser.setZoomFor(tab.id, tab.zoom);
    await opened().settle();
    await until(() => tools._tags.peek().get(frameKey("tab", tab.id)) !== undefined);

    const frame = document.querySelector('carlos-browser-frame [data-tab="' + tab.id + '"]');
    const partition = frame?.getAttribute("partition") ?? "";
    assert.notEqual(partition, "persist:web");
    assert.match(partition, /^private-/);
    assert.equal(normal?.partition ?? "", "persist:web");

    browser.showTabs.value = true;
    browser.setTabsView("private");
    await opened().settle();
    const tabsPage = await opened().find("carlos-browser-tabs-page .tabs-page");
    assert.equal(tabsPage.classList.contains("private"), true);
    assert.ok(tabsPage.textContent?.includes("Nothing from these tabs is kept."));
    assert.ok(tabsPage.textContent?.includes("New private tab"));
    const privateCards = tabsPage.querySelector(".private-cards");
    const normalCards = tabsPage.querySelector(".tabs-cards");
    assert.ok(privateCards?.textContent?.includes("secret.example"));
    assert.equal(normalCards?.textContent?.includes("secret.example"), false);

    const tag = tools._tags.peek().get(frameKey("tab", tab.id)) ?? "";
    assert.ok(tag.length > 0);
    assert.equal(tools.privateTags().has(tag), true);
    /** @type {WebMcpTool} */
    const tool = {
      frame: "s1/f1",
      tag,
      owner: { kind: "site", id: "", origin: "https://secret.example" },
      name: "secret_tool",
      title: "Secret tool",
      description: "A private tab's tool",
      inputSchema: { type: "object" },
      outputSchema: null,
      annotations: { readOnly: true, consequential: false, untrustedContent: false },
    };
    tools.all.value = [tool];
    browser.activate(tab.id);
    windows.open("browser");
    await opened().settle();
    assert.deepEqual(tools.front.value, []);
    assert.equal(tools.frontOwner.value, null);
    browser.closeTab(tab.id);
    await opened().settle();
  });
});
