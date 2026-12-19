import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { savedAppId, savedAppKeys } from "../src/lib/app-ids.js";

describe("saved app ids", () => {
  it("reads the old photos id as gallery and leaves every other id alone", () => {
    assert.equal(savedAppId("photos"), "gallery");
    assert.equal(savedAppId("gallery"), "gallery");
    assert.equal(savedAppId("music"), "music");
  });

  it("maps a record's app-id keys, the new id's own value winning a clash", () => {
    assert.deepEqual(savedAppKeys({ photos: "old", music: "kept" }), { gallery: "old", music: "kept" });
    assert.deepEqual(savedAppKeys({ photos: "old", gallery: "new" }), { gallery: "new" });
    assert.deepEqual(savedAppKeys({ gallery: "new", photos: "old" }), { gallery: "new" });
    assert.deepEqual(savedAppKeys(null), {});
    assert.deepEqual(savedAppKeys({}), {});
  });
});
