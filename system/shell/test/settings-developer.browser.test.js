import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import preferences from "../src/controllers/preferences.js";
import settings from "../src/controllers/settings.js";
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

/** @param {string} label @param {ParentNode} [host] @returns {HTMLElement} */
const findRow = (label, host = document) => {
  const found = [...host.querySelectorAll("lc-setting-row")].find((entry) => entry.getAttribute("label") === label);
  if (!(found instanceof HTMLElement)) throw new Error("no row named " + label);
  return found;
};

/** @param {Element} row @returns {HTMLInputElement} */
const switchIn = (row) => {
  const input = row.querySelector("input.switch-native");
  if (!(input instanceof HTMLInputElement)) throw new Error("no switch in the row");
  return input;
};

const openAbout = async () => {
  windows.open("settings");
  await opened().find("carlos-app-settings");
  settings.setPage("about");
  await until(() => settings.page.value === "about");
  await opened().settle();
  await until(() => document.querySelector("carlos-settings-about") !== null);
};

describe("Settings' Developer options, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    await preferences.save({ developerMode: false });
  });

  after(async () => {
    await preferences.save({ developerMode: false });
    await page?.stop();
  });

  it("shows the Developer row only once developer mode is on, then keeps the choice in settings", async () => {
    await openAbout();
    const navBefore = [...document.querySelectorAll("carlos-app-settings .settings-nav")].map((entry) => entry.textContent ?? "");
    assert.equal(navBefore.some((text) => text.includes("Developer")), false, "Developer is not in Settings before it is on");

    findRow("Developer options", document.querySelector("carlos-settings-about") ?? document).click();
    await opened().settle();
    await opened().find("carlos-settings-about lc-setting-row[label=\"Turn on developer options?\"]");
    const turnOn = [...document.querySelectorAll("carlos-settings-about lc-button")].find((entry) => entry.textContent?.trim() === "Turn on");
    assert.ok(turnOn instanceof HTMLElement, "the confirmation offers Turn on");
    turnOn.click();

    await until(() => settings.page.value === "developer");
    await until(() => preferences.saved.value?.developerMode === true);
    await opened().settle();
    const dev = await opened().find("carlos-settings-developer");
    assert.equal(dev.textContent?.includes("settings.developer."), false, "the Developer page has no raw translation keys");
    assert.match(dev.textContent ?? "", /Put apps to sleep at once/);
    assert.match(dev.textContent ?? "", /Every app's window sleeps as soon as you leave it/);

    windows.open("settings");
    await opened().settle();
    const navAfter = [...document.querySelectorAll("carlos-app-settings .settings-nav")].map((entry) => entry.textContent ?? "");
    assert.equal(navAfter.some((text) => text.includes("Developer")), true, "Developer is on Settings' first view once on");
    const rowAfter = [...document.querySelectorAll("carlos-app-settings .settings-list-row")].map((entry) => entry.getAttribute("label") ?? entry.textContent ?? "");
    assert.equal(rowAfter.some((text) => text.includes("Developer")), document.querySelector("carlos-app-settings .settings-list-row") !== null);
  });

  it("turns developer mode off from the Developer page's switch and hides the row again", async () => {
    const dev = await opened().find("carlos-settings-developer");
    const modeRow = findRow("Developer options", dev);
    assert.equal(switchIn(modeRow).checked, true);
    switchIn(modeRow).click();
    await until(() => preferences.saved.value?.developerMode === false);
    await opened().settle();
    const nav = [...document.querySelectorAll("carlos-app-settings .settings-nav")].map((entry) => entry.textContent ?? "");
    assert.equal(nav.some((text) => text.includes("Developer")), false, "Developer leaves Settings once off");
  });
});
