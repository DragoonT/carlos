import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildWeeks, distanceByKind, inWeek, previousWeek, startOfWeek, weekSummary } from "../src/lib/week.js";

/** @param {number} date @param {number} hour @param {number} [minute] @returns {number} */
const day = (date, hour, minute = 0) => new Date(2026, 11, date, hour, minute, 0, 0).getTime();

const workouts = [
  { id: "w1", kind: "run", start: day(7, 7), movingSeconds: 1800, meters: 5000 },
  { id: "w2", kind: "ride", start: day(8, 7), movingSeconds: 2040, meters: 12000 },
  { id: "w3", kind: "run", start: day(1, 7), movingSeconds: 2710, meters: 8000 },
];

const exercises = [{ id: "e-push", name: "Push-ups", step: 20 }];
const counts = [
  { id: "c1", exercise: "e-push", reps: 20, at: day(8, 9, 10) },
  { id: "c2", exercise: "e-push", reps: 20, at: day(8, 10, 15) },
];

describe("the week", () => {
  it("starts on Monday and finds the week before", () => {
    const start = startOfWeek(day(12, 12));
    assert.equal(new Date(start).getDay(), 1);
    assert.equal(new Date(start).getDate(), 7);
    assert.equal(new Date(previousWeek(start)).getDate(), 30);
    assert.equal(new Date(previousWeek(start)).getMonth(), 10);
    assert.equal(inWeek(day(12, 0), start), true);
    assert.equal(inWeek(day(6, 23), start), false);
  });

  it("sums moving time and counts workouts, never distances across kinds", () => {
    const start = startOfWeek(day(12, 12));
    assert.deepEqual(weekSummary(workouts, start), { movingSeconds: 3840, workouts: 2 });
    assert.deepEqual(distanceByKind(workouts, start), { run: 5000, ride: 12000 });
  });

  it("groups weeks and days with counts into one row, newest first", () => {
    const weeks = buildWeeks(workouts, counts, exercises, day(12, 12));
    assert.equal(weeks[0]?.when, "this");
    assert.equal(weeks[0]?.entries.length, 3);
    assert.equal(weeks[0]?.entries[0]?.type, "counts");
    const countsEntry = weeks[0]?.entries[0];
    assert.equal(countsEntry?.type, "counts");
    if (countsEntry?.type === "counts") {
      assert.equal(countsEntry.counts.length, 1);
      assert.equal(countsEntry.counts[0]?.total, 40);
    }
    assert.equal(weeks[1]?.when, "last");
    assert.equal(weeks[1]?.entries[0]?.type, "workout");
  });

  it("leaves a day without adds out of history", () => {
    const weeks = buildWeeks(workouts, [], exercises, day(12, 12));
    const kinds = weeks.flatMap((week) => week.entries.map((entry) => entry.type));
    assert.equal(kinds.includes("counts"), false);
  });
});
