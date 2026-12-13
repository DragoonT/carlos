import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import type { Position } from "../src/location.ts";
import { Workout, type WorkoutLocation } from "../src/workout.ts";
import type { SuspendHold } from "../src/suspend.ts";
import type { WorkoutControlEvent, WorkoutState } from "../contract.ts";

interface Event {
  name: string;
  value: unknown;
}

class FakeLocation implements WorkoutLocation {
  listener: ((position: Position) => void) | null = null;
  holds = 0;
  releases = 0;

  async hold(listener: (position: Position) => void): Promise<void> {
    this.listener = listener;
    this.holds += 1;
  }

  release(listener: (position: Position) => void): void {
    if (this.listener === listener) this.listener = null;
    this.releases += 1;
  }

  push(position: Position): void {
    if (this.listener !== null) this.listener(position);
  }
}

class FakeHold implements SuspendHold {
  released = false;

  release(): void {
    this.released = true;
  }
}

const flush = async (): Promise<void> => {
  for (let i = 0; i < 4; i += 1) await new Promise<void>((resolve) => setImmediate(resolve));
};

const at = (ms: number): Position => ({ latitude: -22.928, longitude: -43.173, accuracy: 5, altitude: 3, at: ms });

const withWorkout = async (run: (dir: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "os-workout-"));
  const dir = join(root, "state");
  mkdirSync(dir, { recursive: true });
  try {
    await run(dir);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

interface Made {
  workout: Workout;
  events: Event[];
  hold: FakeHold;
  states: () => WorkoutState | null;
}

const make = (dir: string, location: FakeLocation | null, now: () => number): Made => {
  const events: Event[] = [];
  const hold = new FakeHold();
  const workout = new Workout({
    dir,
    location,
    now,
    hold: () => hold,
    emit: (name, value) => events.push({ name, value }),
  });
  return { workout, events, hold, states: () => workout.state() };
};

const linesOf = (dir: string, app: string, id: string): Record<string, unknown>[] => {
  const text = readFileSync(join(dir, "workouts", app, id + ".jsonl"), "utf8");
  const lines: Record<string, unknown>[] = [];
  for (const line of text.split("\n")) {
    if (line.trim().length === 0) continue;
    lines.push(JSON.parse(line) as Record<string, unknown>);
  }
  return lines;
};

describe("the one workout", () => {
  it("runs one at a time, naming the app that holds it", async () => {
    await withWorkout(async (dir) => {
      const made = make(dir, null, () => 1000);
      const started = await made.workout.start("fitness", "run", false);
      assert.ok(started.id.length > 0);
      await assert.rejects(() => made.workout.start("runs", "walk", false), /a workout is already running in fitness/);
      assert.equal(made.hold.released, false);
    });
  });

  it("refuses another app's workout, and keeps its samples to its own folder", async () => {
    await withWorkout(async (dir) => {
      const made = make(dir, null, () => 1000);
      const { id } = await made.workout.start("fitness", "run", false);
      assert.throws(() => made.workout.update("runs", id, "Run", []), /runs has no workout /);
      assert.throws(() => made.workout.control("runs", id, "pause", "app"), /runs has no workout /);
      assert.throws(() => made.workout.samples("runs", id, 0), /runs has no workout /);
      assert.throws(() => made.workout.announce("runs", id, "Kilometre 1"), /runs has no workout /);
      assert.equal(made.workout.control("fitness", id, "end", "app"), true);
      assert.deepEqual(made.workout.samples("runs", id, 0), [], "another app's folder holds no samples");
    });
  });

  it("takes an update at most once a second, a title and four figures at most", async () => {
    let now = 1000;
    await withWorkout(async (dir) => {
      const made = make(dir, null, () => now);
      const { id } = await made.workout.start("fitness", "run", false);
      assert.equal(made.workout.update("fitness", id, "Run · 5.24 km", [{ label: "Pace", value: "5:21" }]), true);
      now += 500;
      assert.equal(made.workout.update("fitness", id, "too soon", []), false);
      now += 600;
      assert.equal(made.workout.update("fitness", id, "Run · 6.00 km", [
        { label: "Pace", value: "5:21" },
        { label: "Heart", value: "142" },
        { label: "Ascent", value: "31 m" },
        { label: "Split", value: "5:30" },
        { label: "Dropped", value: "no" },
      ]), true);
      const state = made.workout.state();
      assert.equal(state?.title, "Run · 6.00 km");
      assert.equal(state?.figures.length, 4);
    });
  });

  it("stops appending samples on pause, writes the marks, and resumes", async () => {
    let now = 5000;
    await withWorkout(async (dir) => {
      const location = new FakeLocation();
      const made = make(dir, location, () => now);
      const { id } = await made.workout.start("fitness", "run", true);
      await flush();
      assert.equal(location.holds, 1);

      location.push(at(now));
      now += 1000;
      location.push(at(now));
      await flush();
      assert.equal(made.workout.samples("fitness", id, 0).length, 2);

      now += 1000;
      assert.equal(made.workout.control("fitness", id, "pause", "lock"), true);
      assert.equal(made.workout.state()?.state, "paused");
      now += 1000;
      location.push(at(now));
      assert.equal(made.workout.samples("fitness", id, 0).length, 2, "a paused workout appends nothing");

      now += 1000;
      assert.equal(made.workout.control("fitness", id, "resume", "home"), true);
      now += 1000;
      location.push(at(now));
      assert.equal(made.workout.samples("fitness", id, 0).length, 3);

      const marks = linesOf(dir, "fitness", id).filter((line) => typeof line["mark"] === "string");
      assert.deepEqual(marks.map((line) => line["mark"]), ["pause", "resume"]);
      const controls = made.events.filter((event) => event.name === "workoutControl").map((event) => event.value as WorkoutControlEvent);
      assert.deepEqual(controls.map((control) => [control.action, control.from]), [["pause", "lock"], ["resume", "home"]]);
    });
  });

  it("ends by releasing suspend and the GPS hold, and keeps the file", async () => {
    let now = 9000;
    await withWorkout(async (dir) => {
      const location = new FakeLocation();
      const made = make(dir, location, () => now);
      const { id } = await made.workout.start("fitness", "walk", true);
      await flush();
      now += 1000;
      location.push(at(now));
      assert.equal(made.workout.control("fitness", id, "end", "app"), true);
      assert.equal(made.hold.released, true);
      assert.equal(location.releases, 1);
      assert.equal(made.workout.state(), null);
      assert.equal(made.workout.samples("fitness", id, 0).length, 1, "the samples stay after the end");
      const last = made.events.filter((event) => event.name === "workout").at(-1);
      assert.equal(last?.value, null);
    });
  });

  it("adds a heart reading to the next sample, and comes back paused with its samples after a restart", async () => {
    let now = 20000;
    await withWorkout(async (dir) => {
      const location = new FakeLocation();
      const made = make(dir, location, () => now);
      const { id } = await made.workout.start("fitness", "ride", true);
      await flush();
      location.push(at(now));
      now += 1000;
      made.workout.noteHeart(now, 142);
      location.push(at(now));
      await flush();

      const samples = made.workout.samples("fitness", id, 0);
      assert.equal(samples.length, 2);
      assert.equal(samples[0]?.bpm, undefined);
      assert.equal(samples[1]?.bpm, 142);

      const kept = new Workout({ dir, location, now: () => now, hold: () => new FakeHold(), emit: () => undefined });
      const state = kept.state();
      assert.equal(state?.state, "paused");
      assert.equal(state?.id, id);
      assert.equal(kept.samples("fitness", id, 0).length, 2);
      now += 1;
      assert.equal(kept.samples("fitness", id, now - 1001).length, 1, "since keeps only what came after it");
    });
  });

  it("announces at most once every 30 s", async () => {
    let now = 50000;
    await withWorkout(async (dir) => {
      const made = make(dir, null, () => now);
      const { id } = await made.workout.start("fitness", "run", false);
      assert.equal(made.workout.announce("fitness", id, "Kilometre 5 · 5:21"), true);
      now += 1000;
      assert.equal(made.workout.announce("fitness", id, "too soon"), false);
      now += 29001;
      assert.equal(made.workout.announce("fitness", id, "Kilometre 6 · 5:30"), true);
      const announced = made.events.filter((event) => event.name === "workoutAnnounce");
      assert.equal(announced.length, 2);
    });
  });
});
