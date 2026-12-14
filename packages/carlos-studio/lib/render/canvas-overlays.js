/**
 * Pure render functions for the studio canvas overlays: the safe-zone guide,
 * the marquee, alignment guides, off-canvas outlines and the selection box with
 * its resize and rotate handles. No DOM lookups and no component state:
 * everything arrives in the `ctx` bundle the view assembles at render time.
 *
 * Shape of `ctx`:
 *  {
 *    timeline, meta,                 // the resolved scene and its meta
 *    tool, safeGuide,                // toolbar state that gates two overlays
 *    selectedClipIds, drillInId, playheadMs,
 *    canvas, assets,                 // the <canvas> element and decoded media, for bbox measuring
 *    marquee, guides,                // the interaction controller's live state
 *    on: { bodyDown(e, clipId), handleDown(e, handle, clipId) },
 *  }
 */
import { html } from "@lightstart/light/html";
import { getClipBBox, unionBBox } from "../../clips/bbox.js";
import { findClip } from "../../timeline/ops.js";
import { isLayerLocked } from "../../timeline/groups.js";

/** @import { Timeline, Layer } from "../../types.ts" */

/**
 * @param {{ timeline: Timeline | null, tool: string, safeGuide: boolean, selectedClipIds: string[],
 *   drillInId: string, playheadMs: number, canvas: HTMLCanvasElement | null, assets: Map<string, any>,
 *   marquee: any, guides: Array<{ axis: string, pos: number }> | null,
 *   on: { bodyDown: (e: MouseEvent, clipId: string) => void, handleDown: (e: MouseEvent, handle: string, clipId: string) => void } }} ctx
 */
export const renderCanvasOverlays = ({ timeline, tool, safeGuide, selectedClipIds, drillInId, playheadMs, canvas, assets, marquee, guides, on }) => {
  const renderSafeZoneGuide = () => {
    const meta = /** @type {any} */ (timeline)?.meta;
    if (!safeGuide || !meta?.width || !meta?.height) return "";
    const ratio = meta.height / meta.width;
    let inset, label;
    if (ratio >= 0.99 && ratio <= 1.4) {
      const v = (1 - meta.width / meta.height) / 2 * 100;
      inset = { top: v, bottom: v, left: 6, right: 6 };
      label = "square-safe";
    } else if (ratio > 1.6) {
      inset = { top: 7, bottom: 20, left: 5, right: 12 };
      label = "reels-safe";
    } else return "";
    return html`
      <div class="safe-overlay" style="top:${inset.top}%;bottom:${inset.bottom}%;left:${inset.left}%;right:${inset.right}%;">
        <span class="safe-label">${label}</span>
      </div>
    `;
  };

  const renderMarquee = () => {
    const m = marquee;
    if (!m || !timeline) return "";
    const meta = /** @type {Timeline["meta"]} */ (timeline.meta);
    const minX = Math.min(m.startX, m.endX);
    const minY = Math.min(m.startY, m.endY);
    const w = Math.abs(m.endX - m.startX);
    const h = Math.abs(m.endY - m.startY);
    return html`
      <div class="marquee" style="left:${(minX / meta.width) * 100}%;top:${(minY / meta.height) * 100}%;width:${(w / meta.width) * 100}%;height:${(h / meta.height) * 100}%;"></div>
    `;
  };

  const renderAlignmentGuides = () => {
    if (!guides?.length || !timeline) return "";
    const meta = /** @type {Timeline["meta"]} */ (timeline.meta);
    return html`
      <div class="sel-overlay">
        ${guides.map((/** @type {{ axis: string, pos: number }} */ g) => g.axis === "x"
          ? html`<div class="align-guide align-guide-v" style="left:${(g.pos / meta.width) * 100}%;"></div>`
          : html`<div class="align-guide align-guide-h" style="top:${(g.pos / meta.height) * 100}%;"></div>`)}
      </div>
    `;
  };

  const renderOffCanvasOutlines = () => {
    if (tool !== "select" || !timeline) return "";
    const meta = /** @type {Timeline["meta"]} */ (timeline.meta);
    const ctx = canvas?.getContext?.("2d");
    const selected = new Set(selectedClipIds || []);
    const boxes = [];
    for (const clip of /** @type {Layer[]} */ (timeline.layers || [])) {
      if (!clip || clip.hidden || selected.has(clip.id)) continue;
      if (clip.type === "audio" || clip.type === "color-bg" || clip.type === "group") continue;
      if (playheadMs < (clip.start || 0) || playheadMs >= (clip.start || 0) + (clip.duration || 0)) continue;
      const b = getClipBBox(clip, meta, ctx || null, assets);
      if (!b) continue;
      const outside = b.x + b.w < 0 || b.x > meta.width || b.y + b.h < 0 || b.y > meta.height;
      if (outside) boxes.push({ ...b, id: clip.id });
    }
    if (!boxes.length) return "";
    return html`
      <div class="sel-overlay">
        ${boxes.map((b) => html`
          <div class="offcanvas-box"
            style="left:${(b.x / meta.width) * 100}%;top:${(b.y / meta.height) * 100}%;width:${(b.w / meta.width) * 100}%;height:${(b.h / meta.height) * 100}%;"
            title="Off-canvas clip, drag it back"
            @mousedown=${(/** @type {MouseEvent} */ e) => on.bodyDown(e, b.id)}></div>
        `)}
      </div>
    `;
  };

  const renderSelectionOverlay = () => {
    if (!selectedClipIds.length || !timeline) return "";
    const meta = /** @type {Timeline["meta"]} */ (timeline.meta);
    const ctx = canvas?.getContext?.("2d");

    const groupId = selectedClipIds.find((id) => findClip(timeline, id)?.type === "group");
    if (groupId && !drillInId) {
      const layers = /** @type {Layer[]} */ (timeline.layers || []);
      const childClips = layers
        .filter((l) => l.parentId === groupId)
        .filter((c) => playheadMs >= (c.start || 0) && playheadMs < (c.start || 0) + (c.duration || 0));
      const u = unionBBox(childClips, meta, ctx || null, assets);
      if (!u) return "";
      const left = `${(u.x / meta.width) * 100}%`;
      const top = `${(u.y / meta.height) * 100}%`;
      const width = `${(u.w / meta.width) * 100}%`;
      const height = `${(u.h / meta.height) * 100}%`;
      return html`
        <div class="sel-overlay">
          <div class="sel-box sel-box-group"
            style="left:${left};top:${top};width:${width};height:${height};"
            title="Drag to move the group. Click a layer inside it to select that layer.">
            <div class="sel-badge">Group · ${childClips.length}</div>
          </div>
        </div>
      `;
    }

    const boxes = [];
    for (const id of selectedClipIds) {
      const clip = findClip(timeline, id);
      if (!clip || clip.type === "audio" || clip.type === "color-bg" || clip.type === "group") continue;
      if (playheadMs < clip.start || playheadMs >= clip.start + clip.duration) continue;
      const b = getClipBBox(clip, meta, ctx, assets);
      if (b) boxes.push({ ...b, id, locked: isLayerLocked(/** @type {Layer[]} */ (timeline.layers || []), clip) });
    }
    if (!boxes.length) return "";
    const single = boxes.length === 1;
    return html`
      <div class="sel-overlay">
        ${boxes.map((b) => {
          const left = `${(b.x / meta.width) * 100}%`;
          const top = `${(b.y / meta.height) * 100}%`;
          const width = `${(b.w / meta.width) * 100}%`;
          const height = `${(b.h / meta.height) * 100}%`;
          const rotStyle = b.rotation ? `transform:rotate(${b.rotation}deg);` : "";
          return html`
            <div class="sel-box ${b.locked ? "is-locked" : ""}" style="left:${left};top:${top};width:${width};height:${height};${rotStyle}"
              @mousedown=${(/** @type {MouseEvent} */ e) => on.bodyDown(e, b.id)}>
              <div class="sel-badge">${Math.round(b.w)}×${Math.round(b.h)}${b.locked ? " · Locked" : ""}</div>
              ${single && !b.locked ? html`
                <div class="sel-handle sel-handle-tl" @mousedown=${(/** @type {MouseEvent} */ e) => on.handleDown(e, "tl", b.id)}></div>
                <div class="sel-handle sel-handle-tr" @mousedown=${(/** @type {MouseEvent} */ e) => on.handleDown(e, "tr", b.id)}></div>
                <div class="sel-handle sel-handle-bl" @mousedown=${(/** @type {MouseEvent} */ e) => on.handleDown(e, "bl", b.id)}></div>
                <div class="sel-handle sel-handle-br" @mousedown=${(/** @type {MouseEvent} */ e) => on.handleDown(e, "br", b.id)}></div>
                <div class="sel-rot" @mousedown=${(/** @type {MouseEvent} */ e) => on.handleDown(e, "rotate", b.id)}>
                  <lc-icon name="rotate-cw" size="10"></lc-icon>
                </div>
              ` : ""}
            </div>
          `;
        })}
      </div>
    `;
  };

  /** @param {Timeline["meta"]} meta @param {number} totalClips @param {number} audioCount @param {string} aspect */;
  return [renderSafeZoneGuide(), renderSelectionOverlay(), renderOffCanvasOutlines(), renderMarquee(), renderAlignmentGuides()];
};
