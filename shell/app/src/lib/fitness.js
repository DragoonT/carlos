/**
 * @file Fitness's pure pieces and the little state the shell keeps for it: the kinds of the shared
 * record an access sheet's switches cover, the picker's state from a scan, the step-counting choice,
 * and the last line a workout asked the lock to show. No DOM and no backend, so it is tested under
 * node; the controllers own the requests and the views draw them.
 */
import { signal } from "@lightstart/light/signals";

/** How long the Bluetooth picker scans for a heart-rate sensor, in seconds. */
export const HEART_SCAN_SECONDS = 8;

/** The `setting` row field that keeps all-day step counting on or off. */
export const STEPS_FIELD = "fitnessSteps";

/**
 * One switch of the fitness access sheet: the record kinds it covers, whether it is offered for
 * reading and for writing, and whether it starts on (the workouts and routes an app usually wants).
 * @typedef {{ id: string, kinds: string[], read: boolean, write: boolean, preferred: boolean }} ScopeSwitch
 */

/** Every switch, in the order the sheets show them. `day` is read only, written by the system. */
export const SCOPE_SWITCHES = Object.freeze(/** @type {ScopeSwitch[]} */ ([
  { id: "workouts", kinds: ["workout", "route"], read: true, write: true, preferred: true },
  { id: "heart", kinds: ["pulse"], read: true, write: true, preferred: false },
  { id: "counts", kinds: ["count"], read: true, write: true, preferred: false },
  { id: "steps", kinds: ["day"], read: true, write: false, preferred: false },
]));

/**
 * The switches a grant offers: a read grant has every kind, a write grant has all but the day's
 * steps, which only the system writes.
 * @param {string} permission
 * @returns {ScopeSwitch[]}
 */
export const switchesFor = (permission) =>
  SCOPE_SWITCHES.filter((entry) => (permission === "fitness:write" ? entry.write : entry.read));

/**
 * The switches' starting choice: only the workouts and routes, which an app is likely to use.
 * @param {string} permission
 * @returns {Record<string, boolean>}
 */
export const defaultSwitches = (permission) => {
  /** @type {Record<string, boolean>} */
  const out = {};
  for (const entry of switchesFor(permission)) out[entry.id] = entry.preferred;
  return out;
};

/**
 * The record kinds the switches turn on, in the table's order.
 * @param {Record<string, boolean>} switches
 * @param {string} permission
 * @returns {string[]}
 */
export const kindsFromSwitches = (switches, permission) => {
  /** @type {string[]} */
  const kinds = [];
  for (const entry of switchesFor(permission)) if (switches[entry.id] === true) kinds.push(...entry.kinds);
  return kinds;
};

/**
 * The switches a kept scope shows: one is on when every kind it covers is in the grant.
 * @param {ReadonlyArray<string>} kinds
 * @param {string} permission
 * @returns {Record<string, boolean>}
 */
export const switchesFromKinds = (kinds, permission) => {
  const set = new Set(kinds);
  /** @type {Record<string, boolean>} */
  const out = {};
  for (const entry of switchesFor(permission)) out[entry.id] = entry.kinds.every((kind) => set.has(kind));
  return out;
};

/**
 * The `since` a grant records: 0 when the person allowed earlier workouts, else the moment of the
 * grant.
 * @param {boolean} earlier
 * @param {number} now
 * @returns {number}
 */
export const sinceFor = (earlier, now) => (earlier ? 0 : now);

/**
 * What a heart-rate picker shows: an error, the devices found, the scan under way, or nothing found.
 * @param {{ scanning: boolean, devices: ReadonlyArray<unknown>, error: string }} state
 * @returns {"error" | "devices" | "scanning" | "empty"}
 */
export const heartPickerState = ({ scanning, devices, error }) => {
  if (devices.length > 0) return "devices";
  if (scanning) return "scanning";
  return error.length > 0 ? "error" : "empty";
};

/**
 * A sensor's name, or "" when it broadcasts none.
 * @param {{ id?: string, name: string }} device
 * @returns {string}
 */
export const heartDeviceName = (device) => device.name.trim();

/**
 * Whether all-day step counting is on; the field's default is on, so a setting row without it reads
 * as on.
 * @param {unknown} saved
 * @returns {boolean}
 */
export const stepsOn = (saved) => {
  if (typeof saved !== "object" || saved === null) return true;
  return /** @type {Record<string, unknown>} */ (saved)[STEPS_FIELD] !== false;
};

/** The last line a workout asked the lock to show, drawn there for a moment; the lock reads it. */
export const lastAnnouncement = signal("");

/** How long an announced line stands in for the workout's title, in milliseconds. */
export const ANNOUNCEMENT_MS = 4000;

/**
 * The title the lock and the home give the running workout: the line it just announced, for four
 * seconds from when it arrived, and the app's own title after.
 * @param {string} title
 * @param {{ text: string, at: number } | null} announcement
 * @param {number} now
 * @returns {string}
 */
export const announcedTitle = (title, announcement, now) => {
  if (announcement === null || announcement.text.length === 0) return title;
  return now < announcement.at + ANNOUNCEMENT_MS ? announcement.text : title;
};
