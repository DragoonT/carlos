import test from "node:test";
import assert from "node:assert/strict";
import { editMarks, markEdit } from "../lib/edit-marks.js";

test("markEdit sets, replaces and clears its ranges after the mark time", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const first = { ranges: [{ startMs: 100, endMs: 200 }], label: "cut_range", by: /** @type {const} */ ("tool") };
  const second = { ranges: [{ startMs: 300, endMs: 500 }], label: "tighten_pauses", by: /** @type {const} */ ("carlos") };
  markEdit(first);
  assert.equal(editMarks.value, first);
  markEdit(second);
  assert.equal(editMarks.value, second);
  t.mock.timers.tick(3999);
  assert.equal(editMarks.value, second);
  t.mock.timers.tick(1);
  assert.equal(editMarks.value, null);
  markEdit(second);
  markEdit(first);
  t.mock.timers.tick(3999);
  assert.equal(editMarks.value, first);
  t.mock.timers.tick(1);
  assert.equal(editMarks.value, null);
});
