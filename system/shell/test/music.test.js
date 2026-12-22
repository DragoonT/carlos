import { test } from "node:test";
import assert from "node:assert/strict";
import { restoreOrder, shuffledOrder, stepIndex } from "../src/lib/music.js";

test("stepIndex wraps at either end", () => {
  assert.equal(stepIndex(0, 3, 1), 1);
  assert.equal(stepIndex(2, 3, 1), 0);
  assert.equal(stepIndex(0, 3, -1), 2);
  assert.equal(stepIndex(1, 0, 1), -1);
});

test("shuffledOrder keeps the current song first and shuffles everything else after it", () => {
  const values = [0.9, 0.1, 0.5];
  let at = 0;
  const order = shuffledOrder(["a", "b", "c", "d"], 2, () => values[at++] ?? 0);
  assert.equal(order.index, 0);
  assert.equal(order.queue[0], "c");
  assert.deepEqual([...order.queue].sort(), ["a", "b", "c", "d"]);
  assert.equal(order.queue.length, 4);
  assert.deepEqual(shuffledOrder([], 0), { queue: [], index: -1 });
});

test("restoreOrder puts the original order back at the current song's place", () => {
  assert.deepEqual(restoreOrder(["a", "b", "c", "d"], "c"), { queue: ["a", "b", "c", "d"], index: 2 });
  assert.deepEqual(restoreOrder(["a", "b"], "x"), { queue: ["a", "b"], index: 0 });
  assert.deepEqual(restoreOrder([], ""), { queue: [], index: -1 });
});
