/**
 * Pure math for drop targeting in the timeline + layer-panel. Translates
 * pointer coordinates and display row indices into array positions in
 * `timeline.layers`. No DOM, no host: just data in, numbers out.
 *
 * Display rows (the structure returned by both timeline-view._displayRows()
 * and layer-panel._displayRows()) carry `{ layer, depth, isGroup }`. Depth 0
 * is top-level (groups or ungrouped clips); depth 1 is children of an
 * expanded group.
 *
 * Display order reverses array order (top of screen = last in array = top
 * z-order). Children appear nested under their parent group regardless of
 * their position in the flat layer array.
 */

import { MS_PER_PX, ROW_SPAN, snapMs } from "./geometry.js";

/**
 * Compute `{ ms, displayIdx }` for a pointer event over the timeline.
 *
 * @param {{ event: MouseEvent | DragEvent,
 *           stripCol: HTMLElement | null,
 *           rowsEl: HTMLElement | null,
 *           msPerPx?: number }} args
 * @returns {{ ms: number, displayIdx: number } | null}
 */
export const computeDropContext = ({ event, stripCol, rowsEl, msPerPx = MS_PER_PX }) => {
  if (!stripCol || !rowsEl || !event) return null;
  const stripRect = stripCol.getBoundingClientRect();
  const rowsRect = rowsEl.getBoundingClientRect();
  const xInStrip = Math.max(0, event.clientX - stripRect.left);
  const yInRows = Math.max(0, event.clientY - rowsRect.top);
  const ms = Math.max(0, snapMs(xInStrip * msPerPx));
  const displayIdx = Math.max(0, Math.floor(yInRows / ROW_SPAN));
  return { ms, displayIdx };
};

/**
 * Build the source set for a drag: the dragged id plus, if it's a group,
 * every child of that group. Returns a Set<string>.
 *
 * @param {string} draggedId
 * @param {Array<any>} allLayers
 */
export const dragSourceSet = (draggedId, allLayers) => {
  const out = new Set();
  if (!draggedId) return out;
  out.add(draggedId);
  const dragged = (allLayers || []).find((l) => l.id === draggedId);
  if (dragged?.type === "group")
    for (const l of allLayers) if (l.parentId === draggedId) out.add(l.id);
  return out;
};

/**
 * For a reorder drop, compute the post-source-removal array index where the
 * dragged should land. Walks display rows from `displayIdx` forward to find
 * the first top-level row that isn't a source: the dragged lands just AFTER
 * that row in array order (= just ABOVE it in display).
 *
 * Returns 0 when no such row exists (drop past the bottom of display =
 * bottom of stack = start of array).
 *
 * Pass the same `displayIdx` you'd render a drop indicator at. The returned
 * index plugs straight into `moveLayerTo(timeline, id, idx)` or
 * `moveLayersTo(timeline, [...sources], idx)`: both interpret it as the
 * insertion position in the array AFTER sources are removed.
 *
 * @param {{ rows: Array<{ layer: any, depth: number, isGroup: boolean }>,
 *           displayIdx: number,
 *           allLayers: Array<any>,
 *           sourceSet: Set<string> }} args
 */
export const computeReorderTarget = ({ rows, displayIdx, allLayers, sourceSet }) => {
  const remaining = (allLayers || []).filter((l) => !sourceSet.has(l.id));
  let belowLayer = null;
  for (let i = displayIdx; i < (rows || []).length; i++) {
    const r = rows[i];
    if (r.depth === 0 && !sourceSet.has(r.layer.id)) { belowLayer = r.layer; break; }
  }
  if (!belowLayer) return 0;
  return remaining.findIndex((l) => l.id === belowLayer.id) + 1;
};

/**
 * For a fresh-insert drop (e.g. dragging from the library onto the timeline),
 * compute the array index to insert at. Identical math to computeReorderTarget
 * but with an empty source set (nothing is being removed first).
 *
 * @param {{ rows: Array<{ layer: any, depth: number, isGroup: boolean }>,
 *           displayIdx: number,
 *           allLayers: Array<any> }} args
 */
export const computeInsertTarget = ({ rows, displayIdx, allLayers }) =>
  computeReorderTarget({ rows, displayIdx, allLayers, sourceSet: new Set() });
