import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pourPages, readArrangement, SIZES } from "../home/arrange.js";

describe("the sizes a tile may take", () => {
  it("names each size's columns and steps, frozen", () => {
    assert.deepEqual(SIZES, {
      small: { cols: 1, steps: 2 },
      wide: { cols: 2, steps: 2 },
      large: { cols: 2, steps: 4 },
      full: { cols: 4, steps: 4 },
      strip: { cols: 4, steps: 1 },
    });
    assert.equal(Object.isFrozen(SIZES), true);
    for (const size of Object.values(SIZES)) assert.equal(Object.isFrozen(size), true);
  });
});

describe("reading a saved arrangement", () => {
  it("returns null for anything that is not version 1 with array pages", () => {
    assert.equal(readArrangement(null), null);
    assert.equal(readArrangement(undefined), null);
    assert.equal(readArrangement("pages"), null);
    assert.equal(readArrangement([]), null);
    assert.equal(readArrangement({ version: 2, pages: [] }), null);
    assert.equal(readArrangement({ version: 1 }), null);
    assert.equal(readArrangement({ version: 1, pages: "no" }), null);
  });

  it("keeps valid items and sizes, drops unknown sizes and invalid ids, and empty pages", () => {
    const read = readArrangement({
      version: 1,
      pages: [
        [],
        [
          { id: "tile:me", size: "large" },
          { id: "files", size: "big" },
          { id: "folder:studio", size: "wide" },
          { id: "Bad Id" },
          { id: "toolong-0123456789012345678901234567890123456789" },
          null,
        ],
        [{ id: "tile:today", size: "full" }, "files"],
      ],
      dock: ["phone", "tile:me", "browser", "phone", "files", "camera", "messages"],
    });
    assert.deepEqual(read, {
      version: 1,
      pages: [
        [{ id: "tile:me", size: "large" }, { id: "files" }, { id: "folder:studio", size: "wide" }],
        [{ id: "tile:today", size: "full" }],
      ],
      dock: ["phone", "browser", "files", "camera"],
    });
  });

  it("drops duplicate ids across pages, first wins, and missing dock becomes empty", () => {
    const read = readArrangement({ version: 1, pages: [[{ id: "files", size: "wide" }], [{ id: "files", size: "small" }, { id: "store" }]] });
    assert.deepEqual(read, { version: 1, pages: [[{ id: "files", size: "wide" }], [{ id: "store" }]], dock: [] });
  });

  it("never throws", () => {
    const hostile = {
      version: 1,
      get pages() {
        throw new Error("no");
      },
    };
    assert.equal(readArrangement(hostile), null);
  });
});

describe("pouring items into pages", () => {
  const fitsTwo = (/** @type {number[]} */ items) => items.length <= 2;

  it("cuts each page in order into pages that fit", () => {
    assert.deepEqual(pourPages([[1, 2, 3, 4, 5]], fitsTwo), [[1, 2], [3, 4], [5]]);
  });

  it("drops empty pages and always returns at least one page", () => {
    assert.deepEqual(pourPages([], fitsTwo), [[]]);
    assert.deepEqual(pourPages([[], []], fitsTwo), [[]]);
    assert.deepEqual(pourPages([[], [1], []], fitsTwo), [[1]]);
  });

  it("gives an item that does not fit even alone a page of its own, and drops nothing", () => {
    const fits = (/** @type {number[]} */ items) => items.every((item) => item <= 2) && items.length <= 2;
    assert.deepEqual(pourPages([[1, 9, 2, 3, 8, 4]], fits), [[1], [9], [2], [3], [8], [4]]);
    assert.deepEqual(pourPages([[1, 2, 9, 1, 2]], fits), [[1, 2], [9], [1, 2]]);
  });

  it("keeps separate input pages separate", () => {
    assert.deepEqual(pourPages([[1], [2, 3]], fitsTwo), [[1], [2, 3]]);
  });
});
