/**
 * @file Counts: a day's total for an exercise is the sum of its adds, and a day with no adds has
 * no total at all. The amounts the two buttons offer come from the amount added last.
 */

/** @typedef {{ id: string | number, exercise: string, reps: number, at: number }} CountRow */
/** @typedef {{ id: string | number, name: string, step: number }} ExerciseRow */
/** @typedef {{ exercise: ExerciseRow, total: number, adds: { reps: number, at: number }[] }} CountEntry */

/** @param {number} value @returns {string} */
const pad = (value) => String(value).padStart(2, "0");

/**
 * A local day as `YYYY-MM-DD`.
 * @param {number} at
 * @returns {string}
 */
export const dayKey = (at) => {
  const date = new Date(at);
  return String(date.getFullYear()) + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
};

/**
 * Whether two times fall on the same local day.
 * @param {number} a
 * @param {number} b
 * @returns {boolean}
 */
export const sameDay = (a, b) => dayKey(a) === dayKey(b);

/**
 * The counts `at` a local time, oldest first.
 * @param {CountRow[]} counts
 * @param {number} at
 * @returns {CountRow[]}
 */
export const countsAt = (counts, at) => {
  const key = dayKey(at);
  return counts.filter((row) => dayKey(row.at) === key).sort((left, right) => left.at - right.at);
};

/**
 * A day's entries: one per exercise that has an add that day, with its total and its adds. An
 * exercise with no add that day is left out, never listed with a zero.
 * @param {CountRow[]} counts
 * @param {ExerciseRow[]} exercises
 * @param {number} at
 * @returns {CountEntry[]}
 */
export const countsOn = (counts, exercises, at) => {
  const byId = new Map(exercises.map((row) => [String(row.id), row]));
  /** @type {Map<string, CountEntry>} */
  const entries = new Map();
  for (const row of countsAt(counts, at)) {
    const exercise = byId.get(String(row.exercise));
    if (exercise === undefined) continue;
    const key = String(exercise.id);
    const entry = entries.get(key);
    const add = { reps: row.reps, at: row.at };
    if (entry === undefined) entries.set(key, { exercise, total: row.reps, adds: [add] });
    else {
      entry.total += row.reps;
      entry.adds.push(add);
    }
  }
  return [...entries.values()].sort((left, right) => right.total - left.total || left.exercise.name.localeCompare(right.exercise.name));
};

/**
 * An exercise's total for a day, or `null` when it was not counted that day.
 * @param {CountRow[]} counts
 * @param {string | number} exercise
 * @param {number} at
 * @returns {number | null}
 */
export const totalFor = (counts, exercise, at) => {
  const rows = countsAt(counts, at).filter((row) => String(row.exercise) === String(exercise));
  return rows.length === 0 ? null : rows.reduce((sum, row) => sum + row.reps, 0);
};

/**
 * The last add of a day, or null.
 * @param {CountRow[]} counts
 * @param {number} at
 * @returns {CountRow | null}
 */
export const lastCounted = (counts, at) => {
  const rows = countsAt(counts, at);
  return rows.length === 0 ? null : (rows[rows.length - 1] ?? null);
};

/**
 * The two amounts a row's buttons offer: the amount added last, then its neighbour (half when it
 * is ten or more, one less below that). A never-counted exercise starts at ten and five.
 * @param {number} step
 * @returns {number[]}
 */
export const amountsFor = (step) => {
  const last = Number.isFinite(step) && step > 0 ? Math.max(1, Math.round(step)) : 10;
  const neighbour = last >= 10 ? Math.max(1, Math.round(last / 2)) : Math.max(1, last - 1);
  return neighbour === last ? [last] : [last, neighbour];
};

/**
 * The exercises a Counts screen offers, with their day's total when they have one: every exercise
 * with an amount added before, and every exercise counted that day. No total is invented for a
 * day without adds.
 * @param {CountRow[]} counts
 * @param {ExerciseRow[]} exercises
 * @param {number} at
 * @returns {CountEntry[]}
 */
export const countRows = (counts, exercises, at) => {
  const today = countsOn(counts, exercises, at);
  const counted = new Set(today.map((entry) => String(entry.exercise.id)));
  const rest = exercises
    .filter((row) => row.step > 0 && !counted.has(String(row.id)))
    .map((exercise) => ({ exercise, total: 0, adds: [] }));
  return [...today, ...rest].sort((left, right) => right.total - left.total || left.exercise.name.localeCompare(right.exercise.name));
};
