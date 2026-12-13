import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  clockOf,
  clockText,
  kilometres,
  longDuration,
  numberText,
  paceSecondsPerKm,
  paceText,
  sessionDuration,
  shortDate,
} from "../src/lib/format.js";

describe("formatting", () => {
  it("writes durations as a clock or in words", () => {
    assert.equal(clockText(1721), "28:41");
    assert.equal(clockText(3723), "1:02:03");
    assert.equal(longDuration(1860), "31 min");
    assert.equal(longDuration(12480), "3 h 28 min");
    assert.equal(sessionDuration("run", 1721), "28:41");
    assert.equal(sessionDuration("walk", 1860), "31 min");
  });

  it("works out a pace per kilometre", () => {
    assert.ok(Math.abs(paceSecondsPerKm(5240, 1721) - 328.44) < 0.2);
    assert.equal(paceText(5240, 1721), "5:28");
    assert.equal(paceText(0, 0), "—");
  });

  it("groups numbers and writes distances in the language", () => {
    assert.equal(numberText(6240, "en"), "6,240");
    assert.equal(numberText(6240, "pt"), "6.240");
    assert.equal(kilometres(5240, "en"), "5.24");
    assert.equal(kilometres(2400, "en"), "2.4");
    assert.equal(kilometres(12400, "en"), "12.4");
    assert.equal(kilometres(8000, "en"), "8.0");
  });

  it("writes the clock and the day", () => {
    const at = new Date(2026, 11, 2, 9, 5, 0).getTime();
    assert.equal(clockOf(at, "en"), "09:05");
    assert.equal(shortDate(at, "en"), "2 Dec");
  });
});
