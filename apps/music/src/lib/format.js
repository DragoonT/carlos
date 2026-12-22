/**
 * @file Words the views share: counts pluralised and numbers grouped in the language the app
 * draws in, the reading line, how long a group of songs runs, and a problem's sentence.
 */
import { language, t } from "@lightstart/i18n";
import { durationUnits, numberText, problemKey } from "./music.js";

/**
 * @param {string} key
 * @param {number} count
 * @returns {string}
 */
const count = (key, count) => t(key, { count, total: numberText(count, language()) });

/** @param {number} value @returns {string} */
export const recordCount = (value) => count("music.counts.records", value);

/** @param {number} value @returns {string} */
export const songCount = (value) => count("music.counts.songs", value);

/**
 * @param {number} done
 * @param {number} total
 * @returns {string}
 */
export const readingLine = (done, total) =>
  t("music.reading.line", {
    count: total,
    done: numberText(done, language()),
    total: numberText(total, language()),
  });

/**
 * A length of time as its largest useful units: `41 min`, `9 h 20 min`.
 * @param {number} seconds
 * @returns {string}
 */
export const durationText = (seconds) => {
  const { hours, minutes } = durationUnits(seconds);
  if (hours > 0) return minutes > 0 ? t("music.duration.hoursMinutes", { hours, minutes }) : t("music.duration.hours", { hours });
  return t("music.duration.minutes", { minutes });
};

/** @param {"" | "missing" | "damaged" | "slow"} problem @returns {string} */
export const problemText = (problem) => t(problemKey(problem));

/** @param {Array<{ duration: number }>} tracks @returns {number} */
export const totalDuration = (tracks) => tracks.reduce((sum, track) => sum + (Number.isFinite(track.duration) && track.duration > 0 ? track.duration : 0), 0);
