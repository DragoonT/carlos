/**
 * An edition's instant as the series pages show it, in the series' timezone. Pure.
 */

/** @param {string} at @param {string} tz @param {Intl.DateTimeFormatOptions} options */
const parts = (at, tz, options) => {
  /** @type {Record<string, string>} */
  const out = {};
  for (const part of new Intl.DateTimeFormat("en-US", { ...options, timeZone: tz || undefined }).formatToParts(new Date(at))) out[part.type] = part.value;
  return out;
};

/**
 * "Monday 29 Sep, 18:00".
 * @param {string} at
 * @param {string} tz
 */
export const formatWhen = (at, tz) => {
  const p = parts(at, tz, { weekday: "long", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return `${p.weekday} ${p.day} ${p.month}, ${p.hour}:${p.minute}`;
};

/**
 * "29 Sep".
 * @param {string} at
 * @param {string} tz
 */
export const formatDay = (at, tz) => {
  const p = parts(at, tz, { day: "numeric", month: "short" });
  return `${p.day} ${p.month}`;
};

/**
 * "Sat, Oct 3" style short date with the weekday, for a card's Next line.
 * @param {string} at
 * @param {string} tz
 */
export const formatShort = (at, tz) => {
  const p = parts(at, tz, { weekday: "short", day: "numeric", month: "short" });
  return `${p.weekday} ${p.day} ${p.month}`;
};
