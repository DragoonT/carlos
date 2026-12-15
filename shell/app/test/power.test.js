import test from "node:test";
import assert from "node:assert/strict";
import { DESKTOP_BATTERY_SECONDS, PHONE_SECONDS, screenOffAutomaticKey, screenOffSecondsNow } from "../src/lib/power.js";

/** @param {boolean} present @param {"yes" | "no" | "unknown"} charging */
const battery = (present, charging) => ({ present, charging });

test("the machine's own timeout is a phone's minute", () => {
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 60, mode: "phone", battery: battery(true, "no") }), PHONE_SECONDS);
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 0, mode: "phone", battery: null }), PHONE_SECONDS);
});

test("a desktop never turns off plugged in, or with no battery, and waits ten minutes on battery", () => {
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 60, mode: "desktop", battery: battery(false, "unknown") }), 0);
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 60, mode: "desktop", battery: battery(true, "yes") }), 0);
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 60, mode: "desktop", battery: battery(true, "unknown") }), 0);
  assert.equal(screenOffSecondsNow({ automatic: true, seconds: 60, mode: "desktop", battery: battery(true, "no") }), DESKTOP_BATTERY_SECONDS);
});

test("a timeout the person chose stands on either machine", () => {
  for (const mode of /** @type {const} */ (["phone", "desktop"])) {
    assert.equal(screenOffSecondsNow({ automatic: false, seconds: 0, mode, battery: battery(true, "no") }), 0);
    assert.equal(screenOffSecondsNow({ automatic: false, seconds: 120, mode, battery: battery(true, "no") }), 120);
  }
});

test("the automatic word follows the mode and the power source", () => {
  assert.equal(screenOffAutomaticKey({ automatic: true, seconds: 60, mode: "phone", battery: battery(true, "no") }), "settings.choices.screenOff.automaticPhone");
  assert.equal(screenOffAutomaticKey({ automatic: true, seconds: 60, mode: "desktop", battery: battery(true, "no") }), "settings.choices.screenOff.automaticBattery");
  assert.equal(screenOffAutomaticKey({ automatic: true, seconds: 60, mode: "desktop", battery: battery(true, "yes") }), "settings.choices.screenOff.automaticPluggedIn");
  assert.equal(screenOffAutomaticKey({ automatic: true, seconds: 60, mode: "desktop", battery: battery(false, "unknown") }), "settings.choices.screenOff.automaticPluggedIn");
});
