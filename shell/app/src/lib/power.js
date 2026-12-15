/**
 * @file The screen's timeout when the person has not chosen one: a phone keeps its minute, while
 * a desktop never turns the screen off plugged in and waits ten minutes on battery. The backend
 * keeps whether the timeout is the machine's own; this reads what it means for the mode and the
 * battery now.
 */

/** A desktop on battery turns the screen off after ten minutes. */
export const DESKTOP_BATTERY_SECONDS = 600;

/** The phone's own timeout, the shell's old default. */
export const PHONE_SECONDS = 60;

/**
 * @typedef {{ present: boolean, charging: "yes" | "no" | "unknown" }} BatteryNow
 * @typedef {{ automatic: boolean, seconds: number, mode: "phone" | "desktop", battery: BatteryNow | null | undefined }} ScreenOffState
 */

/**
 * Seconds untouched before the screen turns off; 0 is never.
 * @param {ScreenOffState} state
 * @returns {number}
 */
export const screenOffSecondsNow = ({ automatic, seconds, mode, battery }) => {
  if (!automatic) return seconds;
  if (mode === "phone") return PHONE_SECONDS;
  if (battery === null || battery === undefined || battery.present !== true) return 0;
  return battery.charging === "no" ? DESKTOP_BATTERY_SECONDS : 0;
};

/**
 * The word for the automatic timeout now, for Settings' row.
 * @param {ScreenOffState} state
 * @returns {string}
 */
export const screenOffAutomaticKey = (state) => {
  if (state.mode === "phone") return "settings.choices.screenOff.automaticPhone";
  return screenOffSecondsNow(state) === 0 ? "settings.choices.screenOff.automaticPluggedIn" : "settings.choices.screenOff.automaticBattery";
};
