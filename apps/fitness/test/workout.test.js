import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  adjustedSamples,
  averageBpm,
  distanceMeters,
  fastestSplit,
  gpxText,
  holdProgress,
  isHeld,
  kilometreProgress,
  maxBpm,
  mergeSamples,
  movingSeconds,
  pauseOffset,
  routePath,
  splitRows,
  windowPace,
} from "../src/lib/workout.js";

describe("a workout's moving clock", () => {
  it("takes pauses out of the time and the samples", () => {
    const pauses = [{ from: 10000, to: 20000 }];
    assert.equal(pauseOffset(5000, pauses), 0);
    assert.equal(pauseOffset(15000, pauses), 5000);
    assert.equal(pauseOffset(25000, pauses), 10000);
    assert.equal(movingSeconds(0, 30000, pauses), 20);
    const samples = adjustedSamples([{ at: 5000, lat: 0, lon: 0 }, { at: 25000, lat: 0, lon: 0 }], pauses);
    assert.deepEqual(samples.map((sample) => sample.at), [5000, 15000]);
  });

  it("counts an open pause as time not yet moved", () => {
    const pauses = [{ from: 10000, to: null }];
    assert.equal(pauseOffset(12000, pauses), 2000);
    assert.equal(movingSeconds(0, 12000, pauses), 10);
  });
});

describe("a route", () => {
  const samples = [
    { at: 0, lat: 0, lon: 0 },
    { at: 100000, lat: 0, lon: 0.0108 },
  ];

  it("measures the distance and the kilometres behind and ahead", () => {
    assert.ok(Math.abs(distanceMeters(samples) - 1202) < 3);
    const progress = kilometreProgress(samples, 100000);
    assert.equal(progress.km, 2);
    assert.ok(Math.abs(progress.into - 202) < 3);
    assert.ok(Math.abs(progress.lastSplitSeconds - 83.2) < 1);
    assert.ok(Math.abs(progress.secondsInto - 16.8) < 1);
  });

  it("works out the pace over the last window", () => {
    const pace = windowPace(samples, 100000, 30000);
    assert.equal(pace.seconds, 0);
    const longer = windowPace(samples, 100000, 200000);
    assert.ok(longer.meters > 0);
    assert.equal(longer.seconds, 100);
  });

  it("lists the full splits and the last part, and names the fastest", () => {
    const rows = splitRows([
      { at: 0, lat: 0, lon: 0 },
      { at: 250000, lat: 0, lon: 0.0108 },
    ]);
    assert.equal(rows.length, 2);
    assert.equal(rows[0]?.fraction, false);
    assert.equal(rows[1]?.fraction, true);
    assert.equal(fastestSplit(rows), 0);
    assert.equal(fastestSplit([{ km: 0.2, meters: 200, seconds: 60, fraction: true }]), -1);
  });

  it("draws the route as an SVG path and writes it as GPX", () => {
    const path = routePath(samples, 100, 50);
    assert.ok(path.startsWith("M"));
    assert.ok(path.includes("L"));
    assert.equal(routePath([{ at: 0, lat: 0, lon: 0 }], 100, 50), "");
    const gpx = gpxText({ title: "Morning run" }, samples);
    assert.ok(gpx.includes("<trkpt lat=\"0\" lon=\"0\">"));
    assert.ok(gpx.includes("1970-01-01T00:01:40.000Z"));
    assert.ok(gpx.includes("<name>Morning run</name>"));
  });

  it("averages and finds the highest heart rate", () => {
    const beats = [{ at: 0, lat: 0, lon: 0, bpm: 140 }, { at: 1000, lat: 0, lon: 0, bpm: 160 }];
    assert.equal(averageBpm(beats), 150);
    assert.equal(maxBpm(beats), 160);
    assert.equal(averageBpm([{ at: 0, lat: 0, lon: 0 }]), 0);
  });
});

describe("recovery and a hold", () => {
  it("merges a recovered sample without repeating a time", () => {
    const merged = mergeSamples(
      [{ at: 10, lat: 1, lon: 1 }, { at: 20, lat: 2, lon: 2 }],
      [{ at: 20, lat: 9, lon: 9 }, { at: 30, lat: 3, lon: 3 }],
    );
    assert.deepEqual(merged.map((sample) => sample.at), [10, 20, 30]);
    assert.equal(merged[1]?.lat, 9);
  });

  it("fills a hold over one second and calls it held at the end", () => {
    assert.equal(holdProgress(0, 0), 0);
    assert.equal(holdProgress(0, 500), 0.5);
    assert.equal(holdProgress(0, 2000), 1);
    assert.equal(isHeld(0, 999), false);
    assert.equal(isHeld(0, 1000), true);
  });
});
