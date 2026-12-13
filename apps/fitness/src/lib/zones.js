/**
 * @file Heart zones: five bands at 50–60–70–80–90–100% of the maximum heart rate, and the time a
 * workout's samples spent in each. Below 50% counts in no zone.
 */

/** @typedef {{ at: number, bpm: number }} BeatSample */

/**
 * The zone a heart rate falls in: 1 to 5, or 0 below half the maximum.
 * @param {number} bpm
 * @param {number} max
 * @returns {number}
 */
export const zoneOf = (bpm, max) => {
  if (!Number.isFinite(bpm) || !Number.isFinite(max) || max <= 0) return 0;
  const fraction = bpm / max;
  if (fraction < 0.5) return 0;
  return Math.min(5, Math.floor((fraction - 0.5) / 0.1 + 1e-9) + 1);
};

/**
 * The seconds a run of samples spent in each of the five zones, in order. Each gap between two
 * samples belongs to the zone of their average heart rate.
 * @param {BeatSample[]} samples
 * @param {number} max
 * @returns {number[]}
 */
export const zoneTimes = (samples, max) => {
  const times = [0, 0, 0, 0, 0];
  for (let index = 1; index < samples.length; index += 1) {
    const previous = samples[index - 1];
    const current = samples[index];
    if (previous === undefined || current === undefined) continue;
    const seconds = Math.max(0, (current.at - previous.at) / 1000);
    const zone = zoneOf((previous.bpm + current.bpm) / 2, max);
    if (zone > 0) times[zone - 1] = (times[zone - 1] ?? 0) + seconds;
  }
  return times;
};
