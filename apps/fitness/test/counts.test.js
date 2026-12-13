import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { amountsFor, countRows, countsOn, dayKey, lastCounted, totalFor } from "../src/lib/counts.js";

/** @param {number} day @param {number} hour @param {number} minute @returns {number} */
const at = (day, hour, minute) => new Date(2026, 11, day, hour, minute, 0, 0).getTime();

const exercises = [
  { id: "e-push", name: "Push-ups", step: 20 },
  { id: "e-pull", name: "Pull-ups", step: 6 },
  { id: "e-squat", name: "Squat", step: 0 },
];

const counts = [
  { id: "c1", exercise: "e-push", reps: 20, at: at(12, 9, 10) },
  { id: "c2", exercise: "e-push", reps: 20, at: at(12, 10, 15) },
  { id: "c3", exercise: "e-pull", reps: 6, at: at(12, 8, 40) },
  { id: "c4", exercise: "e-pull", reps: 6, at: at(12, 12, 5) },
  { id: "c5", exercise: "e-push", reps: 10, at: at(11, 9, 0) },
];

describe("a day's counts", () => {
  it("sums each exercise's adds and leaves out a day with none", () => {
    const entries = countsOn(counts, exercises, at(12, 23, 0));
    assert.equal(entries.length, 2);
    assert.equal(entries[0]?.exercise.name, "Push-ups");
    assert.equal(entries[0]?.total, 40);
    assert.equal(entries[0]?.adds.length, 2);
    assert.equal(entries[0]?.adds[0]?.at, at(12, 9, 10));
    assert.equal(entries[1]?.exercise.name, "Pull-ups");
    assert.equal(entries[1]?.total, 12);

    assert.deepEqual(countsOn(counts, exercises, at(10, 12, 0)), []);
    assert.equal(totalFor(counts, "e-squat", at(12, 12, 0)), null);
    assert.equal(totalFor(counts, "e-push", at(12, 12, 0)), 40);
    assert.equal(lastCounted(counts, at(12, 23, 0))?.id, "c4");
  });

  it("keeps the day local, not UTC", () => {
    assert.equal(dayKey(at(12, 0, 1)), "2026-12-12");
    assert.equal(dayKey(at(12, 23, 59)), "2026-12-12");
  });

  it("offers the amount added last and its neighbour", () => {
    assert.deepEqual(amountsFor(20), [20, 10]);
    assert.deepEqual(amountsFor(6), [6, 5]);
    assert.deepEqual(amountsFor(0), [10, 5]);
    assert.deepEqual(amountsFor(1), [1]);
  });

  it("offers the exercises used before, without inventing a total", () => {
    const rows = countRows([], exercises, at(12, 12, 0));
    assert.deepEqual(rows.map((row) => row.exercise.name), ["Pull-ups", "Push-ups"]);
    assert.deepEqual(rows.map((row) => row.total), [0, 0]);
    assert.equal(rows.every((row) => row.adds.length === 0), true);
  });
});
