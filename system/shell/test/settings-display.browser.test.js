import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import device from "../src/controllers/device.js";
import settings from "../src/controllers/settings.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";

/** @import { ScreenSettings } from "../../backend/contract.ts" */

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

/** @returns {Promise<HTMLElement>} */
const sleepRow = async () => {
  const host = await opened().find("carlos-settings-display");
  const row = [...host.querySelectorAll("lc-setting-row")].find((entry) => entry.getAttribute("label") === "Sleep after the screen turns off");
  if (!(row instanceof HTMLElement)) throw new Error("no sleep after row");
  return row;
};

/** @param {string} name @returns {Promise<HTMLButtonElement>} */
const sleepOption = async (name) => {
  const row = await sleepRow();
  const group = row.querySelector('[role="radiogroup"][aria-label="Sleep after the screen turns off"]');
  const radio = [...(group?.querySelectorAll('[role="radio"]') ?? [])].find((entry) => entry.textContent?.trim() === name);
  if (!(radio instanceof HTMLButtonElement)) throw new Error("no sleep option " + name);
  return radio;
};

describe("Settings' Display page sleep after choice", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
    windows.open("settings");
    await opened().find("carlos-app-settings");
    settings.setPage("display");
    await opened().find("carlos-settings-display");
    await until(() => settings.screen.value !== null && device.now("battery") !== null);
  });

  after(async () => {
    device.readings.battery.value = { value: { present: true, level: 82, charging: "no" }, error: "" };
    await page?.stop();
    page = null;
  });

  it("shows the choices with 30 seconds chosen by default", async () => {
    await opened().shows("Sleep after the screen turns off");
    await opened().shows("Sleep saves the battery. A call, a message or the power key wakes the device.");
    assert.equal(settings.screen.value?.sleepAfterSeconds, 30);
    assert.equal((await sleepOption("30 seconds")).getAttribute("aria-checked"), "true");
    for (const label of ["1 minute", "5 minutes", "15 minutes", "Never"]) assert.ok(await sleepOption(label));
  });

  it("saves a chosen time through the backend", async () => {
    (await sleepOption("5 minutes")).click();
    await until(() => settings.screen.value?.sleepAfterSeconds === 300);
    assert.equal((await sleepOption("5 minutes")).getAttribute("aria-checked"), "true");
    (await sleepOption("30 seconds")).click();
    await until(() => settings.screen.value?.sleepAfterSeconds === 30);
  });

  it("disables the choice and shows why when the device cannot sleep", async () => {
    const current = settings.screenInfo.value.value;
    assert.ok(current !== null);
    const base = /** @type {ScreenSettings} */ (current);
    settings.screenInfo.mutate(() => ({ ...base, sleepBlocked: "elogind does not allow suspend (AllowSuspend=no)" }));
    await opened().settle();
    await opened().shows("This device cannot sleep: elogind does not allow suspend (AllowSuspend=no)");
    assert.equal((await sleepOption("5 minutes")).disabled, true);
    (await sleepOption("5 minutes")).click();
    await opened().settle();
    assert.equal(settings.screen.value?.sleepAfterSeconds, 30, "a disabled choice does nothing");
    settings.screenInfo.mutate(() => ({ ...base, sleepBlocked: "" }));
    await opened().settle();
    assert.equal((await sleepOption("5 minutes")).disabled, false);
  });

  it("is hidden on a machine without a battery", async () => {
    device.readings.battery.value = { value: { present: false, level: 0, charging: "unknown" }, error: "" };
    await opened().settle();
    await until(() => [...document.querySelectorAll("carlos-settings-display lc-setting-row")].every((entry) => entry.getAttribute("label") !== "Sleep after the screen turns off"));
    device.readings.battery.value = { value: { present: true, level: 82, charging: "no" }, error: "" };
    await opened().settle();
    await sleepRow();
  });
});
