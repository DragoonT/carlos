import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { zoneOf, zoneTimes } from "../src/lib/zones.js";

describe("heart zones", () => {
  it("puts a rate in one of five bands above half the maximum", () => {
    assert.equal(zoneOf(99, 200), 0);
    assert.equal(zoneOf(100, 200), 1);
    assert.equal(zoneOf(119, 200), 1);
    assert.equal(zoneOf(120, 200), 2);
    assert.equal(zoneOf(170, 200), 4);
    assert.equal(zoneOf(190, 200), 5);
    assert.equal(zoneOf(205, 200), 5);
    assert.equal(zoneOf(150, 0), 0);
  });

  it("adds the gap between samples to the average rate's zone", () => {
    const times = zoneTimes([
      { at: 0, bpm: 100 },
      { at: 10000, bpm: 150 },
      { at: 20000, bpm: 190 },
    ], 200);
    assert.deepEqual(times, [0, 10, 0, 10, 0]);
  });

  it("counts a gap below half in no zone", () => {
    assert.deepEqual(zoneTimes([{ at: 0, bpm: 80 }, { at: 10000, bpm: 80 }], 200), [0, 0, 0, 0, 0]);
  });
});
