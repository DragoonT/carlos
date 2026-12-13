/**
 * @file Fitness: the app's own rows (exercises, counts, workouts, sets, routines and settings) as
 * live stores; the day's steps from the system; the Counts actions, the week and the routines; and
 * the one line the home may show. Counts change the line after every add and undo.
 */
import { Controller } from "@lightstart/light/controller/class";
import { liveRows } from "@lightstart/light/model/binder";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { language, t } from "@lightstart/i18n";
import exercise from "../models/exercise.js";
import count from "../models/count.js";
import workout from "../models/workout.js";
import set from "../models/set.js";
import routine from "../models/routine.js";
import settings from "../models/settings.js";
import { amountsFor, countRows, countsOn, dayKey, lastCounted, totalFor } from "../lib/counts.js";
import { buildWeeks, startOfWeek, weekSummary } from "../lib/week.js";
import { numberText } from "../lib/format.js";
import { activityToday, onLiveAction, setLive, setTile, vibrate } from "../lib/system.js";

/** @typedef {{ id: string | number, name: string, step: number }} ExerciseRow */
/** @typedef {{ id: string | number, exercise: string, reps: number, at: number }} CountRow */
/** @typedef {{ id: string | number, kind: string, start: number, movingSeconds: number, meters: number }} WorkoutRow */
/** @typedef {{ id: string | number, name: string, exercises: unknown[] }} RoutineRow */
/** @typedef {{ id: string | number, stepGoal: number, maxHeartRate: number, lastKind?: string, lastRoutine?: string }} SettingsRow */
/** @typedef {{ available: true, steps: number, activeMinutes: number, byHour: number[] }} Activity */
/** @typedef {{ countId: string, exerciseId: string, exercise: string, reps: number, previousStep: number }} Pending */
/** @typedef {{ exercise: string, sets: number, reps: number, kg: number, rest: number }} RoutineExercise */

class Fitness extends Controller {
  /** @type {import("@lightstart/light/model/binder").LiveRows<ExerciseRow>} */
  exercises = /** @type {import("@lightstart/light/model/binder").LiveRows<ExerciseRow>} */ (/** @type {unknown} */ (liveRows(this, exercise, () => ({ order: "name" }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<CountRow>} */
  counts = /** @type {import("@lightstart/light/model/binder").LiveRows<CountRow>} */ (/** @type {unknown} */ (liveRows(this, count, () => ({ order: "at" }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<WorkoutRow>} */
  workouts = /** @type {import("@lightstart/light/model/binder").LiveRows<WorkoutRow>} */ (/** @type {unknown} */ (liveRows(this, workout, () => ({ order: "-start" }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<Record<string, unknown>>} */
  sets = liveRows(this, set, () => ({}));
  /** @type {import("@lightstart/light/model/binder").LiveRows<RoutineRow>} */
  routines = /** @type {import("@lightstart/light/model/binder").LiveRows<RoutineRow>} */ (/** @type {unknown} */ (liveRows(this, routine, () => ({ order: "name" }))));
  /** @type {import("@lightstart/light/model/binder").LiveRows<SettingsRow>} */
  settingsRows = /** @type {import("@lightstart/light/model/binder").LiveRows<SettingsRow>} */ (/** @type {unknown} */ (liveRows(this, settings, () => ({}))));

  /** Today's activity from the system, `null` when it has none, `undefined` while it is read. @type {import("@lightstart/light/signals").Signal<Activity | null | undefined>} */
  activity = signal(/** @type {Activity | null | undefined} */ (undefined));
  /** The add just made, for the Undo the screen offers for five seconds. @type {import("@lightstart/light/signals").Signal<Pending | null>} */
  pending = signal(/** @type {Pending | null} */ (null));
  /** Whether the Add an exercise field is open. @type {import("@lightstart/light/signals").Signal<boolean>} */
  addingExercise = signal(false);
  /** Whether the More sheet is open. @type {import("@lightstart/light/signals").Signal<boolean>} */
  moreOpen = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);

  /** @type {ReturnType<typeof setTimeout> | null} */
  _pendingTimer = null;

  constructor() {
    super("fitness");
  }

  connected() {
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    this.$own(onLiveAction((detail) => {
      if (detail.action === "add") void this.addLast();
    }));
    this.$own(() => {
      if (this._pendingTimer !== null) clearTimeout(this._pendingTimer);
    });
    const loaded = Promise.all([
      this.exercises.loaded(),
      this.counts.loaded(),
      this.workouts.loaded(),
      this.sets.loaded(),
      this.routines.loaded(),
      this.settingsRows.loaded(),
    ]).then(() => {}).catch(() => {});
    void loaded.then(async () => {
      await this.ensureSettings();
      await this.loadActivity();
      await this.refreshLive();
    });
    return loaded;
  }

  /** @returns {Promise<void>} */
  async ensureSettings() {
    if (this.settingsRows.value.length > 0) return;
    try {
      await settings.add({ stepGoal: 8000, maxHeartRate: 190 });
      await this.settingsRows.refresh();
    } catch {}
  }

  /** @returns {Promise<void>} */
  async loadActivity() {
    this.activity.value = await activityToday();
  }

  /** @returns {number} */
  stepGoal() {
    return this.settingsRows.value[0]?.stepGoal ?? 8000;
  }

  /** @returns {number} */
  maxHeartRate() {
    return this.settingsRows.value[0]?.maxHeartRate ?? 190;
  }

  /** The kind last started, `run` when none was. @returns {string} */
  lastKind() {
    return this.settingsRows.value[0]?.lastKind ?? "run";
  }

  /** The routine last started, or the first saved one. @returns {string} */
  lastRoutineId() {
    const saved = this.settingsRows.value[0]?.lastRoutine ?? "";
    if (saved.length > 0) return saved;
    return this.routines.value[0] === undefined ? "" : String(this.routines.value[0].id);
  }

  /**
   * Remember what the person started, for the next time the start screen opens.
   * @param {string} kind
   * @param {string} [routineId]
   * @returns {Promise<void>}
   */
  async rememberStart(kind, routineId) {
    const row = this.settingsRows.value[0];
    if (row === undefined) return;
    const patch = routineId === undefined ? { lastKind: kind } : { lastKind: kind, lastRoutine: routineId };
    try {
      await settings.edit(row.id, patch);
      await this.settingsRows.refresh();
    } catch {}
  }

  /**
   * @param {number} stepGoal
   * @param {number} maxHeartRate
   * @returns {Promise<void>}
   */
  async saveSettings(stepGoal, maxHeartRate) {
    const patch = {
      stepGoal: Math.max(1, Math.round(stepGoal)),
      maxHeartRate: Math.max(1, Math.round(maxHeartRate)),
    };
    const row = this.settingsRows.value[0];
    if (row === undefined) await settings.add(patch);
    else await settings.edit(row.id, patch);
    await this.settingsRows.refresh();
    await this.refreshLive();
  }

  /** The Counts rows, with a day's total only where the day has adds. @returns {ReturnType<typeof countRows>} */
  counterRows() {
    return countRows(this.counts.value, this.exercises.value, Date.now());
  }

  /** The day's entries that have adds. @returns {ReturnType<typeof countsOn>} */
  todayCounts() {
    return countsOn(this.counts.value, this.exercises.value, Date.now());
  }

  /** @returns {WorkoutRow[]} */
  todayWorkouts() {
    const today = dayKey(Date.now());
    return this.workouts.value.filter((row) => dayKey(row.start) === today).sort((left, right) => left.start - right.start);
  }

  /** @param {string | number} id @returns {RoutineRow | null} */
  routineFor(id) {
    return this.routines.value.find((row) => String(row.id) === String(id)) ?? null;
  }

  /** @param {string | number} exerciseId @returns {string} */
  exerciseName(exerciseId) {
    return this.exercises.value.find((row) => String(row.id) === String(exerciseId))?.name ?? "";
  }

  /**
   * Add a count now, remember it for Undo, and update the amount the buttons offer.
   * @param {string | number} exerciseId
   * @param {number} reps
   * @returns {Promise<void>}
   */
  async add(exerciseId, reps) {
    const id = String(exerciseId);
    const target = this.exercises.value.find((row) => String(row.id) === id);
    if (target === undefined) return;
    const amount = Math.max(1, Math.round(reps));
    const previousStep = target.step;
    const row = await count.add({ exercise: id, reps: amount, at: Date.now() });
    await exercise.edit(id, { step: amount });
    this._showPending({ countId: String(row.id), exerciseId: id, exercise: target.name, reps: amount, previousStep });
    void vibrate("tap");
    await Promise.all([this.counts.refresh(), this.exercises.refresh()]);
    await this.refreshLive();
  }

  /**
   * Add on behalf of the home's action: the last exercise counted today, the amount its buttons
   * offer first.
   * @returns {Promise<void>}
   */
  async addLast() {
    const last = lastCounted(this.counts.value, Date.now());
    if (last === null) return;
    const target = this.exercises.value.find((row) => String(row.id) === String(last.exercise));
    if (target === undefined) return;
    await this.add(target.id, amountsFor(target.step)[0] ?? 10);
  }

  /** @param {Pending} pending */
  _showPending(pending) {
    this.pending.value = pending;
    if (this._pendingTimer !== null) clearTimeout(this._pendingTimer);
    this._pendingTimer = setTimeout(() => {
      this.pending.value = null;
      this._pendingTimer = null;
    }, 5000);
  }

  /** @returns {Promise<void>} */
  async undo() {
    const pending = this.pending.value;
    if (pending === null) return;
    this.pending.value = null;
    if (this._pendingTimer !== null) {
      clearTimeout(this._pendingTimer);
      this._pendingTimer = null;
    }
    try {
      await count.remove(pending.countId);
    } catch {}
    const target = this.exercises.value.find((row) => String(row.id) === pending.exerciseId);
    if (target !== undefined) await exercise.edit(pending.exerciseId, { step: pending.previousStep });
    await Promise.all([this.counts.refresh(), this.exercises.refresh()]);
    await this.refreshLive();
  }

  /**
   * A new exercise to count, with a first amount so its buttons have something to offer.
   * @param {string} name
   * @returns {Promise<boolean>}
   */
  async addExercise(name) {
    const trimmed = name.trim();
    if (trimmed.length === 0) return false;
    await exercise.add({ name: trimmed, step: 10 });
    await this.exercises.refresh();
    return true;
  }

  /** @param {string} name @returns {Promise<void>} */
  async createRoutine(name) {
    const trimmed = name.trim();
    if (trimmed.length === 0) return;
    await routine.add({ name: trimmed, exercises: [] });
    await this.routines.refresh();
  }

  /**
   * @param {string | number} id
   * @param {string} name
   * @returns {Promise<void>}
   */
  async renameRoutine(id, name) {
    const trimmed = name.trim();
    if (trimmed.length === 0) return;
    await routine.edit(id, { name: trimmed });
    await this.routines.refresh();
  }

  /** @param {string | number} id @returns {Promise<void>} */
  async removeRoutine(id) {
    await routine.remove(id);
    await this.routines.refresh();
  }

  /**
   * Add an exercise to a routine, naming it; an unknown name becomes a new exercise.
   * @param {string | number} id
   * @param {{ name: string, sets: number, reps: number, kg: number, rest: number }} input
   * @returns {Promise<boolean>}
   */
  async addRoutineExercise(id, input) {
    const row = this.routineFor(id);
    const name = input.name.trim();
    if (row === null || name.length === 0) return false;
    let target = this.exercises.value.find((entry) => entry.name.toLowerCase() === name.toLowerCase());
    if (target === undefined) {
      const made = await exercise.add({ name, step: 0 });
      target = { id: made.id, name, step: 0 };
      await this.exercises.refresh();
    }
    const list = Array.isArray(row.exercises) ? [...row.exercises] : [];
    list.push({
      exercise: String(target.id),
      sets: Math.max(1, Math.round(input.sets)),
      reps: Math.max(1, Math.round(input.reps)),
      kg: Math.max(0, Math.round(input.kg)),
      rest: Math.max(0, Math.round(input.rest)),
    });
    await routine.edit(row.id, { exercises: list });
    await this.routines.refresh();
    return true;
  }

  /**
   * @param {string | number} id
   * @param {number} index
   * @returns {Promise<void>}
   */
  async removeRoutineExercise(id, index) {
    const row = this.routineFor(id);
    if (row === null || !Array.isArray(row.exercises)) return;
    const list = [...row.exercises];
    list.splice(index, 1);
    await routine.edit(row.id, { exercises: list });
    await this.routines.refresh();
  }

  /** The week's moving time and number of workouts. @returns {{ movingSeconds: number, workouts: number }} */
  thisWeek() {
    return weekSummary(this.workouts.value, startOfWeek(Date.now()));
  }

  /** @returns {ReturnType<typeof buildWeeks>} */
  historyWeeks() {
    return buildWeeks(this.workouts.value, this.counts.value, this.exercises.value, Date.now());
  }

  /** How many sets a strength workout holds. @param {string | number} id @returns {number} */
  setCount(id) {
    return this.sets.value.filter((row) => String(row.workout) === String(id)).length;
  }

  /** @returns {Promise<void>} */
  async refreshLive() {
    const label = t("fitness.live.label");
    const now = Date.now();
    const activity = this.activity.value;
    const last = lastCounted(this.counts.value, now);
    /** @type {string[]} */
    const parts = [];
    if (activity?.available === true) parts.push(t("fitness.live.steps", { count: numberText(activity.steps, language()) }));
    /** @type {{ id: string, label: string } | undefined} */
    let action;
    if (last !== null) {
      const target = this.exercises.value.find((row) => String(row.id) === String(last.exercise));
      if (target !== undefined) {
        const total = totalFor(this.counts.value, target.id, now);
        if (total !== null) parts.push(t("fitness.live.exercise", { total: numberText(total, language()), exercise: target.name }));
        action = { id: "add", label: "+" + String(amountsFor(target.step)[0] ?? 10) };
      }
    }
    const text = parts.join(" · ");
    if (text.length === 0) {
      await setLive(null);
      await setTile(null);
      return;
    }
    const sent = await setLive(action === undefined ? { label, text } : { label, text, action });
    if (!sent) await setTile({ eyebrow: label, text });
  }
}

export default new Fitness();
