/**
 * Stateful controller for canvas-side pointer interactions in the
 * studio project view: body-drag (move selected clips), corner-handle
 * scale, rotation handle, and marquee selection over the canvas.
 *
 * The view forwards window-level `mousemove` / `mouseup` events into
 * `onMove` / `onUp`. `onBodyDown` / `onHandleDown` are wired from the
 * selection-overlay HTML, `onCanvasDown` from the underlying <canvas>.
 *
 * Owns its own state (`drag`, `marquee`) and mutates through
 * the document controller; the view re-renders via `$requestUpdate()`.
 */

import studioDoc from "../../controllers/studio-doc.js";
import { findClipAtPoint, getClipBBox, unionBBox } from "../../clips/bbox.js";
import { isLayerLocked } from "../../timeline/groups.js";
import { findClipObj } from "../../controllers/doc/shared.js";

/** @import { Timeline, TimelineMeta } from "../../types.ts" */

/**
 * @param {{
 *   getTimeline: () => any,
 *   getAssets: () => Map<string, any> | null,
 *   getPlayheadMs: () => number,
 *   getSelectedIds: () => string[],
 *   getTool: () => string,
 *   getDrillInId: () => string,
 *   getCanvas: () => HTMLCanvasElement | null,
 *   $requestUpdate: () => void,
 * }} deps
 */
export const createCanvasInteractionsController = ({
  getTimeline, getAssets, getPlayheadMs, getSelectedIds, getTool,
  getDrillInId: _getDrillInId, getCanvas, $requestUpdate,
}) => {
  let selDrag = /** @type {
    | { type: "body", startX: number, startY: number, snapshot: Array<{ id: string, box: Record<string, unknown> }>, drillTo: string, moved: boolean }
    | { type: "scale" | "rotate", handle: string, clipId: string, startX: number, startY: number, centerX: number, centerY: number, origRotation: number, origScale: number, origBox: Record<string, unknown>, origFontSize: number, origDiag: number }
    | null
  } */ (null);
  let marquee = /** @type {{ startX: number, startY: number, endX: number, endY: number, modKey: boolean } | null} */ (null);
  let alignGuides = /** @type {Array<{ axis: string, pos: number }>} */ ([]);

  const marqueeState = () => marquee;
  const alignGuidesState = () => alignGuides;

  /** @param {{ x: number, y: number, w: number, h: number }} b @param {Timeline} timeline @param {TimelineMeta} meta @param {CanvasRenderingContext2D | null} ctx @param {Set<string>} exclude @param {number} thresh */
  const computeSnap = (b, timeline, meta, ctx, exclude, thresh) => {
    const W = meta.width, H = meta.height;
    const xPoints = [b.x, b.x + b.w / 2, b.x + b.w];
    const yPoints = [b.y, b.y + b.h / 2, b.y + b.h];
    const xTargets = [0, W / 2, W];
    const yTargets = [0, H / 2, H];
    const playheadMs = getPlayheadMs();
    for (const clip of (timeline.layers || [])) {
      if (!clip || exclude.has(clip.id) || clip.hidden) continue;
      if (clip.type === "color-bg" || clip.type === "audio" || clip.type === "group") continue;
      if (playheadMs < (clip.start || 0) || playheadMs >= (clip.start || 0) + (clip.duration || 0)) continue;
      const ob = getClipBBox(clip, meta, ctx, getAssets());
      if (!ob) continue;
      xTargets.push(ob.x, ob.x + ob.w / 2, ob.x + ob.w);
      yTargets.push(ob.y, ob.y + ob.h / 2, ob.y + ob.h);
    }
    /** @param {number[]} points @param {number[]} targets */
    const pick = (points, targets) => {
      let best = null;
      for (const p of points) for (const t of targets) {
        const d = Math.abs(p - t);
        if (d <= thresh && (!best || d < best.d)) best = { d, delta: t - p, pos: t };
      }
      return best;
    };
    const bx = pick(xPoints, xTargets);
    const by = pick(yPoints, yTargets);
    const guides = [];
    if (bx) guides.push({ axis: "x", pos: bx.pos });
    if (by) guides.push({ axis: "y", pos: by.pos });
    return { dx: bx ? bx.delta : 0, dy: by ? by.delta : 0, guides };
  };

  /** @param {MouseEvent} e */
  const onCanvasDown = (e) => {
    const doc = studioDoc;
    const timeline = getTimeline();
    if (getTool() !== "select" || !timeline) return;
    const canvas = getCanvas();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const meta = timeline.meta;
    const point = {
      x: (e.clientX - rect.left) * (meta.width / rect.width),
      y: (e.clientY - rect.top) * (meta.height / rect.height),
    };
    const ctx = canvas.getContext("2d");
    const playheadMs = getPlayheadMs();
    const hit = findClipAtPoint(timeline, ctx, getAssets(), point, playheadMs);
    const mod = e.shiftKey || e.metaKey || e.ctrlKey;
    const sel = getSelectedIds();
    const heldGroup = mod ? null : sel.find((id) => findClipObj(timeline, id)?.type === "group" && groupContains(timeline, id, point, ctx));
    if (heldGroup) {
      startBodyDrag(e, heldGroup, hit?.parentId === heldGroup ? hit.id : "");
      return;
    }
    if (hit) {
      if (mod) { doc.selectClip(hit.id, "toggle"); return; }
      const parentSelected = hit.parentId && sel.includes(hit.parentId);
      if (hit.parentId && !parentSelected) {
        doc.selectClip(hit.parentId);
        startBodyDrag(e, hit.parentId, "");
        return;
      }
      doc.setDrillInId("");
      doc.selectClip(hit.id);
      startBodyDrag(e, hit.id, "");
      return;
    }
    marquee = { startX: point.x, startY: point.y, endX: point.x, endY: point.y,
      modKey: e.shiftKey || e.metaKey || e.ctrlKey };
    $requestUpdate();
  };

  /**
   * Whether a point falls inside the outline of a group's children drawn now.
   * @param {Timeline} timeline @param {string} groupId @param {{ x: number, y: number }} point @param {CanvasRenderingContext2D | null} ctx
   */
  const groupContains = (timeline, groupId, point, ctx) => {
    const playheadMs = getPlayheadMs();
    const children = (timeline.layers || []).filter((l) => l.parentId === groupId && !l.hidden
      && playheadMs >= (l.start || 0) && playheadMs < (l.start || 0) + (l.duration || 0));
    const u = unionBBox(children, timeline.meta, ctx, getAssets());
    return !!u && point.x >= u.x && point.x <= u.x + u.w && point.y >= u.y && point.y <= u.y + u.h;
  };

  /**
   * Start moving the selection, a group moving as its children. `drillTo` is
   * the child a press without movement selects instead, which is how a click
   * inside a selected group reaches one of its layers.
   * @param {MouseEvent} e @param {string} clipId @param {string} drillTo
   */
  const startBodyDrag = (e, clipId, drillTo) => {
    const doc = studioDoc;
    const timeline = getTimeline();
    if (getTool() !== "select" || !timeline) return;
    e.preventDefault();
    e.stopPropagation();
    const layers = timeline.layers || [];
    let ids = getSelectedIds().slice();
    if (!ids.includes(clipId)) { doc.selectClip(clipId); ids = [clipId]; }
    ids = doc.expandedSelectionIds(ids, layers).filter((/** @type {string} */ id) => !isLayerLocked(layers, findClipObj(timeline, id)));
    const snapshot = /** @type {Array<{ id: string, box: Record<string, unknown> }>} */ (ids.map((id) => {
      const c = findClipObj(timeline, id);
      return c?.box ? { id, box: { ...c.box } } : null;
    }).filter(Boolean));
    if (!snapshot.length && !drillTo) return;
    doc.beginUndoBatch("Move on canvas");
    selDrag = { type: "body", startX: e.clientX, startY: e.clientY, snapshot, drillTo, moved: false };
  };

  /** @param {MouseEvent} e @param {string} clipId */
  const onBodyDown = (e, clipId) => startBodyDrag(e, clipId, "");

  /** @param {MouseEvent} e @param {string} handle @param {string} clipId */
  const onHandleDown = (e, handle, clipId) => {
    const timeline = getTimeline();
    if (timeline && isLayerLocked(timeline.layers || [], findClipObj(timeline, clipId))) return;
    if (!timeline) return;
    e.preventDefault();
    e.stopPropagation();
    const clip = findClipObj(timeline, clipId);
    if (!clip) return;
    const canvas = getCanvas();
    const ctx = canvas?.getContext?.("2d");
    const b = getClipBBox(clip, timeline.meta, ctx, getAssets());
    if (!b) return;
    studioDoc.beginUndoBatch(handle === "rotate" ? "Rotate on canvas" : "Resize on canvas");
    selDrag = {
      type: handle === "rotate" ? "rotate" : "scale",
      handle, clipId,
      startX: e.clientX, startY: e.clientY,
      centerX: b.x + b.w / 2, centerY: b.y + b.h / 2,
      origRotation: clip.rotation || 0,
      origScale: typeof clip.scale === "number" ? clip.scale : 1,
      origBox: { ...(clip.box || {}) },
      origFontSize: Number(clip.fontSize) || 64,
      origDiag: Math.max(20, Math.hypot(b.w, b.h)),
    };
  };

  /** @param {MouseEvent} e */
  const onMove = (e) => {
    const doc = studioDoc;
    const timeline = getTimeline();
    if (!timeline) return;
    const canvas = getCanvas();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;
    const meta = timeline.meta;
    const sx = meta.width / rect.width;
    const sy = meta.height / rect.height;

    if (marquee) {
      marquee = { ...marquee,
        endX: (e.clientX - rect.left) * sx,
        endY: (e.clientY - rect.top) * sy };
      $requestUpdate();
      return;
    }

    if (!selDrag) return;

    if (selDrag.type === "body") {
      if (!selDrag.moved && Math.hypot(e.clientX - selDrag.startX, e.clientY - selDrag.startY) < 3) return;
      selDrag.moved = true;
      const dxC = (e.clientX - selDrag.startX) * sx;
      const dyC = (e.clientY - selDrag.startY) * sy;
      let snapDx = 0, snapDy = 0;
      alignGuides = [];
      if (selDrag.snapshot.length && !e.altKey) {
        const ctx = canvas.getContext("2d");
        const moving = selDrag.snapshot.flatMap((snap) => {
          const base = findClipObj(timeline, snap.id);
          if (!base?.box) return [];
          const snapX = /** @type {number | undefined} */ (snap.box.x);
          const snapY = /** @type {number | undefined} */ (snap.box.y);
          return [{ ...base, box: { ...snap.box, x: (snapX ?? 0.5) + dxC / meta.width, y: (snapY ?? 0.5) + dyC / meta.height } }];
        });
        const b = unionBBox(moving, meta, ctx, getAssets());
        if (b) {
          const res = computeSnap(b, timeline, meta, ctx, new Set(selDrag.snapshot.map((snap) => snap.id)), 6 * sx);
          snapDx = res.dx; snapDy = res.dy; alignGuides = res.guides;
        }
      }
      for (const snap of selDrag.snapshot) {
        const snapX = /** @type {number | undefined} */ (snap.box.x);
        const snapY = /** @type {number | undefined} */ (snap.box.y);
        const x = (snapX ?? 0.5) + (dxC + snapDx) / meta.width;
        const y = (snapY ?? 0.5) + (dyC + snapDy) / meta.height;
        doc.updateClip(snap.id, { box: { ...snap.box, x, y } });
      }
      $requestUpdate();
      return;
    }

    if (selDrag.type === "scale") {
      const ptX = (e.clientX - rect.left) * sx;
      const ptY = (e.clientY - rect.top) * sy;
      const dist = Math.hypot(ptX - selDrag.centerX, ptY - selDrag.centerY) * 2;
      const factor = Math.max(0.05, dist / selDrag.origDiag);
      const clip = findClipObj(timeline, selDrag.clipId);
      if (!clip) return;
      if (clip.type === "shape") {
        const origW = /** @type {number | undefined} */ (selDrag.origBox.w);
        const origH = /** @type {number | undefined} */ (selDrag.origBox.h);
        const w = Math.max(10 / meta.width, (origW ?? 0.2) * factor);
        const h = Math.max(10 / meta.height, (origH ?? 0.2) * factor);
        doc.updateClip(clip.id, { box: { ...selDrag.origBox, w, h } });
      } else if (clip.type === "image" || clip.type === "video") {
        const scale = Math.max(0.1, selDrag.origScale * factor);
        doc.updateClip(clip.id, { scale });
      } else if (clip.type === "text" || clip.type === "captions") {
        const fontSize = Math.max(8, Math.round(selDrag.origFontSize * factor));
        doc.updateClip(clip.id, { fontSize });
      } else {
        const scale = Math.max(0.1, selDrag.origScale * factor);
        doc.updateClip(clip.id, { scale });
      }
      $requestUpdate();
      return;
    }

    if (selDrag.type === "rotate") {
      const ptX = (e.clientX - rect.left) * sx;
      const ptY = (e.clientY - rect.top) * sy;
      const startX = (selDrag.startX - rect.left) * sx;
      const startY = (selDrag.startY - rect.top) * sy;
      const a0 = Math.atan2(startY - selDrag.centerY, startX - selDrag.centerX);
      const a1 = Math.atan2(ptY - selDrag.centerY, ptX - selDrag.centerX);
      let next = selDrag.origRotation + (a1 - a0) * 180 / Math.PI;
      if (e.shiftKey) next = Math.round(next / 15) * 15;
      next = next % 360;
      if (next > 180) next -= 360;
      if (next < -180) next += 360;
      doc.updateClip(selDrag.clipId, { rotation: Math.round(next) });
      $requestUpdate();
    }
  };

  const onUp = () => {
    const doc = studioDoc;
    if (selDrag) {
      const drill = selDrag.type === "body" && !selDrag.moved ? selDrag.drillTo : "";
      selDrag = null;
      alignGuides = [];
      doc.scheduleSave();
      doc.commitUndoBatch();
      if (drill) {
        doc.setDrillInId(drill);
        doc.selectClip(drill);
      }
      $requestUpdate();
      return;
    }
    if (marquee) {
      const m = marquee;
      marquee = null;
      const minX = Math.min(m.startX, m.endX);
      const minY = Math.min(m.startY, m.endY);
      const maxX = Math.max(m.startX, m.endX);
      const maxY = Math.max(m.startY, m.endY);
      const w = maxX - minX;
      const h = maxY - minY;
      if (w < 4 && h < 4) {
        if (!m.modKey) doc.selectClip("");
        $requestUpdate();
        return;
      }
      const timeline = getTimeline();
      const canvas = getCanvas();
      const ctx = canvas?.getContext?.("2d");
      const meta = timeline.meta;
      const playheadMs = getPlayheadMs();
      const hits = [];
      for (const clip of (timeline.layers || [])) {
        if (clip.hidden || isLayerLocked(timeline.layers || [], clip)) continue;
        if (clip.type === "color-bg" || clip.type === "audio" || clip.type === "group") continue;
        if (playheadMs < clip.start || playheadMs >= clip.start + clip.duration) continue;
        const b = getClipBBox(clip, meta, ctx, getAssets());
        if (!b) continue;
        if (b.x < maxX && b.x + b.w > minX && b.y < maxY && b.y + b.h > minY)
          hits.push(clip.id);
      }
      doc.selectClips(hits, m.modKey ? "append" : "set");
      $requestUpdate();
    }
  };

  const cancel = () => { selDrag = null; marquee = null; alignGuides = []; };

  return { onCanvasDown, onBodyDown, onHandleDown, onMove, onUp, cancel, marqueeState, alignGuides: alignGuidesState };
};
