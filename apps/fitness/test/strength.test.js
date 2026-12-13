import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  currentSetIndex,
  kgText,
  lastDoneFor,
  planFromRoutine,
  plannedSets,
  stepKg,
  stepReps,
} from "../src/lib/strength.js";

/** @type {Record<string, string>} */
const exercises = { "e-squat": "Squat", "e-bench": "Bench press" };

/** @param {string} id @returns {string} */
const resolve = (id) => exercises[id] ?? "";

describe("a strength plan", () => {
  it("flattens a routine into its sets in order", () => {
    const plan = planFromRoutine([
      { exercise: "e-squat", sets: 2, reps: 5, kg: 80, rest: 90 },
      { exercise: "e-bench", sets: 1, reps: 8, kg: 60, rest: 60 },
      { sets: 3 },
    ], resolve);
    assert.equal(plan.length, 2);
    const sets = plannedSets(plan);
    assert.deepEqual(sets.map((set) => set.name + " " + String(set.set)), ["Squat 1", "Squat 2", "Bench press 1"]);
    assert.deepEqual(sets.map((set) => set.index), [0, 1, 2]);
    assert.equal(sets[0]?.rest, 90);
  });

  it("finds the set in progress and the last time an exercise was lifted", () => {
    const rows = [
      { id: "1", workout: "w", exercise: "e-squat", index: 0, kg: 80, reps: 5, done: true, at: 100 },
      { id: "2", workout: "w", exercise: "e-squat", index: 1, kg: 80, reps: 5, done: false, at: 0 },
      { id: "3", workout: "old", exercise: "e-squat", index: 0, kg: 77.5, reps: 5, done: true, at: 50 },
    ];
    assert.equal(currentSetIndex(rows), 1);
    assert.equal(currentSetIndex(rows.map((row) => ({ ...row, done: true }))), -1);
    assert.equal(lastDoneFor(rows, "e-squat", "w")?.kg, 77.5);
    assert.equal(lastDoneFor(rows, "e-bench", "w"), null);
  });

  it("steps kilograms by 2.5 and repetitions by one", () => {
    assert.equal(stepKg(80, 1), 82.5);
    assert.equal(stepKg(80, -1), 77.5);
    assert.equal(stepKg(1, -1), 0);
    assert.equal(stepReps(5, 1), 6);
    assert.equal(stepReps(1, -1), 1);
  });

  it("writes kilograms without a needless decimal", () => {
    assert.equal(kgText(77.5), "77.5");
    assert.equal(kgText(80), "80");
    assert.equal(kgText(82.5000001), "82.5");
  });
});
