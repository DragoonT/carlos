/**
 * @file Demo rows for a tab opened on its own. `src/app.js` installs carlOS's stand-in there
 * (`window.__dev`), so the app keeps these rows in its own stores and `light serve` shows a day of
 * walking, strength and counts, a routine, and the last weeks' runs. Inside carlOS the stand-in is
 * not installed and the app starts empty, keeping what the person logs.
 */

const dev = typeof globalThis !== "undefined" ? Reflect.get(globalThis, "__dev") : undefined;

/** Whether this run uses the demo rows. */
export const demo = dev !== undefined && dev !== null;

/** @param {Date} base @param {number} days @param {number} hour @param {number} [minute] @returns {number} */
const daysAgo = (base, days, hour, minute = 0) => {
  const at = new Date(base);
  at.setHours(hour, minute, 0, 0);
  at.setDate(at.getDate() - days);
  return at.getTime();
};

/** @typedef {{ id: string, name: string, step: number }} DemoExercise */
/** @typedef {{ id: string, kind: string, start: number, end: number, seconds: number, movingSeconds: number, meters: number, avgBpm: number, maxBpm: number, title: string, notes: string, splits: unknown[], zones: unknown[] }} DemoWorkout */

/** @type {DemoExercise[]} */
const exercises = [
  { id: "e-push", name: "Push-ups", step: 20 },
  { id: "e-pull", name: "Pull-ups", step: 6 },
  { id: "e-squat", name: "Squat", step: 0 },
  { id: "e-legpress", name: "Leg press", step: 0 },
  { id: "e-lunge", name: "Walking lunge", step: 0 },
];

const now = new Date();
/** @param {number} hour @param {number} [minute] @returns {number} */
const today = (hour, minute = 0) => daysAgo(now, 0, hour, minute);

/** @param {string} id @param {string} kind @param {number} start @param {number} movingSeconds @param {number} meters @param {number} [sets] @param {number} [avgBpm] @returns {DemoWorkout} */
const workout = (id, kind, start, movingSeconds, meters, sets = 0, avgBpm = 0) => ({
  id,
  kind,
  start,
  end: start + movingSeconds * 1000,
  seconds: movingSeconds,
  movingSeconds,
  meters,
  avgBpm,
  maxBpm: avgBpm > 0 ? avgBpm + 24 : 0,
  title: kind === "strength" ? (sets > 0 ? "Strength" : "Strength") : "",
  notes: "",
  splits: [],
  zones: [],
});

const walk = workout("w-walk-today", "walk", today(8, 20), 1860, 2400);
const strength = workout("w-strength-today", "strength", today(12, 30), 2280, 0, 14, 0);

/** @type {DemoWorkout[]} */
const workouts = [
  walk,
  strength,
  workout("w-run-2", "run", daysAgo(now, 2, 6, 40), 1721, 5240, 0, 148),
  workout("w-walk-3", "walk", daysAgo(now, 3, 18, 10), 2520, 3200, 0, 104),
  workout("w-strength-4", "strength", daysAgo(now, 4, 7, 0), 2100, 0, 12, 0),
  workout("w-run-8", "run", daysAgo(now, 8, 7, 15), 1992, 6100, 0, 151),
  workout("w-run-10", "run", daysAgo(now, 10, 7, 5), 2710, 8000, 0, 146),
  workout("w-ride-11", "ride", daysAgo(now, 11, 16, 0), 2040, 12400, 0, 132),
];

const counts = [
  { id: "c-push-1", exercise: "e-push", reps: 20, at: today(9, 10) },
  { id: "c-push-2", exercise: "e-push", reps: 20, at: today(10, 15) },
  { id: "c-pull-1", exercise: "e-pull", reps: 6, at: today(8, 40) },
  { id: "c-pull-2", exercise: "e-pull", reps: 6, at: today(12, 5) },
];

/** @param {string} workoutId @param {number} start @param {number} count @returns {Record<string, unknown>[]} */
const setsFor = (workoutId, start, count) => Array.from({ length: count }, (_, index) => ({
  id: workoutId + "-set-" + String(index + 1),
  workout: workoutId,
  exercise: "e-squat",
  index,
  kg: 60,
  reps: 8,
  done: true,
  at: start + index * 180000,
}));

const sets = [...setsFor(strength.id, strength.start, 14), ...setsFor("w-strength-4", daysAgo(now, 4, 7, 0), 12)];

const routines = [
  {
    id: "r-legs-a",
    name: "Legs A",
    exercises: [
      { exercise: "e-squat", sets: 4, reps: 8, kg: 60, rest: 90 },
      { exercise: "e-legpress", sets: 3, reps: 10, kg: 120, rest: 90 },
      { exercise: "e-lunge", sets: 3, reps: 12, kg: 20, rest: 60 },
    ],
  },
];

const settings = [{ id: "settings-main", stepGoal: 8000, maxHeartRate: 190 }];

/** @type {Readonly<Record<string, readonly Record<string, unknown>[]>>} */
const seed = demo
  ? {
      exercise: exercises,
      count: counts,
      workout: workouts,
      set: sets,
      routine: routines,
      settings,
    }
  : {};

export default seed;
