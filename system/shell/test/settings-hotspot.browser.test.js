import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import hotspot from "../src/controllers/hotspot.js";
import lock from "../src/controllers/lock.js";
import quick from "../src/controllers/quick.js";
import settings from "../src/controllers/settings.js";
import system from "../src/controllers/system.js";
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

/** @param {Element} element */
const click = (element) => element.dispatchEvent(new MouseEvent("click", { bubbles: true }));

/** @param {string} label */
const settingRow = (label) =>
  [...document.querySelectorAll("carlos-settings-hotspot lc-setting-row")].find((row) => row.getAttribute("label") === label);

/** @param {Element | null | undefined} root @param {string} text */
const button = (root, text) => {
  const found = [...(root?.querySelectorAll("lc-button, button") ?? [])]
    .find((entry) => (entry.textContent || "").trim() === text);
  assert.ok(found instanceof HTMLElement, "the button " + text + " is there");
  return found;
};

/** @param {string} value */
const typePassword = async (value) => {
  const host = document.querySelector("carlos-settings-hotspot lc-input.hotspot-password");
  assert.ok(host !== null, "the password field is there");
  const input = host.querySelector("input");
  assert.ok(input instanceof HTMLInputElement, "the password input is there");
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  await opened().settle();
};

describe("Settings › Hotspot, on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    lock.unlock();
    windows.open("settings");
    await until(() => document.querySelector("carlos-app-settings") !== null);
    settings.setPage("hotspot");
    await until(() => settings.page.value === "hotspot");
    await until(() => document.querySelector("carlos-settings-hotspot") !== null && hotspot.state.value !== null);
    await opened().settle();
  });

  after(async () => {
    quick.close();
    await page?.stop();
  });

  it("shows the note while it is off, with the name and password set in place", async () => {
    assert.equal(hotspot.state.value?.on, false);
    await opened().shows("Shares this phone's mobile data");
    await opened().shows("leaves Home-5G");
    assert.notEqual(document.querySelector("carlos-settings-hotspot lc-input.hotspot-name"), null);
    assert.notEqual(settingRow("Password"), undefined);
  });

  it("lists the two joined devices when the switch turns it on", async () => {
    const input = document.querySelector("carlos-settings-hotspot lc-switch input");
    assert.ok(input instanceof HTMLElement);
    input.click();
    await until(() => hotspot.state.value?.on === true);
    await opened().settle();
    await opened().shows("Ana's iPhone");
    await opened().shows("ThinkPad-X1");
    assert.equal(hotspot.state.value?.clients.length, 2);
    assert.match(document.querySelector("carlos-settings-hotspot .hotspot-client")?.getAttribute("hint") ?? "", /214 MB/);
  });

  it("shows the Wi-Fi code in Share and closes it with Done", async () => {
    const share = settingRow("Share the hotspot");
    assert.ok(share !== undefined, "Share the hotspot is on the page");
    click(share);
    await until(() => hotspot.sheet.value?.kind === "share" && document.querySelector("carlos-settings-hotspot qr-code") !== null);
    await opened().settle();
    const code = document.querySelector("carlos-settings-hotspot qr-code");
    assert.ok(code instanceof HTMLElement);
    const value = code.getAttribute("value") || "";
    assert.ok(value.startsWith("WIFI:T:WPA;S:Alan's carlOS;P:"), "the code carries the network and password");
    click(button(document.querySelector("carlos-settings-hotspot carlos-sheet"), "Done"));
    await until(() => hotspot.sheet.value === null);
  });

  it("refuses a 5-character password in Change and saves a good one", async () => {
    click(button(document.querySelector("carlos-settings-hotspot"), "Change"));
    await until(() => hotspot.sheet.value?.kind === "change" && document.querySelector("carlos-settings-hotspot lc-input.hotspot-password") !== null);
    await opened().settle();
    await typePassword("12345");
    click(button(document.querySelector("carlos-settings-hotspot carlos-sheet"), "Save"));
    await until(() => (hotspot.sheet.value?.error ?? "").length > 0);
    assert.equal(hotspot.sheet.value?.kind, "change", "the sheet stays open on a refused password");
    assert.match(hotspot.sheet.value?.error ?? "", /8 to 63 characters/);

    await typePassword("lantern-river-42");
    click(button(document.querySelector("carlos-settings-hotspot carlos-sheet"), "Save"));
    await until(() => hotspot.sheet.value === null);
    await opened().settle();

    const shareRow = settingRow("Share the hotspot");
    assert.ok(shareRow !== undefined);
    click(shareRow);
    await until(() => hotspot.sheet.value?.kind === "share" && document.querySelector("carlos-settings-hotspot qr-code") !== null);
    await opened().settle();
    const code = document.querySelector("carlos-settings-hotspot qr-code");
    assert.ok(code instanceof HTMLElement);
    assert.match(code.getAttribute("value") || "", /P:lantern-river-42;;$/);
    click(button(document.querySelector("carlos-settings-hotspot carlos-sheet"), "Done"));
    await until(() => hotspot.sheet.value === null);
  });

  it("toggles the hotspot from its Quick settings tile", async () => {
    system.width.value = 390;
    await opened().settle();
    quick.open();
    await opened().settle();
    const tile = document.querySelector('carlos-quick carlos-quick-toggle[icon="os-hotspot"]');
    assert.ok(tile instanceof HTMLElement, "the Hotspot tile is there");
    assert.match(tile.textContent ?? "", /2 devices/);
    const wifiTile = document.querySelector('carlos-quick carlos-quick-toggle[icon="os-wifi"]');
    assert.match(wifiTile?.textContent ?? "", /Off while sharing/);
    const buttonEl = tile.querySelector("button");
    assert.ok(buttonEl instanceof HTMLElement);
    buttonEl.click();
    await until(() => hotspot.state.value?.on === false);
    await opened().settle();
    buttonEl.click();
    await until(() => hotspot.state.value?.on === true);
  });
});
