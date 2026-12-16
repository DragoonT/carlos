import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import permissions from "../src/controllers/permissions.js";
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

describe("the Browser's site information sheet, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("opens from the address lock, shows the host and rows, and chooses Ask before everything", async () => {
    const origin = "https://site.example";
    const host = "site.example";
    browser.createTab(origin + "/");
    await opened().settle();
    await until(() => browser.activeTab()?.url.startsWith(origin) === true);

    const lock = /** @type {HTMLElement} */ (await opened().find('carlos-browser-address button[aria-label="Site information"]'));
    lock.click();
    await opened().settle();

    await opened().find("carlos-browser-site .site-sheet");
    await opened().shows(host);
    await opened().shows("A private connection");
    await opened().shows("Carlos and this site");
    await opened().shows("Permissions");
    await opened().shows("Stored");
    await opened().shows("Install as an app");
    await opened().shows("0 blocked");
    assert.equal(browser.siteOpen.value, true);

    const carlosRow = /** @type {HTMLElement} */ (await opened().find("carlos-browser-site .site-carlos-row [part~=lc-list-row-row]"));
    carlosRow.click();
    await opened().settle();

    const ask = /** @type {HTMLElement} */ (await opened().find('carlos-browser-site [role="radio"][data-choice="ask"]'));
    ask.click();
    await until(() => permissions.carlosChoice(origin) === "ask");
    await opened().settle();
    await opened().shows("Asks before everything");
  });
});
