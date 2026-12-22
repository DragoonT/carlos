import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { offeredFor, stillAfter } from "../src/lib/keyboard-words.js";

describe("offeredFor", () => {
  it("puts the typed word, its correction and the first other word, in that order", () => {
    assert.deepEqual(offeredFor("atrazado", ["", "atrazado", "atrasada"], "atrasado"), {
      offers: ["atrazado", "atrasado", "atrasada"],
      fix: true,
    });
  });

  it("takes the first word of the engine that is neither the typed word nor its correction", () => {
    assert.deepEqual(offeredFor("atrazado", ["atrasada", "atrasado", "atrazado"], "atrasado"), {
      offers: ["atrazado", "atrasado", "atrasada"],
      fix: true,
    });
    assert.deepEqual(offeredFor("atrazado", ["atrasado", "atrazado", ""], "atrasado"), {
      offers: ["atrazado", "atrasado", ""],
      fix: true,
    });
  });

  it("keeps the engine's words when there is no correction or no word", () => {
    const suggested = ["a", "b", "c"];
    assert.deepEqual(offeredFor("casa", suggested, null), { offers: suggested, fix: false });
    assert.deepEqual(offeredFor("", suggested, "atrasado"), { offers: suggested, fix: false });
  });
});

describe("stillAfter", () => {
  it("is true when the text is unknown or ends with the word and a space", () => {
    assert.equal(stillAfter(null, "atrazado"), true);
    assert.equal(stillAfter("Oi atrazado ", "atrazado"), true);
  });

  it("is false when the text does not end with the word and its space", () => {
    assert.equal(stillAfter("atrazado", "atrazado"), false);
    assert.equal(stillAfter("atrazado c", "atrazado"), false);
    assert.equal(stillAfter("atrazado ", "outra"), false);
    assert.equal(stillAfter("", "atrazado"), false);
  });
});
