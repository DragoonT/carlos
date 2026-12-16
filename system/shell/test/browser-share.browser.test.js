import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import windows from "../src/controllers/windows.js";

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

describe("the Browser's Share sheet, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("opens from More, shows Share and Copy link, and QR expands to an svg", async () => {
    const origin = "https://share.example";
    const tab = browser.createTab(origin + "/");
    browser.setMeta(tab.id, "The trams of Santa Teresa", "");
    await opened().settle();
    await until(() => browser.activeTab()?.url.startsWith(origin) === true);

    browser.moreOpen.value = true;
    await opened().settle();
    const row = /** @type {HTMLElement} */ (await opened().find("carlos-browser-more .more-share [part~=lc-list-row-row]"));
    row.click();
    await opened().settle();

    await opened().find("carlos-browser-share .share-sheet");
    await opened().shows("Share");
    await opened().shows("Copy link");
    await opened().shows("The trams of Santa Teresa");
    assert.equal(browser.moreOpen.value, false);
    assert.equal(browser.shareOpen.value, true);

    const qr = /** @type {HTMLElement} */ (await opened().find('carlos-browser-share [data-command="qr"]'));
    qr.click();
    await until(() => document.querySelector("carlos-browser-share .share-qr svg") !== null);
    const svg = document.querySelector("carlos-browser-share .share-qr svg");
    assert.ok(svg instanceof SVGElement);
  });
});
