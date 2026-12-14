// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { buildLayerTree, displayRows, groupedClips, isLayerLocked } from "../timeline/groups.js";

const GROUP = { id: "g1", type: "group", name: "Titles" };

{
  const tree = buildLayerTree([{ id: "a" }, { id: "b" }]);
  eq("a flat list of clips is a flat tree", JSON.stringify(tree.map((n) => [n.layer.id, n.children.length])), JSON.stringify([["a", 0], ["b", 0]]));
}

{
  const tree = buildLayerTree([GROUP, { id: "c1", parentId: "g1" }, { id: "loose" }]);
  eq("a child leaves the top level", JSON.stringify(tree.map((n) => n.layer.id)), JSON.stringify(["g1", "loose"]));
  eq("a child nests under its group", JSON.stringify(tree[0].children.map((c) => c.id)), JSON.stringify(["c1"]));
}

{
  eq("a child whose group is missing stays at the top level", JSON.stringify(buildLayerTree([{ id: "orphan", parentId: "gone" }]).map((n) => n.layer.id)), JSON.stringify(["orphan"]));
  eq(
    "a parentId pointing at an ordinary clip does not hide the child",
    JSON.stringify(buildLayerTree([{ id: "notagroup" }, { id: "c", parentId: "notagroup" }]).map((n) => n.layer.id)),
    JSON.stringify(["notagroup", "c"]),
  );
}

{
  eq("nothing in, nothing out (empty)", JSON.stringify(buildLayerTree([])), "[]");
  eq("nothing in, nothing out (null)", JSON.stringify(buildLayerTree(null)), "[]");
}

eq("rows draw front to back, the reverse of render order", JSON.stringify(displayRows([{ id: "back" }, { id: "front" }]).map((r) => r.layer.id)), JSON.stringify(["front", "back"]));

{
  const rows = displayRows([GROUP, { id: "c1", parentId: "g1" }, { id: "c2", parentId: "g1" }]);
  eq("a group's children follow it, indented, naming the group", JSON.stringify(rows.map((r) => [r.layer.id, r.depth, r.isGroup])), JSON.stringify([["g1", 0, true], ["c2", 1, false], ["c1", 1, false]]));
  ok("a child row names its parent group", rows[1].parentGroup === GROUP);
  ok("a top-level row sits in no group", rows[0].parentGroup === undefined);
}

{
  const collapsed = { ...GROUP, collapsed: true };
  const rows = displayRows([collapsed, { id: "c1", parentId: "g1" }]);
  eq("a collapsed group draws as one row", JSON.stringify(rows.map((r) => r.layer.id)), JSON.stringify(["g1"]));
}

{
  const out = groupedClips("Titles", [{ type: "text" }, { type: "text" }]);
  eqn("grouping wraps clips under a head", out.length, 3);
  eq("the head is a group", out[0].type, "group");
  eq("the head takes the name", out[0].name, "Titles");
  eq("the first child points at the head", out[1].parentId, out[0].id);
  eq("the second child points at the head", out[2].parentId, out[0].id);
  ok("each child gets its own id", out[1].id !== out[2].id);
}

{
  const tree = buildLayerTree(/** @type {any} */ (groupedClips("Titles", [{ type: "text" }])));
  eqn("the grouped clips build a tree that finds them again", tree.length, 1);
  eqn("the grouped tree holds its child", tree[0].children.length, 1);
}

{
  const layers = /** @type {any[]} */ ([
    { id: "g", type: "group", locked: true },
    { id: "c", type: "text", parentId: "g" },
    { id: "free", type: "text" },
    { id: "own", type: "text", locked: true },
  ]);
  ok("a child of a locked group is locked", isLayerLocked(layers, layers[1]) === true);
  ok("a free layer is not locked", isLayerLocked(layers, layers[2]) === false);
  ok("a layer locked by its own flag is locked", isLayerLocked(layers, layers[3]) === true);
  ok("a missing layer is not locked", isLayerLocked(layers, null) === false);
}

done();
