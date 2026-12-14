/**
 * The project rows and folder tree the insert browser's Projects mode draws.
 *
 * Shape of `ctx`:
 *  {
 *    tree, expanded, projectCount, collapsed,
 *    projects,
 *    on: { toggleCollapsed(collapsed), showNewProjectMenu(e), toggle(uri), showProjectMenu(e, uri) },
 *  }
 */
import { html } from "@lightstart/light/html";
import { loaded } from "@lightstart/components/feedback/async.js";
import { MEDIA_ROOT } from "../../lib/paths.js";
import { iconForKind, kindForExt } from "../../host/assets.js";
import { projectUri } from "../../timeline/ops.js";
import { open } from "../../uri.js";

/** @import { SidebarProjectsCtx } from "../../types.ts" */
/** @import { Renderable } from "@lightstart/light/html" */

const FILE_ICON = /** @type {Record<string, string>} */ ({ "project.json": "clapperboard" });
const EXT_ICON = /** @type {Record<string, string>} */ ({ json: "braces", md: "file-text" });

/** @param {string} name */
const fileIconFor = (name) => {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  return FILE_ICON[name] || EXT_ICON[ext] || iconForKind(kindForExt(ext));
};

export const PROJECTS_ROOT = MEDIA_ROOT;

/** @param {string} uri */
export const slugFromUri = (uri) => uri.replace(PROJECTS_ROOT, "").replace(/\/+$/, "");

/** @param {string} folderUri */
export const openProject = (folderUri) => open(projectUri(slugFromUri(folderUri)));

/** @param {string} uri */
const openFile = (uri) => {
  if (uri.endsWith("/project.json")) return openProject(uri.replace(/project\.json$/, ""));
};

/** @param {string} uri */
const nameOf = (uri) => uri.replace(/\/+$/, "").split("/").pop() || "";

/** @param {string} uri @param {SidebarProjectsCtx} ctx @returns {Renderable} */
const renderNode = (uri, ctx) => {
  const node = ctx.tree[uri];
  if (!node) return "";
  const name = nameOf(uri);
  const isExpanded = !!ctx.expanded[uri];
  if (node.type === "file")
    return html`
      <lc-tree-item label=${name} icon=${fileIconFor(name)}
        @click=${(/** @type {Event} */ e) => { e.stopPropagation(); openFile(uri); }}>
      </lc-tree-item>
    `;
  const project = node.project;
  const label = project ? (project.name || name) : name;
  const icon = project ? (project.kind === "image" ? "image" : "clapperboard") : (isExpanded ? "folder-open" : "folder");
  return html`
    <lc-tree-item label=${label} icon=${icon} ?expanded=${isExpanded}
      @click=${(/** @type {Event} */ e) => { e.stopPropagation(); ctx.on.toggle(uri); }}>
      ${project ? html`
        <button slot="actions" class="lp-mini-btn" title="Open project"
          @click=${(/** @type {Event} */ e) => { e.stopPropagation(); openProject(uri); }}>
          <lc-icon name="arrow-up-right" size="11"></lc-icon>
        </button>
      ` : ""}
      ${isExpanded ? (node.children || []).map((c) => renderNode(c, ctx)) : ""}
    </lc-tree-item>
  `;
};

/** @param {string} uri @param {SidebarProjectsCtx} ctx */
const renderProjectRow = (uri, ctx) => {
  const node = ctx.tree[uri];
  const project = node?.project;
  if (!project) return "";
  const icon = project.kind === "image" ? "image" : project.kind === "carousel" ? "layers" : "clapperboard";
  return html`
    <div class="cs-project-row">
      <button class="cs-project-main" @click=${() => openProject(uri)}>
        <lc-icon name=${icon} size="13" class="cs-project-icon"></lc-icon>
        <span class="cs-project-label">${project.name || slugFromUri(uri)}</span>
      </button>
      <button class="cs-project-kebab" title="Project actions" @click=${(/** @type {MouseEvent} */ e) => ctx.on.showProjectMenu(e, uri)}>
        <lc-icon name="ellipsis-vertical" size="12"></lc-icon>
      </button>
    </div>
    ${ctx.expanded[uri] ? html`
      <div class="cs-project-files">
        <lc-tree>${(node.children || []).map((c) => renderNode(c, ctx))}</lc-tree>
      </div>
    ` : ""}
  `;
};

/** @param {SidebarProjectsCtx} ctx */
const renderProjectsTree = (ctx) => {
  const root = ctx.tree[PROJECTS_ROOT];
  const visible = (root?.children || []).filter((u) => !u.replace(PROJECTS_ROOT, "").split("/")[0].startsWith("_"));
  if (!visible.length) return html`
    <div class="px-3 py-5 text-center">
      <lc-icon name="clapperboard" size="32" class="text-primary opacity-35"></lc-icon>
      <div class="mt-2 text-xs font-semibold">No projects yet</div>
    </div>
  `;
  const projects = visible.filter((u) => ctx.tree[u]?.project);
  const other = visible.filter((u) => !ctx.tree[u]?.project);
  return html`
    <div class="px-1 py-1">
      ${projects.map((u) => renderProjectRow(u, ctx))}
      ${other.length ? html`<lc-tree>${other.map((u) => renderNode(u, ctx))}</lc-tree>` : ""}
    </div>
  `;
};

/** @param {SidebarProjectsCtx} ctx */
export const renderProjectsSection = (ctx) => html`
  <lc-sidebar-section label="Media" .count=${ctx.projectCount} ?collapsed=${ctx.collapsed}
    @toggle=${(/** @type {CustomEvent<{ collapsed: boolean }>} */ e) => ctx.on.toggleCollapsed(e.detail.collapsed)}>
    <lc-button slot="actions" size="xs" ghost @click=${(/** @type {MouseEvent} */ e) => ctx.on.showNewProjectMenu(e)}>
      <lc-icon name="plus" size="11"></lc-icon> New
    </lc-button>
    ${loaded(ctx.projects, () => renderProjectsTree(ctx), { loading: () => html`<div class="p-3 text-xs text-muted">Loading…</div>` })}
  </lc-sidebar-section>
`;
