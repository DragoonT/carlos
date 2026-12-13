import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { Activity } from "../src/activity.ts";
import type { ActivityToday } from "../contract.ts";

const at = (hours: number, minutes: number): number => new Date(2026, 11, 12, hours, minutes).getTime();

const withActivity = async (run: (dir: string, sysfs: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "os-activity-"));
  const dir = join(root, "state");
  const sysfs = join(root, "sys");
  mkdirSync(dir, { recursive: true });
  mkdirSync(sysfs, { recursive: true });
  try {
    await run(dir, sysfs);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const device = (sysfs: string): string => join(sysfs, "bus", "iio", "devices", "iio:device0");

const setCounter = (sysfs: string, value: number): void => {
  const folder = device(sysfs);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "in_steps_input"), String(value));
  writeFileSync(join(folder, "in_steps_en"), "0");
};

describe("the step counter", () => {
  it("adds each read's delta to the current hour and marks active minutes", async () => {
    await withActivity(async (dir, sysfs) => {
      const events: ActivityToday[] = [];
      let now = at(10, 5);
      setCounter(sysfs, 100);
      const activity = new Activity({ dir, sysfs, now: () => now, emit: (_name, value) => events.push(value as ActivityToday) });

      const first = activity.read();
      assert.equal(first.available, true);
      assert.equal(first.steps, 0, "the first read is the baseline");
      assert.equal(events.length, 0, "a baseline is not a change");

      now = at(10, 6);
      setCounter(sysfs, 170);
      const second = activity.read();
      assert.equal(second.steps, 70);
      assert.equal(second.byHour[10], 70);
      assert.equal(second.activeMinutes, 1);
      assert.equal(events.length, 1);

      now = at(11, 0);
      setCounter(sysfs, 190);
      const third = activity.read();
      assert.equal(third.steps, 90);
      assert.equal(third.byHour[10], 70);
      assert.equal(third.byHour[11], 20);
      assert.equal(third.activeMinutes, 1, "20 steps over a gap is not an active minute");
      assert.deepEqual(activity.today(), third);
    });
  });

  it("counts from zero when the counter went backwards", async () => {
    await withActivity(async (dir, sysfs) => {
      let now = at(9, 0);
      setCounter(sysfs, 500);
      const activity = new Activity({ dir, sysfs, now: () => now });
      activity.read();

      now = at(9, 1);
      setCounter(sysfs, 30);
      const after = activity.read();
      assert.equal(after.steps, 30);
      assert.equal(after.byHour[9], 30);
    });
  });

  it("is unavailable and zero without a counter", async () => {
    await withActivity(async (dir, sysfs) => {
      const activity = new Activity({ dir, sysfs, now: () => at(12, 0) });
      const today = activity.read();
      assert.deepEqual(today, { available: false, steps: 0, activeMinutes: 0, byHour: new Array<number>(24).fill(0) });
      assert.deepEqual(activity.today(), today);
    });
  });

  it("refuses more than 366 days, and keeps two years", async () => {
    await withActivity(async (dir, sysfs) => {
      setCounter(sysfs, 10);
      const days = [];
      for (let index = 0; index < 400; index += 1) {
        const date = new Date(Date.UTC(2025, 0, 1) + index * 86400000).toISOString().slice(0, 10);
        days.push({ date, steps: index, activeMinutes: 0, byHour: new Array<number>(24).fill(0) });
      }
      writeFileSync(join(dir, "activity.json"), JSON.stringify({ days, last: { counter: 10, at: at(12, 0) } }));
      const activity = new Activity({ dir, sysfs, now: () => at(12, 0) });

      assert.throws(() => activity.daysBetween("2025-01-01", "2026-01-02"), /at most 366 days/);
      const kept = activity.daysBetween("2025-01-01", "2025-12-31");
      assert.equal(kept.length, 365);
      assert.equal(kept[0]?.date, "2025-01-01");
    });
  });
});
