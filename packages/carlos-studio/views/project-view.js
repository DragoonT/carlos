/** @import { DocTemplateInfo, Timeline, StudioProject, RenderEntry, RenderProgress, Layer } from "../types.ts" */
/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
import { html } from "@lightstart/light/html";

import { renderCanvasOverlays } from "../lib/render/canvas-overlays.js";

import { renderProjectHeader } from "./project/header.js";

import { renderProjectToolbar } from "./project/toolbar.js";

import { renderProjectTransport } from "./project/transport.js";

import { defineComponent } from "@lightstart/light";

import { withWindowKeys } from "./with-window-keys.js";
import { isCompact, onCompact } from "../lib/size.js";
import studioDoc from "../controllers/studio-doc.js";
import { dialogs } from "../host/index.js";

import T from "@lightstart/light/types";

import { aspectLabel } from "../lib/formats.js";
import { layerDisplayName, projectUri } from "../timeline/ops.js";
import { saveStateLabel } from "../lib/save-state.js";

import { renderFrame } from "../clips/index.js";

import { findClipAtPoint } from "../clips/bbox.js";

import { openClipContextMenu } from "./clip-menu.js";
import { openContextMenu } from "./context-menu.js";

import { createCanvasInteractionsController } from "./interactions/canvas-interactions.js";

import { hasAssetDrag, readAssetDrag } from "../host/assets.js";
import { whenStudioReady } from "../ready.js";

export default defineComponent({
  tag: "studio-project-view",
  mixins: [withWindowKeys("_onKey")],
  style: true,
  props: {
    uri: "",
    slug: "",
    activeSlug: T.string({ defaultValue: "", sync: "studioDoc", key: "activeSlug" }),
    project: /** @type {Prop<StudioProject | null>} */ (T.object({ defaultValue: null, sync: "studioDoc", key: "activeProject" })),
    timeline: /** @type {Prop<Timeline | null>} */ (T.object({ defaultValue: null, sync: "studioDoc", key: "activeTimeline" })),
    loading: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    playheadMs: T.number({ defaultValue: 0, sync: "studioDoc" }),
    assetsReady: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    assets: /** @type {Prop<Map<string, unknown> | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    selectedClipIds: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    selectedClip: /** @type {Prop<Layer | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    playing: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    loop: T.boolean({ defaultValue: true, sync: "studioDoc" }),
    drillInId: T.string({ defaultValue: "", sync: "studioDoc" }),
    pages: /** @type {Prop<Timeline[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    activePage: T.number({ defaultValue: 0, sync: "studioDoc" }),
    exporting: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    exportIndex: T.number({ defaultValue: 0, sync: "studioDoc" }),
    exportTotal: T.number({ defaultValue: 0, sync: "studioDoc" }),
    exportPct: T.number({ defaultValue: 0, sync: "studioDoc" }),
    exportScaleId: T.string({ defaultValue: "2k", sync: "studioDoc" }),
    exportOpenRequest: T.number({ defaultValue: 0, sync: "studioDoc" }),
    renderProgress: /** @type {Prop<RenderProgress | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    renders: /** @type {Prop<RenderEntry[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    renderThumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {}, sync: "studioDoc" })),
    renderScaleId: T.string({ defaultValue: "project", sync: "studioDoc" }),
    renderFps: T.string({ defaultValue: "project", sync: "studioDoc" }),
    renderSpeed: T.string({ defaultValue: "quality", sync: "studioDoc" }),
    renderNoAudio: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    editingName: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    editingDuration: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    modal: T.string({ defaultValue: "", sync: "studioDoc" }),
    modalPayload: /** @type {Prop<Record<string, unknown>>} */ (T.object({ defaultValue: {}, sync: "studioDoc" })),
    tool: T.string({ defaultValue: "select", sync: "studioDoc" }),
    zoom: T.number({ defaultValue: 0, sync: "studioDoc" }),
    safeGuide: T.boolean({ defaultValue: true, sync: "studioDoc" }),
    browserCollapsed: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    saving: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    dirty: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    savedAt: T.number({ defaultValue: 0, sync: "studioDoc" }),
    canUndo: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    canRedo: T.boolean({ defaultValue: false, sync: "studioDoc" }),
    undoLabel: T.string({ defaultValue: "", sync: "studioDoc" }),
    redoLabel: T.string({ defaultValue: "", sync: "studioDoc" }),
    templateInfo: /** @type {Prop<DocTemplateInfo | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    templatePreviewOn: T.boolean({ defaultValue: true, sync: "studioDoc" }),
    phone: T.boolean({ defaultValue: false }),
    compact: T.boolean({ defaultValue: false }),
    compactPivot: T.string({ defaultValue: "words" }),
    compactMediaOpen: T.boolean({ defaultValue: false }),
    now: 0,
    _clock: T.number({ reactive: false, defaultValue: 0 }),
    _canvasCtl: /** @type {Prop<ReturnType<typeof createCanvasInteractionsController>>} */ (T.object({ reactive: false, defaultValue: null })),
    _io: /** @type {Prop<IntersectionObserver>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  async connected() {
    const doc = studioDoc;
    this._canvasCtl = createCanvasInteractionsController({
      getTimeline: () => this.timeline,
      getAssets: () => doc.assets,
      getPlayheadMs: () => doc.playheadNow(),
      getSelectedIds: () => this.selectedClipIds,
      getTool: () => this.tool,
      getDrillInId: () => this.drillInId,
      getCanvas: () => this.querySelector("canvas"),
      $requestUpdate: () => this.$requestUpdate(),
    });
    const onMove = (/** @type {MouseEvent} */ e) => this._canvasCtl.onMove(e);
    const onUp = () => this._canvasCtl.onUp();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    this.$own([
      () => window.removeEventListener("mousemove", onMove),
      () => window.removeEventListener("mouseup", onUp),
    ]);
    this._io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && this._projectUri()) doc.open(this._projectUri());
    });
    this._io.observe(this);
    this.now = Date.now();
    this._clock = window.setInterval(() => {
      this.now = Date.now();
    }, 30000);
    this.compact = isCompact();
    this.phone = this.compact;
    this._syncSizeClass();
    this.$own([
      () => this._io.disconnect(),
      () => clearInterval(this._clock),
      doc.onFrame(() => this._drawPreview()),
      onCompact(() => {
        this.compact = isCompact();
        this.phone = this.compact;
        this._syncSizeClass();
      }),
    ]);
    if (!(await whenStudioReady()).ready) return;
    return doc.open(this._projectUri());
  },

  _projectUri() {
    if (this.uri) return this.uri;
    const slug = this._slug();
    return slug ? projectUri(slug) : "";
  },

  _slug() {
    return this.slug || this.activeSlug;
  },

  /**
   * On a phone the insert browser and the inspector are sheets; these two
   * buttons in the editor's top row open and close them.
   * @param {MouseEvent} event
   * @param {"browser" | "inspector"} panel
   */
  _togglePhonePanel(event, panel) {
    const root = /** @type {HTMLElement | null} */ (/** @type {Element} */ (event.currentTarget).closest(".project-view-root"));
    if (root === null) return;
    const name = `phone-${panel}`;
    const open = root.classList.contains(name);
    root.classList.toggle(name, !open);
  },

  _syncSizeClass() {
    if (typeof document === "undefined") return;
    const size = this.compact ? "compact" : "expanded";
    if (document.documentElement.dataset.size !== size) document.documentElement.dataset.size = size;
  },

  /** @param {string} pivot */
  _setCompactPivot(pivot) {
    this.compactPivot = pivot;
  },

  /** @param {CustomEvent<{ id: string }>} event */
  _onCompactCommand(event) {
    const id = event.detail?.id;
    if (id === "split") studioDoc.splitAtPlayhead();
    else if (id === "trim") {
      const anchor = event.currentTarget instanceof Element ? event.currentTarget : this.querySelector(".compact-command-bar");
      openContextMenu(null, {
        anchor,
        items: [
          { label: "Trim start to playhead", icon: "arrow-right", action: () => studioDoc.trimSelectionToPlayhead("start") },
          { label: "Trim end to playhead", icon: "arrow-left", action: () => studioDoc.trimSelectionToPlayhead("end") },
        ],
      });
    }
    else if (id === "move") studioDoc.moveSelectionToPlayhead();
    else if (id === "delete") studioDoc.deleteSelection();
  },

  _openExportPanel() {
    const panel = /** @type {{ open?: boolean, toggle?: (anchor: Element) => void } | null} */ (this.querySelector("#pv-export-panel"));
    const button = this.querySelector("[data-export]");
    if (panel && button && !panel.open) panel.toggle?.(button);
  },

  disconnected() {
    return studioDoc.close(this._projectUri());
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  async willUpdate({ changedProps }) {
    if ((changedProps.has("uri") || changedProps.has("slug")) && this._projectUri()) await studioDoc.open(this._projectUri());
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (["assetsReady", "assets", "timeline", "pages", "templatePreviewOn"].some((key) => changedProps.has(key)))
      this._drawPreview();
    if (changedProps.has("exportOpenRequest") && this.exportOpenRequest > 0) this._openExportPanel();
    this._syncSizeClass();
  },

  _drawPreview() {
    const doc = studioDoc;
    if (!this.timeline || !this.assetsReady) return;
    const canvas = this.querySelector("canvas");
    const timeline = doc.resolvedTimeline();
    if (!canvas || !timeline) return;
    canvas.width = timeline.meta.width;
    canvas.height = timeline.meta.height;
    renderFrame(/** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d")), timeline, doc.playheadNow(), doc.assets);
  },

  /** @param {DragEvent} e */
  _onAssetDragOver(e) {
    if (!hasAssetDrag(e.dataTransfer)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  },

  /** @param {DragEvent} e */
  _onAssetDrop(e) {
    const assets = readAssetDrag(e.dataTransfer);
    if (!assets) return;
    e.preventDefault();
    studioDoc.dropAssets(assets);
  },

  /** @param {CustomEvent<{ blob?: Blob, durationMs?: number, ext?: string }>} e */
  _onRecorded(e) {
    return studioDoc.addRecording(e.detail || {});
  },

  /** @param {CustomEvent<{ format?: string, quality?: number, transparent?: boolean, scale?: number }>} e */
  _onImageExport(e) {
    return studioDoc.exportImage(e.detail || {});
  },

  /** @param {KeyboardEvent} e */
  _onKey(e) {
    const doc = studioDoc;
    const t = /** @type {HTMLElement} */ (e.target);
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (!this.isConnected) return;

    if (e.code === "Space") {
      e.preventDefault();
      doc.togglePlay();
      return;
    }

    if ((e.code === "Delete" || e.code === "Backspace") && this.selectedClipIds.length) {
      e.preventDefault();
      doc.deleteClips(this.selectedClipIds.slice());
      return;
    }

    if (e.code === "Escape" && this.drillInId) {
      e.preventDefault();
      this.drillInId = "";
      return;
    }

    if (e.code === "Escape" && this.selectedClipIds.length) {
      e.preventDefault();
      doc.selectClips([], "set");
      return;
    }

    if (this.selectedClipIds.length &&
        (e.code === "ArrowLeft" || e.code === "ArrowRight" || e.code === "ArrowUp" || e.code === "ArrowDown")) {
      e.preventDefault();
      doc.nudgeSelection(e.code, e.shiftKey ? 10 : 1);
      return;
    }

    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.code === "KeyG") {
      e.preventDefault();
      if (e.shiftKey) doc.ungroupSelection();
      else doc.groupSelection();
      return;
    }
    if (mod && e.code === "KeyB") {
      e.preventDefault();
      doc.splitAtPlayhead();
      return;
    }
    if (!mod && !e.altKey && e.code === "KeyM") {
      e.preventDefault();
      doc.addMarkerAtPlayhead();
    }
  },

  _zoomFit() { this.zoom = 0; },

  _zoomIn() {
    const cur = this.zoom || this._fitZoom();
    this.zoom = Math.min(4, Math.round((cur + 0.25) * 100) / 100);
  },

  _zoomOut() {
    const cur = this.zoom || this._fitZoom();
    const next = Math.max(0.1, Math.round((cur - 0.25) * 100) / 100);
    this.zoom = next;
  },

  /** @param {number} value */
  _zoomSet(value) { this.zoom = value; },

  _fitZoom() {
    const stage = /** @type {HTMLElement | null} */ (this.querySelector?.(".canvas-stage"));
    const meta = /** @type {Timeline["meta"] | undefined} */ (this.timeline?.meta);
    if (!stage || !meta) return 1;
    const padding = 48;
    const aw = Math.max(0, stage.clientWidth - padding);
    const ah = Math.max(0, stage.clientHeight - padding);
    if (aw === 0 || ah === 0) return 1;
    return Math.min(aw / meta.width, ah / meta.height);
  },

  _zoomLabel() {
    if (!this.zoom) return "Fit";
    return `${Math.round(this.zoom * 100)}%`;
  },

  /** @param {MouseEvent} e @param {string} clipId */
  _onBodyDown(e, clipId) { this._canvasCtl.onBodyDown(e, clipId); },

  /** @param {MouseEvent} e @param {string} handle @param {string} clipId */
  _onHandleDown(e, handle, clipId) { this._canvasCtl.onHandleDown(e, handle, clipId); },

  /** @param {MouseEvent} e */
  _onCanvasDown(e) { this._canvasCtl.onCanvasDown(e); },

  /** @param {MouseEvent} e */
  _onCanvasContextMenu(e) {
    const doc = studioDoc;
    const timeline = this.timeline;
    const canvas = /** @type {HTMLCanvasElement | null} */ (this.querySelector("canvas"));
    if (!timeline || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const meta = timeline.meta;
    const point = {
      x: (e.clientX - rect.left) * (meta.width / rect.width),
      y: (e.clientY - rect.top) * (meta.height / rect.height),
    };
    const hit = findClipAtPoint(timeline, canvas.getContext("2d"), doc.assets, point, doc.playheadNow());
    if (!hit) return;
    e.preventDefault();
    doc.selectClip(hit.id);
    openClipContextMenu(hit, { x: e.clientX, y: e.clientY }, {
      onRename: async (l) => {
        const name = await dialogs.prompt("Rename layer", { value: l.name || "" });
        if (name != null) doc.updateClip(l.id, { name: name.trim() || null });
      },
    });
  },

  /** @param {Timeline} timeline */
  _compactCaptionsClip(timeline) {
    const found = timeline.layers.find((layer) => layer.type === "captions");
    return found || { id: "", type: "captions", start: 0, duration: 0, pages: [] };
  },

  /** @param {Timeline} timeline @param {Timeline["meta"]} meta @param {string} aspect */
  _renderCompact(timeline, meta, aspect) {
    const doc = studioDoc;
    const kind = this.project?.kind || "video";
    const isCarousel = kind === "carousel";
    const isImage = kind === "image";
    const pivots = /** @type {const} */ (["words", "timeline", "layers"]);
    const pivot = pivots.includes(/** @type {any} */ (this.compactPivot)) ? this.compactPivot : "words";
    const hasSelection = this.selectedClipIds.length > 0;
    const commands = [
      { id: "split", icon: "split", short: "Split", long: "Split" },
      { id: "trim", icon: "scissors", short: "Trim", long: "Trim" },
      { id: "move", icon: "move", short: "Move", long: "Move" },
      { id: "delete", icon: "trash-2", short: "Delete", long: "Delete" },
    ];
    return html`
      <div class="project-view-root is-compact flex flex-col h-full text-default" data-compact-editor>
        ${renderProjectHeader({
          project: this.project, slug: this._slug(), template: this.templateInfo, templatePreviewOn: this.templatePreviewOn,
          saveLabel: saveStateLabel({ saving: this.saving, dirty: this.dirty, savedAt: this.savedAt, now: this.now || Date.now() }),
          canUndo: this.canUndo, canRedo: this.canRedo, undoLabel: this.undoLabel, redoLabel: this.redoLabel,
          exporting: this.exporting, exportIndex: this.exportIndex, exportTotal: this.exportTotal, exportPct: this.exportPct,
          exportPanel: {
            project: this.project, meta, slug: this._slug(), pages: this.pages, exportScaleId: this.exportScaleId,
            renderProgress: this.renderProgress, renders: this.renders, renderThumbs: this.renderThumbs,
            renderScaleId: this.renderScaleId, renderFps: this.renderFps, renderSpeed: this.renderSpeed, renderNoAudio: this.renderNoAudio,
          },
          on: { query: (sel) => this.querySelector(sel) },
        })}
        <div class="canvas-stage compact-stage"
          @mousedown=${(/** @type {MouseEvent} */ e) => this._onCanvasDown(e)}
          @contextmenu=${(/** @type {MouseEvent} */ e) => this._onCanvasContextMenu(e)}
          @dragover=${(/** @type {DragEvent} */ e) => this._onAssetDragOver(e)}
          @drop=${(/** @type {DragEvent} */ e) => this._onAssetDrop(e)}>
          <div class="canvas-frame" style=${`aspect-ratio:${meta.width}/${meta.height};`}>
            <canvas style="background:${meta.background || "#000"};max-width:100%;"></canvas>
            ${renderCanvasOverlays({
              timeline, tool: this.tool, safeGuide: this.safeGuide,
              selectedClipIds: this.selectedClipIds, drillInId: this.drillInId, playheadMs: this.playheadMs,
              canvas: this.querySelector("canvas"), assets: doc.assets,
              marquee: this._canvasCtl?.marqueeState?.(), guides: this._canvasCtl?.alignGuides?.(),
              on: {
                bodyDown: (e, clipId) => this._onBodyDown(e, clipId),
                handleDown: (e, handle, clipId) => this._onHandleDown(e, handle, clipId),
              },
            })}
            <div class="canvas-badge">
              <span class="text-primary">●</span> ${meta.width}×${meta.height} · ${aspect} · ${this._zoomLabel()}
            </div>
          </div>
        </div>
        ${renderProjectTransport({
          meta, project: this.project, playing: this.playing, loop: this.loop,
          playheadMs: this.playheadMs, editingDuration: this.editingDuration,
          zoomLabel: this._zoomLabel(), safeGuide: this.safeGuide, phone: true,
          canUndo: this.canUndo, canRedo: this.canRedo,
          on: { zoomIn: () => this._zoomIn(), zoomOut: () => this._zoomOut(), zoomFit: () => this._zoomFit() },
        })}
        <div class="compact-pivots" role="tablist">
          ${pivots.map((name) => html`
            <button type="button" role="tab" class="compact-pivot ${pivot === name ? "is-active" : ""}"
              aria-selected=${pivot === name ? "true" : "false"} data-compact-pivot=${name}
              @click=${() => this._setCompactPivot(name)}>${name}</button>
          `)}
        </div>
        <div class="compact-pivot-panel ${hasSelection ? "has-selection" : ""}" data-compact-panel=${pivot}>
          ${pivot === "words" ? html`
            <studio-captions-panel class="compact-words" .clip=${this._compactCaptionsClip(timeline)} .slug=${this._slug()}></studio-captions-panel>
          ` : pivot === "timeline" ? html`
            <studio-timeline-view
              .timeline=${timeline}
              .selectedClipIds=${this.selectedClipIds}
              .playheadMs=${this.playheadMs}
              class="timeline-panel compact-timeline">
            </studio-timeline-view>
          ` : html`
            <div class="compact-layers">
              <studio-layer-panel
                .timeline=${timeline}
                .selectedClipIds=${this.selectedClipIds}
                class="layer-panel compact-layer-panel">
              </studio-layer-panel>
              <studio-inspector class="compact-inspector"></studio-inspector>
              <div class="compact-layers-foot">
                <button type="button" class="compact-add-media" data-add-media @click=${() => { this.compactMediaOpen = true; }}>
                  <lc-icon name="plus" size="14"></lc-icon><span>Add media</span>
                </button>
              </div>
            </div>
          `}
        </div>
        ${hasSelection ? html`
          <carlos-command-bar class="compact-command-bar" .items=${commands} @command=${(/** @type {CustomEvent<{ id: string }>} */ e) => this._onCompactCommand(e)}></carlos-command-bar>
        ` : ""}
        <carlos-sheet class="compact-media-sheet" ?open=${this.compactMediaOpen} ?grip=${true} title="Add media"
          @close=${() => { this.compactMediaOpen = false; }}>
          <studio-insert-browser class="compact-insert-browser"></studio-insert-browser>
        </carlos-sheet>

        ${isImage ? "" : html`
          <studio-screen-recorder
            ?open=${this.modal === "recorder"}
            @recorded=${(/** @type {CustomEvent<{ blob?: Blob, durationMs?: number, ext?: string }>} */ e) => this._onRecorded(e)}
            @close=${() => doc.closeModal()}>
          </studio-screen-recorder>
        `}
        ${isImage ? html`
          <studio-image-export-modal
            ?open=${this.modal === "image-export"}
            .meta=${meta}
            @export=${(/** @type {CustomEvent<{ format?: string, quality?: number, transparent?: boolean, scale?: number }>} */ e) => this._onImageExport(e)}
            @close=${() => doc.closeModal()}>
          </studio-image-export-modal>
        ` : ""}
        <studio-snippet-fill-modal
          ?open=${this.modal === "snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId || "")}
          @insert=${(/** @type {CustomEvent<{ snippetId: string, inputs: Record<string, unknown> | undefined }>} */ e) => { doc.applySnippet(e.detail.snippetId, undefined, e.detail.inputs); }}
          @close=${() => doc.closeModal()}>
        </studio-snippet-fill-modal>
        <studio-save-snippet-modal
          ?open=${this.modal === "save-snippet"}
          .groupId=${String(this.modalPayload.groupId || "")}
          .timeline=${this.timeline}
          .slug=${this._slug()}
          @close=${() => doc.closeModal()}>
        </studio-save-snippet-modal>
        ${this.project?.templateKind ? html`
          <studio-template-swap-modal
            ?open=${this.modal === "template-swap"}
            .slug=${this._slug()}
            .project=${this.project}
            @close=${() => doc.closeModal()}>
          </studio-template-swap-modal>
        ` : ""}
        ${isCarousel ? html`
          <studio-design-swap-modal
            ?open=${this.modal === "design-swap"}
            .slug=${this._slug()}
            .page=${this.pages[Number(this.modalPayload.idx) || 0] || null}
            .pageIdx=${Number(this.modalPayload.idx) || 0}
            @apply=${(/** @type {CustomEvent<{ idx: number, templateId: string, inputs: Record<string, unknown> | undefined }>} */ e) => doc.applyPageDesign(e.detail.idx, e.detail.templateId, e.detail.inputs)}
            @close=${() => doc.closeModal()}>
          </studio-design-swap-modal>
        ` : ""}
      </div>
    `;
  },

  render() {
    const doc = studioDoc;
    if (this.loading)
      return html`<div class="px-5 py-4 text-muted">Loading…</div>`;
    if (!this.timeline)
      return html`<div class="px-5 py-4 text-muted">No scene in this project.</div>`;

    const timeline = this.timeline;
    const { meta } = timeline;
    const aspect = aspectLabel(meta.width, meta.height);
    const kind = this.project?.kind || "video";
    const isCarousel = kind === "carousel";
    const isImage = kind === "image";
    const isStill = isImage || isCarousel;
    const zoomed = this.zoom > 0;
    const frameStyle = zoomed
      ? `width:${meta.width * this.zoom}px;height:${meta.height * this.zoom}px;`
      : `aspect-ratio:${meta.width}/${meta.height};`;

    if (this.compact) return this._renderCompact(timeline, meta, aspect);

    return html`
      <div class="project-view-root flex flex-col h-full text-default">
        <div class="phone-panels">
          <button type="button" class="phone-panel-button" @click=${(/** @type {MouseEvent} */ e) => this._togglePhonePanel(e, "browser")}>
            <lc-icon name="panel-left-close"></lc-icon><span>Media</span>
          </button>
          <button type="button" class="phone-panel-button" @click=${(/** @type {MouseEvent} */ e) => this._togglePhonePanel(e, "inspector")}>
            <lc-icon name="sliders-horizontal"></lc-icon><span>Inspector</span>
          </button>
        </div>
        ${renderProjectHeader({
          project: this.project, slug: this._slug(), template: this.templateInfo, templatePreviewOn: this.templatePreviewOn,
          saveLabel: saveStateLabel({ saving: this.saving, dirty: this.dirty, savedAt: this.savedAt, now: this.now || Date.now() }),
          canUndo: this.canUndo, canRedo: this.canRedo, undoLabel: this.undoLabel, redoLabel: this.redoLabel,
          exporting: this.exporting, exportIndex: this.exportIndex, exportTotal: this.exportTotal, exportPct: this.exportPct,
          exportPanel: {
            project: this.project, meta, slug: this._slug(), pages: this.pages, exportScaleId: this.exportScaleId,
            renderProgress: this.renderProgress, renders: this.renders, renderThumbs: this.renderThumbs,
            renderScaleId: this.renderScaleId, renderFps: this.renderFps, renderSpeed: this.renderSpeed, renderNoAudio: this.renderNoAudio,
          },
          on: { query: (sel) => this.querySelector(sel) },
        })}
        <lc-split-pane direction="vertical" resizable storageKey="studio-editor" initialSize="64%" minSize="240px" minSecondary="140px" class="editor-split">
          <div slot="primary" class="editor-row ${this.browserCollapsed ? "browser-collapsed" : ""}">
            <studio-insert-browser class="editor-browser"></studio-insert-browser>
            <div class="editor-stage">
              ${renderProjectToolbar({
                tool: this.tool,
                browserCollapsed: this.browserCollapsed,
                selectionLabel: this.selectedClip && this.selectedClipIds.length <= 1
                  ? layerDisplayName(this.selectedClip)
                  : this.selectedClipIds.length > 1 ? `${this.selectedClipIds.length} selected` : "",
              })}
              <div class="canvas-stage ${zoomed ? "is-zoomed" : ""}"
                @mousedown=${(/** @type {MouseEvent} */ e) => this._onCanvasDown(e)}
                @contextmenu=${(/** @type {MouseEvent} */ e) => this._onCanvasContextMenu(e)}
                @dragover=${(/** @type {DragEvent} */ e) => this._onAssetDragOver(e)}
                @drop=${(/** @type {DragEvent} */ e) => this._onAssetDrop(e)}>
                <div class="canvas-frame" style=${frameStyle}>
                  <canvas style="background:${meta.background || "#000"};"></canvas>
                  ${renderCanvasOverlays({
                    timeline, tool: this.tool, safeGuide: this.safeGuide,
                    selectedClipIds: this.selectedClipIds, drillInId: this.drillInId, playheadMs: this.playheadMs,
                    canvas: this.querySelector("canvas"), assets: doc.assets,
                    marquee: this._canvasCtl?.marqueeState?.(), guides: this._canvasCtl?.alignGuides?.(),
                    on: {
                      bodyDown: (e, clipId) => this._onBodyDown(e, clipId),
                      handleDown: (e, handle, clipId) => this._onHandleDown(e, handle, clipId),
                    },
                  })}
                  <div class="canvas-badge">
                    <span class="text-primary">●</span> ${meta.width}×${meta.height} · ${aspect} · ${this._zoomLabel()}
                  </div>
                </div>
              </div>
              ${isCarousel ? html`
                <studio-carousel-filmstrip
                  .pages=${this.pages}
                  .activePage=${this.activePage}
                  .slug=${this._slug()}
                  @select=${(/** @type {CustomEvent<{ idx: number }>} */ e) => doc.selectPage(e.detail.idx)}
                  @add=${() => doc.carouselPageOp({ type: "add" })}
                  @duplicate=${(/** @type {CustomEvent<{ idx: number }>} */ e) => doc.carouselPageOp({ type: "duplicate", idx: e.detail.idx })}
                  @remove=${(/** @type {CustomEvent<{ idx: number }>} */ e) => doc.carouselPageOp({ type: "remove", idx: e.detail.idx })}
                  @move=${(/** @type {CustomEvent<{ from: number, to: number }>} */ e) => doc.carouselPageOp({ type: "move", from: e.detail.from, to: e.detail.to })}
                  @design=${(/** @type {CustomEvent<{ idx: number }>} */ e) => doc.openDesignSwap(e.detail.idx)}>
                </studio-carousel-filmstrip>
              ` : ""}
              ${renderProjectTransport({
                meta, project: this.project, playing: this.playing, loop: this.loop,
                playheadMs: this.playheadMs, editingDuration: this.editingDuration,
                zoomLabel: this._zoomLabel(), safeGuide: this.safeGuide, phone: this.phone,
                on: { zoomIn: () => this._zoomIn(), zoomOut: () => this._zoomOut(), zoomFit: () => this._zoomFit() },
              })}
            </div>
            <studio-inspector class="editor-inspector"></studio-inspector>
          </div>
          <div slot="secondary" class="editor-bottom">
            ${isStill ? html`
              <studio-layer-panel
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                class="layer-panel">
              </studio-layer-panel>
            ` : html`
              <studio-timeline-view
                .timeline=${this.timeline}
                .selectedClipIds=${this.selectedClipIds}
                .playheadMs=${this.playheadMs}
                class="timeline-panel">
              </studio-timeline-view>
            `}
          </div>
        </lc-split-pane>

        ${isImage ? "" : html`
          <studio-screen-recorder
            ?open=${this.modal === "recorder"}
            @recorded=${(/** @type {CustomEvent<{ blob?: Blob, durationMs?: number, ext?: string }>} */ e) => this._onRecorded(e)}
            @close=${() => doc.closeModal()}>
          </studio-screen-recorder>
        `}

        ${isImage ? html`
          <studio-image-export-modal
            ?open=${this.modal === "image-export"}
            .meta=${meta}
            @export=${(/** @type {CustomEvent<{ format?: string, quality?: number, transparent?: boolean, scale?: number }>} */ e) => this._onImageExport(e)}
            @close=${() => doc.closeModal()}>
          </studio-image-export-modal>
        ` : ""}

        <studio-snippet-fill-modal
          ?open=${this.modal === "snippet-fill"}
          .snippetId=${String(this.modalPayload.snippetId || "")}
          @insert=${(/** @type {CustomEvent<{ snippetId: string, inputs: Record<string, unknown> | undefined }>} */ e) => { doc.applySnippet(e.detail.snippetId, undefined, e.detail.inputs); }}
          @close=${() => doc.closeModal()}>
        </studio-snippet-fill-modal>

        <studio-save-snippet-modal
          ?open=${this.modal === "save-snippet"}
          .groupId=${String(this.modalPayload.groupId || "")}
          .timeline=${this.timeline}
          .slug=${this._slug()}
          @close=${() => doc.closeModal()}>
        </studio-save-snippet-modal>

        ${this.project?.templateKind ? html`
          <studio-template-swap-modal
            ?open=${this.modal === "template-swap"}
            .slug=${this._slug()}
            .project=${this.project}
            @close=${() => doc.closeModal()}>
          </studio-template-swap-modal>
        ` : ""}

        ${isCarousel ? html`
          <studio-design-swap-modal
            ?open=${this.modal === "design-swap"}
            .slug=${this._slug()}
            .page=${this.pages[Number(this.modalPayload.idx) || 0] || null}
            .pageIdx=${Number(this.modalPayload.idx) || 0}
            @apply=${(/** @type {CustomEvent<{ idx: number, templateId: string, inputs: Record<string, unknown> | undefined }>} */ e) => doc.applyPageDesign(e.detail.idx, e.detail.templateId, e.detail.inputs)}
            @close=${() => doc.closeModal()}>
          </studio-design-swap-modal>
        ` : ""}
      </div>
    `;
  },
});
