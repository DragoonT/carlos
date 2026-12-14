/**
 * Whether the current week has its review. The Tasks unit reads this for the
 * "Review week N" row it derives, the way the old unit read the review
 * libraries directly.
 */
import studio from "../../../controllers/studio.js";
import { addDays, weekOf } from "../../../social/lib/week.js";
import { weekNumber } from "./review-note.js";
import { loadReviews } from "./reviews.js";

/** @typedef {{ start: string, number: number, end: string, reviewed: boolean }} ReviewWeek */

/**
 * The current review week, with `reviewed` true once a note for it exists.
 * A caller that draws the derived task adds a row when `reviewed` is false.
 * @param {number} [now]
 * @param {string} [tz] the audience timezone; the studio controller's when omitted
 * @returns {Promise<ReviewWeek>}
 */
export const reviewsDue = async (now = Date.now(), tz = studio.audienceTz()) => {
  const week = weekOf(new Date(now).toISOString(), tz, 0, now);
  const reviews = await loadReviews((day) => weekOf(day, tz, 0, now).start);
  return {
    start: week.start,
    number: weekNumber(week.start),
    end: addDays(week.start, 6),
    reviewed: reviews.some((entry) => entry.week === week.start),
  };
};
