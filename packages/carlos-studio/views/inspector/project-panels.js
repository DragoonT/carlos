/**
 * Pure render functions for the right sidebar's project-scope panels: the
 * project settings (name, size presets, dimensions, fps, duration, background,
 * cover, the carousel's recurring elements), the objective with its checklist,
 * and the scene-level filter stack. State arrives in the `ctx` bundle and
 * every action calls a document method, so nothing here takes a callback.
 *
 * Shape of `ctx` (the `PanelCtx` the sidebar builds once per render):
 *  {
 *    project, timeline, meta,   // the open project, its timeline, the timeline's meta
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { formatsForKind } from "../../lib/formats.js";
import { OBJECTIVES, getObjective } from "../../lib/objectives.js";
import { isPageAnimated, hasMotionMedia, mainPhotoLayer } from "../../timeline/animate-slide.js";

/** @import { PanelCtx } from "../../types.ts" */

/** @param {number} ms */
const formatSeconds = (ms) => `${Math.max(0, Math.round((ms || 0) / 100) / 10).toFixed(1)}s`;

/** @param {{ w: number, h: number }} format */
const aspectBox = ({ w, h }) => {
  const width = w >= h ? 34 : Math.round((34 * w) / h);
  const height = w >= h ? Math.round((34 * h) / w) : 34;
  return html`<div slot="media" class="insp-format-box" style="width:${width}px;height:${height}px;"></div>`;
};

/** @param {PanelCtx} ctx */
export const projectPanelBody = ({ project, meta, timeline }) => {
  const doc = studioDoc;
  if (!meta) return html`<div class="text-xs text-muted">No timeline loaded.</div>`;
  const kind = project?.kind || "video";
  const isVideo = kind === "video";
  return html`
    <div class="insp-row">
      <span class="insp-row-label">Name</span>
      <lc-input size="sm" fullWidth .value=${project?.name || ""}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => {
          const value = String(e.detail.value || "").trim();
          if (value && value !== project?.name) doc.renameProject(value);
        }}></lc-input>
    </div>
    <div class="insp-format-tiles">
      ${formatsForKind(project?.kind).map((f) => html`
        <lc-tile size="sm" aspect="auto" interactive label=${f.label} meta=${`${f.w}×${f.h} · ${f.hint}`}
          ?selected=${meta.width === f.w && meta.height === f.h}
          @select=${() => doc.patchMeta({ width: f.w, height: f.h })}>
          ${aspectBox(f)}
        </lc-tile>
      `)}
    </div>
    <div class="insp-row">
      <span class="insp-row-label">Size</span>
      <lc-number-input .showButtons=${false} min="16" step="1" .value=${meta.width}
        @change=${(/** @type {CustomEvent<{ value: number | null }>} */ e) => { const v = Math.max(16, Math.round(Number(e.detail.value) || 0)); if (v) doc.patchMeta({ width: v }); }}></lc-number-input>
      <span class="insp-unit">×</span>
      <lc-number-input .showButtons=${false} min="16" step="1" unit="px" .value=${meta.height}
        @change=${(/** @type {CustomEvent<{ value: number | null }>} */ e) => { const v = Math.max(16, Math.round(Number(e.detail.value) || 0)); if (v) doc.patchMeta({ height: v }); }}></lc-number-input>
    </div>
    ${isVideo ? html`
      <div class="insp-row">
        <span class="insp-row-label">FPS</span>
        <lc-number-input .showButtons=${false} min="1" max="60" step="1" .value=${meta.fps}
          @change=${(/** @type {CustomEvent<{ value: number | null }>} */ e) => { const v = Math.min(60, Math.max(1, Math.round(Number(e.detail.value) || 0))); if (v) doc.patchMeta({ fps: v }); }}></lc-number-input>
      </div>
      <div class="insp-row">
        <span class="insp-row-label">Duration</span>
        <lc-number-input .showButtons=${false} min="1" step="0.1" unit="s" .value=${Math.round(meta.duration / 100) / 10}
          @change=${(/** @type {CustomEvent<{ value: number | null }>} */ e) => { const v = Number(e.detail.value); if (Number.isFinite(v) && v >= 1) doc.patchMeta({ duration: Math.round(v * 1000) }); }}></lc-number-input>
        <lc-button ghost size="sm" icon="fold-horizontal" tooltip="Trim duration to the end of the last media clip" @click=${() => doc.fitToContent()}>Fit</lc-button>
      </div>
    ` : ""}
    <div class="insp-row">
      <span class="insp-row-label">Background</span>
      <lc-color-picker .value=${meta.background || "#0a0a0a"}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => doc.patchMeta({ background: e.detail.value })}></lc-color-picker>
    </div>
    ${isVideo ? html`
      <div class="insp-row">
        <span class="insp-row-label">Cover</span>
        <span class="text-xs ${project?.coverMs != null ? "text-default" : "text-muted"} flex-1">
          ${project?.coverMs != null ? `at ${formatSeconds(project.coverMs)}` : "not set"}
        </span>
        <lc-button ghost size="sm" icon="camera" tooltip="Use the current playhead frame as the render cover" @click=${() => doc.setCover()}>Use current frame</lc-button>
      </div>
    ` : ""}
    ${kind === "carousel" ? html`
      <div class="insp-row">
        <span class="insp-row-label">Motion</span>
        ${isPageAnimated(timeline) ? html`
          <lc-button border size="xs" @click=${() => doc.togglePlay()}>
            <lc-icon name=${doc.playing ? "pause" : "play"} size="12"></lc-icon> ${doc.playing ? "Pause" : "Play"}
          </lc-button>
          ${hasMotionMedia(timeline) ? "" : html`<lc-button border size="xs" @click=${() => doc.removeSlideMotion()}><lc-icon name="image" size="12"></lc-icon> Static</lc-button>`}
        ` : mainPhotoLayer(timeline) ? html`
          <lc-button border size="xs" @click=${() => doc.addSlideMotion()}><lc-icon name="scan-search" size="12"></lc-icon> Add motion</lc-button>
        ` : html`<span class="text-xs text-muted">Add a photo to animate the slide.</span>`}
      </div>
      <div class="insp-row" style="align-items:flex-start">
        <span class="insp-row-label">Recurring</span>
        <div class="flex flex-1 flex-col gap-2">
          <label class="flex items-center justify-between gap-2 text-xs text-default">Title reminder
            <lc-switch ?checked=${project?.elementToggles?.["title-reminder"] !== false}
              @change=${(/** @type {any} */ e) => doc.toggleElement("title-reminder", !!e.target.checked)}></lc-switch></label>
          <label class="flex items-center justify-between gap-2 text-xs text-default">Branding (@handle)
            <lc-switch ?checked=${project?.elementToggles?.["branding"] !== false}
              @change=${(/** @type {any} */ e) => doc.toggleElement("branding", !!e.target.checked)}></lc-switch></label>
        </div>
      </div>
    ` : ""}
  `;
};

/** @param {PanelCtx} ctx */
export const objectivePanelBody = ({ project }) => {
  const doc = studioDoc;
  const current = getObjective(project?.objective);
  const checklist = doc.objectiveChecklist();
  return html`
    <div class="obj-chips">
      <lc-tag size="sm" clickable ?selected=${!current} @click=${() => doc.setObjective(null)}>None</lc-tag>
      ${OBJECTIVES.map((o) => html`
        <lc-tag size="sm" clickable ?selected=${current?.id === o.id} title=${o.description} @click=${() => doc.setObjective(o.id)}>
          <lc-icon name=${o.icon} size="12"></lc-icon> ${o.label}
        </lc-tag>
      `)}
    </div>
    ${current ? html`
      <div class="obj-desc">${current.description}</div>
      <ul class="obj-tips">
        ${current.tips.map((tip) => html`<li>${tip}</li>`)}
      </ul>
      <div class="obj-checklist">
        ${checklist.map((row) => html`
          <div class="obj-check ${row.done ? "is-done" : ""}">
            <lc-icon name=${row.done ? "circle-check" : "circle"} size="14"></lc-icon>
            <span>${row.label}</span>
          </div>
        `)}
      </div>
    ` : html`<div class="text-xs text-muted">Pick what this content is optimized for.</div>`}
  `;
};

/** @param {PanelCtx} ctx */
export const sceneFiltersPanelBody = ({ timeline }) => html`
  <studio-filter-stack
    .filters=${timeline?.filters || []}
    clipType="any"
    emptyText="Apply a filter to the whole composition; stacks with per-clip filters."
    @filters-change=${(/** @type {any} */ e) => studioDoc.updateScene({ filters: e.detail.filters })}>
  </studio-filter-stack>
`;

/** @param {PanelCtx} ctx */
export const captionPanelBody = ({ caption, perSlideCaptions, slideCaptions, activePage, pageCount }) => {
  const doc = studioDoc;
  const value = perSlideCaptions ? (slideCaptions[activePage] || "") : caption;
  return html`
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <span class="text-xs text-muted">${perSlideCaptions ? `Slide ${activePage + 1} of ${pageCount}` : "Whole post"}</span>
      <div class="flex items-center gap-2">
        <lc-switch size="sm" label="Per-slide" ?checked=${perSlideCaptions}
          @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => doc.togglePerSlideCaptions(!!e.detail.checked)}></lc-switch>
        <lc-button ghost size="sm" icon="copy" tooltip="Copy the main caption and every per-slide caption as one block"
          @click=${() => doc.copyCaptions()}>Copy all</lc-button>
      </div>
    </div>
    <lc-textarea rows="3" fullWidth resize="vertical"
      placeholder=${perSlideCaptions ? `Caption for slide ${activePage + 1}…` : "One caption for the whole post…"}
      .value=${value}
      @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => doc.setActiveCaption(e.detail.value)}></lc-textarea>
    ${perSlideCaptions ? html`<div class="text-2xs text-muted mt-1">Select a slide to caption it. Empty slides fall back to the main caption.</div>` : ""}
  `;
};
