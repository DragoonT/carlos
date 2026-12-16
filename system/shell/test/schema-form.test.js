import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formFields, inputFrom, labelOf, missingRequired } from "../src/lib/schema-form.js";

/**
 * @param {unknown} schema
 * @returns {import("../src/lib/schema-form.js").Field[]}
 */
function fieldsOf(schema) {
  const result = formFields(schema);
  if (!("fields" in result)) throw new Error("expected fields");
  return result.fields;
}

/**
 * @param {unknown} schema
 * @returns {string}
 */
function problemOf(schema) {
  const result = formFields(schema);
  if (!("problem" in result)) throw new Error("expected problem");
  return result.problem;
}

const PROBLEM = "This tool's input needs a form carlOS cannot draw yet.";

describe("labelOf", () => {
  it("turns snake case and camel case into a sentence label", () => {
    assert.equal(labelOf("longer_than"), "Longer than");
    assert.equal(labelOf("partySize"), "Party size");
    assert.equal(labelOf("name"), "Name");
    assert.equal(labelOf("max_results"), "Max results");
  });
});

describe("formFields", () => {
  it("accepts an empty or missing properties object", () => {
    assert.deepEqual(formFields({ type: "object" }), { fields: [] });
    assert.deepEqual(formFields({ type: "object", properties: {} }), { fields: [] });
    assert.deepEqual(formFields({ properties: {} }), { fields: [] });
  });

  it("accepts properties without a type", () => {
    assert.deepEqual(fieldsOf({ properties: { q: { type: "string" } } }), [
      { name: "q", label: "Q", kind: "text", required: false },
    ]);
  });

  it("draws each supported kind with its details", () => {
    const fields = fieldsOf({
      type: "object",
      required: ["name", "count", "size"],
      properties: {
        name: { type: "string", description: "Who to greet", default: "world" },
        mood: { type: "string", enum: ["happy", "sad"] },
        count: { type: "number", minimum: 1, maximum: 10 },
        size: { type: "integer", minimum: 0 },
        loud: { type: "boolean", default: false },
      },
    });
    assert.deepEqual(fields, [
      {
        name: "name",
        label: "Name",
        kind: "text",
        required: true,
        description: "Who to greet",
        defaultValue: "world",
      },
      {
        name: "mood",
        label: "Mood",
        kind: "choice",
        required: false,
        options: ["happy", "sad"],
      },
      {
        name: "count",
        label: "Count",
        kind: "number",
        required: true,
        min: 1,
        max: 10,
      },
      {
        name: "size",
        label: "Size",
        kind: "integer",
        required: true,
        min: 0,
      },
      {
        name: "loud",
        label: "Loud",
        kind: "switch",
        required: false,
        defaultValue: false,
      },
    ]);
  });

  it("refuses schemas it cannot draw", () => {
    assert.equal(problemOf(null), PROBLEM);
    assert.equal(problemOf("text"), PROBLEM);
    assert.equal(problemOf([]), PROBLEM);
    assert.equal(problemOf({ type: "string" }), PROBLEM);
    assert.equal(problemOf({ type: "array", properties: {} }), PROBLEM);
    assert.equal(problemOf({ description: "no properties" }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: [] }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { type: "object" } } }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { type: "array" } } }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { type: "string", oneOf: [] } } }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { $ref: "#/x" } } }), PROBLEM);
    assert.equal(problemOf({ oneOf: [] }), PROBLEM);
    assert.equal(problemOf({ $ref: "#/x" }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { type: "string", enum: [1, 2] } } }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: { type: "number", enum: [1] } } }), PROBLEM);
    assert.equal(problemOf({ type: "object", properties: { a: {} } }), PROBLEM);
    assert.equal(problemOf({ type: "object", required: "a", properties: {} }), PROBLEM);
  });
});

describe("inputFrom", () => {
  const fields = fieldsOf({
    type: "object",
    required: ["name"],
    properties: {
      name: { type: "string" },
      mood: { type: "string", enum: ["happy", "sad"] },
      count: { type: "number" },
      size: { type: "integer" },
      loud: { type: "boolean" },
    },
  });

  it("builds the input object from form values", () => {
    assert.deepEqual(
      inputFrom(fields, { name: "Ada", mood: "happy", count: "2.5", size: "3", loud: true }),
      { name: "Ada", mood: "happy", count: 2.5, size: 3, loud: true },
    );
  });

  it("leaves empty optional fields out", () => {
    assert.deepEqual(
      inputFrom(fields, { name: "Ada", mood: "", count: "", size: undefined, loud: false }),
      { name: "Ada", loud: false },
    );
  });

  it("keeps an empty required text field", () => {
    assert.deepEqual(inputFrom(fields, { name: "", loud: false }), { name: "", loud: false });
  });

  it("keeps unparsable numbers as raw strings", () => {
    assert.deepEqual(inputFrom(fields, { name: "Ada", count: "abc", size: "1.5" }), {
      name: "Ada",
      count: "abc",
      size: 1.5,
      loud: false,
    });
  });
});

describe("missingRequired", () => {
  const fields = fieldsOf({
    type: "object",
    required: ["first_name", "count", "loud"],
    properties: {
      first_name: { type: "string" },
      count: { type: "number" },
      mood: { type: "string" },
      loud: { type: "boolean" },
    },
  });

  it("lists the labels of required fields left empty", () => {
    assert.deepEqual(missingRequired(fields, { first_name: "", count: "   " }), [
      "First name",
      "Count",
    ]);
  });

  it("ignores optional fields and switches", () => {
    assert.deepEqual(missingRequired(fields, { first_name: "Ada", count: "2", mood: "", loud: false }), []);
  });
});
