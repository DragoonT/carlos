import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { argOptionsOf, chosenOptionsOf, isSwitch, savedOptionsOf } from "../src/lib/look-options.js";

const layout = { id: "layout", name: "Layout", choices: [{ id: "lines", name: "Lines" }, { id: "words", name: "Words" }], default: "lines" };
const marks = { id: "marks", name: "Marks", choices: [{ id: "square", name: "Colours" }, { id: "glyph", name: "Glyphs" }], default: "square" };
const animation = { id: "animation", name: "Animate", choices: [{ id: "off", name: "Off" }, { id: "on", name: "On" }], default: "off" };

describe("a home's and a lock screen's own settings", () => {
  it("are each the saved choice it offers, else its default, a URL's first", () => {
    assert.deepEqual(chosenOptionsOf([layout, marks], {}), { layout: "lines", marks: "square" });
    assert.deepEqual(chosenOptionsOf([layout, marks], { layout: "words", marks: "rainbow", other: "x" }), { layout: "words", marks: "square" });
    assert.deepEqual(chosenOptionsOf([layout, marks], { layout: "words" }, { layout: "lines", marks: "glyph" }), { layout: "lines", marks: "glyph" });
    assert.deepEqual(chosenOptionsOf([], { layout: "words" }), {});
  });

  it("are read from their saved object, an older row's JSON and a URL's pairs, anything else is none", () => {
    assert.deepEqual(savedOptionsOf({ layout: "words", n: 3 }), { layout: "words" });
    assert.deepEqual(savedOptionsOf('{"layout":"words","n":3}'), { layout: "words" });
    assert.deepEqual(savedOptionsOf("[1]"), {});
    assert.deepEqual(savedOptionsOf("{bad"), {});
    assert.deepEqual(argOptionsOf("layout:words, marks:glyph,broken"), { layout: "words", marks: "glyph" });
    assert.deepEqual(argOptionsOf(undefined), {});
  });

  it("are a switch only when they are off and on", () => {
    assert.equal(isSwitch(animation), true);
    assert.equal(isSwitch(layout), false);
  });
});
