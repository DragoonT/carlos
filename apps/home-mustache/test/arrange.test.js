import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addLocal, moveLocal, moveTo, placeAt, removeLocal } from "../src/lib/arrange.js";
import { t } from "../src/lib/words.js";

const boxes = [
  { left: 0, top: 0, right: 100, bottom: 40 },
  { left: 116, top: 0, right: 216, bottom: 40 },
  { left: 0, top: 46, right: 100, bottom: 86 },
  { left: 116, top: 46, right: 216, bottom: 86 },
];

describe("placeAt", () => {
  it("finds the place among boxes in reading order, row by row", () => {
    assert.equal(placeAt(boxes, 40, 20), 0);
    assert.equal(placeAt(boxes, 180, 20), 2);
    assert.equal(placeAt(boxes, 40, 60), 2);
    assert.equal(placeAt(boxes, 180, 60), 4);
    assert.equal(placeAt(boxes, 40, -5), 0);
    assert.equal(placeAt(boxes, 40, 120), 4);
  });

  it("takes plain rectangles and a single column", () => {
    const column = [
      { x: 0, y: 0, width: 100, height: 40 },
      { x: 0, y: 46, width: 100, height: 40 },
    ];
    assert.equal(placeAt(column, 90, 10), 0);
    assert.equal(placeAt(column, 90, 50), 1);
    assert.equal(placeAt(column, 90, 80), 2);
    assert.equal(placeAt([], 0, 0), 0);
  });
});

describe("the local list changes", () => {
  const apps = ["a", "b", "c", "d"].map((id) => ({ id, name: id.toUpperCase() }));

  it("moves an item to a place and clamps the ends", () => {
    assert.deepEqual(moveLocal(apps, "b", 0).map((app) => app.id), ["b", "a", "c", "d"]);
    assert.deepEqual(moveLocal(apps, "a", 2).map((app) => app.id), ["b", "c", "a", "d"]);
    assert.deepEqual(moveLocal(apps, "a", 99).map((app) => app.id), ["b", "c", "d", "a"]);
    assert.deepEqual(moveLocal(apps, "missing", 1).map((app) => app.id), ["a", "b", "c", "d"]);
    assert.notEqual(moveLocal(apps, "b", 1), apps);
  });

  it("makes the move change with a neighbour, or after for the last place", () => {
    assert.deepEqual(moveTo(apps, "b", 0), { pinned: [apps[1], apps[0], apps[2], apps[3]], change: { do: "move", id: "b", before: "a" } });
    assert.deepEqual(moveTo(apps, "b", 2), { pinned: [apps[0], apps[2], apps[1], apps[3]], change: { do: "move", id: "b", before: "d" } });
    assert.deepEqual(moveTo(apps, "a", 3), { pinned: [apps[1], apps[2], apps[3], apps[0]], change: { do: "move", id: "a", after: "d" } });
    assert.deepEqual(moveTo(apps, "b", 1), { pinned: apps, change: null });
    assert.equal(moveTo(apps, "missing", 0).change, null);
  });

  it("sends an item back among the rest, sorted by name", () => {
    const pinned = [{ id: "a", name: "Alpha" }, { id: "b", name: "Beta" }];
    const others = [{ id: "c", name: "Camera" }];
    const next = removeLocal(pinned, others, "b");
    assert.equal(next.changed, true);
    assert.deepEqual(next.pinned.map((app) => app.id), ["a"]);
    assert.deepEqual(next.others.map((app) => app.id), ["b", "c"]);
    assert.equal(removeLocal(pinned, others, "x").changed, false);
  });

  it("adds an item at the end of the person's own", () => {
    const pinned = [{ id: "a", name: "Alpha" }];
    const others = [{ id: "b", name: "Beta" }, { id: "c", name: "Camera" }];
    const next = addLocal(pinned, others, "c");
    assert.equal(next.changed, true);
    assert.deepEqual(next.pinned.map((app) => app.id), ["a", "c"]);
    assert.deepEqual(next.others.map((app) => app.id), ["b"]);
    assert.equal(addLocal(pinned, others, "x").changed, false);
  });
});

describe("the arranging words", () => {
  it("speaks English and Portuguese", () => {
    assert.equal(t("en", "arrange.title"), "Your apps");
    assert.equal(t("pt", "arrange.title"), "Seus apps");
    assert.equal(t("en", "arrange.done"), "Done");
    assert.equal(t("pt", "arrange.done"), "Pronto");
    assert.equal(t("en", "arrange.rest"), "The rest, by name");
    assert.equal(t("pt", "arrange.rest"), "O resto, por nome");
    assert.equal(t("en", "arrange.remove", { name: "Files" }), "Remove Files");
    assert.equal(t("pt", "arrange.add", { name: "Files" }), "Adicionar Files");
    assert.equal(t("en", "arrange.place", { name: "Files", n: 2, total: 9 }), "Files, 2 of 9");
    assert.equal(t("pt", "arrange.place", { name: "Files", n: 2, total: 9 }), "Files, 2 de 9");
  });
});
