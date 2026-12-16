import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findCode, findLabel, parseFindResult, stepCode, stopCode } from "../src/lib/browser-find.js";

describe("findCode", () => {
  it("embeds the query safely", () => {
    const query = 'say "hi" \\ there';
    const code = findCode(query);
    assert.ok(code.includes(JSON.stringify(query)));
  });

  it("names the highlight registrations, style and global", () => {
    const code = findCode("needle");
    assert.ok(code.includes("carlos-find"));
    assert.ok(code.includes("carlos-find-active"));
    assert.ok(code.includes("carlos-find-style"));
    assert.ok(code.includes("CSS.highlights.set"));
    assert.ok(code.includes("window.__carlosFind"));
    assert.ok(code.includes("CSS.highlights.delete"));
  });

  it("is case-insensitive by default and case-sensitive when asked", () => {
    assert.ok(findCode("x").includes("const caseSensitive = false"));
    assert.ok(findCode("x", { caseSensitive: true }).includes("const caseSensitive = true"));
  });

  it("walks text nodes and skips script, style and noscript", () => {
    const code = findCode("x");
    assert.ok(code.includes("NodeFilter.SHOW_TEXT"));
    assert.ok(code.includes("SCRIPT|STYLE|NOSCRIPT"));
  });
});

describe("stepCode and stopCode", () => {
  it("moves and wraps the active highlight", () => {
    const next = stepCode(1);
    const previous = stepCode(-1);
    assert.ok(next.includes("1"));
    assert.ok(next.includes("carlos-find-active"));
    assert.ok(next.includes("Highlight"));
    assert.ok(previous.includes("-1"));
  });

  it("removes highlights, style and the global", () => {
    const code = stopCode();
    assert.ok(code.includes('CSS.highlights.delete("carlos-find")'));
    assert.ok(code.includes('CSS.highlights.delete("carlos-find-active")'));
    assert.ok(code.includes("carlos-find-style"));
    assert.ok(code.includes("delete window.__carlosFind"));
    assert.ok(code.includes('JSON.stringify({ count: 0, active: -1 })'));
  });
});

describe("parseFindResult", () => {
  it("parses the first frame result", () => {
    assert.deepEqual(parseFindResult(['{"count":3,"active":1}']), { count: 3, active: 1 });
  });

  it("parses an empty result", () => {
    assert.deepEqual(parseFindResult(['{"count":0,"active":-1}']), { count: 0, active: -1 });
  });

  it("treats malformed answers as empty", () => {
    for (const bad of [undefined, null, [], "nope", [null], [123], ["not json"], ['{"count":"x","active":0}'], ['{"count":2,"active":2}']]) {
      assert.deepEqual(parseFindResult(bad), { count: 0, active: -1 });
    }
  });
});

describe("findLabel", () => {
  it("shows the active match position", () => {
    assert.deepEqual(findLabel({ count: 3, active: 0 }), { key: "browserFind.count", values: { n: 1, total: 3 } });
    assert.deepEqual(findLabel({ count: 4, active: 3 }), { key: "browserFind.count", values: { n: 4, total: 4 } });
  });

  it("shows none when there are no matches", () => {
    assert.deepEqual(findLabel({ count: 0, active: -1 }), { key: "browserFind.none" });
    assert.deepEqual(findLabel({ count: 2, active: -1 }), { key: "browserFind.none" });
  });
});
