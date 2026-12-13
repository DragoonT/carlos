/**
 * @file Fitness's formatting: numbers, clocks, durations, pace and the captions under a day's
 * counts, in the language the app is drawing in. Kept outside the views so it can be tested.
 */

/**
 * The `Intl` locale behind an app language.
 * @param {string} [language]
 * @returns {string}
 */
export const localeOf = (language = "en") => (language === "pt" ? "pt-BR" : "en-GB");

/** @param {number} value @returns {string} */
const pad = (value) => String(value).padStart(2, "0");

/**
 * A whole number with the language's grouping: `6,240` in English, `6.240` in Portuguese.
 * @param {number} value
 * @param {string} [language]
 * @returns {string}
 */
export const numberText = (value, language = "en") => new Intl.NumberFormat(localeOf(language)).format(Math.round(value));

/**
 * A duration as a clock: `28:41`, or `1:02:03` past an hour.
 * @param {number} seconds
 * @returns {string}
 */
export const clockText = (seconds) => {
  const total = Math.max(0, Math.round(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = total % 60;
  return hours > 0 ? String(hours) + ":" + pad(minutes) + ":" + pad(rest) : String(minutes) + ":" + pad(rest);
};

/**
 * A duration as words: `31 min`, or `3 h 28 min` past an hour.
 * @param {number} seconds
 * @returns {string}
 */
export const longDuration = (seconds) => {
  const total = Math.max(0, Math.round(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.round((total % 3600) / 60);
  if (hours === 0) return String(minutes) + " min";
  return String(hours) + " h " + String(minutes) + " min";
};

/**
 * The clock a moment falls at: `09:10`, following the language's own digits.
 * @param {number} at
 * @param {string} [language]
 * @returns {string}
 */
export const clockOf = (at, language = "en") => new Intl.DateTimeFormat(localeOf(language), { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(at));

/**
 * A day as `2 Dec` in English.
 * @param {number} at
 * @param {string} [language]
 * @returns {string}
 */
export const shortDate = (at, language = "en") => new Intl.DateTimeFormat(localeOf(language), { day: "numeric", month: "short" }).format(new Date(at)).replace(/\.$/, "");

/**
 * A day with its weekday: `Wed 2 Dec` in English.
 * @param {number} at
 * @param {string} [language]
 * @returns {string}
 */
export const weekdayDate = (at, language = "en") => new Intl.DateTimeFormat(localeOf(language), { weekday: "short", day: "numeric", month: "short" }).format(new Date(at)).replace(/,/g, "");

/**
 * The weekday's full name: `Wednesday` in English.
 * @param {number} at
 * @param {string} [language]
 * @returns {string}
 */
export const weekdayLong = (at, language = "en") => new Intl.DateTimeFormat(localeOf(language), { weekday: "long" }).format(new Date(at));

/**
 * The pace in seconds per kilometre, or 0 when there is no distance.
 * @param {number} meters
 * @param {number} seconds
 * @returns {number}
 */
export const paceSecondsPerKm = (meters, seconds) => {
  if (!Number.isFinite(meters) || !Number.isFinite(seconds) || meters <= 0 || seconds <= 0) return 0;
  return seconds / (meters / 1000);
};

/**
 * A pace as `min:sec` per kilometre, or an em dash when there is none.
 * @param {number} meters
 * @param {number} seconds
 * @returns {string}
 */
export const paceText = (meters, seconds) => {
  const pace = paceSecondsPerKm(meters, seconds);
  if (pace <= 0) return "—";
  const minutes = Math.floor(pace / 60);
  const rest = Math.round(pace % 60);
  return rest === 60 ? String(minutes + 1) + ":00" : String(minutes) + ":" + pad(rest);
};

/**
 * A distance in kilometres, with at most two decimals: `5.24`.
 * @param {number} meters
 * @param {string} [language]
 * @returns {string}
 */
export const kilometres = (meters, language = "en") => new Intl.NumberFormat(localeOf(language), { minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(Math.max(0, meters) / 1000);

/**
 * A workout's duration as the screen shows it: a clock for a run, words for the others.
 * @param {string} kind
 * @param {number} movingSeconds
 * @returns {string}
 */
export const sessionDuration = (kind, movingSeconds) => (kind === "run" ? clockText(movingSeconds) : longDuration(movingSeconds));
