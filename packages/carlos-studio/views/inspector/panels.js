/**
 * The inspector's panel registry and the pure render functions over it:
 * which panels exist, which scope each belongs to and when it applies; the
 * panels of a scope as collapsible chrome with their bodies; the element
 * region above them (a group, a multi-selection, or one clip's strip); and
 * the top bar's context hint and panels menu. Panel state is read from and
 * written to the document, so nothing here takes a callback.
 *
 * Shape of `ctx` (the `PanelCtx` the inspector builds once per render):
 *  {
 *    clip, selectedClip, selectedClips, timeline, meta, project, slug, hasSelection,
 *    captionsBusy, detachingAudio,
 *    caption, perSlideCaptions, slideCaptions, activePage, pageCount,
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { inspectorPanel } from "./inspector-panel.js";
import { CLIP_TYPES } from "../../clips/index.js";
import { coerceFieldValue, formFieldsFor, sharedFields, sharedValues } from "../../lib/props-form.js";
import { LAYOUT_CAPABLE } from "../props-editor/layout.js";
import { elementPanelBody, groupPanelBody } from "./element-panels.js";
import { captionPanelBody, objectivePanelBody, projectPanelBody, sceneFiltersPanelBody } from "./project-panels.js";
import { dataPanelBody, instancePanelBody, pagePanelBody, repeatPanelBody, templatePanelBody } from "./template-panels.js";

/** @import { PanelCtx, PanelDef } from "../../types.ts" */

/** @type {PanelDef[]} */
export const PANELS = [
  {
    id: "data",
    scope: "element",
    icon: "braces",
    title: "Data",
    applies: (ctx) => !!ctx.template && !!ctx.clip,
    badge: (ctx) => Object.keys(/** @type {Record<string, unknown>} */ (ctx.clip?.bind ?? {})).length + (ctx.clip?.showIf ? 1 : 0),
  },
  {
    id: "properties",
    scope: "element",
    icon: "settings-2",
    title: "Properties",
    applies: (ctx) => !!ctx.clip,
  },
  {
    id: "captions",
    scope: "element",
    icon: "captions",
    title: "Captions",
    applies: (ctx) => ctx.clip?.type === "captions",
    badge: (/** @type {any} */ ctx) => ctx.clip?.pages?.length || 0,
  },
  {
    id: "layout",
    scope: "element",
    icon: "layout",
    title: "Layout",
    applies: (ctx) => !!ctx.clip && LAYOUT_CAPABLE.has(ctx.clip.type),
  },
  {
    id: "motion",
    scope: "element",
    icon: "sparkles",
    title: "Motion",
    applies: (ctx) => ctx.clip && ctx.clip.type !== "audio",
    badge: (/** @type {any} */ ctx) => (ctx.clip?.animations?.length || 0) + (ctx.clip?.type === "color-bg" ? 0 : ctx.clip?.keyframes?.length || 0),
  },
  {
    id: "repeat",
    scope: "group",
    icon: "repeat",
    title: "Repeat",
    applies: (ctx) => !!ctx.template,
  },
  {
    id: "style",
    scope: "element",
    icon: "palette",
    title: "Style",
    applies: (ctx) => ctx.clip && ctx.clip.type !== "audio" && ctx.clip.type !== "color-bg",
    badge: (/** @type {any} */ ctx) =>
      (ctx.clip?.filters?.length || 0) + (ctx.clip?.effects?.length || 0) + (ctx.clip?.mask ? 1 : 0) + (ctx.clip?.blend && ctx.clip.blend !== "normal" ? 1 : 0),
  },
  { id: "template", scope: "project", icon: "layout-template", title: "Template", applies: (ctx) => !!ctx.template },
  {
    id: "page",
    scope: "project",
    icon: "file",
    title: "Page",
    applies: (ctx) => !!ctx.template && ctx.project?.kind === "carousel",
  },
  {
    id: "instance",
    scope: "project",
    icon: "layout-template",
    title: "Template",
    applies: (ctx) => !ctx.template && !!ctx.project?.templateId && !!ctx.project?.templateKind,
  },
  { id: "project", scope: "project", icon: "clapperboard", title: "Project" },
  { id: "objective", scope: "project", icon: "target", title: "Objective", applies: (ctx) => !ctx.template },
  {
    id: "scene-filters",
    scope: "project",
    icon: "palette",
    title: "Scene filters",
    badge: (ctx) => ctx.timeline?.filters?.length || 0,
  },
  {
    id: "caption",
    scope: "project",
    icon: "captions",
    title: "Caption",
    applies: (ctx) => ctx.project?.kind === "carousel" && !ctx.template,
  },
];

/** @param {string} id @param {PanelCtx} ctx */
export const panelBody = (id, ctx) => {
  if (id === "template") return templatePanelBody(ctx);
  if (id === "instance") return instancePanelBody(ctx);
  if (id === "page") return pagePanelBody(ctx);
  if (id === "data") return dataPanelBody(ctx);
  if (id === "repeat") return ctx.selectedClip ? repeatPanelBody(ctx.selectedClip, ctx) : "";
  if (id === "project") return projectPanelBody(ctx);
  if (id === "objective") return objectivePanelBody(ctx);
  if (id === "scene-filters") return sceneFiltersPanelBody(ctx);
  if (id === "caption") return captionPanelBody(ctx);
  return elementPanelBody(id, ctx);
};

/** @param {"element" | "group" | "project"} scope @param {PanelCtx} ctx */
export const renderScopePanels = (scope, ctx) => {
  const doc = studioDoc;
  return PANELS.filter((p) => p.scope === scope && !doc.isPanelClosed(p.id) && (!p.applies || p.applies(ctx))).map((p) => {
    const collapsed = doc.isPanelCollapsed(p);
    return inspectorPanel({
      id: p.id,
      icon: p.icon,
      title: p.title,
      badge: p.badge ? p.badge(ctx) : null,
      collapsed,
      onToggle: () => doc.togglePanel(p),
      onClose: () => doc.togglePanelClosed(p.id),
      body: collapsed ? "" : panelBody(p.id, ctx),
    });
  });
};

/** @param {PanelCtx} ctx */
export const panelMenuItems = (ctx) => {
  const doc = studioDoc;
  const panelEntry = (/** @type {PanelDef} */ p) => ({
    label: p.title,
    icon: p.icon,
    checked: !doc.isPanelClosed(p.id),
    keepOpen: true,
    onClick: () => doc.togglePanelClosed(p.id),
  });
  const items = [];
  if (ctx.selectedClips.length > 1)
    items.push({ header: "Selection" }, { label: `${ctx.selectedClips.length} clips selected`, icon: "layers", checked: true, disabled: true });
  else if (ctx.selectedClip?.type === "group")
    items.push(
      { header: "Selection" },
      { label: "Group", icon: "folder", checked: true, disabled: true },
      ...PANELS.filter((p) => p.scope === "group" && (!p.applies || p.applies(ctx))).map(panelEntry),
    );
  else if (ctx.clip)
    items.push({ header: "Selection" }, ...PANELS.filter((p) => p.scope === "element" && (!p.applies || p.applies(ctx))).map(panelEntry));
  items.push({ header: "Project" }, ...PANELS.filter((p) => p.scope === "project" && (!p.applies || p.applies(ctx))).map(panelEntry));
  return items;
};

/** @param {PanelCtx} ctx */
export const contextHint = (ctx) => {
  if (ctx.selectedClips.length > 1) return `${ctx.selectedClips.length} selected`;
  const sel = /** @type {{ type: string, name?: string | null } | null} */ (ctx.selectedClip);
  if (sel?.type === "group") return sel.name || "Group";
  if (ctx.clip) return /** @type {any} */ (CLIP_TYPES)[ctx.clip.type]?.label || ctx.clip.type;
  return ctx.project?.name || "";
};

/** @param {PanelCtx} ctx */
const multiSelectionBody = (ctx) => {
  const doc = studioDoc;
  const clips = ctx.selectedClips.filter((c) => c.type !== "group");
  const shared = sharedFields(clips, (clip) => /** @type {any} */ (CLIP_TYPES)[clip.type]?.fields || []);
  if (!shared.length) return html`<div class="text-xs text-muted">These clips share no editable property. Select one clip to edit it.</div>`;
  const fields = formFieldsFor(shared, null).filter((f) => !f.cmsType || f.cmsType === "clip-color");
  const ids = clips.map((c) => c.id);
  return html`
    <div class="insp-multi">
      <lc-form layout="stacked" .fields=${fields} .data=${sharedValues(clips, shared)}
        @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) =>
          doc.updateClips(ids, { [e.detail.name]: coerceFieldValue(fields.find((f) => f.name === e.detail.name), e.detail.value) })}>
      </lc-form>
    </div>
  `;
};

/** @param {PanelCtx} ctx */
export const renderElementRegion = (ctx) => {
  const doc = studioDoc;
  const sel = ctx.selectedClip;
  if (sel?.type === "group")
    return html`${inspectorPanel({
      id: "_group",
      icon: "folder",
      title: "Group",
      collapsed: false,
      onToggle: () => {},
      onClose: null,
      actions: html`
        <button class="icon-button" title="Ungroup (Cmd+Shift+G)" @click=${() => doc.ungroup(sel.id)}>
          <lc-icon name="ungroup" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete group + children" @click=${() => doc.deleteGroupCascade(sel.id)}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,
      body: groupPanelBody(sel, ctx),
    })}${renderScopePanels("group", ctx)}`;
  if (ctx.selectedClips.length > 1)
    return inspectorPanel({
      id: "_multi",
      icon: "layers",
      title: `${ctx.selectedClips.length} clips selected`,
      collapsed: false,
      onToggle: () => {},
      onClose: null,
      actions: html`
        <button class="icon-button" title="Group selected (Cmd+G)" @click=${() => doc.groupSelection()}>
          <lc-icon name="folder-plus" size="12"></lc-icon>
        </button>
        <button class="icon-button danger" title="Delete all selected" @click=${() => doc.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      `,
      body: multiSelectionBody(ctx),
    });
  const clip = ctx.clip;
  if (!clip) return "";
  const def = /** @type {any} */ (CLIP_TYPES)[clip.type];
  const hasSource = (clip.type === "video" || clip.type === "audio") && !!clip.src;
  return html`
    <div class="insp-selection-strip">
      <lc-icon name=${def?.icon || "circle"} size="13" class="text-primary"></lc-icon>
      <span class="insp-selection-type">${def?.label || clip.type}</span>
      <div class="insp-selection-actions">
        ${hasSource ? html`
          <button class="icon-button" title="Generate captions from the transcript" ?disabled=${ctx.captionsBusy}
            @click=${() => doc.generateCaptions(clip)}>
            <lc-icon name=${ctx.captionsBusy ? "loader" : "captions"} size="12"></lc-icon>
          </button>
        ` : ""}
        ${clip.type === "video" && clip.src ? html`
          <button class="icon-button" title="Detach audio (extract to library + aligned track)" ?disabled=${ctx.detachingAudio}
            @click=${() => doc.detachAudio(clip)}>
            <lc-icon name=${ctx.detachingAudio ? "loader" : "audio-lines"} size="12"></lc-icon>
          </button>
        ` : ""}
        ${clip.parentId ? html`
          <button class="icon-button" title="Remove from group" @click=${() => doc.removeFromGroup(clip.id)}>
            <lc-icon name="folder-minus" size="12"></lc-icon>
          </button>
        ` : ""}
        <button class="icon-button danger" title="Delete clip" @click=${() => doc.deleteSelection()}>
          <lc-icon name="trash-2" size="12"></lc-icon>
        </button>
      </div>
    </div>
    ${renderScopePanels("element", ctx)}
  `;
};
