/**
 * A weekly review note as pure functions: the three written sections read
 * from and written into its markdown body, the week's number and date range,
 * and the list of weeks the Reviews page draws with each one's state. No DOM,
 * no `the app`.
 */

/** @import { ReviewSections } from "../types.ts" */

const DAY_MS = 86_400_000;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const REVIEW_SECTIONS = /** @type {const} */ ([
  { key: "worked", heading: "What worked" },
  { key: "didNot", heading: "What did not" },
  { key: "change", heading: "One change for next week" },
]);

/** @param {string} line */
const headingOf = (line) => /^##\s+(.*)$/.exec(line.trim())?.[1]?.trim() ?? null;

/** @param {string} text */
const clean = (text) => {
  const trimmed = text.trim();
  return /^-\s*$/.test(trimmed) ? "" : trimmed;
};

/**
 * The text under each of the three headings, empty when a heading is missing.
 * @param {string | null | undefined} body
 * @returns {ReviewSections}
 */
export const readSections = (body) => {
  const lines = String(body || "").split("\n");
  /** @type {Record<string, string>} */
  const out = { worked: "", didNot: "", change: "" };
  for (const { key, heading } of REVIEW_SECTIONS) {
    const start = lines.findIndex((line) => headingOf(line) === heading);
    if (start === -1) continue;
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++)
      if (headingOf(lines[i]) != null) {
        end = i;
        break;
      }
    out[key] = clean(lines.slice(start + 1, end).join("\n"));
  }
  return { worked: out.worked, didNot: out.didNot, change: out.change };
};

/**
 * The body with each given section's text in place under its heading; a
 * heading the body lacks is appended.
 * @param {string | null | undefined} body
 * @param {Partial<ReviewSections>} sections
 */
export const writeSections = (body, sections) => {
  let lines = String(body || "").split("\n");
  for (const { key, heading } of REVIEW_SECTIONS) {
    const text = sections[key];
    if (text == null) continue;
    const block = ["", text.trim() || "-", ""];
    const start = lines.findIndex((line) => headingOf(line) === heading);
    if (start === -1) {
      while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
      lines = [...lines, ...(lines.length ? [""] : []), `## ${heading}`, ...block];
      continue;
    }
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++)
      if (headingOf(lines[i]) != null) {
        end = i;
        break;
      }
    lines = [...lines.slice(0, start + 1), ...block, ...lines.slice(end)];
  }
  while (lines.length > 1 && !lines[lines.length - 1].trim() && !lines[lines.length - 2].trim()) lines.pop();
  return lines.join("\n");
};

/** @param {string} key @param {number} n */
const addDays = (key, n) => new Date(Date.parse(`${key}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);

/**
 * The ISO week number of the week that starts on `start`.
 * @param {string} start "YYYY-MM-DD"
 */
export const weekNumber = (start) => {
  const mid = new Date(Date.parse(`${addDays(start, 3)}T00:00:00Z`));
  const thursday = new Date(mid.getTime() + (3 - ((mid.getUTCDay() + 6) % 7)) * DAY_MS);
  const jan1 = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  return Math.floor((thursday.getTime() - jan1) / DAY_MS / 7) + 1;
};

/**
 * "20 to 26 September", or "27 September to 3 October" across a month end.
 * @param {string} start
 */
export const weekRange = (start) => {
  const end = addDays(start, 6);
  const day = (/** @type {string} */ key) => Number(key.slice(8));
  const month = (/** @type {string} */ key) => MONTHS[Number(key.slice(5, 7)) - 1];
  return month(start) === month(end)
    ? `${day(start)} to ${day(end)} ${month(end)}`
    : `${day(start)} ${month(start)} to ${day(end)} ${month(end)}`;
};

/**
 * The week a review note belongs to: its `week` field, else the week of the
 * date its path starts with.
 * @param {{ week?: unknown, path: string }} note
 * @param {(day: string) => string} startOf the start of the week holding a day
 * @returns {string | null}
 */
export const noteWeek = (note, startOf) => {
  if (typeof note.week === "string" && /^\d{4}-\d{2}-\d{2}$/.test(note.week)) return note.week;
  const date = /(\d{4}-\d{2}-\d{2})/.exec(note.path)?.[1];
  return date ? startOf(date) : null;
};

/**
 * The weeks the Reviews page lists, the current one first: each with its
 * number, its review when one was written, and its state (`now` for the
 * current week, `done` once a past week has a review, `skipped` otherwise).
 * @template {{ week: string | null, sections: ReviewSections }} R
 * @param {R[]} reviews
 * @param {string} current the current week's start
 * @param {number} [count]
 * @returns {{ start: string, number: number, state: "now" | "done" | "skipped", review: R | null }[]}
 */
export const weekRows = (reviews, current, count = 6) =>
  Array.from({ length: count }, (_, i) => {
    const start = addDays(current, -7 * i);
    const review = reviews.find((entry) => entry.week === start) ?? null;
    return { start, number: weekNumber(start), state: i === 0 ? "now" : review ? "done" : "skipped", review };
  });

/**
 * The line a week's row shows: the first line of its one change, else a word
 * on where the week stands.
 * @param {{ state: string, review: { sections: ReviewSections } | null }} row
 */
export const decisionLine = (row) => {
  const change = row.review?.sections.change.split("\n").map((line) => line.replace(/^[-*]\s*/, "").trim()).find(Boolean);
  if (change) return change;
  if (row.state === "now") return row.review ? "Review started" : "Numbers ready";
  return row.review ? "No change written" : "No review";
};
