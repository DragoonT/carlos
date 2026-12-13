import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { haversine, splitsFromSamples } from "../src/lib/splits.js";

describe("splits from a route", () => {
  it("measures a great-circle distance", () => {
    const meters = haversine({ lat: 0, lon: 0 }, { lat: 0, lon: 0.0108 });
    assert.ok(Math.abs(meters - 1202) < 3, "about 1.2 km");
  });

  it("cuts a route at each kilometre and keeps the last as a fraction", () => {
    const samples = [
      { at: 0, lat: 0, lon: 0 },
      { at: 300000, lat: 0, lon: 0.0108 },
    ];
    const splits = splitsFromSamples(samples);
    assert.equal(splits.length, 2);
    assert.equal(splits[0]?.km, 1);
    assert.equal(splits[0]?.fraction, false);
    assert.ok(splits[0] !== undefined && Math.abs(splits[0].seconds - 250) < 2);
    assert.equal(splits[1]?.fraction, true);
    assert.ok((splits[1]?.km ?? 0) > 0.19 && (splits[1]?.km ?? 0) < 0.21);
    assert.ok(splits[1] !== undefined && Math.abs(splits[1].seconds - 50) < 2);
  });

  it("ignores a route with no distance", () => {
    assert.deepEqual(splitsFromSamples([{ at: 0, lat: 0, lon: 0 }, { at: 10, lat: 0, lon: 0 }]), []);
    assert.deepEqual(splitsFromSamples([]), []);
  });
});
