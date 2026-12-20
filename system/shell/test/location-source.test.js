import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { placeOf, sourceOf } from "../src/lib/location.js";

describe("the Location source and place", () => {
  it("only chooses place when it was saved as place", () => {
    assert.equal(sourceOf("place"), "place");
    assert.equal(sourceOf("gps"), "gps");
    assert.equal(sourceOf(undefined), "gps");
    assert.equal(sourceOf("elsewhere"), "gps");
  });

  it("keeps a place with a name and finite coordinates, trimming the name", () => {
    assert.deepEqual(placeOf({ name: " Lisbon ", latitude: 38.7, longitude: -9.1 }), { name: "Lisbon", latitude: 38.7, longitude: -9.1 });
    assert.deepEqual(placeOf({ name: "Lisbon", latitude: "38.7", longitude: "-9.1" }), { name: "Lisbon", latitude: 38.7, longitude: -9.1 });
  });

  it("refuses an empty name, missing coordinates or non-objects", () => {
    assert.equal(placeOf(null), null);
    assert.equal(placeOf(undefined), null);
    assert.equal(placeOf("Lisbon"), null);
    assert.equal(placeOf({ name: " ", latitude: 38.7, longitude: -9.1 }), null);
    assert.equal(placeOf({ name: "Lisbon", latitude: NaN, longitude: -9.1 }), null);
    assert.equal(placeOf({ name: "Lisbon", latitude: 38.7, longitude: "west" }), null);
  });
});
