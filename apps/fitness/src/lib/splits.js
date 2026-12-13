/**
 * @file Splits from a route's samples: the haversine distance between consecutive points, cut at
 * every kilometre, and the last, partial kilometre as its fraction of one.
 */

/** @typedef {{ at: number, lat: number, lon: number }} Sample */
/** @typedef {{ km: number, meters: number, seconds: number, fraction: boolean }} Split */

/** The earth's mean radius in metres. */
const RADIUS = 6371000;

/** @param {number} degrees @returns {number} */
const radians = (degrees) => (degrees * Math.PI) / 180;

/**
 * The great-circle distance between two points, in metres.
 * @param {{ lat: number, lon: number }} a
 * @param {{ lat: number, lon: number }} b
 * @returns {number}
 */
export const haversine = (a, b) => {
  const dLat = radians(b.lat - a.lat);
  const dLon = radians(b.lon - a.lon);
  const lat1 = radians(a.lat);
  const lat2 = radians(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * RADIUS * Math.asin(Math.min(1, Math.sqrt(h)));
};

/**
 * A route's splits, each kilometre with the time it took, and the last partial kilometre as its
 * fraction of one. A point that repeats the last one adds no distance.
 * @param {Sample[]} samples
 * @param {number} [splitMeters]
 * @returns {Split[]}
 */
export const splitsFromSamples = (samples, splitMeters = 1000) => {
  if (samples.length < 2 || splitMeters <= 0) return [];
  /** @type {Split[]} */
  const splits = [];
  let distance = 0;
  let lastSplitDistance = 0;
  let lastSplitAt = samples[0]?.at ?? 0;
  for (let index = 1; index < samples.length; index += 1) {
    const previous = samples[index - 1];
    const current = samples[index];
    if (previous === undefined || current === undefined) continue;
    const step = haversine(previous, current);
    if (step <= 0 || current.at <= previous.at) continue;
    const before = distance;
    distance += step;
    while (distance >= lastSplitDistance + splitMeters) {
      const target = lastSplitDistance + splitMeters;
      const ratio = Math.min(1, Math.max(0, (target - before) / step));
      const at = previous.at + ratio * (current.at - previous.at);
      splits.push({ km: 1, meters: splitMeters, seconds: Math.max(0, (at - lastSplitAt) / 1000), fraction: false });
      lastSplitAt = at;
      lastSplitDistance = target;
    }
  }
  const remainder = distance - lastSplitDistance;
  if (remainder >= 1) {
    const last = samples[samples.length - 1];
    splits.push({
      km: remainder / splitMeters,
      meters: remainder,
      seconds: last === undefined ? 0 : Math.max(0, (last.at - lastSplitAt) / 1000),
      fraction: true,
    });
  }
  return splits;
};
