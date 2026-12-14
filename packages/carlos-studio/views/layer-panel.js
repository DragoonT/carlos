/** @import { Timeline, Layer } from "../types.ts" */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { displayRows } from "../timeline/groups.js";
import { computeReorderTarget, dragSourceSet } from "../timeline/drop-math.js";
import { renderRow } from "../lib/render/layer-panel-row.js";
import { openClipContextMenu } from "./clip-menu.js";
import studioDoc from "../controllers/studio-doc.js";

const LAYER_DRAG_PREFIX = "studio-layer:";

export default defineComponent({
  tag: "studio-layer-panel",
  style: true,
  props: {
    timeline: /** @type {import("@lightstart/light/types").TypeDefinition<Timeline | null>} */ (T.object()),
    selectedClipIds: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
    renamingId: "",
  },

  _displayRows() {
    return displayRows(this.timeline?.layers || []);
  },

  /** @param {Layer} layer */
  _toggleGroupCollapse(layer) {
    studioDoc.updateClip(layer.id, { collapsed: !layer.collapsed });
  },

  /**
   * @param {MouseEvent} e
   * @param {Layer} layer
   */
  _toggleVisibility(e, layer) {
    e.stopPropagation();
    e.preventDefault();
    studioDoc.updateClip(layer.id, { hidden: !layer.hidden });
  },

  /**
   * @param {MouseEvent} e
   * @param {Layer} layer
   */
  _toggleLock(e, layer) {
    e.stopPropagation();
    e.preventDefault();
    studioDoc.toggleLock(layer.id);
  },

  /**
   * @param {MouseEvent} e
   * @param {Layer} layer
   */
  _onRowClick(e, layer) {
    if (this.renamingId === layer.id) return;
    const mode = (e.shiftKey || e.metaKey || e.ctrlKey) ? "toggle" : "set";
    studioDoc.selectClip(layer.id, mode);
  },

  /**
   * @param {MouseEvent} e
   * @param {Layer} layer
   */
  _openRowMenu(e, layer) {
    e.stopPropagation();
    studioDoc.selectClip(layer.id, "set");
    const r = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect();
    openClipContextMenu(layer, { x: r.left, y: r.bottom + 4 }, { onRename: (/** @type {Layer} */ l) => this._startRename(l) });
  },

  /** @param {Layer} layer */
  _startRename(layer) {
    this.renamingId = layer.id;
    setTimeout(() => {
      const input = /** @type {HTMLInputElement | null} */ (this.querySelector(`input[data-rename="${layer.id}"]`));
      input?.focus();
      input?.select();
    }, 0);
  },

  /**
   * @param {Layer} layer
   * @param {string} value
   */
  _commitRename(layer, value) {
    this.renamingId = "";
    const next = (value || "").trim();
    if (next === (layer.name || "")) return;
    studioDoc.updateClip(layer.id, { name: next || null });
  },

  _rowCtx() {
    return {
      timeline: /** @type {Timeline} */ (this.timeline),
      selectedClipIds: this.selectedClipIds,
      renamingId: this.renamingId,
      dragPrefix: LAYER_DRAG_PREFIX,
      on: {
        rowClick: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onRowClick(e, layer),
        toggleVisibility: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._toggleVisibility(e, layer),
        toggleLock: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._toggleLock(e, layer),
        openMenu: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._openRowMenu(e, layer),
        startRename: (/** @type {Layer} */ layer) => this._startRename(layer),
        commitRename: (/** @type {Layer} */ layer, /** @type {string} */ value) => this._commitRename(layer, value),
        cancelRename: () => { this.renamingId = ""; },
        toggleGroupCollapse: (/** @type {Layer} */ layer) => this._toggleGroupCollapse(layer),
      },
    };
  },

  /** @param {{ draggedId: string, index?: number }} info */
  _onLayerDrop(info) {
    const doc = studioDoc;
    if (!info?.draggedId?.startsWith?.(LAYER_DRAG_PREFIX)) return;
    const layerId = info.draggedId.slice(LAYER_DRAG_PREFIX.length);
    const allLayers = /** @type {any[]} */ (/** @type {any} */ (this.timeline)?.layers || []);
    if (!allLayers.find((l) => l.id === layerId)) return;
    const sources = dragSourceSet(layerId, allLayers);
    const targetIdx = computeReorderTarget({
      rows: this._displayRows(), displayIdx: info.index ?? 0, allLayers, sourceSet: sources,
    });
    if (sources.size > 1)
      doc.moveLayers([...sources], targetIdx);
    else
      doc.moveLayer(layerId, targetIdx);
  },

  render() {
    if (!this.timeline) return html``;
    const rows = this._displayRows();
    const ctx = this._rowCtx();
    return html`
      <div class="lp-root">
        <div class="lp-header">
          <lc-icon name="layers" size="13" class="text-primary"></lc-icon>
          <strong class="lp-title">Layers</strong>
          <span class="lp-count">${rows.length}</span>
        </div>
        ${rows.length === 0 ? html`
          <div class="lp-empty">No layers yet.</div>
        ` : html`
          <lc-droparea class="lp-list" orderable direction="vertical"
            .onDropped=${(/** @type {{ draggedId: string, index?: number }} */ info) => this._onLayerDrop(info)}>
            ${rows.map((row) => renderRow(row, ctx))}
          </lc-droparea>
        `}
      </div>
    `;
  },
});
