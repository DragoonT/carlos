/**
 * @file The one workout on the phone: an app starts it, the system keeps it running with the
 * screen off, records the route through `location.ts`, and shows what the app says on the lock and
 * the home. The samples go to `<state>/workouts/<app>/<id>.jsonl`, so a frame that died reads them
 * back; the running workout itself is `<state>/workout.json` and comes back paused after a restart.
 * Only one workout runs at a time, and it holds suspend from its start to its end.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import type { Position } from "./location.ts";
import type { WorkoutControlEvent, WorkoutFigure, WorkoutKind, WorkoutSample, WorkoutState } from "../contract.ts";
import { numberOf, recordOf, textOf } from "../host/check.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { asyncMethod, defineService, method, type Service } from "../host/service.ts";
import { holdSuspend, type SuspendHold } from "./suspend.ts";

/** The GPS hold a workout takes: a listener for each position read, released when it ends. */
export interface WorkoutLocation {
  hold(listener: (position: Position) => void, intervalMs?: number): void | Promise<void>;
  release(listener: (position: Position) => void): void;
}

export interface WorkoutOptions {
  /** The state folder; the workout and its samples live under it. */
  dir: string;
  location?: WorkoutLocation | null;
  now?: () => number;
  hold?: (why: string) => SuspendHold;
  emit?: (event: string, value: unknown) => void;
  log?: (text: string) => void;
}

interface PendingHeart {
  at: number;
  bpm: number;
}

interface CurrentWorkout {
  id: string;
  app: string;
  kind: WorkoutKind;
  state: "recording" | "paused";
  startedAt: number;
  title: string;
  figures: WorkoutFigure[];
  gps: { on: boolean; fix: boolean; accuracy: number };
  requestedGps: boolean;
}

const KINDS: WorkoutKind[] = ["run", "walk", "ride", "strength", "other"];
const ACTIONS = ["pause", "resume", "lap", "end"];
const FROM = ["app", "lock", "home"];

const isKind = (value: string): value is WorkoutKind => KINDS.includes(value as WorkoutKind);
const isAction = (value: string): value is "pause" | "resume" | "lap" | "end" => ACTIONS.includes(value);
const isFrom = (value: string): value is "app" | "lock" | "home" => FROM.includes(value);

/** Text trimmed and cut to `limit` characters. */
const clipped = (value: unknown, limit: number): string => (typeof value === "string" ? value.trim().slice(0, limit) : "");

/** A path part an app or an id may be, with anything else replaced so it cannot leave its folder. */
const part = (value: string): string => value.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || "_";

/** Up to four `{ label, value }` figures, each cut to 40 characters. */
const figuresOf = (value: unknown): WorkoutFigure[] => {
  if (!Array.isArray(value)) return [];
  const figures: WorkoutFigure[] = [];
  for (const item of value) {
    if (figures.length >= 4) break;
    const record = recordOf(item);
    if (record === null) continue;
    figures.push({ label: clipped(record["label"], 40), value: clipped(record["value"], 40) });
  }
  return figures;
};

/** A sample as the file keeps it, read back for a frame that died. */
const sampleOf = (record: Record<string, unknown>): WorkoutSample => {
  const sample: WorkoutSample = {
    at: numberOf(record, "at", 0),
    lat: numberOf(record, "lat", 0),
    lon: numberOf(record, "lon", 0),
    alt: numberOf(record, "alt", 0),
    accuracy: numberOf(record, "accuracy", 0),
    speed: numberOf(record, "speed", 0),
    heading: numberOf(record, "heading", 0),
  };
  const bpm = numberOf(record, "bpm", 0);
  if (bpm > 0) sample.bpm = bpm;
  return sample;
};

export class Workout {
  private dir: string;
  private location: WorkoutLocation | null;
  private clock: () => number;
  private hold: (why: string) => SuspendHold;
  private emit: (event: string, value: unknown) => void;
  private log: (text: string) => void;
  private current: CurrentWorkout | null = null;
  private suspend: SuspendHold | null = null;
  private listener: ((position: Position) => void) | null = null;
  private pendingHeart: PendingHeart | null = null;
  private lastUpdateAt = 0;
  private lastAnnounceAt = 0;

  constructor(options: WorkoutOptions) {
    this.dir = options.dir;
    this.location = options.location ?? null;
    this.clock = options.now ?? (() => Date.now());
    this.hold = options.hold ?? ((why) => holdSuspend(why));
    this.emit = options.emit ?? (() => undefined);
    this.log = options.log ?? ((text) => process.stderr.write("carlos-shell: " + text + "\n"));
    this.restore();
  }

  private file(): string {
    return join(this.dir, "workout.json");
  }

  private folder(app: string): string {
    return join(this.dir, "workouts", part(app));
  }

  private sampleFile(app: string, id: string): string {
    return join(this.folder(app), part(id) + ".jsonl");
  }

  /** Bring back the workout a restart interrupted, as paused. */
  private restore(): void {
    const record = recordOf(readJson(this.file()));
    if (record === null) return;
    const id = textOf(record, "id");
    const app = textOf(record, "app");
    const kind = textOf(record, "kind");
    if (id.length === 0 || app.length === 0 || !isKind(kind)) return;
    const gps = recordOf(record["gps"]);
    const on = gps !== null && gps["on"] === true;
    const figures: WorkoutFigure[] = [];
    if (Array.isArray(record["figures"])) {
      for (const item of record["figures"]) {
        const figure = recordOf(item);
        if (figure === null) continue;
        if (figures.length >= 4) break;
        figures.push({ label: textOf(figure, "label"), value: textOf(figure, "value") });
      }
    }
    this.current = {
      id,
      app,
      kind,
      state: "paused",
      startedAt: numberOf(record, "startedAt", 0),
      title: textOf(record, "title"),
      figures,
      gps: { on, fix: gps !== null && gps["fix"] === true, accuracy: numberOf(gps ?? {}, "accuracy", 0) },
      requestedGps: on,
    };
    this.lastUpdateAt = this.clock() - 1000;
    this.lastAnnounceAt = this.clock() - 30000;
    this.save();
  }

  private save(): void {
    const current = this.current;
    if (current === null) {
      rmSync(this.file(), { force: true });
      return;
    }
    const figures: Record<string, unknown>[] = [];
    for (const figure of current.figures) figures.push({ label: figure.label, value: figure.value });
    writeJson(this.file(), {
      id: current.id,
      app: current.app,
      kind: current.kind,
      state: current.state,
      startedAt: current.startedAt,
      title: current.title,
      figures,
      gps: { on: current.gps.on, fix: current.gps.fix, accuracy: current.gps.accuracy },
    });
  }

  /** What the lock and the home show of the current workout, or null. */
  state(): WorkoutState | null {
    const current = this.current;
    if (current === null) return null;
    const figures: WorkoutFigure[] = [];
    for (const figure of current.figures) figures.push({ label: figure.label, value: figure.value });
    return {
      id: current.id,
      app: current.app,
      kind: current.kind,
      state: current.state,
      startedAt: current.startedAt,
      title: current.title,
      figures,
      gps: { on: current.gps.on, fix: current.gps.fix, accuracy: current.gps.accuracy },
    };
  }

  private announceState(): void {
    this.emit("workout", this.state());
  }

  private newId(): string {
    return "workout-" + this.clock().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }

  /**
   * Start the one workout; a second fails with the app holding it. Holds suspend and, with `gps`,
   * takes the GPS at about 1 Hz until the workout ends.
   * @param app the app that started it
   * @param kind run, walk, ride, strength or other
   * @param gps whether to record the route
   * @param heart a picked heart-rate sensor, for the later Bluetooth module
   */
  async start(app: string, kind: string, gps: boolean, heart = ""): Promise<{ id: string }> {
    if (this.current !== null) throw new Error("a workout is already running in " + this.current.app);
    if (app.trim().length === 0) throw new Error("app must not be empty");
    if (!isKind(kind)) throw new Error("kind must be run, walk, ride, strength or other");
    const id = this.newId();
    this.current = {
      id,
      app: app.trim(),
      kind,
      state: "recording",
      startedAt: this.clock(),
      title: "",
      figures: [],
      gps: { on: gps, fix: false, accuracy: 0 },
      requestedGps: gps,
    };
    this.pendingHeart = null;
    this.lastUpdateAt = this.clock() - 1000;
    this.lastAnnounceAt = this.clock() - 30000;
    this.suspend = this.hold("a workout is running");
    this.save();
    if (gps) void this.watchGps();
    this.announceState();
    void heart;
    return { id };
  }

  private async watchGps(): Promise<void> {
    const location = this.location;
    if (location === null || this.listener !== null) return;
    const listener = (position: Position): void => this.sample(position);
    this.listener = listener;
    try {
      await location.hold(listener, 1000);
    } catch (error) {
      this.log("the workout's GPS did not start: " + (error instanceof Error ? error.message : String(error)));
    }
  }

  private stopGps(): void {
    const listener = this.listener;
    if (listener === null) return;
    this.listener = null;
    if (this.location !== null) this.location.release(listener);
  }

  private append(app: string, id: string, value: Record<string, unknown>): void {
    mkdirSync(this.folder(app), { recursive: true });
    appendFileSync(this.sampleFile(app, id), JSON.stringify(value) + "\n");
  }

  private sample(position: Position): void {
    const current = this.current;
    if (current === null || current.state !== "recording") return;
    const at = this.clock();
    const sample: WorkoutSample = {
      at,
      lat: position.latitude,
      lon: position.longitude,
      alt: position.altitude ?? 0,
      accuracy: position.accuracy,
      speed: 0,
      heading: 0,
    };
    const line: Record<string, unknown> = { at, lat: sample.lat, lon: sample.lon, alt: sample.alt, accuracy: sample.accuracy, speed: 0, heading: 0 };
    if (this.pendingHeart !== null) {
      sample.bpm = this.pendingHeart.bpm;
      line["bpm"] = this.pendingHeart.bpm;
      this.pendingHeart = null;
    }
    this.append(current.app, current.id, line);
    if (!current.gps.fix) {
      current.gps.fix = true;
      current.gps.accuracy = position.accuracy;
      this.save();
      this.announceState();
    } else {
      current.gps.accuracy = position.accuracy;
    }
    this.emit("workoutSample", { id: current.id, ...sample });
  }

  /** Add a heart reading to the next sample; the later Bluetooth module calls this. */
  noteHeart(at: number, bpm: number): void {
    if (!Number.isFinite(bpm) || bpm <= 0) return;
    this.pendingHeart = { at, bpm: Math.round(bpm) };
  }

  /** What the lock and the home show: a title and up to four figures, at most once a second. */
  update(app: string, id: string, title: string, figures: unknown): boolean {
    const current = this.current;
    if (current === null) return false;
    if (current.app !== app) throw new Error(app + " has no workout " + id);
    if (current.id !== id) return false;
    const now = this.clock();
    if (now - this.lastUpdateAt < 1000) return false;
    this.lastUpdateAt = now;
    current.title = clipped(title, 60);
    current.figures = figuresOf(figures);
    this.save();
    this.announceState();
    return true;
  }

  /**
   * Pause, resume, lap or end, from the app, the lock or the home. A pause and a resume are marks
   * in the sample file; an end lets suspend and the GPS go and keeps the file.
   */
  control(app: string, id: string, action: string, from: string): boolean {
    const current = this.current;
    if (current === null) return false;
    if (current.app !== app) throw new Error(app + " has no workout " + id);
    if (current.id !== id) return false;
    if (!isAction(action) || !isFrom(from)) return false;
    const now = this.clock();
    if (action === "pause") {
      if (current.state === "recording") {
        current.state = "paused";
        this.append(current.app, current.id, { mark: "pause", at: now });
        this.save();
        this.announceState();
      }
    } else if (action === "resume") {
      if (current.state === "paused") {
        current.state = "recording";
        this.append(current.app, current.id, { mark: "resume", at: now });
        this.save();
        if (this.suspend === null) this.suspend = this.hold("a workout is running");
        if (current.requestedGps) void this.watchGps();
        this.announceState();
      }
    } else if (action === "lap") {
      this.append(current.app, current.id, { mark: "lap", at: now });
      this.announceState();
    } else {
      this.finish();
    }
    if (from !== "app") {
      const event: WorkoutControlEvent = { id, action, from };
      this.emit("workoutControl", event);
    }
    return true;
  }

  private finish(): void {
    this.stopGps();
    const suspend = this.suspend;
    this.suspend = null;
    if (suspend !== null) suspend.release();
    this.pendingHeart = null;
    this.current = null;
    this.save();
    this.announceState();
  }

  /** The samples kept after `since` (ms), at most 5,000, for a frame that died. */
  samples(app: string, id: string, since: number): WorkoutSample[] {
    const current = this.current;
    if (current !== null && current.app !== app) throw new Error(app + " has no workout " + id);
    const path = this.sampleFile(app, id);
    if (!existsSync(path)) return [];
    let text = "";
    try {
      text = readFileSync(path, "utf8");
    } catch {
      return [];
    }
    const samples: WorkoutSample[] = [];
    for (const line of text.split("\n")) {
      if (line.trim().length === 0) continue;
      let value: unknown = null;
      try {
        value = JSON.parse(line) as unknown;
      } catch {
        continue;
      }
      const record = recordOf(value);
      if (record === null || record["mark"] !== undefined) continue;
      const sample = sampleOf(record);
      if (sample.at <= since) continue;
      samples.push(sample);
      if (samples.length >= 5000) break;
    }
    return samples;
  }

  /** Say a line on the lock, at most once every 30 s; false when it was too soon. */
  announce(app: string, id: string, text: string): boolean {
    const current = this.current;
    if (current === null) return false;
    if (current.app !== app) throw new Error(app + " has no workout " + id);
    if (current.id !== id) return false;
    const now = this.clock();
    if (now - this.lastAnnounceAt < 30000) return false;
    this.lastAnnounceAt = now;
    this.emit("workoutAnnounce", { id, text: clipped(text, 80) });
    return true;
  }
}

export const workoutService = (workout: Workout): Service =>
  defineService({
    name: "workout",
    methods: [
      asyncMethod("workoutStart", ["string", "string", "boolean", "value"], (args) => workout.start(args.str(0), args.str(1), args.bool(2), args.str(3))),
      method("workoutUpdate", ["string", "string", "string", "value"], (args) => workout.update(args.str(0), args.str(1), args.str(2), args.value(3))),
      method("workoutControl", ["string", "string", "string", "string"], (args) => workout.control(args.str(0), args.str(1), args.str(2), args.str(3))),
      method("workoutSamples", ["string", "string", "number"], (args) => workout.samples(args.str(0), args.str(1), args.num(2))),
      method("workoutAnnounce", ["string", "string", "string"], (args) => workout.announce(args.str(0), args.str(1), args.str(2))),
      method("workoutState", [], () => workout.state()),
    ],
    events: ["workoutSample", "workoutControl", "workout", "workoutAnnounce"],
  });
