/**
 * @file Strength sessions: a routine flattened into the sets a workout plans, the set in progress,
 * the last time an exercise was lifted, the steppers for kilograms and repetitions, and the rest a
 * done set starts.
 */

/** @typedef {{ exercise: string, name: string, sets: number, reps: number, kg: number, rest: number }} PlanExercise */
/** @typedef {{ exercise: string, name: string, index: number, set: number, sets: number, kg: number, reps: number, rest: number }} PlannedSet */
/** @typedef {{ id: string | number, workout: string, exercise: string, index: number, kg: number, reps: number, done: boolean, at: number }} SetRow */

/** The kilograms a stepper moves by. */
export const KG_STEP = 2.5;

/** The seconds +30 s adds to a rest. */
export const REST_STEP = 30;

/** @param {unknown} value @param {number} fallback @returns {number} */
const numberIn = (value, fallback) => (typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback);

/**
 * A routine's exercises as the plan a workout follows, an unknown exercise keeping its id as its
 * name.
 * @param {unknown} exercises
 * @param {(id: string) => string} resolveName
 * @returns {PlanExercise[]}
 */
export const planFromRoutine = (exercises, resolveName) => {
  const list = Array.isArray(exercises) ? exercises : [];
  /** @type {PlanExercise[]} */
  const plan = [];
  for (const raw of list) {
    if (raw === null || typeof raw !== "object") continue;
    const item = /** @type {Record<string, unknown>} */ (raw);
    const exercise = typeof item["exercise"] === "string" ? item["exercise"] : "";
    if (exercise.length === 0) continue;
    plan.push({
      exercise,
      name: resolveName(exercise) || exercise,
      sets: numberIn(item["sets"], 1),
      reps: numberIn(item["reps"], 1),
      kg: numberIn(item["kg"], 0),
      rest: numberIn(item["rest"], 60),
    });
  }
  return plan;
};

/**
 * The sets the plan lays out in order, each with the exercise it belongs to and its place there.
 * @param {PlanExercise[]} plan
 * @returns {PlannedSet[]}
 */
export const plannedSets = (plan) => {
  /** @type {PlannedSet[]} */
  const sets = [];
  for (const exercise of plan)
    for (let set = 1; set <= exercise.sets; set += 1)
      sets.push({
        exercise: exercise.exercise,
        name: exercise.name,
        index: sets.length,
        set,
        sets: exercise.sets,
        kg: exercise.kg,
        reps: exercise.reps,
        rest: exercise.rest,
      });

  return sets;
};

/** The set in progress: the first not done, or -1 when every set is done. @param {SetRow[]} rows @returns {number} */
export const currentSetIndex = (rows) => {
  let index = -1;
  let best = Infinity;
  rows.forEach((row, at) => {
    if (row.done) return;
    if (row.index < best) {
      best = row.index;
      index = at;
    }
  });
  return index;
};

/**
 * The last set done for an exercise before this workout, or null.
 * @param {SetRow[]} rows
 * @param {string} exercise
 * @param {string} workoutId
 * @returns {SetRow | null}
 */
export const lastDoneFor = (rows, exercise, workoutId) => {
  let found = null;
  for (const row of rows) {
    if (!row.done) continue;
    if (String(row.exercise) !== String(exercise)) continue;
    if (String(row.workout) === String(workoutId)) continue;
    if (found === null || row.at > found.at) found = row;
  }
  return found;
};

/** The kilograms a stepper moves to, never below zero. @param {number} kg @param {number} direction @returns {number} */
export const stepKg = (kg, direction) => Math.max(0, Math.round((kg + direction * KG_STEP) * 10) / 10);

/** The repetitions a stepper moves to, never below one. @param {number} reps @param {number} direction @returns {number} */
export const stepReps = (reps, direction) => Math.max(1, Math.round(reps + direction));

/** The kilograms as a word: a whole number without a decimal, else one decimal. @param {number} kg @returns {string} */
export const kgText = (kg) => {
  const rounded = Math.round(kg * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
};
