/**
 * @file The workout in progress: choosing a kind, starting it with carlOS or with the browser's
 * own location, the moving clock, the samples, the lock's figures, the kilometre announcements,
 * pausing and lapping, a strength session's sets and rests, and the summary saved when it ends.
 * Recovery reopens the workout carlOS is still recording when the app starts again.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { language, t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import workoutModel from "../models/workout.js";
import setModel from "../models/set.js";
import fitness from "./fitness.js";
import {
  adjustedSamples,
  averageBpm,
  distanceMeters,
  elapsedSeconds,
  kilometreProgress,
  maxBpm,
  mergeSamples,
  movingSeconds,
  pauseOffset,
  splitRows,
  windowPace,
} from "../lib/workout.js";
import { zoneOf, zoneTimes } from "../lib/zones.js";
import {
  currentSetIndex,
  lastDoneFor,
  planFromRoutine,
  plannedSets,
  REST_STEP,
  stepKg,
  stepReps,
} from "../lib/strength.js";
import { clockText, kilometres, paceText, weekdayLong } from "../lib/format.js";
import {
  announce,
  connectHeart,
  end,
  heartDevices,
  lap,
  onHeartRate,
  onSample,
  onWorkoutControl,
  pause,
  pickHeart,
  resume,
  samples,
  startWorkout,
  updateWorkout,
  vibrate,
  workoutReady,
  workoutState,
  writeRecord,
} from "../lib/system.js";

/** @import { PlanExercise, PlannedSet, SetRow } from "../lib/strength.js" */
/** @import { Sample, Pause } from "../lib/workout.js" */

/** @typedef {{ at: number, bpm: number }} Beat */
/** @typedef {{ label: string, value: string }} Figure */
/** @typedef {{ id: string, system: boolean, kind: string, start: number, paused: boolean, pausedAt: number, pauses: Pause[], samples: Sample[], beats: Beat[], recordId: string, routineId: string, routineName: string, plan: PlanExercise[], lastSampleAt: number, announcedKm: number, lastAnnounceAt: number }} Active */
/** @typedef {{ total: number, startedAt: number, next: PlannedSet, nextKg: number, nextReps: number }} Rest */
/** @typedef {{ id: string | number, kind: string, start: number, movingSeconds: number, meters: number, avgBpm: number, maxBpm: number, title: string }} SavedWorkout */
/** @typedef {{ workout: SavedWorkout, samples: Sample[], splits: { meters: number, seconds: number }[], zones: number[], shared: boolean, kind: string, title: string }} Finished */
/** @typedef {{ meters: number, moving: number, elapsed: number, pace: string, bpm: number, zone: number, progress: import("../lib/workout.js").Progress, splits: import("../lib/splits.js").Split[], adjusted: Sample[], movingNowAt: number }} Metrics */
/** @typedef {{ rows: SetRow[], current: SetRow, currentPlan: PlannedSet, name: string, setNumber: number, setTotal: number, last: SetRow | null, next: PlannedSet | null, nextRow: SetRow | null }} StrengthView */

/** @param {number} at @returns {"night" | "morning" | "afternoon" | "evening"} */
const partOfDay = (at) => {
  const hour = new Date(at).getHours();
  if (hour < 5) return "night";
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  if (hour < 21) return "evening";
  return "night";
};

/** @returns {string} */
const newId = () => {
  const scope = /** @type {{ crypto?: { randomUUID?: () => string } }} */ (/** @type {unknown} */ (globalThis));
  if (typeof scope.crypto?.randomUUID === "function") return scope.crypto.randomUUID();
  return "fitness-" + String(Date.now()) + "-" + String(Math.random()).slice(2);
};

class Workout extends Controller {
  /** The clock the views and the lock read, moved once a second while a workout runs. @type {import("@lightstart/light/signals").Signal<number>} */
  now = signal(Date.now());
  /** The workout in progress, or null. @type {import("@lightstart/light/signals").Signal<Active | null>} */
  session = signal(/** @type {Active | null} */ (null));
  /** The workout just ended, for the summary. @type {import("@lightstart/light/signals").Signal<Finished | null>} */
  finished = signal(/** @type {Finished | null} */ (null));
  /** The rest in progress between strength sets. @type {import("@lightstart/light/signals").Signal<Rest | null>} */
  resting = signal(/** @type {Rest | null} */ (null));
  /** The kind the start screen has chosen. @type {import("@lightstart/light/signals").Signal<string>} */
  chosenKind = signal("run");
  /** The routine the start screen has chosen. @type {import("@lightstart/light/signals").Signal<string>} */
  chosenRoutine = signal("");
  /** The last GPS accuracy in metres, 0 while there is no fix. @type {import("@lightstart/light/signals").Signal<number>} */
  accuracy = signal(0);
  /** The sensor the person picked, or null. @type {import("@lightstart/light/signals").Signal<{ id: string, name: string, battery?: number } | null>} */
  heart = signal(/** @type {{ id: string, name: string, battery?: number } | null} */ (null));
  /** The latest heart rate, 0 when there is none. @type {import("@lightstart/light/signals").Signal<number>} */
  bpm = signal(0);
  /** A short line under the buttons, such as the Hold to end hint. @type {import("@lightstart/light/signals").Signal<string>} */
  hint = signal("");
  /** How far a Hold to end press has come, 0 to 1. @type {import("@lightstart/light/signals").Signal<number>} */
  hold = signal(0);
  /** Whether carlOS can run a workout with the lock block. @type {import("@lightstart/light/signals").Signal<boolean>} */
  system = signal(true);

  /** @type {ReturnType<typeof setInterval> | null} */
  _timer = null;
  /** @type {number | null} */
  _watch = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _hintTimer = null;
  /** @type {number | null} */
  _holdTimer = null;
  /** @type {number} */
  _holdStarted = 0;
  /** @type {boolean} */
  _polling = false;
  /** @type {boolean} */
  _restored = false;

  constructor() {
    super("workout");
  }

  connected() {
    this.$own(onWorkoutControl((/** @type {{ id: string, action: "pause" | "resume" | "lap" | "end", from: string }} */ control) => {
      const session = this.session.value;
      if (session === null || control.id !== session.id) return;
      if (control.action === "pause") this.pause();
      else if (control.action === "resume") this.resume();
      else if (control.action === "lap") this.lap();
      else void this.end();
    }));
    this.$own(onSample((/** @type {Sample & { id: string }} */ sample) => {
      const session = this.session.value;
      if (session === null || sample.id !== session.id) return;
      this._ingest([sample]);
    }));
    this.$own(onHeartRate((/** @type {{ device: string, at: number, bpm: number }} */ beat) => {
      this.bpm.value = beat.bpm;
      this._pushBeat(beat.at, beat.bpm);
    }));
    this._timer = setInterval(() => void this._tick(), 1000);
    this.$own(() => {
      if (this._timer !== null) clearInterval(this._timer);
      if (this._hintTimer !== null) clearTimeout(this._hintTimer);
      if (this._holdTimer !== null) clearInterval(this._holdTimer);
      this._clearWatch();
    });
    const loaded = Promise.resolve().then(async () => {
      try {
        await Promise.all([fitness.settingsRows.loaded(), fitness.routines.loaded(), fitness.exercises.loaded()]);
        this.chosenKind.value = fitness.lastKind();
        this.chosenRoutine.value = fitness.lastRoutineId();
        this.system.value = await workoutReady();
        await this._restore();
      } catch {}
    });
    return loaded;
  }

  /** @param {string} kind */
  choose(kind) {
    this.chosenKind.value = kind;
    if (kind === "strength" && this.chosenRoutine.value.length === 0) this.chosenRoutine.value = fitness.lastRoutineId();
  }

  /** @param {string} id */
  chooseRoutine(id) {
    this.chosenRoutine.value = id;
  }

  /** The routine the start screen names. @returns {{ id: string | number, name: string, exercises: unknown[] } | null} */
  chosenRoutineRow() {
    return fitness.routineFor(this.chosenRoutine.value || fitness.lastRoutineId());
  }

  /** The last, partial kilometre's seconds as a word for the announcement. @param {number} km @param {number} seconds @returns {string} */
  _announceLine(km, seconds) {
    return t("fitness.run.announce", { km: String(km), time: clockText(seconds) });
  }

  /** @param {number} at @param {number} bpm */
  _pushBeat(at, bpm) {
    const session = this.session.value;
    if (session === null) return;
    session.beats = [...session.beats, { at, bpm }];
    this.session.value = { ...session };
  }

  /** @param {Sample[]} incoming */
  _ingest(incoming) {
    const session = this.session.value;
    if (session === null) return;
    const merged = mergeSamples(session.samples, incoming);
    session.samples = merged;
    const last = merged[merged.length - 1];
    if (last !== undefined) {
      session.lastSampleAt = last.at;
      this.accuracy.value = last.accuracy ?? 0;
      if (typeof last.bpm === "number" && last.bpm > 0) {
        this.bpm.value = last.bpm;
        session.beats = [...session.beats, { at: last.at, bpm: last.bpm }];
      }
    }
    this.session.value = { ...session };
  }

  /** @param {Active} session @returns {Promise<void>} */
  async _poll(session) {
    if (!session.system || this._polling) return;
    this._polling = true;
    try {
      const answer = await samples(session.id, session.lastSampleAt > 0 ? session.lastSampleAt : session.start);
      if (answer.length > 0) this._ingest(answer);
    } finally {
      this._polling = false;
    }
  }

  /** @returns {Promise<void>} */
  async _tick() {
    this.now.value = Date.now();
    const session = this.session.value;
    if (session !== null) {
      if (!session.paused) await this._poll(session);
      this._updateLock(session);
      if (!session.paused) this._checkAnnouncements(session);
    }
    const resting = this.resting.value;
    if (resting !== null && this.restLeft() <= 0) await this.finishRest();
  }

  /** @param {string} kind @returns {Promise<boolean>} */
  async begin(kind) {
    if (this.session.value !== null) return false;
    await Promise.all([fitness.routines.loaded(), fitness.exercises.loaded(), fitness.settingsRows.loaded()]);
    const gps = kind !== "strength";
    let routineId = "";
    let routineName = "";
    /** @type {PlanExercise[]} */
    let plan = [];
    if (kind === "strength") {
      routineId = this.chosenRoutine.value || fitness.lastRoutineId();
      const routine = fitness.routineFor(routineId);
      if (routine === null) return false;
      routineName = routine.name;
      plan = planFromRoutine(routine.exercises, (id) => fitness.exerciseName(id));
      if (plan.length === 0) return false;
    }
    const id = await startWorkout({ kind, gps, heart: this.heart.value?.id });
    const start = Date.now();
    let recordId = "";
    if (kind === "strength") {
      const row = await workoutModel.add({ kind, start, title: routineName, seconds: 0, movingSeconds: 0, meters: 0, avgBpm: 0, maxBpm: 0, splits: [], zones: [] });
      recordId = String(row.id);
      await this._createSets(recordId, plan);
      await fitness.sets.refresh();
    }
    /** @type {Active} */
    const session = {
      id: id ?? "local-" + String(start),
      system: id !== null,
      kind,
      start,
      paused: false,
      pausedAt: 0,
      pauses: [],
      samples: [],
      beats: [],
      recordId,
      routineId,
      routineName,
      plan,
      lastSampleAt: 0,
      announcedKm: 0,
      lastAnnounceAt: 0,
    };
    this.session.value = session;
    this.finished.value = null;
    this.resting.value = null;
    this.now.value = start;
    if (id === null && gps) this._watchGeo();
    await fitness.rememberStart(kind, kind === "strength" ? routineId : undefined);
    this._updateLock(session);
    return true;
  }

  /**
   * @param {string} recordId
   * @param {PlanExercise[]} plan
   * @returns {Promise<void>}
   */
  async _createSets(recordId, plan) {
    let index = 0;
    for (const exercise of plan)
      for (let set = 1; set <= exercise.sets; set += 1) {
        await setModel.add({
          workout: recordId,
          exercise: exercise.exercise,
          index,
          kg: exercise.kg,
          reps: exercise.reps,
          done: false,
          at: 0,
        });
        index += 1;
      }

  }

  _watchGeo() {
    if (typeof navigator === "undefined" || navigator.geolocation === undefined) return;
    this._watch = navigator.geolocation.watchPosition((position) => {
      this._ingest([{
        at: position.timestamp,
        lat: position.coords.latitude,
        lon: position.coords.longitude,
        alt: position.coords.altitude ?? 0,
        accuracy: position.coords.accuracy ?? 0,
        speed: position.coords.speed ?? 0,
        heading: position.coords.heading ?? 0,
      }]);
    }, () => {}, { enableHighAccuracy: true });
  }

  _clearWatch() {
    if (this._watch !== null && typeof navigator !== "undefined" && navigator.geolocation !== undefined)
      navigator.geolocation.clearWatch(this._watch);

    this._watch = null;
  }

  pause() {
    const session = this.session.value;
    if (session === null || session.paused) return;
    if (session.system) void pause(session.id);
    const now = Date.now();
    session.paused = true;
    session.pausedAt = now;
    session.pauses = [...session.pauses, { from: now, to: null }];
    this.session.value = { ...session };
    this.now.value = now;
    this._updateLock(session);
  }

  resume() {
    const session = this.session.value;
    if (session === null || !session.paused) return;
    if (session.system) void resume(session.id);
    const now = Date.now();
    session.paused = false;
    session.pausedAt = 0;
    session.pauses = session.pauses.map((entry, index) => (index === session.pauses.length - 1 && entry.to === null ? { from: entry.from, to: now } : entry));
    this.session.value = { ...session };
    this.now.value = now;
    this._updateLock(session);
  }

  lap() {
    const session = this.session.value;
    if (session === null) return;
    if (session.system) void lap(session.id);
    this._showHint(t("fitness.run.lap"));
  }

  /** @returns {Promise<void>} */
  async end() {
    const session = this.session.value;
    if (session === null) return;
    const now = Date.now();
    const pauses = session.paused
      ? session.pauses.map((entry, index) => (index === session.pauses.length - 1 && entry.to === null ? { from: entry.from, to: now } : entry))
      : session.pauses;
    const adjusted = adjustedSamples(session.samples, pauses);
    const meters = distanceMeters(adjusted);
    const moving = movingSeconds(session.start, now, pauses);
    const elapsed = elapsedSeconds(session.start, now);
    const splits = splitRows(adjusted).map((row) => ({ meters: Math.round(row.meters), seconds: Math.round(row.seconds) }));
    const beats = session.beats.map((beat) => ({ at: beat.at, lat: 0, lon: 0, bpm: beat.bpm }));
    const avg = Math.round(averageBpm(beats));
    const highest = Math.round(maxBpm(beats));
    const zones = zoneTimes(session.beats, fitness.maxHeartRate());
    const title = session.kind === "strength"
      ? session.routineName
      : t("fitness.done.autoTitle", {
        weekday: weekdayLong(session.start, language()),
        part: t("fitness.done.part." + partOfDay(session.start)),
        kind: t("fitness.kind." + session.kind).toLocaleLowerCase(language()),
      });
    const patch = {
      end: now,
      seconds: Math.round(elapsed),
      movingSeconds: Math.round(moving),
      meters: Math.round(meters),
      avgBpm: avg,
      maxBpm: highest,
      title,
      splits,
      zones,
    };
    /** @type {SavedWorkout} */
    let saved;
    if (session.recordId.length > 0) {
      await workoutModel.edit(session.recordId, patch);
      saved = { id: session.recordId, kind: session.kind, start: session.start, movingSeconds: patch.movingSeconds, meters: patch.meters, avgBpm: avg, maxBpm: highest, title };
    } else {
      const row = await workoutModel.add({ kind: session.kind, start: session.start, ...patch });
      saved = { id: row.id, kind: session.kind, start: session.start, movingSeconds: patch.movingSeconds, meters: patch.meters, avgBpm: avg, maxBpm: highest, title };
    }
    await fitness.workouts.refresh();
    if (session.system) void end(session.id);
    this._clearWatch();
    this.session.value = null;
    this.resting.value = null;
    this.bpm.value = 0;
    this.accuracy.value = 0;
    const sets = session.kind === "strength"
      ? this._setRows(session)
        .filter((row) => row.done)
        .map((row) => ({ exercise: fitness.exerciseName(row.exercise), reps: row.reps, kg: row.kg }))
      : undefined;
    const recordWorkout = newId();
    const shared = await writeRecord({
      workout: {
        id: recordWorkout,
        kind: session.kind,
        start: session.start,
        end: now,
        seconds: patch.seconds,
        movingSeconds: patch.movingSeconds,
        meters: patch.meters,
        avgBpm: avg,
        maxBpm: highest,
        title,
        ...(sets === undefined ? {} : { sets }),
      },
      route: {
        id: newId(),
        workout: recordWorkout,
        points: session.samples.map((sample) => [sample.at, sample.lat, sample.lon, sample.alt ?? 0]),
      },
    }).catch(() => false);
    this.finished.value = { workout: saved, samples: session.samples, splits, zones, shared, kind: session.kind, title };
    this._showHint("");
    navigate("/done");
    await Promise.resolve();
  }

  /** @returns {Metrics | null} */
  metrics() {
    const session = this.session.value;
    if (session === null) return null;
    const now = this.now.value;
    const adjusted = adjustedSamples(session.samples, session.pauses);
    const meters = distanceMeters(adjusted);
    const moving = movingSeconds(session.start, now, session.pauses);
    const elapsed = elapsedSeconds(session.start, now);
    const movingNowAt = now - pauseOffset(now, session.pauses);
    const pace = windowPace(adjusted, movingNowAt);
    const paceMeters = pace.meters > 0 ? pace.meters : meters;
    const paceSeconds = pace.meters > 0 ? pace.seconds : moving;
    const bpmValue = this.bpm.value;
    return {
      meters,
      moving,
      elapsed,
      pace: paceText(paceMeters, paceSeconds),
      bpm: bpmValue,
      zone: zoneOf(bpmValue, fitness.maxHeartRate()),
      progress: kilometreProgress(adjusted, movingNowAt),
      splits: splitRows(adjusted),
      adjusted,
      movingNowAt,
    };
  }

  /** The rest left in seconds. @returns {number} */
  restLeft() {
    const resting = this.resting.value;
    if (resting === null) return 0;
    return Math.max(0, resting.total - (this.now.value - resting.startedAt) / 1000);
  }

  /** @returns {Promise<void>} */
  async finishRest() {
    if (this.resting.value === null) return;
    this.resting.value = null;
    void vibrate("win");
    navigate("/strength");
    await Promise.resolve();
  }

  /** @returns {Promise<void>} */
  async skipRest() {
    if (this.resting.value === null) return;
    this.resting.value = null;
    navigate("/strength");
    await Promise.resolve();
  }

  addRest() {
    const resting = this.resting.value;
    if (resting === null) return;
    this.resting.value = { ...resting, total: resting.total + REST_STEP };
  }

  /** Every set row the app keeps. @returns {SetRow[]} */
  _allSetRows() {
    return fitness.sets.value.map((row) => /** @type {SetRow} */ (/** @type {unknown} */ (row)));
  }

  /** The current workout's set rows, in order. @param {Active} session @returns {SetRow[]} */
  _setRows(session) {
    return this._allSetRows()
      .filter((row) => String(row.workout) === session.recordId)
      .sort((left, right) => left.index - right.index);
  }

  /** @returns {SetRow | null} */
  _currentRow() {
    const session = this.session.value;
    if (session === null || session.kind !== "strength") return null;
    const rows = this._setRows(session);
    const index = currentSetIndex(rows);
    return index < 0 ? null : (rows[index] ?? null);
  }

  /** @param {number} direction @returns {Promise<void>} */
  async adjustKg(direction) {
    const row = this._currentRow();
    if (row === null) return;
    await setModel.edit(row.id, { kg: stepKg(row.kg, direction) });
    await fitness.sets.refresh();
  }

  /** @param {number} direction @returns {Promise<void>} */
  async adjustReps(direction) {
    const row = this._currentRow();
    if (row === null) return;
    await setModel.edit(row.id, { reps: stepReps(row.reps, direction) });
    await fitness.sets.refresh();
  }

  /** @returns {Promise<void>} */
  async doneSet() {
    const session = this.session.value;
    if (session === null || session.kind !== "strength") return;
    const rows = this._setRows(session);
    const index = currentSetIndex(rows);
    if (index < 0) {
      await this.end();
      return;
    }
    const row = rows[index];
    if (row === undefined) return;
    const planned = plannedSets(session.plan);
    const currentPlan = planned.find((set) => set.index === row.index);
    const nextPlan = planned.find((set) => set.index === row.index + 1);
    const nextRow = rows.find((entry) => entry.index === row.index + 1);
    await setModel.edit(row.id, { done: true, at: Date.now() });
    await fitness.sets.refresh();
    if (nextPlan === undefined) {
      await this.end();
      return;
    }
    this.resting.value = {
      total: currentPlan?.rest ?? 60,
      startedAt: Date.now(),
      next: nextPlan,
      nextKg: nextRow?.kg ?? nextPlan.kg,
      nextReps: nextRow?.reps ?? nextPlan.reps,
    };
    this.now.value = Date.now();
    this._updateLock(session);
    navigate("/rest");
  }

  /** @returns {StrengthView | null} */
  strengthView() {
    const session = this.session.value;
    if (session === null || session.kind !== "strength") return null;
    const rows = this._setRows(session);
    const index = currentSetIndex(rows);
    if (index < 0) return null;
    const current = rows[index];
    if (current === undefined) return null;
    const planned = plannedSets(session.plan);
    const currentPlan = planned.find((set) => set.index === current.index);
    if (currentPlan === undefined) return null;
    const nextPlan = planned.find((set) => set.index === current.index + 1) ?? null;
    const nextRow = rows.find((entry) => entry.index === current.index + 1) ?? null;
    const exerciseRows = rows.filter((row) => String(row.exercise) === String(current.exercise));
    const setNumber = exerciseRows.findIndex((row) => row.index === current.index) + 1;
    return {
      rows: exerciseRows,
      current,
      currentPlan,
      name: currentPlan.name,
      setNumber,
      setTotal: exerciseRows.length,
      last: lastDoneFor(this._allSetRows(), current.exercise, session.recordId),
      next: nextPlan,
      nextRow,
    };
  }

  /** The exercise after the one in progress, or null. @returns {PlanExercise | null} */
  nextExercise() {
    const session = this.session.value;
    const view = this.strengthView();
    if (session === null || view === null) return null;
    const index = session.plan.findIndex((entry) => String(entry.exercise) === String(view.current.exercise));
    return index < 0 ? null : (session.plan[index + 1] ?? null);
  }

  /** @param {string} text */
  showHint(text) {
    this._showHint(text);
  }

  /** @param {string} text */
  _showHint(text) {
    this.hint.value = text;
    if (this._hintTimer !== null) clearTimeout(this._hintTimer);
    if (text.length === 0) return;
    this._hintTimer = setTimeout(() => {
      this.hint.value = "";
      this._hintTimer = null;
    }, 1600);
  }

  /** @param {Active} session */
  _updateLock(session) {
    if (!session.system) return;
    const lang = language();
    if (session.kind === "strength") {
      const view = this.strengthView();
      const figures = [
        { label: t("fitness.lock.set"), value: view === null ? "—" : String(view.setNumber) + " / " + String(view.setTotal) },
        { label: t("fitness.lock.rest"), value: this.resting.value === null ? "—" : clockText(this.restLeft()) },
      ];
      void updateWorkout(session.id, session.routineName, figures);
      return;
    }
    const metrics = this.metrics();
    if (metrics === null) return;
    const title = t("fitness.kind." + session.kind) + " · " + kilometres(metrics.meters, lang) + " km";
    /** @type {Figure[]} */
    const figures = [
      { label: t("fitness.lock.time"), value: clockText(metrics.moving) },
      { label: t("fitness.lock.pace"), value: metrics.pace },
      { label: t("fitness.lock.heart"), value: metrics.bpm > 0 ? String(Math.round(metrics.bpm)) + " bpm" : "—" },
    ];
    void updateWorkout(session.id, title, figures);
  }

  /** @param {Active} session */
  _checkAnnouncements(session) {
    if (!session.system) return;
    const metrics = this.metrics();
    if (metrics === null) return;
    const completed = Math.floor(metrics.meters / 1000);
    if (completed <= session.announcedKm) return;
    const now = Date.now();
    if (now - session.lastAnnounceAt < 30000) return;
    const row = metrics.splits[completed - 1];
    session.announcedKm = completed;
    session.lastAnnounceAt = now;
    this.session.value = { ...session };
    void announce(session.id, this._announceLine(completed, row?.seconds ?? 0));
    void vibrate("win");
  }

  /** @returns {Promise<void>} */
  async _restore() {
    if (this._restored) return;
    this._restored = true;
    const state = await workoutState();
    if (state === null || state.app !== "fitness" || this.session.value !== null || this.finished.value !== null) return;
    const recovered = await samples(state.id, state.startedAt);
    const now = Date.now();
    const kind = state.kind;
    /** @type {PlanExercise[]} */
    let plan = [];
    let routineId = "";
    const recordId = "";
    if (kind === "strength") {
      const routine = fitness.routineFor(fitness.lastRoutineId());
      if (routine !== null) {
        routineId = String(routine.id);
        plan = planFromRoutine(routine.exercises, (id) => fitness.exerciseName(id));
      }
    }
    /** @type {Active} */
    const session = {
      id: state.id,
      system: true,
      kind,
      start: state.startedAt,
      paused: state.state === "paused",
      pausedAt: state.state === "paused" ? now : 0,
      pauses: state.state === "paused" ? [{ from: now, to: null }] : [],
      samples: recovered,
      beats: [],
      recordId,
      routineId,
      routineName: state.title,
      plan,
      lastSampleAt: recovered[recovered.length - 1]?.at ?? state.startedAt,
      announcedKm: 0,
      lastAnnounceAt: 0,
    };
    this.session.value = session;
    this.now.value = now;
    this._showHint(t("fitness.run.recovered"));
    navigate(kind === "strength" ? "/strength" : "/run");
  }

  /** The path the running workout's screen answers. @returns {string} */
  path() {
    const session = this.session.value;
    if (session !== null && session.kind === "strength") return "/strength";
    return "/run";
  }

  /** Pick a heart-rate sensor and start listening to it. @returns {Promise<boolean>} */
  async pickStrap() {
    const device = await pickHeart();
    if (device === null) return false;
    const result = await connectHeart(device.id);
    if (!result.ok) return false;
    const owned = await heartDevices();
    const found = owned.find((entry) => entry.id === device.id);
    this.heart.value = { id: device.id, name: device.name, ...(found?.battery === undefined ? {} : { battery: found.battery }) };
    return true;
  }

  /** @param {string} title @returns {Promise<void>} */
  async editTitle(title) {
    const finished = this.finished.value;
    if (finished === null) return;
    const trimmed = title.trim();
    if (trimmed.length === 0) return;
    await workoutModel.edit(finished.workout.id, { title: trimmed });
    await fitness.workouts.refresh();
    this.finished.value = { ...finished, title: trimmed, workout: { ...finished.workout, title: trimmed } };
  }

  /** @returns {Promise<void>} */
  async removeFinished() {
    const finished = this.finished.value;
    if (finished === null) return;
    await workoutModel.remove(finished.workout.id);
    await fitness.workouts.refresh();
    this.finished.value = null;
    navigate("/");
  }
}

export default new Workout();
