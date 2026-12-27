import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import device from "../src/controllers/device.js";
import lock from "../src/controllers/lock.js";
import power from "../src/controllers/power.js";
import preferences from "../src/controllers/preferences.js";
import system from "../src/controllers/system.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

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

/** @param {"yes" | "no" | "unknown"} charging */
const battery = (charging) => {
  device.readings.battery.value = { value: { present: true, level: 80, charging }, error: "" };
};

describe("Stay awake while charging", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 390;
  });

  after(async () => {
    await preferences.save({ stayAwake: false });
    await page?.stop();
    page = null;
  });

  it("keeps the screen's idle timer off while the switch is on and the battery charges", async () => {
    power._settings({ screenOffSeconds: 60 });
    await preferences.save({ stayAwake: false });
    await until(() => !power.stayAwake.value);
    battery("yes");
    power.rearm();
    assert.notEqual(power._idle, null, "off: the idle timer runs");

    await power.setStayAwake(true);
    await until(() => power.awake.value);
    power.rearm();
    assert.equal(power._idle, null, "on and charging: no idle timer");

    battery("no");
    await until(() => !power.awake.value);
    power.rearm();
    assert.notEqual(power._idle, null, "on, unplugged: the idle timer runs again");
  });

  it("leaves the screen on when the backend cannot turn it off, as in a tab", async () => {
    power._off();
    await until(() => power.screenOn.value && power._screenOn);
    await until(() => power.dim.value === "");
    assert.equal(power.screenOn.value, true, "the demo's setScreen answers false, so the screen comes back");
  });

  it("drops the black as soon as the screen is off, so nothing lifts when it comes back", async () => {
    power._fadeOut();
    assert.equal(power.dim.value, "in");
    power._screen(false);
    assert.equal(power.dim.value, "", "gone while the panel is off");
    power._screen(true);
    assert.equal(power.dim.value, "", "and nothing to fade when it is on");
    lock.unlock();
  });

  it("starts the demo with the screen never going off by itself", async () => {
    await power.load();
    power.rearm();
    assert.equal(power._idle, null, "no idle timer: a visitor in a tab has no power key to wake it");
  });
});

describe("The screen's timeout by power source", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast" }, stores: demoStores() });
    system.width.value = 1024;
  });

  after(async () => {
    await page?.stop();
    page = null;
  });

  it("never turns off plugged in or without a battery, waits ten minutes on battery, and takes the person's choice", async () => {
    power._settings({ screenOffSeconds: 60, screenOffAuto: true });
    battery("no");
    power.rearm();
    assert.notEqual(power._idle, null, "on battery the idle timer runs");

    battery("yes");
    power.rearm();
    assert.equal(power._idle, null, "plugged in, the screen stays on");

    device.readings.battery.value = { value: { present: false, level: 0, charging: "unknown" }, error: "" };
    power.rearm();
    assert.equal(power._idle, null, "a machine with no battery never turns off by itself");

    battery("no");
    power._settings({ screenOffSeconds: 120, screenOffAuto: false });
    power.rearm();
    assert.notEqual(power._idle, null, "a timeout the person chose stands on battery");
  });
});
