/** @import { Timeline, Layer, TimelineLane, TimelineMarker } from "../types.ts" */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { displayRows } from "../timeline/groups.js";
import { buildLanes } from "../timeline/lanes.js";
import {
  computeDropContext,
  computeInsertTarget,
} from "../timeline/drop-math.js";
import {
  ROW_GAP, ROW_SPAN,
  HEADER_HEIGHT, LABEL_WIDTH, msPerPxAt,
} from "../timeline/geometry.js";
import { rulerTicks, tickLabel } from "../lib/ruler.js";
import { createTimelineDragController } from "./interactions/timeline-drag.js";
import { renderRow, renderLane } from "../lib/render/timeline-row.js";
import { renderTimelineToolbar } from "./timeline/toolbar.js";
import { openClipContextMenu } from "./clip-menu.js";
import { openContextMenu } from "./context-menu.js";
import { hasAssetDrag, readAssetDrag } from "../host/assets.js";
import studioDoc from "../controllers/studio-doc.js";
import { getFs } from "../controllers/doc/shared.js";
import { editMarks } from "../lib/edit-marks.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { RulerTicks } from "../types.ts" */

const FIT_PADDING_PX = 16;

/** @param {number} ms @param {number} msPerPx @returns {number} */
const markPx = (ms, msPerPx) => ms / Math.max(msPerPx, 0.001);

export default defineComponent({
  tag: "studio-timeline-view",
  style: true,
  props: {
    timeline: /** @type {import("@lightstart/light/types").TypeDefinition<any>} */ (T.object()),
    selectedClipIds: /** @type {import("@lightstart/light/types").TypeDefinition<string[]>} */ (T.array({ defaultValue: [] })),
    playheadMs: 0,
    renamingId: "",
    dropPreview: /** @type {import("@lightstart/light/types").TypeDefinition<any>} */ (T.object()),
    timelineStyle: T.string({ defaultValue: "layers", sync: "studioDoc" }),
    timelineZoom: T.number({ defaultValue: 1, sync: "studioDoc" }),
    timelineFilmstrips: T.boolean({ defaultValue: true, sync: "studioDoc" }),
    slug: T.string({ defaultValue: "", sync: "studioDoc", key: "activeSlug" }),
    snapGuideMs: -1,
    _dragCtl: /** @type {Prop<ReturnType<typeof createTimelineDragController>>} */ (T.object({ reactive: false, defaultValue: null })),
    _scrubRect: /** @type {Prop<DOMRect | null>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  connected() {
    this._dragCtl = createTimelineDragController({
      getTimeline: () => this.timeline,
      getRows: () => this._displayRows(),
      getSelectedIds: () => /** @type {string[]} */ (this.selectedClipIds || []),
      getRowsEl: () => this.querySelector(".tl-rows"),
      getMode: () => this.timelineStyle,
      getMsPerPx: () => this._msPerPx(),
      $requestUpdate: () => this.$requestUpdate(),
      setCursor: (style) => { document.body.style.cursor = style; },
      getPlayheadMs: () => this.playheadMs,
      onSnapGuide: (ms) => { this.snapGuideMs = ms == null ? -1 : ms; },
    });
    const onMove = (/** @type {MouseEvent} */ e) => {
      if (this._scrubRect) this._scrubTo(e.clientX);
      else this._dragCtl.onMove(e);
    };
    const onUp = () => {
      this._scrubRect = null;
      this._dragCtl.onUp();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    this.$own([
      () => window.removeEventListener("mousemove", onMove),
      () => window.removeEventListener("mouseup", onUp),
    ]);
  },

  disconnected() {
    document.body.style.cursor = "";
    this._dragCtl?.cancel?.();
  },

  _msPerPx() { return msPerPxAt(this.timelineZoom); },

  _timelineWidth() {
    const meta = /** @type {Timeline["meta"] | undefined} */ (this.timeline?.meta);
    const duration = meta?.duration || 1000;
    return duration / this._msPerPx();
  },

  _displayRows() {
    return displayRows(this.timeline?.layers || []);
  },

  _fit() {
    const scroll = this.querySelector(".tl-scroll");
    const width = (scroll?.clientWidth || this.clientWidth) - LABEL_WIDTH - FIT_PADDING_PX;
    studioDoc.fitTimeline(width);
  },

  /** @param {WheelEvent} e */
  _onWheel(e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    studioDoc.zoomTimeline(e.deltaY < 0 ? 1 : -1);
  },

  /** @param {MouseEvent} e @param {Layer} clip */
  _onClipDown(e, clip) { this._dragCtl.beginDrag(e, clip, "pending"); },
  /** @param {MouseEvent} e @param {Layer} clip */
  _onGripDown(e, clip) { this._dragCtl.beginDrag(e, clip, "vertical-locked"); },

  /** @param {MouseEvent} e */
  _onRowsDown(e) { this._dragCtl.beginMarquee(e); },

  /** @param {MouseEvent} e @param {Layer} layer */
  _onClipContextMenu(e, layer) {
    e.preventDefault();
    e.stopPropagation();
    const doc = studioDoc;
    if (!this.selectedClipIds.includes(layer.id)) doc.selectClip(layer.id, "set");
    openClipContextMenu(layer, { x: e.clientX, y: e.clientY }, { onRename: (/** @type {Layer} */ l) => this._startRename(l) });
  },

  /** @param {MouseEvent} e @param {Layer} layer */
  _openRowMenu(e, layer) {
    e.stopPropagation();
    studioDoc.selectClip(layer.id, "set");
    const r = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect();
    openClipContextMenu(layer, { x: r.left, y: r.bottom + 4 }, { onRename: (/** @type {Layer} */ l) => this._startRename(l) });
  },

  /** @param {MouseEvent | DragEvent} e */
  _dropContext(e) {
    return computeDropContext({
      event: e,
      stripCol: this.querySelector(".tl-strip-col"),
      rowsEl: this.querySelector(".tl-rows"),
      msPerPx: this._msPerPx(),
    });
  },

  /** @param {DragEvent} e */
  _onAssetDragOver(e) {
    const transfer = e.dataTransfer;
    if (!transfer || !hasAssetDrag(transfer)) return;
    e.preventDefault();
    transfer.dropEffect = "copy";
    const ctx = this._dropContext(e);
    if (ctx) this.dropPreview = ctx;
  },

  /** @param {DragEvent} e */
  _onAssetDragLeave(e) {
    const related = /** @type {Node | null} */ (e.relatedTarget);
    if (related && this.contains(related)) return;
    this.dropPreview = /** @type {any} */ (null);
  },

  /** @param {DragEvent} e */
  _onAssetDrop(e) {
    const assets = readAssetDrag(e.dataTransfer);
    if (!assets) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation?.();
    const ctx = this._dropContext(e) || { ms: 0, displayIdx: 0 };
    this.dropPreview = /** @type {any} */ (null);
    const layerIdx = computeInsertTarget({
      rows: this._displayRows(),
      displayIdx: ctx.displayIdx,
      allLayers: /** @type {any[]} */ (this.timeline?.layers || []),
    });
    studioDoc.addClipsAt(assets, ctx.ms, layerIdx);
  },

  /** @param {MouseEvent} e */
  _onScaleDown(e) {
    if (e.button !== 0) return;
    e.preventDefault();
    this._scrubRect = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect();
    this._scrubTo(e.clientX);
  },

  /** @param {MouseEvent} e @param {TimelineMarker} marker */
  _onMarkerContextMenu(e, marker) {
    e.preventDefault();
    e.stopPropagation();
    openContextMenu(null, {
      items: [{ label: "Remove marker", icon: "trash-2", action: () => studioDoc.removeMarker(marker.id) }],
      point: { x: e.clientX, y: e.clientY },
    });
  },

  /** @param {number} clientX */
  _scrubTo(clientX) {
    const rect = this._scrubRect;
    if (!rect) return;
    const duration = /** @type {Timeline["meta"] | undefined} */ (this.timeline?.meta)?.duration || 0;
    const ms = Math.max(0, Math.min(duration, Math.round((clientX - rect.left) * this._msPerPx())));
    studioDoc.scrub(ms);
  },

  /** @param {Event} e @param {Layer} layer */
  _toggleVisibility(e, layer) {
    const doc = studioDoc;
    e.stopPropagation();
    e.preventDefault();
    if (layer.type === "audio") doc.updateClip(layer.id, { muted: !layer.muted });
    else doc.updateClip(layer.id, { hidden: !layer.hidden });
  },

  /** @param {Event} e @param {Layer} layer */
  _toggleLock(e, layer) {
    e.stopPropagation();
    e.preventDefault();
    studioDoc.toggleLock(layer.id);
  },

  /** @param {MouseEvent} e @param {TimelineLane} lane */
  _toggleLaneLock(e, lane) {
    e.stopPropagation();
    studioDoc.setLaneLocked(lane.items.map((item) => item.clip.id), !lane.items.every((item) => item.clip.locked));
  },

  /** @param {MouseEvent} e @param {TimelineLane} lane */
  _toggleLane(e, lane) {
    const doc = studioDoc;
    e.stopPropagation();
    const ids = lane.items.map((item) => item.clip.id);
    if (lane.id === "audio") doc.setLaneMuted(ids, !lane.items.every((item) => item.clip.muted));
    else doc.setLaneVisibility(ids, lane.items.every((item) => item.clip.hidden));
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

  /** @param {Layer} layer @param {string} value */
  _commitRename(layer, value) {
    this.renamingId = "";
    const next = (value || "").trim();
    if (next === (layer.name || "")) return;
    studioDoc.updateClip(layer.id, { name: next || null });
  },

  /** @param {Layer} layer */
  _toggleGroupCollapse(layer) {
    if (layer.type !== "group") return;
    studioDoc.updateClip(layer.id, { collapsed: !layer.collapsed });
  },

  /** @param {{ msPerPx: number, timelineWidth: number, isVerticalDrag: boolean, dragInfo: { clipId: string } | null }} extras */
  _rowCtx(extras) {
    return {
      ...extras,
      timeline: this.timeline,
      selectedClipIds: this.selectedClipIds,
      renamingId: this.renamingId,
      filmstrips: this.timelineFilmstrips,
      slug: this.slug,
      fs: getFs(),
      on: {
        gripDown: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onGripDown(e, layer),
        clipDown: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onClipDown(e, layer),
        clipContextMenu: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onClipContextMenu(e, layer),
        toggleVisibility: (/** @type {Event} */ e, /** @type {Layer} */ layer) => this._toggleVisibility(e, layer),
        toggleLock: (/** @type {Event} */ e, /** @type {Layer} */ layer) => this._toggleLock(e, layer),
        openMenu: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._openRowMenu(e, layer),
        startRename: (/** @type {Layer} */ layer) => this._startRename(layer),
        commitRename: (/** @type {Layer} */ layer, /** @type {string} */ value) => this._commitRename(layer, value),
        cancelRename: () => { this.renamingId = ""; },
        toggleGroupCollapse: (/** @type {Layer} */ layer) => this._toggleGroupCollapse(layer),
      },
    };
  },

  /** @param {{ ticks: RulerTicks, msPerPx: number, timelineWidth: number, playPx: number }} args */
  _renderRuler({ ticks, msPerPx, timelineWidth, playPx }) {
    return html`
      <div class="tl-scale-row" style="height:${HEADER_HEIGHT}px;">
        <div class="tl-label-gutter" style="width:${LABEL_WIDTH}px;flex:0 0 ${LABEL_WIDTH}px;"></div>
        <div class="tl-scale" data-ruler style="width:${timelineWidth}px;flex:0 0 ${timelineWidth}px;"
          @mousedown=${(/** @type {MouseEvent} */ e) => this._onScaleDown(e)}>
          ${ticks.minor.map((t) => html`<div class="tl-tick is-minor" style="left:${t.px}px;"></div>`)}
          ${ticks.major.map((t) => html`
            <div class="tl-tick" style="left:${t.px}px;"></div>
            <span class="tl-tick-label" style="left:${t.px + 3}px;">${t.label}</span>
          `)}
          ${(/** @type {TimelineMarker[]} */ (this.timeline.markers || [])).map((m) => html`
            <button class="tl-marker" data-marker=${m.id} style="left:${m.ms / msPerPx}px;"
              title=${m.label ? `${m.label} · ${tickLabel(m.ms)}` : tickLabel(m.ms)}
              @mousedown=${(/** @type {MouseEvent} */ e) => e.stopPropagation()}
              @click=${() => studioDoc.scrub(m.ms)}
              @contextmenu=${(/** @type {MouseEvent} */ e) => this._onMarkerContextMenu(e, m)}>
              <lc-icon name="flag" size="10"></lc-icon>
            </button>
          `)}
          <div class="tl-playhead" style="left:${playPx}px;"></div>
          ${this.snapGuideMs >= 0 ? html`<div class="tl-snap-guide" style="left:${this.snapGuideMs / msPerPx}px;"></div>` : ""}
        </div>
      </div>
    `;
  },

  /** @param {number} msPerPx */
  _renderEditMarks(msPerPx) {
    const marks = editMarks.value;
    if (!marks || !Array.isArray(marks.ranges) || marks.ranges.length === 0) return "";
    const firstPx = markPx(marks.ranges[0].startMs, msPerPx);
    return html`
      <div class="tl-edit-marks" style="left:${LABEL_WIDTH}px;">
        ${marks.ranges.map((range) => {
          const startPx = markPx(range.startMs, msPerPx);
          const width = Math.max(2, markPx(range.endMs - range.startMs, msPerPx));
          return html`<div class="tl-edit-mark" style="transform:translateX(${startPx}px);width:${width}px;"></div>`;
        })}
        ${marks.by === "carlos" ? html`<span class="tl-edit-mark-tag" style="transform:translateX(${firstPx}px) translateY(-100%);">Carlos</span>` : ""}
      </div>
    `;
  },

  /** @param {{ ticks: RulerTicks, msPerPx: number, timelineWidth: number }} args */
  _renderTracks({ ticks, msPerPx, timelineWidth }) {
    const playPx = this.playheadMs / msPerPx;
    const totalWidth = LABEL_WIDTH + timelineWidth;
    const lanes = buildLanes(this.timeline);
    const ctx = {
      msPerPx,
      timelineWidth,
      selectedClipIds: this.selectedClipIds,
      filmstrips: this.timelineFilmstrips,
      slug: this.slug,
      fs: getFs(),
      timeline: this.timeline,
      on: {
        clipDown: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onClipDown(e, layer),
        clipContextMenu: (/** @type {MouseEvent} */ e, /** @type {Layer} */ layer) => this._onClipContextMenu(e, layer),
        toggleLane: (/** @type {MouseEvent} */ e, /** @type {TimelineLane} */ lane) => this._toggleLane(e, lane),
        toggleLaneLock: (/** @type {MouseEvent} */ e, /** @type {TimelineLane} */ lane) => this._toggleLaneLock(e, lane),
      },
    };

    return html`
      <div class="tl-root tl-root-tracks" style="min-width:${totalWidth}px;"
        @dragover=${(/** @type {DragEvent} */ e) => this._onAssetDragOver(e)}
        @dragleave=${(/** @type {DragEvent} */ e) => this._onAssetDragLeave(e)}
        @drop=${(/** @type {DragEvent} */ e) => this._onAssetDrop(e)}>
        ${this._renderRuler({ ticks, msPerPx, timelineWidth, playPx })}
        <div class="tl-rows tl-lanes" style="min-width:${totalWidth}px;">
          ${lanes.length === 0 ? html`<div class="tl-empty">No layers yet.</div>` : ""}
          ${lanes.map((lane) => renderLane(lane, ctx))}
          ${this._renderEditMarks(msPerPx)}
          <div class="tl-row-playhead" style="left:${LABEL_WIDTH + playPx}px;"></div>
          ${this.snapGuideMs >= 0 ? html`<div class="tl-snap-guide" style="left:${LABEL_WIDTH + this.snapGuideMs / msPerPx}px;"></div>` : ""}
        </div>
      </div>
    `;
  },

  /** @param {{ ticks: RulerTicks, msPerPx: number, timelineWidth: number }} args */
  _renderLayers({ ticks, msPerPx, timelineWidth }) {
    const rows = this._displayRows();
    const playPx = this.playheadMs / msPerPx;
    const totalWidth = LABEL_WIDTH + timelineWidth;

    const drag = this._dragCtl?.dragInfo?.();
    const isVerticalDrag = !!(drag?.moved && (drag.type === "vertical" || drag.type === "vertical-locked"));
    const dragInfo = isVerticalDrag ? drag : null;
    const dropTop = isVerticalDrag
      ? drag.targetDisplayIdx * ROW_SPAN - Math.floor(ROW_GAP / 2) - 1
      : null;

    const dropPreview = /** @type {{ ms: number, displayIdx: number } | null} */ (this.dropPreview);
    const dropX = dropPreview ? LABEL_WIDTH + dropPreview.ms / msPerPx : null;
    const dropRowY = dropPreview ? dropPreview.displayIdx * ROW_SPAN - Math.floor(ROW_GAP / 2) - 1 : 0;
    const ctx = this._rowCtx({ msPerPx, timelineWidth, isVerticalDrag, dragInfo });
    const marquee = this._dragCtl?.marqueeRect?.();

    return html`
      <div class="tl-root" style="min-width:${totalWidth}px;"
        @dragover=${(/** @type {DragEvent} */ e) => this._onAssetDragOver(e)}
        @dragleave=${(/** @type {DragEvent} */ e) => this._onAssetDragLeave(e)}
        @drop=${(/** @type {DragEvent} */ e) => this._onAssetDrop(e)}>
        ${this._renderRuler({ ticks, msPerPx, timelineWidth, playPx })}
        <div class="tl-rows" style="min-width:${totalWidth}px;" @mousedown=${(/** @type {MouseEvent} */ e) => this._onRowsDown(e)}>
          ${rows.length === 0 ? html`<div class="tl-empty">No layers yet.</div>` : ""}
          ${rows.map((row) => renderRow(row, ctx))}
          ${this._renderEditMarks(msPerPx)}
          ${dropTop != null ? html`<div class="tl-drop-indicator" style="top:${dropTop}px;"></div>` : ""}
          ${marquee ? html`<div class="tl-marquee" style="left:${marquee.x}px;top:${marquee.y}px;width:${marquee.w}px;height:${marquee.h}px;"></div>` : ""}
          <div class="tl-row-playhead" style="left:${LABEL_WIDTH + playPx}px;"></div>
          ${this.snapGuideMs >= 0 ? html`<div class="tl-snap-guide" style="left:${LABEL_WIDTH + this.snapGuideMs / msPerPx}px;"></div>` : ""}
          ${dropX != null ? html`
            <div class="tl-drop-time" style="left:${dropX}px;"></div>
            <div class="tl-drop-row" style="top:${Math.max(0, dropRowY ?? 0)}px;"></div>
          ` : ""}
        </div>
      </div>
    `;
  },

  render() {
    if (!this.timeline) return html``;
    const meta = /** @type {Timeline["meta"]} */ (this.timeline.meta);
    const msPerPx = this._msPerPx();
    const timelineWidth = this._timelineWidth();
    const ticks = rulerTicks({ durationMs: meta.duration, msPerPx });
    const args = { ticks, msPerPx, timelineWidth };
    return html`
      ${renderTimelineToolbar({
        timelineStyle: this.timelineStyle,
        zoom: this.timelineZoom,
        hasSelection: this.selectedClipIds.length > 0,
        canSplit: this.selectedClipIds.some((id) => studioDoc.canSplitLayer(id, this.playheadMs)),
        filmstrips: this.timelineFilmstrips,
        on: { fit: () => this._fit() },
      })}
      <div class="tl-scroll" @wheel=${(/** @type {WheelEvent} */ e) => this._onWheel(e)}>
        ${this.timelineStyle === "tracks" ? this._renderTracks(args) : this._renderLayers(args)}
      </div>
    `;
  },
});
