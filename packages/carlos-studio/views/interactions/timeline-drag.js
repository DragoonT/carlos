/**
 * Stateful controller for all pointer-driven drag interactions in the
 * timeline view (horizontal time-shift, resize-left/right, vertical
 * reorder, group time-shift, marquee selection).
 *
 * The view instantiates one of these per mount and forwards
 * `mousedown` / `mousemove` / `mouseup` events into it; the controller
 * owns the state machine and mutates through the document controller. The view
 * re-renders when `$requestUpdate()` is called.
 *
 * Pure-ish: no DOM queries at module scope; the caller supplies element
 * lookups via `getRowsEl()`.
 */

import studioDoc from "../../controllers/studio-doc.js";
import { computeReorderTarget, dragSourceSet } from "../../timeline/drop-math.js";
import { snapMs, MS_PER_PX, ROW_SPAN, AXIS_LOCK_THRESHOLD_PX, RESIZE_HANDLE_PX, clipsIntersecting } from "../../timeline/geometry.js";
import { isLayerLocked } from "../../timeline/groups.js";

/** @import { Layer } from "../../types.ts" */

/**
 * @param {{
 *   getTimeline: () => any,
 *   getRows: () => Array<{ layer: any, depth: number, isGroup: boolean }>,
 *   getSelectedIds: () => string[],
 *   getRowsEl: () => HTMLElement | null,
 *   getMode?: () => string,
 *   getMsPerPx?: () => number,
 *   $requestUpdate: () => void,
 *   setCursor: (style: string) => void,
 *   getPlayheadMs?: () => number,
 *   onSnapGuide?: (ms: number | null) => void,
 * }} deps
 */
export const createTimelineDragController = ({
  getTimeline, getRows, getSelectedIds, getRowsEl, getMode, getMsPerPx, $requestUpdate, setCursor,
  getPlayheadMs, onSnapGuide,
}) => {
  const isTracks = () => getMode?.() === "tracks";
  const msPerPx = () => getMsPerPx?.() ?? MS_PER_PX;
  let drag = /** @type {{
    type: string, clipId: string, clipType: string,
    startX: number, startY: number, origStart: number, origDuration: number,
    sourceDisplayIdx: number, targetDisplayIdx: number,
    moved: boolean, modKey: boolean, batchOpen: boolean,
    origChildStarts?: Record<string, number>, snapEdges?: number[],
  } | null} */ (null);
  let marquee = /** @type {{ startX: number, startY: number, endX: number, endY: number, modKey: boolean, moved: boolean } | null} */ (null);
  let guideMs = /** @type {number | null} */ (null);

  /** @param {number | null} ms */
  const setGuide = (ms) => {
    if (ms === guideMs) return;
    guideMs = ms;
    onSnapGuide?.(ms);
  };

  /** @param {Set<string>} excludeIds */
  const collectSnapEdges = (excludeIds) => {
    const tl = getTimeline();
    const edges = new Set([0]);
    if (tl?.meta?.duration) edges.add(tl.meta.duration);
    const playhead = getPlayheadMs?.();
    if (typeof playhead === "number" && Number.isFinite(playhead)) edges.add(playhead);
    for (const layer of tl?.layers || []) {
      if (!layer || excludeIds.has(layer.id) || layer.type === "group" || layer.hidden) continue;
      const start = layer.start || 0;
      const span = layer.type === "audio"
        ? Math.max(0, (layer.out ?? 0) - (layer.in ?? 0))
        : (layer.duration || 0);
      edges.add(start);
      if (span) edges.add(start + span);
    }
    return [...edges];
  };

  /** @param {number[]} movingValues */
  const nearestEdgeShift = (movingValues) => {
    if (!drag?.snapEdges) return null;
    let best = null;
    for (const value of movingValues)
      for (const edge of drag.snapEdges) {
        const dist = Math.abs(edge - value);
        if (dist <= 10 * msPerPx() && (!best || dist < best.dist))
          best = { dist, edge, shift: edge - value };
      }
    return best;
  };

  const dragInfo = () => drag;
  const marqueeState = () => marquee;
  const marqueeRect = () => {
    if (!marquee?.moved) return null;
    const x = Math.min(marquee.startX, marquee.endX);
    const y = Math.min(marquee.startY, marquee.endY);
    const w = Math.abs(marquee.endX - marquee.startX);
    const h = Math.abs(marquee.endY - marquee.startY);
    return { x, y, w, h };
  };

  /** @param {MouseEvent} e @param {Layer} clip @param {string} initialType */
  const beginDrag = (e, clip, initialType) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (isLayerLocked(getTimeline()?.layers || [], clip)) {
      studioDoc.selectClip(clip.id, e.shiftKey || e.metaKey || e.ctrlKey ? "toggle" : "set");
      return;
    }

    let type = initialType;
    if (type === "pending" && clip.type !== "group") {
      const box = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect();
      const offsetX = e.clientX - box.left;
      if (offsetX < RESIZE_HANDLE_PX) type = "resize-left";
      else if (offsetX > box.width - RESIZE_HANDLE_PX) type = "resize-right";
    }

    const rows = getRows();
    const sourceDisplayIdx = rows.findIndex((r) => r.layer.id === clip.id);

    drag = {
      type,
      clipId: clip.id,
      clipType: clip.type,
      startX: e.clientX,
      startY: e.clientY,
      origStart: clip.start,
      origDuration: clip.duration,
      sourceDisplayIdx,
      targetDisplayIdx: sourceDisplayIdx,
      moved: false,
      modKey: e.shiftKey || e.metaKey || e.ctrlKey,
      batchOpen: false,
    };

    if (clip.type === "group") {
      const layers = getTimeline()?.layers || [];
      const children = layers.filter((/** @type {Layer} */ l) => l.parentId === clip.id);
      drag.origChildStarts = Object.fromEntries(children.map((/** @type {Layer} */ c) => [c.id, Number(c.start) || 0]));
    }

    const exclude = new Set([clip.id]);
    if (drag.origChildStarts)
      for (const id of Object.keys(drag.origChildStarts)) exclude.add(id);
    drag.snapEdges = collectSnapEdges(exclude);

    if (type === "vertical-locked") {
      setCursor("grabbing");
      studioDoc.beginUndoBatch("Reorder layer");
      drag.batchOpen = true;
      $requestUpdate();
    }
  };

  /** @param {MouseEvent} e */
  const beginMarquee = (e) => {
    if (e.button !== 0) return;
    const target = /** @type {HTMLElement} */ (e.target);
    const cls = target?.classList;
    if (!cls?.contains?.("tl-strip-col") && !cls?.contains?.("tl-rows")) return;
    const rowsEl = getRowsEl();
    if (!rowsEl) return;
    const rect = rowsEl.getBoundingClientRect();
    e.preventDefault();
    marquee = {
      startX: e.clientX - rect.left,
      startY: e.clientY - rect.top,
      endX: e.clientX - rect.left,
      endY: e.clientY - rect.top,
      modKey: e.shiftKey || e.metaKey || e.ctrlKey,
      moved: false,
    };
    $requestUpdate();
  };

  /** @param {MouseEvent} e */
  const onMove = (e) => {
    const doc = studioDoc;
    if (marquee) {
      const rowsEl = getRowsEl();
      if (!rowsEl) return;
      const rect = rowsEl.getBoundingClientRect();
      marquee = { ...marquee, endX: e.clientX - rect.left, endY: e.clientY - rect.top, moved: true };
      $requestUpdate();
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.moved) {
      if (Math.abs(dx) < AXIS_LOCK_THRESHOLD_PX && Math.abs(dy) < AXIS_LOCK_THRESHOLD_PX) return;
      drag.moved = true;
      if (drag.type === "pending") {
        if (isTracks() || Math.abs(dx) >= Math.abs(dy)) drag.type = "horizontal";
        else { drag.type = "vertical"; setCursor("grabbing"); }
        const label = drag.type === "horizontal" ? "Time-shift clip" : "Reorder layer";
        doc.beginUndoBatch(label);
        drag.batchOpen = true;
        $requestUpdate();
      } else if (!drag.batchOpen && (drag.type === "resize-left" || drag.type === "resize-right")) {
        doc.beginUndoBatch("Resize clip");
        drag.batchOpen = true;
      }
    }

    const rawDeltaMs = dx * msPerPx();
    const deltaMs = snapMs(rawDeltaMs);

    if (drag.type === "horizontal") {
      if (drag.clipType === "group" && drag.origChildStarts) {
        const minOrig = Math.min(...Object.values(drag.origChildStarts));
        const clampedDelta = Math.max(deltaMs, -minOrig);
        doc.timeShiftGroupSet(drag.clipId, clampedDelta, drag.origChildStarts);
        return;
      }
      const proposed = drag.origStart + rawDeltaMs;
      const span = drag.origDuration || 0;
      const snap = nearestEdgeShift([proposed, proposed + span]);
      const start = Math.max(0, snap ? proposed + snap.shift : drag.origStart + deltaMs);
      setGuide(snap ? snap.edge : null);
      doc.updateClip(drag.clipId, { start });
      return;
    }
    if (drag.type === "resize-right") {
      const proposedEnd = drag.origStart + drag.origDuration + rawDeltaMs;
      const snap = nearestEdgeShift([proposedEnd]);
      const end = snap ? snap.edge : drag.origStart + drag.origDuration + deltaMs;
      setGuide(snap ? snap.edge : null);
      doc.updateClip(drag.clipId, { duration: Math.max(100, end - drag.origStart) });
      return;
    }
    if (drag.type === "resize-left") {
      const proposedStart = drag.origStart + rawDeltaMs;
      const snap = nearestEdgeShift([proposedStart]);
      const newStart = Math.max(0, snap ? snap.edge : drag.origStart + deltaMs);
      setGuide(snap ? snap.edge : null);
      const consumed = newStart - drag.origStart;
      const newDuration = Math.max(100, drag.origDuration - consumed);
      doc.updateClip(drag.clipId, { start: newStart, duration: newDuration });
      return;
    }
    if (drag.type === "vertical" || drag.type === "vertical-locked") {
      const rowsEl = getRowsEl();
      if (!rowsEl) return;
      const rect = rowsEl.getBoundingClientRect();
      const rows = getRows();
      const relativeY = e.clientY - rect.top;
      const insertIdx = Math.max(0, Math.min(rows.length, Math.round(relativeY / ROW_SPAN)));
      if (insertIdx !== drag.targetDisplayIdx) {
        drag.targetDisplayIdx = insertIdx;
        $requestUpdate();
      }
    }
  };

  const onUp = () => {
    const doc = studioDoc;
    if (marquee) {
      const m = marquee;
      marquee = null;
      if (!m.moved) {
        if (!m.modKey) doc.selectClips([], "set");
        $requestUpdate();
        return;
      }
      const hits = clipsIntersecting(m, getRows(), msPerPx());
      doc.selectClips(hits, m.modKey ? "append" : "set");
      $requestUpdate();
      return;
    }
    if (!drag) return;
    const d = drag;
    drag = null;
    setGuide(null);
    setCursor("");

    if (!d.moved) {
      if (d.batchOpen) doc.commitUndoBatch();
      doc.selectClip(d.clipId, d.modKey ? "toggle" : "set");
      $requestUpdate();
      return;
    }

    if (d.type === "vertical" || d.type === "vertical-locked") {
      const allLayers = getTimeline()?.layers || [];
      const rows = getRows();
      const sel = getSelectedIds();
      const ids = sel.includes(d.clipId) && sel.length > 1 ? sel.slice() : [d.clipId];
      const sources = dragSourceSet(d.clipId, allLayers);
      for (const id of ids) sources.add(id);
      const targetIdx = computeReorderTarget({
        rows, displayIdx: d.targetDisplayIdx, allLayers, sourceSet: sources,
      });
      if (sources.size > 1) doc.moveLayers([...sources], targetIdx);
      else doc.moveLayer(d.clipId, targetIdx);
    }

    if (d.batchOpen) doc.commitUndoBatch();
    $requestUpdate();
  };

  const cancel = () => {
    drag = null;
    marquee = null;
    setGuide(null);
    setCursor("");
  };

  return { beginDrag, beginMarquee, onMove, onUp, cancel, dragInfo, marqueeState, marqueeRect };
};
