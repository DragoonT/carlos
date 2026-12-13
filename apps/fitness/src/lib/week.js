/**
 * @file The week and the history: a week's moving time and number of workouts, distances kept
 * apart by kind, and the weeks the History screen lists, each workout a row and each day with
 * counts one Counts row.
 */
import { countsOn, dayKey } from "./counts.js";

/** @typedef {{ id: string | number, kind: string, start: number, movingSeconds: number, meters: number }} WorkoutRow */
/** @typedef {{ id: string | number, exercise: string, reps: number, at: number }} CountRow */
/** @typedef {{ id: string | number, name: string, step: number }} ExerciseRow */

/**
 * A local Monday at midnight for the week `at` falls in.
 * @param {number} at
 * @returns {number}
 */
export const startOfWeek = (at) => {
  const date = new Date(at);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return date.getTime();
};

/**
 * The Monday of the week before the one `start` names.
 * @param {number} start
 * @returns {number}
 */
export const previousWeek = (start) => {
  const date = new Date(start);
  date.setDate(date.getDate() - 7);
  return date.getTime();
};

/**
 * Whether a time falls in the week starting `start`.
 * @param {number} at
 * @param {number} start
 * @returns {boolean}
 */
export const inWeek = (at, start) => startOfWeek(at) === start;

/**
 * A week's summary: how long the person moved and how many workouts that was.
 * @param {WorkoutRow[]} workouts
 * @param {number} start
 * @returns {{ movingSeconds: number, workouts: number }}
 */
export const weekSummary = (workouts, start) => {
  const rows = workouts.filter((row) => inWeek(row.start, start));
  return { movingSeconds: rows.reduce((sum, row) => sum + row.movingSeconds, 0), workouts: rows.length };
};

/**
 * The distance the person covered in each kind this week. Kinds are never added together: a run's
 * kilometres and a ride's kilometres are different things.
 * @param {WorkoutRow[]} workouts
 * @param {number} start
 * @returns {Record<string, number>}
 */
export const distanceByKind = (workouts, start) => {
  /** @type {Record<string, number>} */
  const meters = {};
  for (const row of workouts) {
    if (!inWeek(row.start, start)) continue;
    meters[row.kind] = (meters[row.kind] ?? 0) + row.meters;
  }
  return meters;
};

/** @typedef {{ type: "workout", at: number, workout: WorkoutRow }} WorkoutEntry */
/** @typedef {{ type: "counts", at: number, day: string, counts: ReturnType<typeof countsOn> }} CountsEntry */
/** @typedef {WorkoutEntry | CountsEntry} WeekEntry */
/** @typedef {{ start: number, when: "this" | "last" | "past", entries: WeekEntry[] }} WeekGroup */

/**
 * The weeks the History screen draws, newest first. Workouts are rows of their own; a day with
 * counts is one Counts row, and a day without adds has no row.
 * @param {WorkoutRow[]} workouts
 * @param {CountRow[]} counts
 * @param {ExerciseRow[]} exercises
 * @param {number} [now]
 * @returns {WeekGroup[]}
 */
export const buildWeeks = (workouts, counts, exercises, now = Date.now()) => {
  const thisStart = startOfWeek(now);
  const lastStart = previousWeek(thisStart);
  /** @type {Map<number, WeekGroup>} */
  const groups = new Map();
  /** @param {number} at @returns {WeekGroup} */
  const groupFor = (at) => {
    const start = startOfWeek(at);
    const found = groups.get(start);
    if (found !== undefined) return found;
    /** @type {"this" | "last" | "past"} */
    const when = start === thisStart ? "this" : start === lastStart ? "last" : "past";
    /** @type {WeekGroup} */
    const group = { start, when, entries: [] };
    groups.set(start, group);
    return group;
  };

  for (const workout of workouts) groupFor(workout.start).entries.push({ type: "workout", at: workout.start, workout });

  /** @type {Map<string, number>} */
  const days = new Map();
  for (const row of counts) {
    const key = dayKey(row.at);
    const latest = days.get(key);
    if (latest === undefined || row.at > latest) days.set(key, row.at);
  }
  for (const [day, at] of days) {
    const entries = countsOn(counts, exercises, at);
    if (entries.length === 0) continue;
    groupFor(at).entries.push({ type: "counts", at, day, counts: entries });
  }

  return [...groups.values()]
    .map((group) => ({ ...group, entries: [...group.entries].sort((left, right) => right.at - left.at) }))
    .sort((left, right) => right.start - left.start);
};
