import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import apps from "../src/controllers/apps.js";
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

/** @returns {Record<string, unknown> | null} */
const saved = () => /** @type {Record<string, unknown> | null} */ (/** @type {unknown} */ (preferences.saved.value));

/**
 * @param {string} label
 * @returns {Promise<HTMLInputElement>}
 */
const switchOf = async (label) => {
  const row = await opened().find('carlos-settings-videos lc-setting-row[label="' + label + '"]');
  const input = row.querySelector("input.switch-native");
  if (!(input instanceof HTMLInputElement)) throw new Error("no switch named " + label);
  return input;
};

describe("Settings' Videos on the demo backend", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("videos");
    await opened().find("carlos-settings-videos");
  });

  after(async () => {
    await page?.stop();
  });

  it("lists Convert while charging on when the row has no such choice", async () => {
    await opened().shows("Convert while charging");
    assert.equal((await switchOf("Convert while charging")).checked, true);
  });

  it("writes the switch to the setting row", async () => {
    (await switchOf("Convert while charging")).click();
    await until(() => saved()?.convertAhead === false);
    await opened().settle();
    assert.equal((await switchOf("Convert while charging")).checked, false);
  });

  it("offers the player choice and writes videoPlayer", async () => {
    const segment = await opened().find('carlos-settings-videos lc-segmented[label="Player"]');
    assert.match(segment.textContent ?? "", /carlOS \(in the app\)/);
    assert.match(segment.textContent ?? "", /Native \(experimental\)/);
    await opened().shows("plays the original without a copy and opens fullscreen on its own");
    segment.dispatchEvent(new CustomEvent("change", { detail: { value: "native" }, bubbles: true }));
    await until(() => saved()?.videoPlayer === "native");
    await opened().settle();
  });

  it("opens Settings at a page whose route it is given, and at the usual page otherwise", async () => {
    assert.equal(apps.open("settings", "/videos"), true);
    await until(() => settings.page.value === "videos");
    await opened().find("carlos-settings-videos");

    assert.equal(apps.open("settings", "/privacy"), true);
    await until(() => settings.page.value === "privacy");
    await opened().find("carlos-settings-privacy");

    windows.close("settings");
    await opened().settle();
    assert.equal(apps.open("settings", "/not-a-page"), true);
    await until(() => windows.list.value.some((win) => win.id === "settings"));
    await until(() => settings.page.value === "about");
  });
});
