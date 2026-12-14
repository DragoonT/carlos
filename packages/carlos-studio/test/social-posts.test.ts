// node-only
import assert from "node:assert/strict";
import test from "node:test";
import { postCountsByProfile, seriesNames } from "../social/lib/posts.js";

test("a post counts once against every profile it targets", () => {
  const counts = postCountsByProfile([
    { id: "a", profileIds: ["p1", "p2"] },
    { id: "b", profileIds: ["p1"] },
  ]);
  assert.deepEqual(counts, { p1: 2, p2: 1 });
});

test("a post targeting no profile counts nowhere, and no posts is no counts", () => {
  assert.deepEqual(postCountsByProfile([{ id: "a" }, { id: "b", profileIds: [] }]), {});
  assert.deepEqual(postCountsByProfile([]), {});
  assert.deepEqual(postCountsByProfile(null), {});
});

test("the series on offer are the ones already in use, once each, in the order first seen", () => {
  assert.deepEqual(seriesNames([{ series: "b" }, { series: "a" }, { series: "b" }, {}, { series: "" }]), ["b", "a"]);
  assert.deepEqual(seriesNames([]), []);
  assert.deepEqual(seriesNames(null), []);
});
