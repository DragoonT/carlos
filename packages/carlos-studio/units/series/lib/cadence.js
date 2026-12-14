/**
 * When a series runs: the next run after an instant, every run in a window,
 * the instant a run starts filling, and the cadence in words. Wall-clock
 * dates and times read in the cadence's timezone. Pure.
 */
import { utcISOToZoned, zonedTimeToUtcISO } from "../../../lib/tz.js";

/** @import { SeriesCadence } from "../../../types.ts" */

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const DEFAULT_ANCHOR = "2024-01-01";
const DEFAULT_TIME = "16:00";
const MAX_RUNS = 500;

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** @param {string} date @returns {number} */
const dayNumber = (date) => {
  const [y, m, d] = date.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
};

/** @param {number} n @returns {string} */
const dateOf = (n) => new Date(n * DAY_MS).toISOString().slice(0, 10);

/** @param {number} n */
const weekdayOf = (n) => new Date(n * DAY_MS).getUTCDay();

/** @param {number} year @param {number} month */
const daysInMonth = (year, month) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

/** @param {SeriesCadence} cadence */
const tzOf = (cadence) => cadence.tz || Intl.DateTimeFormat().resolvedOptions().timeZone;

/** @param {SeriesCadence} cadence */
const timeOf = (cadence) => (/^\d{1,2}:\d{2}$/.test(cadence.time || "") ? cadence.time : DEFAULT_TIME);

/** @param {SeriesCadence} cadence */
const weekdayFor = (cadence) => {
  const n = Number(cadence.weekday);
  return Number.isInteger(n) && n >= 0 && n <= 6 ? n : 5;
};

/** @param {SeriesCadence} cadence @param {number} n */
const runsOn = (cadence, n) => {
  if (weekdayOf(n) !== weekdayFor(cadence)) return false;
  if (cadence.every !== "2-weeks") return true;
  const anchor = dayNumber(cadence.anchor || DEFAULT_ANCHOR);
  const first = anchor + ((weekdayFor(cadence) - weekdayOf(anchor) + 7) % 7);
  return n >= first && (n - first) % 14 === 0;
};

/** @param {SeriesCadence} cadence @param {number} year @param {number} month */
const monthDay = (cadence, year, month) => {
  const last = daysInMonth(year, month);
  if (cadence.day === "last") return last;
  const n = Number(cadence.day);
  return Math.min(Number.isInteger(n) && n >= 1 ? n : 1, last);
};

/**
 * The first run strictly after `afterIso`; null for a cadence that runs after each event.
 * @param {SeriesCadence} cadence
 * @param {string} afterIso
 * @returns {string | null}
 */
export const nextRun = (cadence, afterIso) => {
  if (!cadence || cadence.every === "after-event") return null;
  const after = Date.parse(afterIso);
  const tz = tzOf(cadence);
  const time = timeOf(cadence);
  const start = dayNumber(utcISOToZoned(new Date(after).toISOString(), tz).date);
  if (cadence.every === "month") {
    const [y, m] = dateOf(start).split("-").map(Number);
    for (let i = 0; i < 14; i++) {
      const year = y + Math.floor((m - 1 + i) / 12);
      const month = (m - 1 + i) % 12;
      const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(monthDay(cadence, year, month)).padStart(2, "0")}`;
      const at = zonedTimeToUtcISO(date, time, tz);
      if (at && Date.parse(at) > after) return at;
    }
    return null;
  }
  for (let n = start - 1; n <= start + 15; n++) {
    if (!runsOn(cadence, n)) continue;
    const at = zonedTimeToUtcISO(dateOf(n), time, tz);
    if (at && Date.parse(at) > after) return at;
  }
  return null;
};

/**
 * Every run at or after `fromIso` and before `toIso`.
 * @param {SeriesCadence} cadence
 * @param {string} fromIso
 * @param {string} toIso
 * @returns {string[]}
 */
export const runsBetween = (cadence, fromIso, toIso) => {
  const end = Date.parse(toIso);
  /** @type {string[]} */
  const out = [];
  let at = nextRun(cadence, new Date(Date.parse(fromIso) - 1).toISOString());
  while (at && Date.parse(at) < end && out.length < MAX_RUNS) {
    out.push(at);
    at = nextRun(cadence, at);
  }
  return out;
};

/**
 * When a run starts filling: `hours` before it.
 * @param {string} atIso
 * @param {number} hours
 */
export const leadStart = (atIso, hours) => new Date(Date.parse(atIso) - (Number(hours) || 0) * HOUR_MS).toISOString();

/** @param {number} n */
const ordinal = (n) => {
  const rest = n % 100;
  if (rest >= 11 && rest <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] || "th"}`;
};

/**
 * The cadence in words: "Every Friday 16:00", "Monthly on the 1st".
 * @param {SeriesCadence | null | undefined} cadence
 */
export const describeCadence = (cadence) => {
  if (!cadence) return "";
  if (cadence.every === "after-event") return "After each event";
  if (cadence.every === "month") return cadence.day === "last" ? "Monthly on the last day" : `Monthly on the ${ordinal(Number(cadence.day) || 1)}`;
  const day = WEEKDAYS[weekdayFor(cadence)];
  return cadence.every === "2-weeks" ? `Every other ${day} ${timeOf(cadence)}` : `Every ${day} ${timeOf(cadence)}`;
};

/**
 * The calendar day of an instant in `tz`, as "YYYY-MM-DD".
 * @param {string} atIso
 * @param {string} [tz]
 */
export const dateKey = (atIso, tz) => utcISOToZoned(atIso, tz || Intl.DateTimeFormat().resolvedOptions().timeZone).date;
