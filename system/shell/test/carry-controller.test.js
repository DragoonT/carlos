import assert from "node:assert/strict";
import { describe, it } from "node:test";
import carry from "../src/controllers/carry.js";
import device from "../src/controllers/device.js";
import { IDLE } from "../src/lib/carry.js";

/** @import { Box, Point } from "../src/lib/carry.js" */
/** @import { ThingAnswer } from "../src/lib/thing-script.js" */

/** @typedef {import("../src/controllers/carry.js").Thing} Thing */
/** @typedef {{ thing: Thing | null, refused: "" | "secret" | "private" }} Result */
/** @typedef {{ promise: Promise<Result>, resolve: (value: Result) => void, reject: (error: unknown) => void }} Deferred */
/** @typedef {{ aim: Point, ask: { text: boolean }, deferred: Deferred }} Call */

const view = { height: 844, bar: 74 };

/** @param {Box} box @param {string} [text] @returns {ThingAnswer} */
const answerOf = (box, text) => ({
  secret: false,
  chain: [
    { type: "text", declared: false, label: "text", box, ...(text === undefined ? {} : { text }) },
    { type: "page", declared: false, label: "Page", box: { x: 0, y: 0, w: 390, h: 844 } },
  ],
});

/** @param {Box} box @param {string} [text] @returns {Result} */
const found = (box, text) => ({ thing: { answer: answerOf(box, text), box, where: "shell", own: true, owner: { kind: "system", id: "carlos", name: "carlOS" } }, refused: "" });

/** @returns {Deferred} */
const deferred = () => {
  /** @type {(value: Result) => void} */
  let resolve = () => undefined;
  /** @type {(error: unknown) => void} */
  let reject = () => undefined;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

/** @returns {Promise<void>} */
const flush = async () => {
  await new Promise((resolve) => setTimeout(resolve, 0));
};

/** @param {Call[]} calls @returns {(aim: Point, ask: { text: boolean }) => Promise<Result>} */
const recorder = (calls) => (aim, ask) => {
  const deferredCall = deferred();
  calls.push({ aim, ask, deferred: deferredCall });
  return deferredCall.promise;
};

/** @param {Point} at @returns {void} */
const liftAndMove = (at) => {
  carry.lift({ x: 195, y: 814 });
  carry.move(at, view);
};

describe("the carry controller", () => {
  it("keeps one light ask in flight and asks the newest aim when it ends", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    liftAndMove({ x: 100, y: 700 });
    carry.move({ x: 200, y: 600 }, view);
    carry.move({ x: 300, y: 500 }, view);
    assert.equal(calls.length, 1, "only one ask is in flight");
    assert.deepEqual(calls[0].ask, { text: false });
    assert.deepEqual(calls[0].aim, { x: 100, y: 700 - 64 });

    const firstBox = { x: 10, y: 20, w: 100, h: 40 };
    const lastBox = { x: 30, y: 40, w: 120, h: 50 };
    calls[0].deferred.resolve(found(firstBox));
    await flush();
    assert.equal(calls.length, 2, "the newest aim is asked when the first ends");
    assert.deepEqual(calls[1].aim, { x: 300, y: 500 - 64 });
    assert.deepEqual(calls[1].ask, { text: false });

    calls[1].deferred.resolve(found(lastBox));
    await flush();
    assert.deepEqual(carry.thing.value?.box, lastBox);
    assert.equal(calls.length, 2);
    carry.cancel();
    carry.usePointer(null);
  });

  it("goes on to the newest aim when an ask is never answered", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    liftAndMove({ x: 100, y: 700 });
    carry.move({ x: 200, y: 600 }, view);
    assert.equal(calls.length, 1);
    await new Promise((resolve) => setTimeout(resolve, 1050));
    assert.equal(calls.length, 2, "the ask that hung no longer holds the others");
    assert.deepEqual(calls[1].aim, { x: 200, y: 600 - 64 });
    calls[1].deferred.resolve({ thing: null, refused: "" });
    await flush();
    carry.cancel();
    carry.usePointer(null);
  });

  it("drops an answer that arrives after the end", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    liftAndMove({ x: 100, y: 700 });
    const box = { x: 10, y: 20, w: 100, h: 40 };
    const fullBox = { x: 12, y: 22, w: 102, h: 42 };
    assert.equal(carry.end(), "ask");
    assert.equal(calls.length, 2, "the final full ask starts");
    assert.deepEqual(calls[1].ask, { text: true });

    calls[0].deferred.resolve(found(box));
    await flush();
    assert.equal(carry.thing.value, null);
    assert.notDeepEqual(carry.pointed.value?.box, box);

    calls[1].deferred.resolve(found(fullBox, "words"));
    await flush();
    assert.deepEqual(carry.pointed.value?.box, fullBox);
    assert.equal(carry.pointed.value?.answer.chain[0].text, "words");
    assert.equal(carry.carry.value.phase, "idle");
    carry.usePointer(null);
  });

  it("asks once more in full on an ask end and keeps the result in pointed", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    const lightBox = { x: 10, y: 20, w: 100, h: 40 };
    const fullBox = { x: 10, y: 20, w: 100, h: 40 };
    liftAndMove({ x: 100, y: 700 });
    calls[0].deferred.resolve(found(lightBox));
    await flush();
    assert.deepEqual(carry.thing.value?.box, lightBox);
    assert.equal(carry.thing.value?.answer.chain[0].text, undefined);

    assert.equal(carry.end(), "ask");
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[1].ask, { text: true });
    calls[1].deferred.resolve(found(fullBox, "the message"));
    await flush();
    assert.equal(carry.carry.value.phase, "idle");
    assert.equal(carry.thing.value, null);
    assert.equal(carry.pointed.value?.answer.chain[0].text, "the message");
    carry.cancel();
    assert.equal(carry.pointed.value, null);
    carry.usePointer(null);
  });

  it("keeps the last light answer when the final ask fails or takes over 400 ms", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    const box = { x: 10, y: 20, w: 100, h: 40 };
    liftAndMove({ x: 100, y: 700 });
    calls[0].deferred.resolve(found(box));
    await flush();
    assert.equal(carry.end(), "ask");
    calls[1].deferred.reject(new Error("gone"));
    await flush();
    assert.deepEqual(carry.pointed.value?.box, box);

    /** @type {Call[]} */
    const slow = [];
    carry.usePointer(recorder(slow));
    liftAndMove({ x: 100, y: 700 });
    slow[0].deferred.resolve(found(box));
    await flush();
    assert.equal(carry.end(), "ask");
    await new Promise((resolve) => setTimeout(resolve, 450));
    assert.deepEqual(carry.pointed.value?.box, box);
    assert.equal(carry.pointed.value?.answer.chain[0].text, undefined);
    slow[1].deferred.resolve(found(box, "too late"));
    await flush();
    assert.equal(carry.pointed.value?.answer.chain[0].text, undefined);
    carry.cancel();
    carry.usePointer(null);
  });

  it("keeps what was pointed at through a hold that never carried, until it is forgotten", async () => {
    const box = { x: 10, y: 20, w: 100, h: 40 };
    carry.usePointer(() => found(box, "words"));
    liftAndMove({ x: 100, y: 700 });
    assert.equal(carry.end(), "ask");
    await carry.settled();
    const first = carry.pointed.value;
    assert.deepEqual(first?.box, box);
    carry.lift({ x: 195, y: 814 });
    assert.equal(carry.end(), "plain");
    assert.equal(carry.pointed.value, first, "the same thing, for a second request about it");
    carry.forget();
    assert.equal(carry.pointed.value, null);
    carry.usePointer(null);
  });

  it("is settled at once with no final ask, and after a final ask that hangs", async () => {
    await carry.settled();
    carry.usePointer(() => new Promise(() => undefined));
    liftAndMove({ x: 100, y: 700 });
    carry.end();
    await carry.settled();
    assert.equal(carry.pointed.value, null);
    carry.cancel();
    carry.usePointer(null);
  });

  it("asks nothing when let go on what is never read", async () => {
    /** @type {{ text: boolean }[]} */
    const asks = [];
    carry.usePointer((_aim, ask) => {
      asks.push(ask);
      return { thing: null, refused: "secret" };
    });
    liftAndMove({ x: 100, y: 700 });
    await flush();
    assert.equal(carry.end(), "cancel");
    assert.deepEqual(asks, [{ text: false }]);
    assert.equal(carry.pointed.value, null);
    carry.usePointer(null);
  });

  it("clears the carry and pointed on cancel", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    liftAndMove({ x: 100, y: 700 });
    calls[0].deferred.resolve({ thing: null, refused: "secret" });
    await flush();
    assert.equal(carry.refused.value, "secret");
    assert.equal(carry.thing.value, null);

    carry.end();
    carry.cancel();
    assert.deepEqual(carry.carry.value, IDLE);
    assert.equal(carry.thing.value, null);
    assert.equal(carry.refused.value, "");
    assert.equal(carry.pointed.value, null);
    carry.usePointer(null);
  });

  it("reports a refused secret and a refused private tab, and clears the refusal on a thing", async () => {
    /** @type {Call[]} */
    const calls = [];
    carry.usePointer(recorder(calls));
    liftAndMove({ x: 100, y: 700 });
    calls[0].deferred.resolve({ thing: null, refused: "secret" });
    await flush();
    assert.equal(carry.refused.value, "secret");
    assert.equal(carry.thing.value, null);

    carry.move({ x: 200, y: 600 }, view);
    calls[1].deferred.resolve({ thing: null, refused: "private" });
    await flush();
    assert.equal(carry.refused.value, "private");
    assert.equal(carry.thing.value, null);

    carry.move({ x: 300, y: 500 }, view);
    const box = { x: 30, y: 40, w: 120, h: 50 };
    calls[2].deferred.resolve(found(box));
    await flush();
    assert.equal(carry.refused.value, "");
    assert.deepEqual(carry.thing.peek()?.box, box);
    carry.cancel();
    carry.usePointer(null);
  });

  it("ticks the lightest effect when the thing changes, at most once per 80 ms", async () => {
    /** @type {Call[]} */
    const calls = [];
    /** @type {string[]} */
    const effects = [];
    const original = device.vibrate;
    device.vibrate = async (effect) => {
      effects.push(effect);
      return true;
    };
    try {
      await new Promise((resolve) => setTimeout(resolve, 90));
      carry.usePointer(recorder(calls));
      liftAndMove({ x: 100, y: 700 });
      calls[0].deferred.resolve(found({ x: 10, y: 20, w: 100, h: 40 }));
      await flush();
      assert.deepEqual(effects, ["tap"]);
      carry.move({ x: 200, y: 600 }, view);
      calls[1].deferred.resolve(found({ x: 200, y: 300, w: 100, h: 40 }));
      await flush();
      assert.deepEqual(effects, ["tap"], "a second tick within 80 ms waits");
      await new Promise((resolve) => setTimeout(resolve, 90));
      carry.move({ x: 300, y: 500 }, view);
      calls[2].deferred.resolve(found({ x: 50, y: 100, w: 100, h: 40 }));
      await flush();
      assert.deepEqual(effects, ["tap", "tap"]);
    } finally {
      device.vibrate = original;
      carry.cancel();
      carry.usePointer(null);
    }
  });
});
