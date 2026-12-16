import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import browser from "../src/controllers/browser.js";
import device from "../src/controllers/device.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";
import { act } from "../src/lib/actions.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

const opened = () => {
  if (page === null) throw new Error("the page is not open");
  return page;
};

/**
 * @param {() => boolean} done
 * @returns {Promise<void>}
 */
const until = async (done) => {
  const end = Date.now() + 3000;
  while (!done()) {
    if (Date.now() >= end) throw new Error("the page did not get there in time");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const blockingOn = () => device.now("privacy")?.blocking !== false;

describe("the Browser's issues from the field, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    windows.open("browser");
    await until(() => document.querySelector("carlos-app-browser") !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("stops blocking as soon as the Privacy switch is off, in the same session (trycarlos/carlos#14)", async () => {
    await until(() => device.now("privacy") !== null);
    if (!blockingOn()) await act("device.setBlocking", { on: true });
    await until(() => blockingOn() && Reflect.get(browser, "_blocking") === true);
    Reflect.set(browser, "_blockedHosts", new Set(["doubleclick.net"]));
    assert.equal(browser.isBlocked("ad.doubleclick.net"), true);

    await act("device.setBlocking", { on: false });
    await until(() => !blockingOn());
    await until(() => Reflect.get(browser, "_blocking") === false);
    assert.equal(browser.isBlocked("ad.doubleclick.net"), false, "an open session honours the switch");

    await act("device.setBlocking", { on: true });
    await until(() => Reflect.get(browser, "_blocking") === true);
  });

  it("closes the site permissions sheet with its Close button and with Back, keeping the page (trycarlos/carlos#13)", async () => {
    system.width.value = 390;
    browser.createTab("https://kept.example/");
    await opened().settle();
    await until(() => browser.activeTab()?.url.startsWith("https://kept.example") === true);
    const tab = browser.activeTab()?.id;

    browser.openSitePermissions();
    await opened().settle();
    const close = await opened().find("carlos-browser-site-permissions [part~=carlos-sheet-close]");
    assert.ok(close instanceof HTMLElement, "the sheet has a Close button");
    /** @type {HTMLElement} */ (close).click();
    await until(() => !browser.sitePermissionsOpen.value);

    browser.openSitePermissions();
    await opened().settle();
    assert.equal(browser.back(), true);
    assert.equal(browser.sitePermissionsOpen.value, false, "Back closes the sheet first");
    assert.equal(browser.activeTab()?.id, tab, "and the page stays");
  });
});
