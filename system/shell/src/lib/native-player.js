/**
 * @file The native player's pure parts: the closed state, and a time as m:ss or h:mm:ss.
 */

/** @typedef {"opening" | "playing" | "paused" | "buffering" | "ended" | "error" | "closed"} NativePlayerPhase */
/** @typedef {{ state: NativePlayerPhase, position: number, duration: number, title: string, message: string }} NativePlayerState */

/** @returns {NativePlayerState} */
export const closedNativePlayer = () => ({ state: "closed", position: 0, duration: 0, title: "", message: "" });

/**
 * A time in milliseconds as m:ss, or h:mm:ss from an hour on; 0:00 below a second.
 * @param {unknown} value
 * @returns {string}
 */
export const playerTime = (value) => {
  const ms = typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const two = (/** @type {number} */ part) => String(part).padStart(2, "0");
  return hours > 0 ? String(hours) + ":" + two(minutes) + ":" + two(seconds) : String(minutes) + ":" + two(seconds);
};

/**
 * How far through the video a position is, from 0 to 1.
 * @param {number} position
 * @param {number} duration
 * @returns {number}
 */
export const playerProgress = (position, duration) => {
  if (!Number.isFinite(position) || !Number.isFinite(duration) || duration <= 0) return 0;
  return Math.max(0, Math.min(1, position / duration));
};

/**
 * Where a seek to a fraction of the track lands, in milliseconds.
 * @param {number} fraction
 * @param {number} duration
 * @returns {number}
 */
export const playerSeekMs = (fraction, duration) => {
  if (!Number.isFinite(fraction) || !Number.isFinite(duration) || duration <= 0) return 0;
  return Math.round(Math.max(0, Math.min(1, fraction)) * duration);
};
