import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import bluetooth from "../src/controllers/bluetooth.js";
import lock from "../src/controllers/lock.js";
import quick from "../src/controllers/quick.js";
import settings from "../src/controllers/settings.js";
import windows from "../src/controllers/windows.js";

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
const until = async (check, timeout = 5000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("Bluetooth when it is unavailable", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
    await until(() => bluetooth.state.value !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("shows the page and tile with the reason and a usable switch when Bluetooth is off", async () => {
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("bluetooth");
    await until(() => settings.page.value === "bluetooth");
    await opened().settle();
    bluetooth.state.value = {
      available: false,
      present: true,
      powered: false,
      name: "",
      scanning: false,
      devices: [],
      reason: "Bluetooth is blocked",
    };
    await opened().settle();
    await opened().shows("Bluetooth is off");
    await opened().shows("Bluetooth is blocked");
    assert.equal(quick.bluetooth.value.present, true);
    assert.equal(quick.bluetooth.value.on, false);
    const input = document.querySelector("carlos-settings-bluetooth lc-switch input");
    assert.ok(input instanceof HTMLInputElement);
    assert.equal(input.disabled, false);
    input.click();
    await until(() => bluetooth.state.value?.powered === true);
    await opened().settle();
  });

  it("hides the page and tile only when the machine has no Bluetooth at all", async () => {
    bluetooth.state.value = {
      available: false,
      present: false,
      powered: false,
      name: "",
      scanning: false,
      devices: [],
      reason: "The Bluetooth service is not running",
    };
    settings.setPage("bluetooth");
    await opened().settle();
    assert.equal(quick.bluetooth.value.present, false);
    const nav = [...document.querySelectorAll("carlos-app-settings .settings-nav")].map((entry) => (entry.textContent || "").trim());
    assert.equal(nav.includes("Bluetooth"), false);
    const rows = [...document.querySelectorAll("carlos-app-settings .settings-list-row")].map((row) => row.getAttribute("label"));
    assert.equal(rows.includes("Bluetooth"), false);
  });
});
