import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BEFORE_MAX, SIDE_MAX, fieldTextOf } from "../src/lib/field-text.js";
import { fieldEdit, fieldText, textInFrame } from "../src/lib/frame.js";

/** @typedef {{ before: string, selected: string, after: string, secret: boolean, label: string }} FieldText */

/** @returns {FieldText} */
const good = () => ({ before: "Bom dia", selected: "Ana", after: "!", secret: false, label: "Message" });

describe("fieldTextOf", () => {
  it("accepts a good value", () => {
    assert.deepEqual(fieldTextOf(good()), good());
  });

  it("cuts before to its last 240 characters and the others to their first 80", () => {
    const value = {
      before: "a".repeat(BEFORE_MAX + 30),
      selected: "b".repeat(SIDE_MAX + 10),
      after: "c".repeat(SIDE_MAX + 20),
      secret: false,
      label: "d".repeat(SIDE_MAX + 5),
    };
    const text = fieldTextOf(value);
    assert.ok(text !== null);
    assert.equal(text.before.length, BEFORE_MAX);
    assert.equal(text.before, value.before.slice(-BEFORE_MAX));
    assert.equal(text.selected, value.selected.slice(0, SIDE_MAX));
    assert.equal(text.after, value.after.slice(0, SIDE_MAX));
    assert.equal(text.label, value.label.slice(0, SIDE_MAX));
  });

  it("is null for a missing member, a wrong type, null, an array or a string", () => {
    assert.equal(fieldTextOf({ before: "a", selected: "b", after: "c", secret: false }), null);
    assert.equal(fieldTextOf({ ...good(), before: 1 }), null);
    assert.equal(fieldTextOf({ ...good(), secret: "yes" }), null);
    assert.equal(fieldTextOf(null), null);
    assert.equal(fieldTextOf([good()]), null);
    assert.equal(fieldTextOf("Bom dia"), null);
  });

  it("is null for a secret value carrying a letter", () => {
    assert.equal(fieldTextOf({ ...good(), secret: true, before: "••a•" }), null);
    assert.equal(fieldTextOf({ ...good(), secret: true, selected: "b" }), null);
    assert.equal(fieldTextOf({ ...good(), secret: true, after: "!" }), null);
    assert.deepEqual(fieldTextOf({ before: "••", selected: "•", after: "", secret: true, label: "" }), {
      before: "••", selected: "•", after: "", secret: true, label: "",
    });
  });
});

describe("textInFrame", () => {
  it("takes the first string in an array, or a single string", () => {
    assert.equal(textInFrame([false, "Oi"]), "Oi");
    assert.equal(textInFrame("Oi"), "Oi");
  });

  it("is null where no answer had text", () => {
    assert.equal(textInFrame(false), null);
    assert.equal(textInFrame([false, true]), null);
    assert.equal(textInFrame(null), null);
    assert.equal(textInFrame([]), null);
  });

  it("takes the empty string as text", () => {
    assert.equal(textInFrame(""), "");
  });
});

describe("a frame's field lines", () => {
  const token = "tok";

  it("fieldEdit gives text for a focus line that has one and null for one that has none", () => {
    const text = { ...good(), selected: "" };
    const withText = fieldEdit(token, token + JSON.stringify({ edit: true, field: null, origin: "https://app.example", role: "", text }));
    assert.ok(withText !== null);
    assert.deepEqual(withText.text, text);
    const old = fieldEdit(token, token + JSON.stringify({ edit: true, field: null, origin: "https://app.example", role: "" }));
    assert.ok(old !== null);
    assert.equal(old.text, null);
  });

  it("fieldText parses a text line", () => {
    const text = { ...good(), selected: "" };
    assert.deepEqual(fieldText(token, token + JSON.stringify({ text, origin: "https://app.example" })), {
      text, origin: "https://app.example",
    });
  });

  it("fieldText is null for a focus line, a wrong token, malformed JSON or a bad text", () => {
    const text = { ...good(), selected: "" };
    assert.equal(fieldText(token, token + JSON.stringify({ edit: true, field: null, text, origin: "https://app.example" })), null);
    assert.equal(fieldText("other", token + JSON.stringify({ text, origin: "https://app.example" })), null);
    assert.equal(fieldText(token, token + "{"), null);
    assert.equal(fieldText(token, token + JSON.stringify({ text: { before: 1 }, origin: "https://app.example" })), null);
    assert.equal(fieldText(token, token + JSON.stringify({ origin: "https://app.example" })), null);
  });
});
