/**
 * Pure render functions for layer-panel rows (image-mode).
 * Mirrors timeline-row.js shape: `ctx` bundles state + event callbacks.
 *
 * `ctx`:
 *  {
 *    selectedClipIds, renamingId,
 *    timeline,                    // for childCount
 *    dragPrefix,                  // string prefix for lc-draggable id
 *    on: {
 *      rowClick(e, layer), toggleVisibility(e, layer), toggleLock(e, layer),
 *      openMenu(e, layer), startRename(layer), commitRename(layer, v),
 *      cancelRename(), toggleGroupCollapse(layer),
 *    },
 *  }
 */
import { html } from "@lightstart/light/html";
import { CLIP_TYPES } from "../../clips/index.js";
import { layerDisplayName } from "../../timeline/ops.js";
import { isLayerLocked } from "../../timeline/groups.js";

/** @import { Layer, LayerPanelRowCtx, LayerRow } from "../../types.ts" */

const TYPE_ICON = {
  "color-bg":     "square",
  "image":    "image",
  "video":   "film",
  "text": "type",
  "audio":  "audio-lines",
  "shape":        "shapes",
  "group":        "folder",
};

/**
 * @param {Layer} layer
 * @param {LayerPanelRowCtx["on"]} on
 */
const renameInput = (layer, on) => html`
  <input type="text" class="lp-rename" data-rename=${layer.id}
    .value=${layer.name || ""}
    @click=${(e) => e.stopPropagation()}
    @blur=${(e) => on.commitRename(layer, e.target.value)}
    @keydown=${(e) => {
      if (e.key === "Enter") e.target.blur();
      else if (e.key === "Escape") { on.cancelRename(); e.target.blur(); }
    }} />
`;

/**
 * @param {Layer} layer
 * @param {LayerPanelRowCtx} ctx
 */
export const renderGroupRow = (layer, ctx) => {
  const { selectedClipIds, renamingId, timeline, dragPrefix, on } = ctx;
  const selected = selectedClipIds?.includes(layer.id);
  const off = !!layer.hidden;
  const childCount = (timeline?.layers || []).filter((l) => l.parentId === layer.id).length;
  const displayName = layer.name || "Group";
  const isRenaming = renamingId === layer.id;
  const locked = !!layer.locked;
  return html`
    <lc-draggable dragged-id="${dragPrefix}${layer.id}" handle=".cr-row-grip">
      <div class="lp-row lp-group-row ${selected ? "is-selected" : ""} ${off ? "is-off" : ""} ${locked ? "is-locked" : ""}"
        title="${displayName} · ${childCount} child${childCount === 1 ? "" : "ren"}"
        @click=${(/** @type {MouseEvent} */ e) => on.rowClick(e, layer)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${off ? "is-off" : ""}"
          title=${off ? "Show group" : "Hide group"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleVisibility(e, layer)}>
          <lc-icon name=${off ? "eye-off" : "eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${locked ? "is-on" : ""}" data-lock
          title=${locked ? "Unlock group" : "Lock group"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLock(e, layer)}>
          <lc-icon name=${locked ? "lock" : "lock-open"} size="12"></lc-icon>
        </button>
        <button class="cr-row-caret"
          title=${layer.collapsed ? "Expand" : "Collapse"}
          @click=${(e) => { e.stopPropagation(); on.toggleGroupCollapse(layer); }}>
          <lc-icon name=${layer.collapsed ? "chevron-right" : "chevron-down"} size="11"></lc-icon>
        </button>
        <lc-icon name="folder" size="12" class="lp-type cr-group-icon"></lc-icon>
        ${isRenaming ? renameInput(layer, on) : html`
          <span class="lp-name"
            @dblclick=${(e) => { e.stopPropagation(); on.startRename(layer); }}>${displayName}</span>
        `}
        <span class="lp-group-count">${childCount}</span>
        <button class="cr-row-kebab"
          title="More"
          @click=${(/** @type {MouseEvent} */ e) => on.openMenu(e, layer)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `;
};

/**
 * @param {Layer} layer
 * @param {number} depth
 * @param {LayerPanelRowCtx} ctx
 */
export const renderClipRow = (layer, depth, ctx) => {
  const { selectedClipIds, renamingId, dragPrefix, on } = ctx;
  const selected = selectedClipIds?.includes(layer.id);
  const off = layer.hidden;
  const icon = /** @type {Record<string, string>} */ (TYPE_ICON)[layer.type] || "circle";
  const def = CLIP_TYPES[layer.type];
  const displayName = layerDisplayName(layer);
  const locked = isLayerLocked(ctx.timeline.layers || [], layer);
  const tooltipText = `${def?.label || layer.type}${off ? " · hidden" : ""}${locked ? " · locked" : ""}`;
  const isRenaming = renamingId === layer.id;
  return html`
    <lc-draggable dragged-id="${dragPrefix}${layer.id}" handle=".cr-row-grip">
      <div class="lp-row ${depth ? "lp-child-row" : ""} ${selected ? "is-selected" : ""} ${off ? "is-off" : ""} ${locked ? "is-locked" : ""}"
        title=${tooltipText}
        style=${depth ? `padding-left:${depth * 16}px;` : ""}
        @click=${(/** @type {MouseEvent} */ e) => on.rowClick(e, layer)}>
        <div class="cr-row-grip" role="button" aria-label="Drag to reorder">
          <lc-icon name="grip-vertical" size="14"></lc-icon>
        </div>
        <button class="cr-row-eye ${off ? "is-off" : ""}"
          title=${off ? "Show" : "Hide"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleVisibility(e, layer)}>
          <lc-icon name=${off ? "eye-off" : "eye"} size="13"></lc-icon>
        </button>
        <button class="cr-row-lock ${locked ? "is-on" : ""}" data-lock
          title=${locked ? "Unlock" : "Lock"}
          @click=${(/** @type {MouseEvent} */ e) => on.toggleLock(e, layer)}>
          <lc-icon name=${locked ? "lock" : "lock-open"} size="12"></lc-icon>
        </button>
        <lc-icon name=${icon} size="12" class="lp-type"></lc-icon>
        ${isRenaming ? renameInput(layer, on) : html`
          <span class="lp-name"
            @dblclick=${(e) => { e.stopPropagation(); on.startRename(layer); }}>${displayName}</span>
        `}
        <button class="cr-row-kebab"
          title="More"
          @click=${(/** @type {MouseEvent} */ e) => on.openMenu(e, layer)}>
          <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
        </button>
      </div>
    </lc-draggable>
  `;
};

/**
 * @param {LayerRow} row
 * @param {LayerPanelRowCtx} ctx
 */
export const renderRow = (row, ctx) => row.isGroup
  ? renderGroupRow(row.layer, ctx)
  : renderClipRow(row.layer, row.depth, ctx);
