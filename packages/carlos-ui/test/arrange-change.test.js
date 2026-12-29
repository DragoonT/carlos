import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { changeArrangement, nextSize, readChange, settlePages } from "../home/arrange.js";

/** @import { Arrangement, HomeChange } from "../home/arrange.js" */

/** @param {string[]} pages each page as "a b c" @param {string} dock @returns {Arrangement} */
const at = (pages, dock = "phone browser messages camera") => ({ version: 1, pages: pages.map((page) => page.split(" ").map((id) => ({ id }))), dock: dock.split(" ").filter((id) => id.length > 0) });
/** @param {Arrangement} value */
const said = (value) => [...value.pages.map((page) => page.map((item) => item.id).join(" ")), "| " + value.dock.join(" ")];
/** @param {Arrangement} from @param {HomeChange} change */
const after = (from, change) => said(changeArrangement(from, change));

describe("changing an arrangement", () => {
  const start = at(["a b c", "d e"]);

  it("moves an item beside another, on its page or across pages", () => {
    assert.deepEqual(after(start, { do: "move", id: "c", before: "a" }).slice(0, 2), ["c a b", "d e"]);
    assert.deepEqual(after(start, { do: "move", id: "a", after: "b" }).slice(0, 2), ["b a c", "d e"]);
    assert.deepEqual(after(start, { do: "move", id: "a", before: "e" }).slice(0, 2), ["b c", "d a e"]);
    assert.deepEqual(after(start, { do: "move", id: "a", page: "new" }).slice(0, 3), ["b c", "d e", "a"]);
    assert.deepEqual(after(at(["a", "b"]), { do: "move", id: "a", after: "b" }).slice(0, 1), ["b a"], "an emptied page is gone");
  });

  it("keeps an item's size as it moves, and changes it when asked", () => {
    const wide = changeArrangement(start, { do: "resize", id: "a", size: "wide" });
    assert.deepEqual(changeArrangement(wide, { do: "move", id: "a", after: "e" }).pages[1].at(-1), { id: "a", size: "wide" });
  });

  it("adds at the end, or where it is told, once", () => {
    assert.deepEqual(after(start, { do: "add", id: "f" }).slice(0, 2), ["a b c", "d e f"]);
    assert.deepEqual(after(start, { do: "add", id: "f", after: "a" }).slice(0, 2), ["a f b c", "d e"]);
    assert.deepEqual(after({ version: 1, pages: [], dock: [] }, { do: "add", id: "f" }), ["f", "| "]);
    assert.equal(changeArrangement(start, { do: "add", id: "a" }), start);
  });

  it("removes from the pages or from the dock, not both", () => {
    const both = at(["a phone"]);
    assert.deepEqual(after(both, { do: "remove", id: "phone" }), ["a", "| phone browser messages camera"]);
    assert.deepEqual(after(both, { do: "remove", id: "phone", from: "dock" }), ["a phone", "| browser messages camera"]);
  });

  it("moves into a full dock by changing places, and into one with room beside the rest", () => {
    assert.deepEqual(after(start, { do: "move", id: "b", dock: 1 }), ["a browser c", "d e", "| phone b messages camera"]);
    assert.deepEqual(after(at(["a b"], "phone camera"), { do: "move", id: "b", dock: 1 }), ["a", "| phone b camera"]);
    assert.deepEqual(after(at(["a browser"]), { do: "move", id: "a", dock: 1 }), ["browser", "| phone a messages camera"], "the one that left was on a page already");
    assert.deepEqual(after(start, { do: "move", id: "camera", from: "dock", dock: 0 }), ["a b c", "d e", "| camera phone browser messages"]);
    assert.deepEqual(after(start, { do: "move", id: "camera", from: "dock", before: "b" }), ["a camera b c", "d e", "| phone browser messages"]);
  });

  it("answers the same object, and changes nothing it was given, when there is nothing to do", () => {
    const copy = structuredClone(start);
    for (const change of /** @type {HomeChange[]} */ ([{ do: "move", id: "z" }, { do: "remove", id: "z" }, { do: "move", id: "a", before: "z" }, { do: "resize", id: "z", size: "wide" }, { do: "move", id: "a", before: "b" }]))
      assert.equal(changeArrangement(start, change), start, JSON.stringify(change));
    changeArrangement(start, { do: "move", id: "a", dock: 0 });
    changeArrangement(start, { do: "resize", id: "a", size: "wide" });
    assert.deepEqual(start, copy);
  });

  it("never loses or doubles an item, whatever the changes", () => {
    let seed = 7;
    const pick = (/** @type {number} */ n) => (seed = (seed * 48271) % 2147483647) % n;
    let now = at(["a b c", "d e"], "p q r s");
    for (let step = 0; step < 2000; step += 1) {
      const ids = now.pages.flat().map((item) => item.id);
      const from = pick(3) === 0 && now.dock.length > 0 ? "dock" : undefined;
      const id = from === "dock" ? now.dock[pick(now.dock.length)] : ids[pick(ids.length)];
      const where = [{ dock: pick(4) }, { page: "new" }, { before: ids[pick(ids.length)] }, { after: ids[pick(ids.length)] }][pick(4)];
      const change = readChange({ do: "move", id, ...where, ...(from === undefined ? {} : { from }) });
      if (change === null) continue;
      now = changeArrangement(now, change);
      const all = [...now.pages.flat().map((item) => item.id), ...now.dock];
      assert.deepEqual([...all].sort(), ["a", "b", "c", "d", "e", "p", "q", "r", "s"], JSON.stringify(change));
      assert.ok(now.dock.length <= 4 && now.pages.every((page) => page.length > 0));
      if (now.pages.length === 0) break;
    }
  });
});

describe("a change from outside", () => {
  it("is read when it is one", () => {
    assert.deepEqual(readChange({ do: "move", id: "a", before: "tile:me", extra: 1 }), { do: "move", id: "a", before: "tile:me" });
    assert.deepEqual(readChange({ do: "resize", id: "folder:x", size: "wide" }), { do: "resize", id: "folder:x", size: "wide" });
  });

  it("is refused when it is not", () => {
    for (const bad of [null, [], "x", {}, { do: "eat", id: "a" }, { do: "move", id: "A b" }, { do: "resize", id: "a" }, { do: "add", id: "a", size: "huge" }, { do: "move", id: "a", before: "a" },
      { do: "move", id: "a", before: "b", after: "c" }, { do: "move", id: "a", dock: 4 }, { do: "move", id: "a", dock: 1.5 }, { do: "move", id: "tile:me", dock: 1 }, { do: "move", id: "a", page: 2 }, { do: "move", id: "a", from: "page" }])
      assert.equal(readChange(bad), null, JSON.stringify(bad));
  });
});

describe("pages after a change", () => {
  it("push what does not fit to the front of the next page", () => {
    const fits = (/** @type {string[]} */ page) => page.length <= 3;
    assert.deepEqual(settlePages([["a", "b", "c", "x"], ["d", "e", "f"], ["g"]], fits), [["a", "b", "c"], ["x", "d", "e"], ["f", "g"]]);
    assert.deepEqual(settlePages([["a", "b", "c", "x"]], fits), [["a", "b", "c"], ["x"]]);
    assert.deepEqual(settlePages([["a"], ["b"]], fits), [["a"], ["b"]], "a page with room stays as it is");
    assert.deepEqual(settlePages([["a", "b"]], () => false), [["a"], ["b"]], "one too big for any page has its own");
  });

  it("sizes go round", () => {
    assert.equal(nextSize(["small", "wide", "large"], "wide"), "large");
    assert.equal(nextSize(["small", "wide", "large"], "large"), "small");
  });
});
