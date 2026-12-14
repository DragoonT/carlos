/**
 * Pure render functions for timeline-view rows and lanes. No DOM lookups, no
 * class state: everything flows through the `ctx` bundle: state values plus
 * the event callbacks the view supplies at render time. One `clipBlock` draws
 * a clip in both modes (label, icon, waveform, animation dots, trim strips);
 * the layers mode wraps it in a row with a label column, the tracks mode
 * stacks blocks inside a lane.
 *
 * Shape of a row `ctx`:
 *  {
 *    msPerPx, timelineWidth,
 *    selectedClipIds, renamingId,
 *    filmstrips, slug,            // draw a filmstrip behind video clips of this project
 *    fs,                          // the workspace an audio clip's waveform reads its source from
 *    isVerticalDrag, dragInfo,    // { clipId, ... } when vertical-dragging
 *    timeline,                    // for group children count / span
 *    on: {
 *      gripDown(e, layer), clipDown(e, layer), clipContextMenu(e, layer),
 *      toggleVisibility(e, layer), toggleLock(e, layer), openMenu(e, layer),
 *      startRename(layer), commitRename(layer, value), cancelRename(),
 *      toggleGroupCollapse(layer),
 *    },
 *  }
 */
import { html } from "@lightstart/light/html";
import { CLIP_TYPES } from "../../clips/index.js";
import { layerDisplayName, groupSpan } from "../../timeline/ops.js";
import { laneIsLocked, laneIsOff } from "../../timeline/lanes.js";
import { isLayerLocked } from "../../timeline/groups.js";
import {
  ROW_HEIGHT, ROW_GAP, LABEL_WIDTH, RESIZE_HANDLE_PX, CHILD_INDENT_PX,
} from "../../timeline/geometry.js";

/** @import { Layer, StudioFs, TimelineRowCtx, TimelineRowActions, TimelineLane, TimelineLaneItem, TimelineLaneCtx, LayerRow } from "../../types.ts" */

const TYPE_KIND = /** @type {Record<string, string>} */ ({
  "color-bg": "bg",
  "image": "image",
  "video": "video",
  "text": "text",
  "audio": "audio",
  "shape": "shape",
  "group": "group",
  "captions": "text",
  "gif": "image",
});

const TYPE_ICON = /** @type {Record<string, string>} */ ({
  "color-bg": "square",
  "image": "image",
  "video": "film",
  "text": "type",
  "audio": "audio-lines",
  "shape": "shapes",
  "group": "folder",
  "captions": "captions",
  "gif": "sticker",
});

/** @param {Layer} layer */
const clipSpanMs = (layer) => layer.type === "audio" ? ((layer.out ?? 0) - (layer.in ?? 0)) : layer.duration;

/** @param {Layer} layer @param {TimelineRowActions} on */
const renameInput = (layer, on) => html`
  <input type="text" class="tl-rename" data-rename=${layer.id}
    .value=${layer.name || ""}
    @blur=${(/** @type {FocusEvent} */ e) => on.commitRename(layer, /** @type {HTMLInputElement} */ (e.target).value)}
    @keydown=${(/** @type {KeyboardEvent} */ e) => {
      if (e.key === "Enter") /** @type {HTMLElement} */ (e.target).blur();
      else if (e.key === "Escape") { on.cancelRename(); /** @type {HTMLElement} */ (e.target).blur(); }
    }} />
`;

/**
 * The block for one clip, in either mode. `width` decides how much of the
 * body fits: the icon needs 28px, the label 48px, a waveform 24px, a
 * filmstrip 40px. `filmstrip` names the project whose video frames draw
 * behind a video clip, or is null to skip them; `fs` is the workspace an
 * audio clip's waveform reads.
 * @param {Layer} layer
 * @param {{ width: number, style: string, classes: string, tooltip: string, resizable: boolean, locked: boolean,
 *   filmstrip: { slug: string } | null, fs: StudioFs,
 *   on: { clipDown(e: MouseEvent, layer: Layer): void, clipContextMenu(e: MouseEvent, layer: Layer): void } }} opts
 */
export const clipBlock = (layer, { width, style, classes, tooltip, resizable, locked, filmstrip, fs, on }) => {
  const kind = TYPE_KIND[layer.type] || "other";
  const icon = TYPE_ICON[layer.type] || "circle";
  const isAudio = layer.type === "audio";
  const hasStrip = !!filmstrip && layer.type === "video" && !!layer.src && width > 40;
  const name = layer.type === "group" ? (layer.name || "Group") : layerDisplayName(layer);
  const anims = layer.animations || [];
  const hasIn = anims.some((a) => a.range === "in");
  const hasOut = anims.some((a) => a.range === "out");
  return html`
    <div class="tl-clip tl-clip-${kind} ${classes} ${locked ? "is-locked" : ""} ${hasStrip ? "has-strip" : ""}" style=${style} title=${locked ? `${tooltip} · locked` : tooltip} data-clip=${layer.id}
      @mousedown=${(/** @type {MouseEvent} */ e) => on.clipDown(e, layer)}
      @contextmenu=${(/** @type {MouseEvent} */ e) => on.clipContextMenu(e, layer)}>
      ${hasStrip ? html`
        <studio-tl-filmstrip class="tl-filmstrip" .src=${layer.src} .slug=${filmstrip.slug} .inMs=${layer.in || 0} .spanMs=${clipSpanMs(layer)}></studio-tl-filmstrip>
      ` : ""}
      ${isAudio && layer.src && width > 24 ? html`
        <asset-wave class="tl-wave" .fs=${fs} .src=${layer.src} .inMs=${layer.in || 0} .outMs=${layer.out ?? 0}></asset-wave>
      ` : ""}
      ${resizable && !locked ? html`<div class="tl-resize tl-resize-left" style="width:${RESIZE_HANDLE_PX}px;"></div>` : ""}
      ${locked && width > 20 ? html`<lc-icon name="lock" size="10" class="tl-clip-lock"></lc-icon>` : ""}
      ${width > 28 ? html`<lc-icon name=${icon} size="11" class="tl-clip-icon"></lc-icon>` : ""}
      ${width > 48 ? html`<span class="tl-clip-label">${name}</span>` : ""}
      ${hasIn ? html`<div class="tl-anim-marker tl-anim-in" title="Has intro animation"></div>` : ""}
      ${hasOut ? html`<div class="tl-anim-marker tl-anim-out" title="Has outro animation"></div>` : ""}
      ${resizable && !locked ? html`<div class="tl-resize tl-resize-right" style="width:${RESIZE_HANDLE_PX}px;"></div>` : ""}
    </div>
  `;
};

/** @param {Layer} layer @param {TimelineRowCtx} ctx */
export const renderGroupRow = (layer, ctx) => {
  const { msPerPx, timelineWidth, selectedClipIds, renamingId, isVerticalDrag, dragInfo, timeline, on } = ctx;
  const selected = selectedClipIds?.includes(layer.id);
  const off = !!layer.hidden;
  const span = groupSpan(timeline, layer.id);
  const duration = Math.max(0, span.end - span.start);
  const left = span.start / Math.max(msPerPx, 0.001);
  const width = Math.max(4, duration / Math.max(msPerPx, 0.001));
  const childCount = (timeline?.layers || []).filter((l) => l.parentId === layer.id).length;
  const displayName = layer.name || "Group";
  const isRenaming = renamingId === layer.id;
  const isBeingDragged = isVerticalDrag && dragInfo?.clipId === layer.id;
  const locked = !!layer.locked;

  return html`
    <div class="tl-row tl-group-row ${isBeingDragged ? "is-dragging" : ""}"
      style="height:${ROW_HEIGHT}px;margin-bottom:${ROW_GAP}px;">
      <div class="tl-label" style="width:${LABEL_WIDTH}px;flex:0 0 ${LABEL_WIDTH}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder group"
          title="Drag up or down to reorder this group"
          @mousedown=${(/** @type {MouseEvent} */ e) => on.gripDown(e, layer)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${off ? "is-off" : ""}"
          title=${off ? "Show group" : "Hide group"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleVisibility(e, layer)}>
          <lc-icon name=${off ? "eye-off" : "eye"} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${locked ? "is-on" : ""}" data-lock
          title=${locked ? "Unlock group" : "Lock group"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLock(e, layer)}>
          <lc-icon name=${locked ? "lock" : "lock-open"} size="11"></lc-icon>
        </button>
        <button class="cr-row-caret" title=${layer.collapsed ? "Expand" : "Collapse"}
          @click=${() => on.toggleGroupCollapse(layer)}>
          <lc-icon name=${layer.collapsed ? "chevron-right" : "chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="11" class="tl-row-type cr-group-icon"></lc-icon>
        ${isRenaming ? renameInput(layer, on) : html`
          <span class="tl-name" title=${displayName}
            @dblclick=${() => on.startRename(layer)}>${displayName}</span>
        `}
        <span class="tl-group-count">${childCount}</span>
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${(/** @type {MouseEvent} */ e) => on.openMenu(e, layer)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${timelineWidth}px;flex:0 0 ${timelineWidth}px;">
        ${childCount > 0 ? clipBlock(layer, {
          width,
          style: `left:${left}px;width:${width}px;`,
          classes: `${selected ? "is-selected" : ""} ${off ? "is-off" : ""}`,
          tooltip: `${displayName} · ${childCount} child${childCount === 1 ? "" : "ren"}`,
          resizable: false,
          locked,
          filmstrip: null,
          fs: ctx.fs,
          on,
        }) : ""}
      </div>
    </div>
  `;
};

/** @param {Layer} layer @param {number} depth @param {TimelineRowCtx} ctx */
export const renderClipRow = (layer, depth, ctx) => {
  const { msPerPx, timelineWidth, selectedClipIds, renamingId, isVerticalDrag, dragInfo, on } = ctx;
  const selected = selectedClipIds?.includes(layer.id);
  const icon = TYPE_ICON[layer.type] || "circle";
  const def = CLIP_TYPES[layer.type];
  const isAudio = layer.type === "audio";
  const off = isAudio ? layer.muted : layer.hidden;
  const toggleIcon = isAudio ? (off ? "volume-x" : "volume-2") : (off ? "eye-off" : "eye");
  const displayName = layerDisplayName(layer);
  const left = layer.start / Math.max(msPerPx, 0.001);
  const width = Math.max(4, clipSpanMs(layer) / Math.max(msPerPx, 0.001));
  const anims = layer.animations || [];
  const tooltip = `${def?.label || layer.type}${anims.length ? " · " + anims.map((a) => a.presetId).join(", ") : ""}${off ? (isAudio ? " · muted" : " · hidden") : ""}`;
  const isRenaming = renamingId === layer.id;
  const locked = isLayerLocked(ctx.timeline.layers || [], layer);
  const isBeingDragged = isVerticalDrag && dragInfo && (
    dragInfo.clipId === layer.id ||
    (selectedClipIds.length > 1 && selectedClipIds.includes(dragInfo.clipId) && selectedClipIds.includes(layer.id))
  );

  return html`
    <div class="tl-row ${depth ? "tl-child-row" : ""} ${isBeingDragged ? "is-dragging" : ""}"
      style="height:${ROW_HEIGHT}px;margin-bottom:${ROW_GAP}px;">
      <div class="tl-label" style="width:${LABEL_WIDTH}px;flex:0 0 ${LABEL_WIDTH}px;padding-left:${depth * CHILD_INDENT_PX}px;">
        <div class="cr-row-grip" role="button" aria-label="Drag up or down to reorder"
          title="Drag up or down to reorder this layer"
          @mousedown=${(/** @type {MouseEvent} */ e) => on.gripDown(e, layer)}>
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${off ? "is-off" : ""}"
          title=${isAudio ? (off ? "Unmute" : "Mute") : (off ? "Show" : "Hide")}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleVisibility(e, layer)}>
          <lc-icon name=${toggleIcon} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${locked ? "is-on" : ""}" data-lock
          title=${locked ? "Unlock" : "Lock"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLock(e, layer)}>
          <lc-icon name=${locked ? "lock" : "lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${icon} size="11" class="tl-row-type"></lc-icon>
        ${isRenaming ? renameInput(layer, on) : html`
          <span class="tl-name" title=${displayName}
            @dblclick=${() => on.startRename(layer)}>${displayName}</span>
        `}
        <button class="cr-row-kebab tl-kebab" title="More"
          @click=${(/** @type {MouseEvent} */ e) => on.openMenu(e, layer)}>
          <lc-icon name="ellipsis-vertical" size="11"></lc-icon>
        </button>
      </div>
      <div class="tl-strip-col" style="width:${timelineWidth}px;flex:0 0 ${timelineWidth}px;">
        ${clipBlock(layer, {
          width,
          style: `left:${left}px;width:${width}px;`,
          classes: `${selected ? "is-selected" : ""} ${off ? "is-off" : ""}`,
          tooltip,
          resizable: true,
          locked,
          filmstrip: ctx.filmstrips ? { slug: ctx.slug } : null,
          fs: ctx.fs,
          on,
        })}
      </div>
    </div>
  `;
};

/** @param {LayerRow} row @param {TimelineRowCtx} ctx */
export const renderRow = (row, ctx) => row.isGroup
  ? renderGroupRow(row.layer, ctx)
  : renderClipRow(row.layer, row.depth, ctx);

/**
 * A single clip block for tracks (lanes) mode: absolutely positioned by
 * start/duration with a `top` for its packed sub-row.
 * @param {TimelineLaneItem} item
 * @param {TimelineLaneCtx} ctx
 */
export const renderLaneClip = (item, ctx) => {
  const { msPerPx, selectedClipIds, on, timeline } = ctx;
  const layer = item.clip;
  const selected = selectedClipIds?.includes(layer.id);
  const left = item.startMs / Math.max(msPerPx, 0.001);
  const width = Math.max(6, item.durationMs / Math.max(msPerPx, 0.001));
  const top = item.subRow * (ROW_HEIGHT + 2);
  const isAudio = layer.type === "audio";
  const off = item.isGroup ? !!layer.hidden : (isAudio ? layer.muted : layer.hidden);
  const childCount = item.isGroup ? (timeline?.layers || []).filter((l) => l.parentId === layer.id).length : 0;
  const name = item.isGroup ? (layer.name || "Group") : layerDisplayName(layer);
  const locked = isLayerLocked(timeline.layers || [], layer);
  return clipBlock(layer, {
    width,
    style: `left:${left}px;width:${width}px;top:${top}px;height:${ROW_HEIGHT}px;`,
    classes: `tl-lane-clip ${selected ? "is-selected" : ""} ${off ? "is-off" : ""}`,
    tooltip: item.isGroup ? `${name} · ${childCount} child${childCount === 1 ? "" : "ren"}` : name,
    resizable: !item.isGroup,
    locked,
    filmstrip: ctx.filmstrips && !item.isGroup ? { slug: ctx.slug } : null,
    fs: ctx.fs,
    on,
  });
};

/**
 * One lane of the tracks mode: its label with the lane-wide toggle, then
 * its packed clip blocks.
 * @param {TimelineLane} lane
 * @param {TimelineLaneCtx} ctx
 */
export const renderLane = (lane, ctx) => {
  const { timelineWidth, on } = ctx;
  const laneH = lane.subRowCount * (ROW_HEIGHT + 2) + ROW_GAP;
  const off = laneIsOff(lane);
  const isAudio = lane.id === "audio";
  const toggleIcon = isAudio ? (off ? "volume-x" : "volume-2") : (off ? "eye-off" : "eye");
  const toggleTitle = isAudio ? (off ? "Unmute lane" : "Mute lane") : (off ? "Show lane" : "Hide lane");
  const locked = laneIsLocked(lane);
  return html`
    <div class="tl-lane" data-lane=${lane.id} style="height:${laneH}px;">
      <div class="tl-lane-label" style="width:${LABEL_WIDTH}px;flex:0 0 ${LABEL_WIDTH}px;">
        <button class="cr-row-eye ${off ? "is-off" : ""}" data-lane-toggle title=${toggleTitle}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLane(e, lane)}>
          <lc-icon name=${toggleIcon} size="12"></lc-icon>
        </button>
        <button class="cr-row-lock ${locked ? "is-on" : ""}" data-lane-lock title=${locked ? "Unlock lane" : "Lock lane"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLaneLock(e, lane)}>
          <lc-icon name=${locked ? "lock" : "lock-open"} size="11"></lc-icon>
        </button>
        <lc-icon name=${lane.icon} size="12"></lc-icon>
        <span class="tl-lane-name">${lane.label}</span>
        <span class="tl-lane-count">${lane.items.length}</span>
      </div>
      <div class="tl-strip-col" style="width:${timelineWidth}px;flex:0 0 ${timelineWidth}px;">
        ${lane.items.map((item) => renderLaneClip(item, ctx))}
      </div>
    </div>
  `;
};
