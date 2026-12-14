/**
 * Pure helpers for the depth-1 group model. Groups are first-class layers
 * with `type: "group"`. Children link via `parentId`. The render pipeline
 * iterates the flat `timeline.layers` and skips groups; UI surfaces use
 * `buildLayerTree` to render parents + nested children.
 */

/** @import { Layer } from "../types.ts" */

/**
 * @param {Layer[]} layers
 * @returns {Array<{ layer: Layer, children: Layer[] }>}
 *   Top-level entries in array order. Children appear in array order under
 *   their parent. Orphaned children (parentId points to a missing or non-
 *   group layer) surface at top-level for safety.
 */
export const buildLayerTree = (layers) => {
  const arr = Array.isArray(layers) ? layers : [];
  const groupIds = new Set(arr.filter((l) => l.type === "group").map((l) => l.id));
  const childrenByParent = new Map();
  for (const l of arr)
    if (l.parentId && groupIds.has(l.parentId)) {
      if (!childrenByParent.has(l.parentId)) childrenByParent.set(l.parentId, []);
      childrenByParent.get(l.parentId).push(l);
    }

  const result = [];
  for (const l of arr) {
    if (l.parentId && groupIds.has(l.parentId)) continue;
    if (l.type === "group") result.push({ layer: l, children: childrenByParent.get(l.id) || [] });
    else result.push({ layer: l, children: [] });
  }
  return result;
};

/**
 * The tree as the rows a panel draws: front-to-back, each group followed by its
 * children unless it is collapsed. Both the layer panel and the timeline draw
 * this same list, and a child row names the group it sits in.
 * @param {Layer[]} layers
 * @returns {Array<{ layer: Layer, depth: number, isGroup: boolean, parentGroup?: Layer }>}
 */
export const displayRows = (layers) => {
  const rows = [];
  for (const node of buildLayerTree(layers).slice().reverse()) {
    const isGroup = node.layer.type === "group";
    rows.push({ layer: node.layer, depth: 0, isGroup });
    if (!isGroup || node.layer.collapsed) continue;
    for (const child of node.children.slice().reverse())
      rows.push({ layer: child, depth: 1, isGroup: false, parentGroup: node.layer });
  }
  return rows;
};

const nextGroupId = () => `grp-${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;
/** @param {number} i */
const nextChildId = (i) => `l-${Date.now().toString(36).slice(-4)}${i.toString(36).padStart(2, "0")}${Math.floor(Math.random() * 0xfff).toString(16).padStart(3, "0")}`;

/**
 * Wrap a list of clip partials in a group. Returns a flat array suitable for
 * concatenation into `timeline.layers`: [groupHead, ...childrenWithParentId].
 * Each child gets a generated id (if missing) so parentId resolves uniquely.
 *
 * @param {string | null} name
 * @param {Array<Partial<Layer>>} partials
 * @param {{ collapsed?: boolean }} [opts]
 * @returns {Array<Partial<Layer>>}
 */
export const groupedClips = (name, partials, opts = {}) => {
  const groupId = nextGroupId();
  const list = Array.isArray(partials) ? partials.filter(Boolean) : [];
  const children = list.map((p, i) => ({
    id: p.id || nextChildId(i),
    ...p,
    parentId: groupId,
  }));
  return [{ id: groupId, type: "group", name: name || "Group", collapsed: !!opts.collapsed }, ...children];
};

/**
 * A layer is locked when it says so, or when the group it belongs to does.
 * @param {Layer[]} layers @param {Layer | null | undefined} clip
 */
export const isLayerLocked = (layers, clip) =>
  !!clip && (!!clip.locked || (!!clip.parentId && layers.some((l) => l.id === clip.parentId && !!l.locked)));
