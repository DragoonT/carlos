import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AIM_RISE,
  BAR_SLACK,
  IDLE,
  aimOf,
  end,
  frameAim,
  inBar,
  lift,
  move,
  ringBox,
  pointing,
  sameThing,
  shellBox,
} from "../src/lib/carry.js";

const view = { height: 844, bar: 74 };

/** @returns {import("../src/lib/carry.js").CarriedLevel} */
const level = (overrides = {}) => ({
  type: "message",
  declared: false,
  box: { x: 10, y: 20, w: 100, h: 40 },
  ...overrides,
});

describe("the lift and the aim", () => {
  it("aims AIM_RISE above the finger", () => {
    assert.deepEqual(aimOf({ x: 120, y: 400 }), { x: 120, y: 400 - AIM_RISE });
    assert.equal(AIM_RISE, 64);
  });

  it("calls the bar's zone at the bottom of the screen, including its top edge", () => {
    assert.equal(inBar({ x: 0, y: 844 - 74 }, view), true);
    assert.equal(inBar({ x: 0, y: 844 - 74 - 1 }, view), false);
  });

  it("lifts the mustache where the finger is", () => {
    const carry = lift({ x: 195, y: 814 });
    assert.deepEqual(carry, { phase: "lifted", at: { x: 195, y: 814 }, aim: { x: 195, y: 814 - AIM_RISE } });
  });

  it("leaves IDLE alone when moved", () => {
    assert.equal(move(IDLE, { x: 100, y: 300 }, view), IDLE);
    assert.equal(IDLE.phase, "idle");
  });
});

describe("the carry", () => {
  it("walks out of the bar with slack, carries, returns into the zone and carries again", () => {
    let carry = lift({ x: 195, y: 814 });
    assert.equal(carry.phase, "lifted");

    carry = move(carry, { x: 195, y: 790 }, view);
    assert.equal(carry.phase, "lifted");

    carry = move(carry, { x: 195, y: 765 }, view);
    assert.equal(carry.phase, "lifted");

    carry = move(carry, { x: 195, y: 750 }, view);
    assert.equal(carry.phase, "carrying");

    carry = move(carry, { x: 195, y: 400 }, view);
    assert.equal(carry.phase, "carrying");
    assert.deepEqual(carry.aim, { x: 195, y: 400 - AIM_RISE });
    assert.equal(BAR_SLACK, 12);

    carry = move(carry, { x: 195, y: 772 }, view);
    assert.equal(carry.phase, "returning");

    carry = move(carry, { x: 195, y: 765 }, view);
    assert.equal(carry.phase, "returning");

    carry = move(carry, { x: 195, y: 700 }, view);
    assert.equal(carry.phase, "carrying");
  });

  it("ends plainly when lifted, asks when carrying, cancels when returning or idle", () => {
    assert.equal(end(lift({ x: 195, y: 814 })), "plain");
    assert.equal(end({ phase: "carrying", at: { x: 0, y: 0 }, aim: { x: 0, y: 0 } }), "ask");
    assert.equal(end({ phase: "returning", at: { x: 0, y: 0 }, aim: { x: 0, y: 0 } }), "cancel");
    assert.equal(end(IDLE), "cancel");
  });

  it("points only while carrying", () => {
    assert.equal(pointing(IDLE), false);
    assert.equal(pointing(lift({ x: 195, y: 814 })), false);
    assert.equal(pointing({ phase: "carrying", at: { x: 0, y: 0 }, aim: { x: 0, y: 0 } }), true);
    assert.equal(pointing({ phase: "returning", at: { x: 0, y: 0 }, aim: { x: 0, y: 0 } }), false);
  });
});

describe("sameThing", () => {
  it("treats two missing things as the same and one missing as different", () => {
    assert.equal(sameThing(null, null), true);
    assert.equal(sameThing(null, level()), false);
    assert.equal(sameThing(level(), null), false);
  });

  it("rejects different types", () => {
    assert.equal(sameThing(level(), level({ type: "photo" })), false);
  });

  it("compares declared ids when both have one", () => {
    assert.equal(sameThing(level({ declared: true, id: "a" }), level({ declared: true, id: "a" })), true);
    const moved = level({ declared: true, id: "a", box: { x: 0, y: 0, w: 1, h: 1 } });
    assert.equal(sameThing(level({ declared: true, id: "a" }), moved), true);
    assert.equal(sameThing(level({ declared: true, id: "a" }), level({ declared: true, id: "b" })), false);
  });

  it("compares boxes within a pixel otherwise", () => {
    assert.equal(sameThing(level(), level({ box: { x: 11, y: 21, w: 101, h: 41 } })), true);
    assert.equal(sameThing(level(), level({ box: { x: 12, y: 20, w: 100, h: 40 } })), false);
    assert.equal(sameThing(level(), level({ box: { x: 10, y: 20, w: 100, h: 38 } })), false);
  });

  it("compares boxes when declared but only one has an id", () => {
    assert.equal(
      sameThing(level({ declared: true, id: "a" }), level({ declared: true })),
      true,
    );
  });
});

describe("frames", () => {
  const frame = { x: 20, y: 100, w: 300, h: 400 };

  it("brings an aim into the frame's pixels, or null outside it", () => {
    assert.deepEqual(frameAim({ x: 120, y: 200 }, frame, 1), { x: 100, y: 100 });
    assert.deepEqual(frameAim({ x: 120, y: 200 }, frame, 1.25), { x: 80, y: 80 });
    assert.equal(frameAim({ x: 19, y: 200 }, frame, 1), null);
    assert.equal(frameAim({ x: 120, y: 501 }, frame, 1), null);
    assert.deepEqual(frameAim({ x: 20, y: 100 }, frame, 1), { x: 0, y: 0 });
  });

  it("brings a box from the frame to the shell, the inverse of frameAim for a point", () => {
    const shell = shellBox({ x: 10, y: 20, w: 50, h: 30 }, frame, 1.25);
    assert.deepEqual(shell, { x: 32.5, y: 125, w: 62.5, h: 37.5 });
    const aim = { x: shell.x, y: shell.y };
    assert.deepEqual(frameAim(aim, frame, 1.25), { x: 10, y: 20 });
  });
});

describe("the ring", () => {
  const screen = { width: 360, height: 800 };

  it("goes around a thing away from the edges as it is", () => {
    assert.deepEqual(ringBox({ x: 40, y: 200, w: 120, h: 40 }, screen), { x: 40, y: 200, w: 120, h: 40 });
  });

  it("stays on the screen around a thing as wide as it, or one that goes past it", () => {
    assert.deepEqual(ringBox({ x: 0, y: 200, w: 360, h: 60 }, screen), { x: 4, y: 200, w: 352, h: 60 });
    assert.deepEqual(ringBox({ x: 0, y: -900, w: 360, h: 4000 }, screen), { x: 4, y: 4, w: 352, h: 792 });
  });
});
