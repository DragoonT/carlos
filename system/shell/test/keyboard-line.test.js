import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LINE_MARGIN, emptyText, nearestStop, scrollForCaret, wordAtCaret } from "../src/lib/keyboard.js";

/** @param {string} before @param {string} [after] @param {string} [selected] */
const said = (before, after = "", selected = "") => ({ before, selected, after, secret: false });

describe("the keyboard's line", () => {
  it("finds the stop nearest a finger, the ends past them", () => {
    const stops = [0, 10, 18, 30];
    assert.deepEqual([-50, 4, 6, 15, 23, 25, 400].map((x) => nearestStop(stops, x)), [0, 0, 1, 2, 2, 3, 3]);
    assert.equal(nearestStop([0], 12), 0);
  });

  it("scrolls only when the caret comes near an end", () => {
    assert.equal(scrollForCaret(0, 100, 300), 0);
    assert.equal(scrollForCaret(0, 400, 300), 400 - 300 + LINE_MARGIN);
    assert.equal(scrollForCaret(200, 210, 300), 210 - LINE_MARGIN);
    assert.equal(scrollForCaret(50, 5, 300), 0);
  });

  it("offers words for the end of a word only", () => {
    assert.equal(wordAtCaret(said("Bom di")), "di");
    assert.equal(wordAtCaret(said("Bom di", " sim")), "di");
    assert.equal(wordAtCaret(said("Bom d", "ia")), "");
    assert.equal(wordAtCaret(said("Bom ", "", "dia")), "");
    assert.equal(wordAtCaret({ ...said("••"), secret: true }), "");
  });

  it("knows an empty field from one that said nothing", () => {
    assert.equal(emptyText(said("")), true);
    assert.equal(emptyText(said("", "a")), false);
    assert.equal(emptyText(null), false);
  });
});
