import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ANNOUNCEMENT_MS,
  HEART_SCAN_SECONDS,
  SCOPE_SWITCHES,
  STEPS_FIELD,
  announcedTitle,
  defaultSwitches,
  heartDeviceName,
  heartPickerState,
  kindsFromSwitches,
  lastAnnouncement,
  sinceFor,
  stepsOn,
  switchesFor,
  switchesFromKinds,
} from "../src/lib/fitness.js";

describe("the access sheet's switches", () => {
  it("offers every kind for reading and all but the day's steps for writing", () => {
    assert.deepEqual(switchesFor("fitness:read").map((entry) => entry.id), ["workouts", "heart", "counts", "steps"]);
    assert.deepEqual(switchesFor("fitness:write").map((entry) => entry.id), ["workouts", "heart", "counts"]);
    assert.equal(SCOPE_SWITCHES.length, 4);
  });

  it("starts with only workouts and routes on", () => {
    assert.deepEqual(defaultSwitches("fitness:read"), { workouts: true, heart: false, counts: false, steps: false });
    assert.deepEqual(defaultSwitches("fitness:write"), { workouts: true, heart: false, counts: false });
  });

  it("turns the switches into the grant's kinds", () => {
    assert.deepEqual(kindsFromSwitches({ workouts: true, heart: false, counts: true, steps: false }, "fitness:read"), ["workout", "route", "count"]);
    assert.deepEqual(kindsFromSwitches({ workouts: false, heart: true, counts: true }, "fitness:write"), ["pulse", "count"]);
    assert.deepEqual(kindsFromSwitches({}, "fitness:read"), []);
  });

  it("shows a kept scope on the switches that cover all of it", () => {
    assert.deepEqual(switchesFromKinds(["workout", "route", "pulse"], "fitness:read"), { workouts: true, heart: true, counts: false, steps: false });
    assert.deepEqual(switchesFromKinds(["workout"], "fitness:read"), { workouts: false, heart: false, counts: false, steps: false });
    assert.deepEqual(switchesFromKinds([], "fitness:write"), { workouts: false, heart: false, counts: false });
  });

  it("reads history from the beginning only when earlier workouts are allowed", () => {
    assert.equal(sinceFor(true, 1234), 0);
    assert.equal(sinceFor(false, 1234), 1234);
  });
});

describe("the Bluetooth picker", () => {
  it("scans for eight seconds", () => {
    assert.equal(HEART_SCAN_SECONDS, 8);
  });

  it("names its state from the scan and the devices found", () => {
    assert.equal(heartPickerState({ scanning: true, devices: [], error: "" }), "scanning");
    assert.equal(heartPickerState({ scanning: false, devices: [], error: "" }), "empty");
    assert.equal(heartPickerState({ scanning: false, devices: [], error: "Bluetooth is off" }), "error");
    assert.equal(heartPickerState({ scanning: true, devices: [{}], error: "" }), "devices");
    assert.equal(heartPickerState({ scanning: false, devices: [{}], error: "the device did not pair" }), "devices");
  });

  it("leaves a sensor without a name to the sheet's word", () => {
    assert.equal(heartDeviceName({ id: "a", name: "Polar H10" }), "Polar H10");
    assert.equal(heartDeviceName({ id: "a", name: "   " }), "");
  });
});

describe("the rest of the shell's fitness state", () => {
  it("counts steps all day unless the setting turned it off", () => {
    assert.equal(stepsOn(null), true);
    assert.equal(stepsOn({}), true);
    assert.equal(stepsOn({ [STEPS_FIELD]: false }), false);
    assert.equal(stepsOn({ [STEPS_FIELD]: true }), true);
  });

  it("keeps the last announced line for the lock", () => {
    lastAnnouncement.value = "Kilometre 5 · 5:21";
    assert.equal(lastAnnouncement.value, "Kilometre 5 · 5:21");
  });

  it("titles the workout with its announced line for four seconds, then its own title", () => {
    const announced = { text: "Kilometre 5 · 5:30", at: 1000 };
    assert.equal(ANNOUNCEMENT_MS, 4000);
    assert.equal(announcedTitle("Run · 5.24 km", null, 1000), "Run · 5.24 km");
    assert.equal(announcedTitle("Run · 5.24 km", announced, 1000), "Kilometre 5 · 5:30");
    assert.equal(announcedTitle("Run · 5.24 km", announced, 4900), "Kilometre 5 · 5:30");
    assert.equal(announcedTitle("Run · 5.24 km", announced, 5000), "Run · 5.24 km");
  });

  it("starts the four seconds again for a newer announcement", () => {
    const second = { text: "Kilometre 6 · 5:34", at: 4900 };
    assert.equal(announcedTitle("Run · 5.24 km", second, 5000), "Kilometre 6 · 5:34");
    assert.equal(announcedTitle("Run · 5.24 km", second, 8800), "Kilometre 6 · 5:34");
    assert.equal(announcedTitle("Run · 5.24 km", second, 8900), "Run · 5.24 km");
  });
});
