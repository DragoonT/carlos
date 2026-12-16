import assert from "node:assert/strict";
import test from "node:test";
import { correctionPlan, parseLineId, pendingLineId, stepLineId } from "../src/lib/carlos-correct.js";

/** @import { StepRecord } from "@carlos/ai" */

/** @returns {StepRecord[]} */
const records = () => [
  { id: 1, tool: "set_brightness", input: { level: 40 }, text: "Brightness set to 40%.", isError: false, undo: { tool: "set_brightness", input: { level: 60 } } },
  { id: 2, tool: "set_volume", input: { level: 20 }, text: "Volume set to 20%.", isError: false, undo: { tool: "set_volume", input: { level: 40 } } },
  { id: 3, tool: "send_message", input: { to: "Ana", text: "late" }, text: "Message sent to Ana.", isError: false },
];

test("line ids name the heard words, a step and a pending field", () => {
  assert.deepEqual(parseLineId("heard"), { kind: "heard" });
  assert.deepEqual(parseLineId(stepLineId(2)), { kind: "step", index: 2 });
  assert.deepEqual(parseLineId(pendingLineId("time")), { kind: "pending", key: "time" });
  assert.equal(parseLineId("step:-1"), null);
  assert.equal(parseLineId("pending:"), null);
  assert.equal(parseLineId("other"), null);
});

test("correcting the heard words undoes the whole task and runs the corrected words", () => {
  const steps = records();
  const plan = correctionPlan({ request: "dim it", steps, lineId: "heard", corrected: "  dim it more  " });
  assert.equal(plan?.kind, "heard");
  assert.deepEqual(plan?.undo.map((step) => step.id), [1, 2, 3]);
  assert.equal(plan?.text, "dim it more");
  assert.equal(plan?.heard, "dim it more");
  assert.equal(plan?.corrected, "dim it more");
});

test("correcting a step undoes the later undoable steps and keeps the original request on the face", () => {
  const steps = records();
  const plan = correctionPlan({ request: "dim it and text Ana", steps, lineId: stepLineId(0), corrected: "brightness was 30 percent" });
  assert.equal(plan?.kind, "step");
  assert.equal(plan?.index, 0);
  assert.equal(plan?.tool, "set_brightness");
  assert.deepEqual(plan?.undo.map((step) => step.id), [2]);
  assert.equal(plan?.heard, "dim it and text Ana");
  assert.match(plan?.text ?? "", /The person asked: "dim it and text Ana"/);
  assert.match(plan?.text ?? "", /brightness was 30 percent/);
  assert.match(plan?.text ?? "", /Message sent to Ana\./);
  assert.match(plan?.text ?? "", /already done and cannot be undone/);
});

test("correcting a pending field changes its value without a new turn", () => {
  const plan = correctionPlan({ request: "text Ana", steps: [], lineId: pendingLineId("text"), corrected: "I am late" });
  assert.deepEqual(plan, { kind: "pending", undo: [], text: "I am late", heard: "text Ana", corrected: "I am late", key: "text" });
});

test("a line whose step is gone has no plan", () => {
  assert.equal(correctionPlan({ request: "x", steps: [], lineId: stepLineId(3), corrected: "y" }), null);
  assert.equal(correctionPlan({ request: "x", steps: [], lineId: "nope", corrected: "y" }), null);
});
