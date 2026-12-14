/**
 * The header's Export panel, a popover under the Export button: the render
 * settings and the render underway for a video, the one-click exports for
 * every kind, and the history of finished renders. The settings are document
 * properties, so a change writes straight to the document and comes back
 * through the view's binding.
 *
 * Shape of `ctx`:
 *  {
 *    project, meta, slug, pages, exportScaleId,
 *    renderProgress, renders, renderThumbs,
 *    renderScaleId, renderFps, renderSpeed, renderNoAudio,
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { exportFpsOptions, exportScaleOptions } from "../../lib/formats.js";
import { isRenderActive, renderProgressPct, renderStatusLabel } from "../../lib/render-progress.js";
import { projectRenderUri } from "../../timeline/ops.js";

/** @import { ExportPanelCtx } from "../../types.ts" */

const SPEED_PRESETS = [
  { value: "normal", label: "Normal · 2×" },
  { value: "fast", label: "Fast · 1×" },
  { value: "quality", label: "Quality · 4×" },
  { value: "max", label: "Maximum · 8×" },
];

/** @param {string} title @param {any} body */
const section = (title, body) => html`
  <div class="export-section">
    <div class="export-title">${title}</div>
    ${body}
  </div>
`;

/** @param {string} icon @param {string} label @param {() => unknown} onClick */
const action = (icon, label, onClick) => html`
  <button class="export-action" @click=${onClick}>
    <lc-icon name=${icon} size="13"></lc-icon>
    <span>${label}</span>
  </button>
`;

/** @param {Array<{ id: string, label: string }>} list */
const asOptions = (list) => list.map((o) => ({ value: o.id, label: o.label }));

/** @param {ExportPanelCtx} ctx */
const renderSettings = ({ meta, renderProgress, renderScaleId, renderFps, renderSpeed, renderNoAudio }) => {
  const doc = studioDoc;
  const pct = renderProgressPct(renderProgress);
  return html`
    <div class="export-grid">
      <label>Size</label>
      <lc-select .options=${asOptions(exportScaleOptions(meta || undefined))} .value=${renderScaleId}
        @change=${(/** @type {CustomEvent<{ value: unknown }>} */ e) => { doc.renderScaleId = String(e.detail.value); }}></lc-select>
      <label>Frame rate</label>
      <lc-select .options=${asOptions(exportFpsOptions(meta || undefined))} .value=${renderFps}
        @change=${(/** @type {CustomEvent<{ value: unknown }>} */ e) => { doc.renderFps = String(e.detail.value); }}></lc-select>
      <label>Speed</label>
      <lc-select .options=${SPEED_PRESETS} .value=${renderSpeed}
        @change=${(/** @type {CustomEvent<{ value: unknown }>} */ e) => { doc.renderSpeed = String(e.detail.value); }}></lc-select>
      <label>Audio</label>
      <lc-switch size="sm" label="Strip audio" ?checked=${renderNoAudio}
        @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => { doc.renderNoAudio = !!e.detail.checked; }}></lc-switch>
    </div>
    ${isRenderActive(renderProgress)
      ? html`<lc-button danger size="sm" class="w-full mt-2" icon="x" @click=${() => doc.cancelRender()}>Cancel</lc-button>`
      : html`<lc-button primary size="sm" class="w-full mt-2" icon="clapperboard" data-render @click=${() => doc.requestRender()}>Render video</lc-button>`}
    <div class="export-status">${renderStatusLabel(renderProgress)}</div>
    ${pct != null ? html`<lc-progress-bar size="sm" value=${pct} max="100"></lc-progress-bar>` : ""}
  `;
};

/** @param {ExportPanelCtx} ctx */
const quickActions = ({ project, pages, exportScaleId }) => {
  const doc = studioDoc;
  const kind = project?.kind || "video";
  if (kind === "carousel")
    return html`
      <div class="export-grid">
        <label>Resolution</label>
        <lc-select .options=${asOptions(exportScaleOptions(/** @type {any} */ (pages[0])?.meta))} .value=${exportScaleId}
          @change=${(/** @type {CustomEvent<{ value: unknown }>} */ e) => { doc.exportScaleId = String(e.detail.value); }}></lc-select>
      </div>
      ${action("download", "Download slides", () => doc.downloadEachCarousel())}
      ${action("file-archive", "Download .zip", () => doc.downloadCarousel())}
    `;
  if (kind === "image") return action("image-down", "Export image…", () => doc.openModal("image-export"));
  return html`
    ${action("image-down", "Export frame (PNG)", () => doc.exportPng())}
    ${action("file-output", "Export .otio", () => doc.exportOtio())}
    ${action("monitor-dot", "Record screen…", () => doc.openModal("recorder"))}
  `;
};

/** @param {ExportPanelCtx} ctx */
const historyList = ({ slug, renders, renderThumbs }) => {
  const doc = studioDoc;
  if (renders.length === 0) return html`<div class="text-muted">No renders yet.</div>`;
  return html`
    <div class="flex flex-col gap-1.5">
      ${renders.map((r) => html`
        <div class="render-row">
          <div class="render-thumb ${r.kind === "png" ? "is-png" : "is-mp4"}"
            style=${renderThumbs[r.id] ? `background-image:url(${renderThumbs[r.id]});background-size:cover;background-position:center;` : ""}>
            ${renderThumbs[r.id] ? "" : html`<lc-icon name=${r.kind === "png" ? "image" : "film"} size="16"></lc-icon>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold">${r.kind === "png" ? "PNG" : "MP4"} · ${r.width}×${r.height}</div>
            <div class="text-muted font-mono text-2xs truncate">${r.id}</div>
          </div>
          <div class="flex-none text-right">
            <div class="text-2xs text-muted">${Math.round((r.size || 0) / 1024)} KB</div>
            <div class="flex gap-0.5 mt-0.5">
              <button class="row-action" title="Create post from this render" @click=${() => doc.createPostFromRender(r)}>
                <lc-icon name="send" size="11"></lc-icon>
              </button>
              <button class="row-action" title="Download" @click=${() => doc.downloadRender(r)}>
                <lc-icon name="download" size="11"></lc-icon>
              </button>
              ${r.hasCover ? html`
                <button class="row-action" title="Download cover.jpg (upload as the IG cover)"
                  @click=${() => doc.downloadUri(projectRenderUri(slug, r.id, "cover.jpg"), `${slug}-${r.id}-cover.jpg`)}>
                  <lc-icon name="camera" size="11"></lc-icon>
                </button>
              ` : ""}
              <button class="row-action" title="Delete render" @click=${() => doc.deleteRender(r.id)}>
                <lc-icon name="trash-2" size="11"></lc-icon>
              </button>
            </div>
          </div>
        </div>
      `)}
    </div>
  `;
};

/** @param {ExportPanelCtx} ctx */
export const renderExportPanel = (ctx) => {
  const kind = ctx.project?.kind || "video";
  return html`
    <lc-popover id="pv-export-panel" class="export-panel" position="bottom-right" .arrow=${false}
      style="--lc-popover-min-width: 320px; --lc-popover-max-width: 360px; --lc-popover-padding: 0;">
      <div class="export-body" data-export-panel>
        ${kind === "video" ? section("Render", renderSettings(ctx)) : ""}
        ${section(kind === "video" ? "More" : "Export", quickActions(ctx))}
        ${section(ctx.renders.length ? `History · ${ctx.renders.length}` : "History", historyList(ctx))}
      </div>
    </lc-popover>
  `;
};
