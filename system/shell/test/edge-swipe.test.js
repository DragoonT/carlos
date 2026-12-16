import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EDGE_PX, MOVE_PX, OPEN_AT, edgeSwipeStep, idleEdgeSwipe } from "../src/lib/edge-swipe.js";

const WIDTH = 390;

/**
 * @param {number} x
 * @param {number} [y]
 * @returns {{ state: import("../src/lib/edge-swipe.js").EdgeSwipeState, action: import("../src/lib/edge-swipe.js").EdgeSwipeAction }}
 */
const down = (x, y = 200) => edgeSwipeStep(idleEdgeSwipe(), { type: "down", x, y, width: WIDTH });

describe("the right-edge swipe", () => {
  it("arms only within 16 px of the right edge", () => {
    assert.equal(down(WIDTH - EDGE_PX).state.stage, "armed");
    assert.equal(down(WIDTH - EDGE_PX - 1).state.stage, "idle");
  });

  it("starts pulling only past 24 px left and more horizontal than vertical", () => {
    const armed = down(WIDTH - 4).state;
    const small = edgeSwipeStep(armed, { type: "move", x: WIDTH - 4 - MOVE_PX, y: 200 });
    assert.equal(small.state.stage, "armed");
    assert.equal(small.action, null);

    const sideways = edgeSwipeStep(armed, { type: "move", x: WIDTH - 4 - 40, y: 240 });
    assert.equal(sideways.state.stage, "armed");
    assert.equal(sideways.action, null);

    const started = edgeSwipeStep(armed, { type: "move", x: WIDTH - 4 - 40, y: 210 });
    assert.equal(started.state.stage, "active");
    assert.deepEqual(started.action, { type: "pull", progress: 40 / WIDTH });
  });

  it("cancels when the finger scrolls vertically first", () => {
    const armed = down(WIDTH - 4).state;
    const vertical = edgeSwipeStep(armed, { type: "move", x: WIDTH - 5, y: 200 + MOVE_PX + 4 });
    assert.equal(vertical.state.stage, "idle");
    assert.equal(vertical.action, null);
  });

  it("follows the finger from 0 to 1 and opens past a third", () => {
    const armed = down(WIDTH - 2).state;
    const half = edgeSwipeStep(armed, { type: "move", x: WIDTH - 2 - WIDTH / 2, y: 200 });
    assert.equal(half.state.stage, "active");
    assert.equal(/** @type {{ progress: number }} */ (half.action).progress, 0.5);
    const open = edgeSwipeStep(half.state, { type: "up", x: WIDTH - 2 - WIDTH / 2, y: 200 });
    assert.deepEqual(open.action, { type: "release", open: true });

    const far = edgeSwipeStep(half.state, { type: "move", x: -1000, y: 200 });
    assert.equal(/** @type {{ progress: number }} */ (far.action).progress, 1);
    const close = edgeSwipeStep(armed, { type: "move", x: WIDTH - 2 - WIDTH * (OPEN_AT - 0.05), y: 200 });
    const closed = edgeSwipeStep(close.state, { type: "up", x: WIDTH - 2 - WIDTH * (OPEN_AT - 0.05), y: 200 });
    assert.deepEqual(closed.action, { type: "release", open: false });
  });

  it("cancels on pointercancel", () => {
    const armed = down(WIDTH - 2).state;
    const pulling = edgeSwipeStep(armed, { type: "move", x: WIDTH - 100, y: 200 });
    const cancel = edgeSwipeStep(pulling.state, { type: "cancel" });
    assert.equal(cancel.state.stage, "idle");
    assert.deepEqual(cancel.action, { type: "cancel" });
  });
});
