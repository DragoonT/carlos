import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { heldAfter, heldLine, stillThere } from "../src/lib/keyboard-hold.js";

describe("heldAfter", () => {
  it("appends a text at its end", () => {
    assert.equal(heldAfter("ab", { text: "c" }), "abc");
  });

  it("replaces the last characters a text names, or all of it", () => {
    assert.equal(heldAfter("abc", { text: "z", replace: 2 }), "az");
    assert.equal(heldAfter("abc", { text: "z", replace: "all" }), "z");
    assert.equal(heldAfter("abc", { text: "z", replace: 0 }), "abcz");
    assert.equal(heldAfter("abc", { text: "z", replace: 9 }), "z");
  });

  it("takes the last character with Backspace, an emoji as one", () => {
    assert.equal(heldAfter("ab", { key: "Backspace" }), "a");
    assert.equal(heldAfter("a👍", { key: "Backspace" }), "a");
  });

  it("gives Backspace on an empty text to the field", () => {
    assert.equal(heldAfter("", { key: "Backspace" }), null);
  });

  it("gives a modified Backspace to the field", () => {
    assert.equal(heldAfter("ab", { key: "Backspace", ctrl: true }), null);
  });

  it("gives other keys and chords to the field", () => {
    assert.equal(heldAfter("ab", { key: "Enter" }), null);
    assert.equal(heldAfter("ab", { key: "ArrowLeft" }), null);
    assert.equal(heldAfter("ab", { chord: "c", ctrl: true }), null);
  });
});

describe("heldLine", () => {
  it("shows a short text whole before the caret, keeping the label", () => {
    assert.deepEqual(heldLine("oi", "Write here"), { before: "oi", selected: "", after: "", secret: false, label: "Write here" });
  });

  it("keeps the last 240 characters of a long text", () => {
    const text = "a".repeat(60) + "b".repeat(240);
    const line = heldLine(text, "Write here");
    assert.equal(line.before.length, 240);
    assert.equal(line.before, "b".repeat(240));
  });
});

describe("stillThere", () => {
  it("is true for nothing written or an unknown before", () => {
    assert.equal(stillThere("abc", ""), true);
    assert.equal(stillThere(null, "wor"), true);
  });

  it("matches what was written at the end of before", () => {
    assert.equal(stillThere("Hello wor", "wor"), true);
    assert.equal(stillThere("Hello wor", "war"), false);
  });

  it("compares all of before when the written text is longer", () => {
    assert.equal(stillThere("lo world", "Hello world"), true);
    assert.equal(stillThere("xx world", "Hello world"), false);
  });

  it("is false for an empty before with something written", () => {
    assert.equal(stillThere("", "a"), false);
  });

  it("compares only the last line of a written text with a line break", () => {
    assert.equal(stillThere("Hello wor", "Hello\nwor"), true);
    assert.equal(stillThere("Hello war", "Hello\nwor"), false);
  });
});
