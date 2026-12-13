import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { hourBars } from "../src/lib/steps.js";

describe("the day by hour", () => {
  it("scales each hour against the busiest and draws the current hour full", () => {
    const bars = hourBars([0, 5, 10, 0], 3);
    assert.equal(bars.length, 24);
    assert.equal(bars[1]?.level, 0.5);
    assert.equal(bars[2]?.level, 1);
    assert.equal(bars[3]?.level, 1);
    assert.equal(bars[3]?.current, true);
    assert.equal(bars[0]?.level, 0);
  });

  it("draws the current hour full even when it has no steps", () => {
    const bars = hourBars([0, 0, 0], 5);
    assert.equal(bars[5]?.level, 1);
    assert.equal(bars[5]?.steps, 0);
    assert.equal(bars[4]?.level, 0);
  });
});
