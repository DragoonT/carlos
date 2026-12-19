/**
 * @file The player's pure time and gesture rules: clock formatting, a seek's jump, which third a
 * double tap landed in, and when the controls auto-hide.
 */

/** How long playing with no touch keeps the controls up, in milliseconds. */
export const AUTO_HIDE_MS = 3000;

/** Two taps within this long are a double tap, in milliseconds. */
export const DOUBLE_TAP_MS = 350;

/** How far a double tap or the arrow keys jump, in seconds. */
export const JUMP_SECONDS = 10;

/** How far the desktop's arrow keys jump, in seconds. */
export const KEY_STEP_SECONDS = 5;

/** How long preparing a copy waits before its percentage is shown, in milliseconds. */
export const PREPARE_REVEAL_MS = 2000;

/**
 * A time in clock form: `1:23`, or `1:02:03` past an hour. Negative or unknown times are `0:00`.
 * @param {number} seconds
 * @returns {string}
 */
export const formatTime = (seconds) => {
  const whole = typeof seconds === "number" && Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const rest = whole % 60;
  const ss = String(rest).padStart(2, "0");
  return hours > 0 ? `${String(hours)}:${String(minutes).padStart(2, "0")}:${ss}` : `${String(minutes)}:${ss}`;
};

/**
 * The time left, counting down: `-2:41`.
 * @param {number} elapsed
 * @param {number} duration
 * @returns {string}
 */
export const formatRemaining = (elapsed, duration) => "-" + formatTime(Math.max(0, (Number.isFinite(duration) ? duration : 0) - elapsed));

/**
 * A seek position after jumping `delta` seconds, kept inside 0..duration (or just at 0 or above
 * when the duration is unknown).
 * @param {number} current
 * @param {number} delta
 * @param {number} duration
 * @returns {number}
 */
export const jumpTime = (current, delta, duration) => {
  const from = typeof current === "number" && Number.isFinite(current) ? current : 0;
  const moved = Math.max(0, from + delta);
  return typeof duration === "number" && Number.isFinite(duration) && duration > 0 ? Math.min(duration, moved) : moved;
};

/**
 * Which third of the video a double tap hit: `"back"` on the left third, `"forward"` on the right
 * third, or null in the middle (or without a width).
 * @param {number} x
 * @param {number} width
 * @returns {"back" | "forward" | null}
 */
export const doubleTapSide = (x, width) => {
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(x)) return null;
  if (x < width / 3) return "back";
  if (x >= (width * 2) / 3) return "forward";
  return null;
};

/**
 * The seek bar's fill, 0..100.
 * @param {number} elapsed
 * @param {number} duration
 * @returns {number}
 */
export const seekPercent = (elapsed, duration) => {
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(elapsed)) return 0;
  return Math.min(100, Math.max(0, (elapsed / duration) * 100));
};

/**
 * A 0..1 progress as a whole percentage.
 * @param {number} progress
 * @returns {number}
 */
export const progressPercent = (progress) => {
  if (!Number.isFinite(progress)) return 0;
  return Math.round(Math.min(1, Math.max(0, progress)) * 100);
};

/**
 * Whether the controls should be hidden for playing with no touch, scrubbing or being at an end.
 * The timer itself only runs for an appearance that answers true; pausing or scrubbing keeps them.
 * @param {{ playing: boolean, shown: boolean, ended: boolean, scrubbing: boolean }} state
 * @returns {boolean}
 */
export const shouldAutoHide = (state) => state.playing && state.shown && !state.ended && !state.scrubbing;

/**
 * Whether a preparing copy's note has waited long enough to show its percentage.
 * @param {number} since
 * @param {number} now
 * @param {number} [wait]
 * @returns {boolean}
 */
export const revealReady = (since, now, wait = PREPARE_REVEAL_MS) => now - since >= wait;
