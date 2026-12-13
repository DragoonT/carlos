/**
 * @file A workout's maths: elapsed and moving time around pauses, the distance along a route, the
 * pace over the last half minute, the kilometre in progress and the splits behind it, the route as
 * an SVG path, GPX text, the hold-to-end timing, and the merge of recovered samples.
 */
import { haversine, splitsFromSamples } from "./splits.js";

/** @typedef {{ at: number, lat: number, lon: number, alt?: number, accuracy?: number, speed?: number, heading?: number, bpm?: number }} Sample */
/** @typedef {{ from: number, to: number | null }} Pause */
/** @typedef {{ km: number, into: number, secondsInto: number, lastSplitSeconds: number, meters: number }} Progress */

/** How long Hold to end waits for a full press, in milliseconds. */
export const HOLD_MS = 1000;

/** The milliseconds a set of pauses had ended by `at`. A pause still open counts up to `at`. @param {number} at @param {Pause[]} pauses @returns {number} */
export const pauseOffset = (at, pauses) => {
  let offset = 0;
  for (const pause of pauses) {
    const end = pause.to === null ? at : Math.min(pause.to, at);
    if (end > pause.from) offset += end - pause.from;
  }
  return offset;
};

/** The samples with their times moved past the pauses, so a split's seconds leave them out. @param {Sample[]} samples @param {Pause[]} pauses @returns {Sample[]} */
export const adjustedSamples = (samples, pauses) => samples.map((sample) => ({ ...sample, at: sample.at - pauseOffset(sample.at, pauses) }));

/** The seconds from the start to `now`, pauses taken out. @param {number} start @param {number} now @param {Pause[]} pauses @returns {number} */
export const movingSeconds = (start, now, pauses) => Math.max(0, ((now - pauseOffset(now, pauses)) - (start - pauseOffset(start, pauses))) / 1000);

/** The seconds from the start to `now`. @param {number} start @param {number} now @returns {number} */
export const elapsedSeconds = (start, now) => Math.max(0, (now - start) / 1000);

/** The distance along the route in metres, a repeated point adding nothing. @param {Sample[]} samples @returns {number} */
export const distanceMeters = (samples) => {
  let meters = 0;
  for (let index = 1; index < samples.length; index += 1) {
    const previous = samples[index - 1];
    const current = samples[index];
    if (previous === undefined || current === undefined) continue;
    if (current.at <= previous.at) continue;
    const step = haversine(previous, current);
    if (step > 0) meters += step;
  }
  return meters;
};

/** The distance and seconds over the last `windowMs` of moving clocks, for the current pace. @param {Sample[]} samples @param {number} nowAt @param {number} [windowMs] @returns {{ meters: number, seconds: number }} */
export const windowPace = (samples, nowAt, windowMs = 30000) => {
  const from = nowAt - windowMs;
  const inside = samples.filter((sample) => sample.at >= from);
  if (inside.length < 2) return { meters: 0, seconds: 0 };
  const first = inside[0];
  const last = inside[inside.length - 1];
  if (first === undefined || last === undefined) return { meters: 0, seconds: 0 };
  return { meters: distanceMeters(inside), seconds: Math.max(0, (last.at - first.at) / 1000) };
};

/**
 * The kilometre in progress: its number, the metres and seconds into it, and the time the last
 * completed kilometre took.
 * @param {Sample[]} samples the samples at their moving clocks
 * @param {number} nowAt the moving clock now
 * @returns {Progress}
 */
export const kilometreProgress = (samples, nowAt) => {
  const first = samples[0];
  if (first === undefined) return { km: 1, into: 0, secondsInto: 0, lastSplitSeconds: 0, meters: 0 };
  let meters = 0;
  let km = 0;
  let boundaryAt = first.at;
  let lastSplitSeconds = 0;
  for (let index = 1; index < samples.length; index += 1) {
    const previous = samples[index - 1];
    const current = samples[index];
    if (previous === undefined || current === undefined) continue;
    if (current.at <= previous.at) continue;
    const step = haversine(previous, current);
    if (step <= 0) continue;
    const before = meters;
    meters += step;
    while (meters >= (km + 1) * 1000) {
      const target = (km + 1) * 1000;
      const ratio = step === 0 ? 0 : (target - before) / step;
      const crossedAt = previous.at + ratio * (current.at - previous.at);
      lastSplitSeconds = Math.max(0, (crossedAt - boundaryAt) / 1000);
      boundaryAt = crossedAt;
      km += 1;
    }
  }
  return {
    km: km + 1,
    into: Math.max(0, meters - km * 1000),
    secondsInto: Math.max(0, (nowAt - boundaryAt) / 1000),
    lastSplitSeconds,
    meters,
  };
};

/** The average of the samples' heart rates, or 0 when there are none. @param {Sample[]} samples @returns {number} */
export const averageBpm = (samples) => {
  const beats = samples.filter((sample) => typeof sample.bpm === "number" && sample.bpm > 0);
  if (beats.length === 0) return 0;
  return beats.reduce((sum, sample) => sum + (sample.bpm ?? 0), 0) / beats.length;
};

/** The highest of the samples' heart rates, or 0 when there are none. @param {Sample[]} samples @returns {number} */
export const maxBpm = (samples) => samples.reduce((highest, sample) => Math.max(highest, typeof sample.bpm === "number" ? sample.bpm : 0), 0);

/** The split rows a summary lists: each full kilometre then the last part as its fraction of one. @param {Sample[]} samples @returns {import("./splits.js").Split[]} */
export const splitRows = (samples) => splitsFromSamples(samples, 1000);

/** The index of the fastest full split, or -1 when there is none. @param {import("./splits.js").Split[]} rows @returns {number} */
export const fastestSplit = (rows) => {
  let index = -1;
  let best = Infinity;
  rows.forEach((row, at) => {
    if (row.fraction) return;
    if (row.seconds < best) {
      best = row.seconds;
      index = at;
    }
  });
  return index;
};

/** The sample times brought together, newest kept, oldest first. @param {Sample[]} existing @param {Sample[]} incoming @returns {Sample[]} */
export const mergeSamples = (existing, incoming) => {
  /** @type {Map<number, Sample>} */
  const byAt = new Map();
  for (const sample of existing) byAt.set(sample.at, sample);
  for (const sample of incoming) byAt.set(sample.at, sample);
  return [...byAt.values()].sort((left, right) => left.at - right.at);
};

/** How far a hold has come, from 0 to 1. @param {number} startedAt @param {number} now @param {number} [holdMs] @returns {number} */
export const holdProgress = (startedAt, now, holdMs = HOLD_MS) => {
  if (holdMs <= 0) return 1;
  return Math.min(1, Math.max(0, (now - startedAt) / holdMs));
};

/** Whether a hold has lasted long enough. @param {number} startedAt @param {number} now @param {number} [holdMs] @returns {boolean} */
export const isHeld = (startedAt, now, holdMs = HOLD_MS) => holdProgress(startedAt, now, holdMs) >= 1;

/**
 * The route as one SVG path inside a width by height box, its shape scaled to fit with a padding.
 * @param {Sample[]} samples
 * @param {number} width
 * @param {number} height
 * @param {number} [padding]
 * @returns {string}
 */
export const routePath = (samples, width, height, padding = 2) => {
  if (samples.length < 2) return "";
  let minLat = Infinity;
  let maxLat = -Infinity;
  let minLon = Infinity;
  let maxLon = -Infinity;
  for (const sample of samples) {
    minLat = Math.min(minLat, sample.lat);
    maxLat = Math.max(maxLat, sample.lat);
    minLon = Math.min(minLon, sample.lon);
    maxLon = Math.max(maxLon, sample.lon);
  }
  const spanLat = maxLat - minLat;
  const spanLon = maxLon - minLon;
  const usableWidth = Math.max(1, width - padding * 2);
  const usableHeight = Math.max(1, height - padding * 2);
  const scale = Math.min(spanLon > 0 ? usableWidth / spanLon : Infinity, spanLat > 0 ? usableHeight / spanLat : Infinity);
  const spanX = spanLon * (Number.isFinite(scale) ? scale : 0);
  const spanY = spanLat * (Number.isFinite(scale) ? scale : 0);
  const offsetX = (width - spanX) / 2;
  const offsetY = (height - spanY) / 2;
  const points = samples.map((sample) => {
    const x = offsetX + (sample.lon - minLon) * (Number.isFinite(scale) ? scale : 0);
    const y = height - offsetY - (sample.lat - minLat) * (Number.isFinite(scale) ? scale : 0);
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  });
  return points.map(([x, y], index) => (index === 0 ? "M" : "L") + String(x) + " " + String(y)).join(" ");
};

/** @param {string} value @returns {string} */
const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * A workout's route as GPX 1.1 text, one track segment of its points.
 * @param {{ title: string }} workout
 * @param {Sample[]} samples
 * @returns {string}
 */
export const gpxText = (workout, samples) => {
  const points = samples.map((sample) => {
    const alt = typeof sample.alt === "number" && Number.isFinite(sample.alt) ? sample.alt : 0;
    const time = new Date(sample.at).toISOString();
    return `      <trkpt lat="${sample.lat}" lon="${sample.lon}"><ele>${alt}</ele><time>${time}</time></trkpt>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<gpx version="1.1" creator="Fitness" xmlns="http://www.topografix.com/GPX/1/1">',
    "  <trk>",
    "    <name>" + escapeXml(workout.title) + "</name>",
    "    <trkseg>",
    ...points,
    "    </trkseg>",
    "  </trk>",
    "</gpx>",
    "",
  ].join("\n");
};
