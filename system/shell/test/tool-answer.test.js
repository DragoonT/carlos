import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { answerLines, failureWords, rawText } from "../src/lib/tool-answer.js";

describe("answerLines", () => {
  it("turns a JSON object into labelled rows", () => {
    assert.deepEqual(answerLines('{"full_name":"Ada","partySize":4,"nested":{"a":1},"list":[1,2]}'), {
      kind: "rows",
      rows: [
        { key: "Full name", value: "Ada" },
        { key: "Party size", value: "4" },
        { key: "Nested", value: '{"a":1}' },
        { key: "List", value: "[1,2]" },
      ],
    });
  });

  it("cuts nested objects and arrays to 120 characters", () => {
    const text = "x".repeat(200);
    const result = answerLines(JSON.stringify({ value: { text } }));
    assert.equal(result.kind, "rows");
    if (result.kind !== "rows") return;
    assert.equal(result.rows[0].value.length, 120);
    assert.equal(result.rows[0].value, JSON.stringify({ text }).slice(0, 120));
  });

  it("returns an empty rows list for an empty object", () => {
    assert.deepEqual(answerLines("{}"), { kind: "rows", rows: [] });
  });

  it("turns an array of objects into a table", () => {
    assert.deepEqual(
      answerLines(
        JSON.stringify([
          { full_name: "Ada", age: 36 },
          { full_name: "Grace", city: "Arlington" },
        ]),
      ),
      {
        kind: "table",
        columns: ["Full name", "Age", "City"],
        rows: [
          ["Ada", "36", ""],
          ["Grace", "", "Arlington"],
        ],
        more: 0,
      },
    );
  });

  it("limits columns to the first four and rows to twenty", () => {
    const items = Array.from({ length: 23 }, (_, index) => ({
      a: index,
      b: index,
      c: index,
      d: index,
      e: index,
    }));
    const result = answerLines(JSON.stringify(items));
    assert.equal(result.kind, "table");
    if (result.kind !== "table") return;
    assert.deepEqual(result.columns, ["A", "B", "C", "D"]);
    assert.equal(result.rows.length, 20);
    assert.equal(result.more, 3);
    assert.deepEqual(result.rows[0], ["0", "0", "0", "0"]);
  });

  it("turns an array of scalars into numbered rows", () => {
    assert.deepEqual(answerLines('["a",2,true,null]'), {
      kind: "rows",
      rows: [
        { key: "1", value: "a" },
        { key: "2", value: "2" },
        { key: "3", value: "true" },
        { key: "4", value: "null" },
      ],
    });
  });

  it("turns a JSON scalar or plain text into text", () => {
    assert.deepEqual(answerLines('"hello"'), { kind: "text", text: "hello" });
    assert.deepEqual(answerLines("42"), { kind: "text", text: "42" });
    assert.deepEqual(answerLines("true"), { kind: "text", text: "true" });
    assert.deepEqual(answerLines("null"), { kind: "text", text: "null" });
    assert.deepEqual(answerLines("just some words"), { kind: "text", text: "just some words" });
  });

  it("treats empty output as empty text", () => {
    assert.deepEqual(answerLines(""), { kind: "text", text: "" });
    assert.deepEqual(answerLines("   "), { kind: "text", text: "" });
  });
});

describe("rawText", () => {
  it("pretty prints JSON with two spaces", () => {
    assert.equal(rawText('{"a":1,"b":[2,3]}'), JSON.stringify({ a: 1, b: [2, 3] }, null, 2));
  });

  it("returns non-JSON text unchanged", () => {
    assert.equal(rawText("not json"), "not json");
    assert.equal(rawText(""), "");
  });
});

describe("failureWords", () => {
  it("names the owner for timeouts and missing tools", () => {
    assert.deepEqual(failureWords({ status: "timeout" }, "Calendar"), {
      key: "tools.timeout",
      values: { owner: "Calendar" },
    });
    assert.deepEqual(failureWords({ status: "gone", error: "ignored" }, "Calendar"), {
      key: "tools.gone",
      values: { owner: "Calendar" },
    });
  });

  it("includes at most 200 characters of the error", () => {
    assert.deepEqual(failureWords({ status: "error", error: "boom" }, "Calendar"), {
      key: "tools.error",
      values: { owner: "Calendar", error: "boom" },
    });
    const long = "e".repeat(250);
    const words = failureWords({ status: "error", error: long }, "Calendar");
    assert.equal(words.key, "tools.error");
    assert.equal(words.values.error, "e".repeat(200));
  });
});
