/**
 * Pure render function for the studio project header: back, the name as
 * an editable, the save state, undo and redo, Share, Export with its panel
 * (`export-panel.js`), and the overflow menu. State arrives in the `ctx` bundle; every action
 * writes a document property or calls a document method, so the only
 * callback is the one that needs the DOM.
 *
 * In template mode (`template` set) the name is the template's, the outputs
 * switch like tabs, and Share, Export and the project menu give way to the
 * sample preview switch.
 *
 * Shape of `ctx`:
 *  {
 *    project, slug, pages, template, templatePreviewOn,
 *    saveLabel, canUndo, canRedo, undoLabel, redoLabel,
 *    exporting, exportIndex, exportTotal, exportPct,
 *    exportPanel,   // the ExportPanelCtx the Export popover renders from
 *    on: { query(selector) },
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import studio from "../../controllers/studio.js";
import { renderExportPanel } from "./export-panel.js";

/** @import { DocTemplateInfo, StudioProject, ExportPanelCtx } from "../../types.ts" */

/**
 * @param {{ canUndo: boolean, canRedo: boolean, undoLabel: string, redoLabel: string }} ctx
 */
const undoButtons = ({ canUndo, canRedo, undoLabel, redoLabel }) => {
  const doc = studioDoc;
  return html`
    <lc-button ghost size="sm" iconOnly icon="undo-2" data-undo ?disabled=${!canUndo} tooltip=${canUndo ? `Undo ${undoLabel}` : "Undo"} tooltipPosition="bottom" @click=${() => doc.undo()}></lc-button>
    <lc-button ghost size="sm" iconOnly icon="redo-2" data-redo ?disabled=${!canRedo} tooltip=${canRedo ? `Redo ${redoLabel}` : "Redo"} tooltipPosition="bottom" @click=${() => doc.redo()}></lc-button>
  `;
};

/**
 * @param {{ template: DocTemplateInfo, templatePreviewOn: boolean, saveLabel: string,
 *   canUndo: boolean, canRedo: boolean, undoLabel: string, redoLabel: string }} ctx
 */
const renderTemplateHeader = (ctx) => {
  const doc = studioDoc;
  const { template, saveLabel } = ctx;
  return html`
    <header class="project-header is-template" data-template-header>
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${() => doc.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${template.name} .onSave=${(/** @type {string} */ value) => doc.renameTemplateDoc(value)}></lc-editable>
      </div>
      <lc-tag size="xs" variant="primary">${template.kindName} template</lc-tag>
      <div class="save-state" data-save-state>${saveLabel ? html`<span class="save-dot ${saveLabel.startsWith("Saved") ? "is-saved" : ""}"></span>${saveLabel}` : ""}</div>
      <div class="flex-1 min-w-0"></div>
      ${template.outputs.length > 1 ? html`
        <lc-segmented size="sm" data-template-outputs .options=${template.outputs.map((o) => ({ value: o.name, label: o.label }))} value=${template.output}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => doc.openTemplateOutput(e.detail.value)}></lc-segmented>
      ` : ""}
      <lc-switch size="sm" label="Sample" data-template-preview ?checked=${ctx.templatePreviewOn}
        @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => doc.setTemplatePreview(e.detail.checked)}></lc-switch>
      <div class="header-divider"></div>
      ${undoButtons(ctx)}
    </header>
  `;
};

/**
 * @param {{ project: StudioProject | null, slug: string, template: DocTemplateInfo | null, templatePreviewOn: boolean,
 *   saveLabel: string, canUndo: boolean, canRedo: boolean, undoLabel: string, redoLabel: string,
 *   exporting: boolean, exportIndex: number, exportTotal: number, exportPct: number,
 *   exportPanel: ExportPanelCtx,
 *   on: { query: (selector: string) => Element | null } }} ctx
 */
export const renderProjectHeader = (ctx) => {
  const { project, slug, template, saveLabel, canUndo, canRedo, undoLabel, redoLabel, exporting, exportIndex, exportTotal, exportPct, exportPanel, on } = ctx;
  if (template) return renderTemplateHeader({ ...ctx, template });
  const doc = studioDoc;
  const moreItems = [
    { label: "Rename", icon: "pencil", onClick: () => /** @type {{ startEditing?: () => void } | null} */ (on.query("lc-editable"))?.startEditing?.() },
    { label: "Duplicate", icon: "copy", onClick: () => doc.duplicateProject() },
    ...(studio.social() ? [{ label: "Create trial variants…", icon: "flask-conical", onClick: () => doc.openModal("trial") }] : []),
    { label: "Project settings", icon: "settings-2", onClick: () => doc.openProjectSettings() },
    { divider: true },
    { label: "Delete project", icon: "trash-2", danger: true, onClick: () => doc.deleteProject() },
  ];
  const state = exporting
    ? html`<div class="save-state" data-save-state role="status" aria-live="polite"><lc-icon name="loader-circle" size="13" class="animate-spin"></lc-icon> Rendering slide ${exportIndex}/${exportTotal}${exportPct ? ` · ${exportPct}%` : ""}</div>`
    : html`<div class="save-state" data-save-state>${saveLabel ? html`<span class="save-dot ${saveLabel.startsWith("Saved") ? "is-saved" : ""}"></span>${saveLabel}` : ""}</div>`;
  return html`
    <header class="project-header">
      <lc-button ghost size="sm" iconOnly icon="arrow-left" tooltip="Back" tooltipPosition="bottom" @click=${() => doc.leaveEditor()}></lc-button>
      <div class="project-name">
        <lc-editable size="md" .value=${project?.name || slug} .onSave=${(/** @type {string} */ value) => doc.commitRename(value)}></lc-editable>
      </div>
      ${state}
      <div class="flex-1 min-w-0"></div>
      ${undoButtons({ canUndo, canRedo, undoLabel, redoLabel })}
      <div class="header-divider"></div>
      <lc-button border size="sm" icon="share-2" @click=${() => doc.share()}>Share</lc-button>
      <div class="overflow-wrap">
        <lc-button primary size="sm" icon="chevron-down" data-export @click=${(/** @type {MouseEvent} */ e) => /** @type {any} */ (on.query("#pv-export-panel"))?.toggle(e.currentTarget)}>Export</lc-button>
        ${renderExportPanel(exportPanel)}
      </div>
      <div class="overflow-wrap">
        <lc-button ghost size="sm" iconOnly icon="ellipsis-vertical" tooltip="More" tooltipPosition="bottom"
          @click=${(/** @type {MouseEvent} */ e) => /** @type {any} */ (on.query("#pv-overflow-menu"))?.toggle(e.currentTarget)}></lc-button>
        <lc-dropdown id="pv-overflow-menu" position="bottom-right" .items=${moreItems}></lc-dropdown>
      </div>
    </header>
  `;
};
