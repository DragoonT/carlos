/**
 * The ranges an edit changed, over the timeline in amber until it goes stale.
 * A new edit replaces the mark; it clears itself after a few seconds.
 */
import { signal } from "@lightstart/light/signals";

/** @import { Signal } from "@lightstart/light/signals" */

/** @typedef {{ startMs: number, endMs: number }} EditRange */
/** @typedef {{ ranges: EditRange[], label: string, by: "carlos" | "tool" }} EditMarks */

/** How long a mark stays on the timeline, in milliseconds. */
export const EDIT_MARK_MS = 4000;

/** @type {Signal<EditMarks | null>} */
export const editMarks = signal(/** @type {EditMarks | null} */ (null));

/** @type {ReturnType<typeof setTimeout> | null} */
let clearTimer = null;

/**
 * Show the ranges an edit changed, replacing any mark already shown.
 * @param {EditMarks | null} marks
 * @param {number} [ttlMs]
 */
export const markEdit = (marks, ttlMs = EDIT_MARK_MS) => {
  if (clearTimer !== null) clearTimeout(clearTimer);
  clearTimer = null;
  editMarks.value = marks;
  if (marks === null) return;
  const timer = setTimeout(() => {
    clearTimer = null;
    editMarks.value = null;
  }, ttlMs);
  if (typeof timer === "object" && timer !== null && "unref" in timer && typeof timer.unref === "function") timer.unref();
  clearTimer = timer;
};
