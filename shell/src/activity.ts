/**
 * @file The day's steps and active minutes, from the step counter a phone exposes through IIO
 * (`in_steps_input`, enabled with `in_steps_en`). The counter is cumulative, so each reading adds
 * the steps since the last one to the current hour; a counter that went backwards was reset, and
 * is counted from zero. A day lives in `<state>/activity.json` for two years, and each day is a
 * `day` row in the backend's model store as well, which apps read. Without a counter the day is
 * unavailable, not zero. "Active minutes" is a proxy: a read whose steps average at least 60 a
 * minute marks the minutes it covers as active. Settings › Privacy › Fitness keeps counting on or
 * off; while it is off the counter is not read, and the gap's steps are never counted.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { onChange } from "@lightstart/light/model";
import dayModel from "@carlos/models/day.ts";
import settingModel from "@carlos/models/setting.ts";
import type { ActivityDay, ActivityToday } from "../contract.ts";
import { numberOf, recordOf, textOf } from "../host/check.ts";
import { readJson, writeJson } from "../host/json-file.ts";
import { defineService, method, type Service } from "../host/service.ts";

export interface ActivityOptions {
  /** The state folder. */
  dir: string;
  /** The sysfs root a test replaces with a temporary folder. */
  sysfs?: string;
  now?: () => number;
  emit?: (event: string, value: unknown) => void;
}

/** The person's one `setting` row, as the Settings backend names it. */
const SETTINGS_ID = "device";
/** How often today's `day` row is written at most, in ms. */
const ROW_INTERVAL = 60000;
/** How many times the setting is asked for again before the default (on) stands. */
const SETTING_TRIES = 10;

const DAY = 24 * 60 * 60 * 1000;
const TWO_YEARS = 730 * DAY;
const MAX_DAYS = 366;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const pad = (value: number): string => String(value).padStart(2, "0");

/** A moment as a local calendar day, YYYY-MM-DD. */
const dateText = (ms: number): string => {
  const date = new Date(ms);
  return String(date.getFullYear()) + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
};

/** A day with 24 hourly counts. */
const emptyDay = (date: string): ActivityDay => ({ date, steps: 0, activeMinutes: 0, byHour: new Array<number>(24).fill(0) });

const zeros = (): number[] => new Array<number>(24).fill(0);

/** A day as the `day` model's row. */
const dayRecord = (day: ActivityDay): Record<string, unknown> => ({
  date: day.date,
  steps: day.steps,
  activeMinutes: day.activeMinutes,
  byHour: [...day.byHour],
});

const unavailable = (): ActivityToday => ({ available: false, steps: 0, activeMinutes: 0, byHour: zeros() });

/** A stored day back as one, with exactly 24 hours. */
const dayOf = (value: unknown): ActivityDay | null => {
  const record = recordOf(value);
  if (record === null) return null;
  const date = textOf(record, "date");
  if (!DATE.test(date)) return null;
  const byHour = zeros();
  const hours = record["byHour"];
  if (Array.isArray(hours)) {
    const list = hours as unknown[];
    for (let hour = 0; hour < 24 && hour < list.length; hour += 1) {
      const value = list[hour];
      if (typeof value === "number" && Number.isFinite(value)) byHour[hour] = value;
    }
  }
  return {
    date,
    steps: numberOf(record, "steps", 0),
    activeMinutes: numberOf(record, "activeMinutes", 0),
    byHour,
  };
};

export class Activity {
  private dir: string;
  private sysfs: string;
  private clock: () => number;
  private emit: (event: string, value: unknown) => void;
  private days = new Map<string, ActivityDay>();
  private lastCounter = 0;
  private lastAt = 0;
  private hasLast = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private stopWatching: (() => void) | null = null;
  /** Whether Settings › Privacy › Fitness keeps counting; on until the row says otherwise. */
  private enabled = true;
  /** Whether the setting row has been read (or the default stood after a store that never opened). */
  private settingRead = false;
  private settingTries = 0;
  /** A read after the switch came back on is a new baseline, so the gap's steps are not counted. */
  private baselineNext = false;
  /** The `day` rows: the day they were last synced for, today's row id, and whether the past ones are in. */
  private rowDay = "";
  private rowId: string | null = null;
  private pastRows = false;
  private lastRowAt = 0;
  private pending: Promise<void> = Promise.resolve();

  constructor(options: ActivityOptions) {
    this.dir = options.dir;
    this.sysfs = options.sysfs ?? "/sys";
    this.clock = options.now ?? (() => Date.now());
    this.emit = options.emit ?? (() => undefined);
    this.load();
  }

  private file(): string {
    return join(this.dir, "activity.json");
  }

  private load(): void {
    const record = recordOf(readJson(this.file()));
    if (record === null) return;
    if (Array.isArray(record["days"])) {
      for (const item of record["days"]) {
        const day = dayOf(item);
        if (day !== null) this.days.set(day.date, day);
      }
    }
    const last = recordOf(record["last"]);
    if (last !== null) {
      this.lastCounter = numberOf(last, "counter", 0);
      this.lastAt = numberOf(last, "at", 0);
      this.hasLast = last["at"] !== undefined;
    }
    this.prune();
  }

  private save(): void {
    const days: ActivityDay[] = [];
    for (const day of this.days.values()) {
      const byHour: number[] = [];
      for (const value of day.byHour) byHour.push(value);
      days.push({ date: day.date, steps: day.steps, activeMinutes: day.activeMinutes, byHour });
    }
    days.sort((left, right) => (left.date < right.date ? -1 : left.date > right.date ? 1 : 0));
    writeJson(this.file(), { days, last: { counter: this.lastCounter, at: this.lastAt } });
  }

  private prune(): void {
    const cutoff = dateText(this.clock() - TWO_YEARS);
    for (const date of [...this.days.keys()]) if (date < cutoff) this.days.delete(date);
  }

  /** The step counter's file, enabling it first, or null when this machine has none. */
  private counterPath(): string | null {
    const base = join(this.sysfs, "bus", "iio", "devices");
    let names: string[];
    try {
      names = readdirSync(base);
    } catch {
      return null;
    }
    for (const name of names) {
      if (!name.startsWith("iio:device")) continue;
      const input = join(base, name, "in_steps_input");
      if (!existsSync(input)) continue;
      const enable = join(base, name, "in_steps_en");
      try {
        if (existsSync(enable) && readFileSync(enable, "utf8").trim() !== "1") writeFileSync(enable, "1");
      } catch {
        // The device went away between listing and enabling; the read below says so.
      }
      return input;
    }
    return null;
  }

  /** The counter's cumulative value, or null when there is no counter. */
  private counter(): number | null {
    const path = this.counterPath();
    if (path === null) return null;
    try {
      const value = Number(readFileSync(path, "utf8").trim());
      return Number.isFinite(value) ? value : null;
    } catch {
      return null;
    }
  }

  /**
   * Read the counter once: add the delta since the last read to this hour, mark active minutes,
   * keep two years of days, and say the day changed. While counting is off the counter is not read
   * and the day is unavailable.
   */
  read(): ActivityToday {
    if (!this.enabled) {
      this.scheduleRows(this.days.get(dateText(this.clock())) ?? emptyDay(dateText(this.clock())), false, false);
      return unavailable();
    }
    const counter = this.counter();
    if (counter === null) return unavailable();
    const now = this.clock();
    const date = dateText(now);
    let day = this.days.get(date);
    if (day === undefined) {
      day = emptyDay(date);
      this.days.set(date, day);
    }
    let changed = false;
    if (this.hasLast && !this.baselineNext) {
      const delta = counter < this.lastCounter ? counter : counter - this.lastCounter;
      const elapsed = this.lastAt > 0 ? Math.max(1, Math.round((now - this.lastAt) / 60000)) : 1;
      if (delta > 0) {
        const hour = new Date(now).getHours();
        day.steps += delta;
        day.byHour[hour] = (day.byHour[hour] ?? 0) + delta;
        // An average of 60 steps a minute or more counts the minutes it covers as active.
        if (delta / elapsed >= 60) day.activeMinutes += elapsed;
        changed = true;
      }
    }
    this.baselineNext = false;
    this.lastCounter = counter;
    this.lastAt = now;
    this.hasLast = true;
    this.prune();
    this.save();
    const today: ActivityToday = { available: true, steps: day.steps, activeMinutes: day.activeMinutes, byHour: [...day.byHour] };
    this.scheduleRows(day, true, changed);
    if (changed) this.emit("activity", today);
    return today;
  }

  /** Today's steps, active minutes and hours; unavailable and zero without a counter or with counting off. */
  today(): ActivityToday {
    if (!this.enabled) return unavailable();
    if (this.counterPath() === null) return unavailable();
    const day = this.days.get(dateText(this.clock()));
    if (day === undefined) return { available: true, steps: 0, activeMinutes: 0, byHour: zeros() };
    return { available: true, steps: day.steps, activeMinutes: day.activeMinutes, byHour: [...day.byHour] };
  }

  /**
   * Keep the `day` rows in the backend's model store: today's row when its figures changed, at
   * most once a minute, and the past days `activity.json` already holds, once if missing.
   */
  private scheduleRows(day: ActivityDay, writeToday: boolean, changed: boolean): void {
    const next = (): Promise<void> => this.writeRows(day, writeToday, changed).catch(() => undefined);
    this.pending = this.pending.then(next, next);
  }

  private async writeRows(day: ActivityDay, writeToday: boolean, changed: boolean): Promise<void> {
    if (this.rowDay !== day.date) {
      this.rowDay = day.date;
      this.rowId = null;
      this.pastRows = false;
      this.lastRowAt = 0;
    }
    if (writeToday) {
      if (this.rowId === null) {
        const existing = await dayModel.get({ where: { date: day.date } });
        if (existing !== null) this.rowId = String(existing["id"]);
        else {
          const added = await dayModel.add(dayRecord(day));
          this.rowId = String(added["id"]);
          this.lastRowAt = this.clock();
        }
      }
      if (this.rowId !== null && changed) {
        const now = this.clock();
        if (now - this.lastRowAt >= ROW_INTERVAL) {
          await dayModel.edit(this.rowId, dayRecord(day));
          this.lastRowAt = now;
        }
      }
    }
    if (this.pastRows) return;
    const kept = new Set<string>();
    for (const row of await dayModel.getAll({})) {
      const date = row["date"];
      if (typeof date === "string") kept.add(date);
    }
    for (const past of this.days.values()) {
      if (past.date >= day.date || kept.has(past.date)) continue;
      await dayModel.add(dayRecord(past));
    }
    this.pastRows = true;
  }

  /** Wait for the pending writes to the `day` rows; tests and an orderly stop use it. */
  flush(): Promise<void> {
    return this.pending;
  }

  /** Read the setting once, keeping counting on unless the row's `fitnessSteps` is false. */
  private async loadEnabled(): Promise<void> {
    try {
      const row = recordOf(await settingModel.get(SETTINGS_ID));
      this.settingRead = true;
      this.setEnabled(row === null || row["fitnessSteps"] !== false);
      this.read();
    } catch {
      // The model store is not open yet; ask again, and after a while let the default (on) stand.
      if (this.settingRead) return;
      this.settingTries += 1;
      if (this.settingTries >= SETTING_TRIES) {
        this.settingRead = true;
        this.read();
        return;
      }
      setTimeout(() => {
        void this.loadEnabled();
      }, 2000);
    }
  }

  /**
   * Settings › Privacy › Fitness turned all-day counting on or off. Off stops reading the counter;
   * on starts again from the counter's value now, so the steps in between are never counted.
   * @param on whether counting is on
   */
  setEnabled(on: boolean): void {
    if (on === this.enabled) return;
    this.enabled = on;
    if (on) this.baselineNext = true;
  }

  /** The kept days from `from` to `to` (YYYY-MM-DD), at most 366; a longer span is refused. */
  daysBetween(from: string, to: string): ActivityDay[] {
    if (!DATE.test(from) || !DATE.test(to)) throw new Error("from and to must be YYYY-MM-DD");
    const start = Date.parse(from + "T00:00:00Z");
    const end = Date.parse(to + "T00:00:00Z");
    if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) throw new Error("from must be before to");
    const count = Math.round((end - start) / DAY) + 1;
    if (count > MAX_DAYS) throw new Error("at most 366 days");
    const days: ActivityDay[] = [];
    for (const day of this.days.values()) {
      if (day.date < from || day.date > to) continue;
      days.push({ date: day.date, steps: day.steps, activeMinutes: day.activeMinutes, byHour: [...day.byHour] });
    }
    days.sort((left, right) => (left.date < right.date ? -1 : left.date > right.date ? 1 : 0));
    return days;
  }

  /** Read the step-counting setting once and the counter; the backend's start calls it. */
  async open(): Promise<void> {
    await this.loadEnabled();
  }

  /** Read once now and every 60 s while the shell runs, following the step-counting setting. */
  start(): void {
    void this.open();
    if (this.stopWatching === null) this.stopWatching = onChange("setting", undefined, () => void this.loadEnabled());
    if (this.timer !== null) return;
    this.timer = setInterval(() => {
      if (this.settingRead) this.read();
      else void this.loadEnabled();
    }, 60000);
  }

  /** The screen came on: read at once, since the counter kept counting while the phone slept. */
  resume(): void {
    if (this.settingRead) this.read();
    else void this.loadEnabled();
  }

  stop(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.stopWatching !== null) {
      this.stopWatching();
      this.stopWatching = null;
    }
  }
}

export const activityService = (activity: Activity): Service =>
  defineService({
    name: "activity",
    methods: [
      method("activityToday", [], () => activity.today()),
      method("activityDays", ["string", "string"], (args) => activity.daysBetween(args.str(0), args.str(1))),
    ],
    events: ["activity"],
  });
