import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cutsFromSelection,
  effectiveDuration,
  encodeWav,
  fillerIndexes,
  gainPercent,
  formatTime,
  isFiller,
  mergeCuts,
  renderPlan,
  slugify,
  uniqueSlug,
} from "../src/lib/audio.js";

const words = [
  { text: "Um,", start: 0, end: 200 },
  { text: "this", start: 250, end: 450 },
  { text: "is", start: 500, end: 650 },
  { text: "uh", start: 700, end: 850 },
];

describe("words and cuts", () => {
  it("makes a cut from neighbouring selected words", () => {
    assert.deepEqual(cutsFromSelection(words, [1, 2]), [{ start: 250, end: 650 }]);
  });

  it("merges overlapping cuts", () => {
    assert.deepEqual(mergeCuts([{ start: 100, end: 300 }, { start: 250, end: 500 }]), [{ start: 100, end: 500 }]);
  });

  it("finds fillers in English and Portuguese", () => {
    assert.deepEqual(fillerIndexes(words), [0, 3]);
    assert.equal(isFiller("né"), true);
    assert.equal(isFiller("tipo"), true);
    assert.equal(isFiller("this"), false);
  });

  it("drops the duration by the cut", () => {
    assert.equal(effectiveDuration(1000, [{ start: 200, end: 400 }]), 800);
  });
});

describe("the render plan", () => {
  it("skips a cut in the middle", () => {
    const plan = renderPlan([{ id: "c", src: "file:///Music/a.wav", start: 0, duration: 1000, gain: 1 }], [{ start: 200, end: 400 }]);
    assert.deepEqual(plan.map((segment) => [segment.outputStart, segment.sourceStart, segment.duration]), [[0, 0, 200], [200, 400, 600]]);
  });
});

describe("the WAV writer", () => {
  it("writes a header and two bytes a sample", () => {
    const bytes = encodeWav(new Float32Array([0, 1, -1]), 8000);
    assert.equal(String.fromCharCode(...bytes.slice(0, 4)), "RIFF");
    assert.equal(bytes.length, 44 + 3 * 2);
    assert.equal(new DataView(bytes.buffer).getUint32(24, true), 8000);
  });
});

describe("the app's small helpers", () => {
  it("makes slugs and numbers a repeat", () => {
    assert.equal(slugify("My Voice Over!"), "my-voice-over");
    assert.equal(uniqueSlug("Take", ["take", "take-2"]), "take-3");
  });

  it("reads time and gain", () => {
    assert.equal(formatTime(65000), "1:05.0");
    assert.equal(gainPercent({ id: "c", src: "", start: 0, duration: 1, gain: 0.8 }), 80);
  });
});
