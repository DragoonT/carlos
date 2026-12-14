/** @import { MediaItem, InsertItem, Layer, StudioProject, ProjectTreeNode, VariableSpec } from "../types.ts" */
/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { Resource } from "@lightstart/light/controller" */
import { onRevision, projectsRevision, renderFinished, rendersRevision } from "../signals.js";
import { libraryAssets, libraryThumbnailInvalidated } from "../host/signals.js";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { resource } from "@lightstart/light/controller/resource";
import { loaded } from "@lightstart/components/feedback/async.js";
import { filterAssets, iconForKind, loadThumbs, setAssetDrag } from "../host/assets.js";
import { getFs } from "../controllers/doc/shared.js";
import { projectTree } from "../timeline/ops.js";
import { allSnippets, getSnippet } from "../snippets/registry.js";
import { deleteUserSnippet } from "../snippets/user-snippets.js";
import { initialValues } from "../lib/variable-form.js";
import { effectThumb, filterThumb, presetThumb } from "../lib/thumbnails.js";
import { EFFECT_LIST } from "../render/gl.js";
import { allFilters } from "../filters/registry.js";
import { presetsFor } from "../animations/registry.js";
import { INSERT_TABS, catalogFor, categoriesFor, defaultCategory, filterCategory, searchItems } from "../lib/insert-catalog.js";
import { classifyInput, isImportInput } from "../lib/quick-input.js";
import { withLazyThumbs } from "./with-lazy-thumbs.js";
import { openProject, renderProjectsSection } from "./sidebar/projects.js";
import studioDoc from "../controllers/studio-doc.js";
import studio from "../controllers/studio.js";
import { mediaItems, removeFromLibrary } from "../library.js";
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";
import { openContextMenu } from "./context-menu.js";
import T from "@lightstart/light/types";

const CHIP_SOURCE = /** @type {Record<string, string>} */ ({ renders: "render", needs: "project" });

/** @param {string} chip */
const chipFilter = (chip) => (CHIP_SOURCE[chip] ? { source: CHIP_SOURCE[chip] } : { kind: chip });

/** @param {import("../types.ts").StudioFs | null} fs */
const loadMedia = async (fs) => {
  if (!fs) return { items: /** @type {MediaItem[]} */ ([]), thumbs: /** @type {Record<string, string>} */ ({}) };
  const items = /** @type {MediaItem[]} */ (await mediaItems());
  return { items, thumbs: await loadThumbs(items) };
};

/** @param {MediaItem} item */
const assetItem = (item) => /** @type {InsertItem} */ ({
  id: `asset:${item.uri}`,
  kind: "asset",
  label: item.name || item.title || "Asset",
  icon: iconForKind(item.kind),
  category: item.kind || "other",
  meta: item.source === "render" ? "Render" : item.kind || "",
  asset: { uri: /** @type {string} */ (item.uri), kind: String(item.kind || ""), ext: String(item.ext || "") },
});

export default defineComponent({
  tag: "studio-insert-browser",
  style: true,
  mixins: [withLazyThumbs({ selector: "[data-insert]", key: "insert", load: "_ensureThumb" })],
  props: {
    mode: T.string({ defaultValue: "insert", sync: "local" }),
    insertTab: T.string({ defaultValue: "media", sync: "studioDoc" }),
    insertCategory: T.string({ defaultValue: "all", sync: "studioDoc" }),
    recentInserts: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [], sync: "studioDoc" })),
    project: /** @type {Prop<StudioProject | null>} */ (T.object({ defaultValue: null, sync: "studioDoc", key: "activeProject" })),
    selectedClip: /** @type {Prop<Layer | null>} */ (T.object({ defaultValue: null, sync: "studioDoc" })),
    query: "",
    importing: false,
    library: /** @type {Prop<MediaItem[]>} */ (T.array({ defaultValue: [] })),
    thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    itemThumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    tree: /** @type {Prop<Record<string, ProjectTreeNode>>} */ (T.object({ defaultValue: {} })),
    expanded: /** @type {Prop<Record<string, boolean>>} */ (T.object({ defaultValue: {} })),
    projectCount: 0,
    _media: /** @type {Prop<Resource<{ items: MediaItem[], thumbs: Record<string, string> }>>} */ (T.object({ reactive: false, defaultValue: null })),
    _projects: /** @type {Prop<Resource<{ tree: Record<string, ProjectTreeNode>, projectCount: number }>>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  async connected() {
    this._media = resource(() => loadMedia(getFs()), {
      name: "studio:insert-media",
      invalidateOn: libraryThumbnailInvalidated,
    });
    this._projects = resource(() => { const fs = getFs(); return fs ? projectTree({ fs }) : { tree: {}, projectCount: 0 }; }, { name: "studio:insert-projects" });
    this.$own([
      this._media.subscribe((v) => { this.library = v?.items ?? []; this.thumbs = v?.thumbs ?? {}; }),
      libraryAssets.subscribe(() => this._media.invalidate()),
      onRevision(projectsRevision, () => { this._media.invalidate(); this._projects.invalidate(); }),
      onRevision(rendersRevision, () => this._media.invalidate()),
      renderFinished.on(() => this._media.invalidate()),
      this._projects.subscribe((v) => { this.tree = v?.tree ?? {}; this.projectCount = v?.projectCount ?? 0; }),
      this._media.dispose,
      this._projects.dispose,
    ]);
    await Promise.all([this._media.ensure(), this._projects.ensure()]);
  },

  _kind() { return this.project?.kind || "video"; },

  _category() { return defaultCategory(this.insertTab, this.insertCategory, this._kind()); },

  /** @returns {InsertItem[]} */
  _assetItems() {
    const category = this._category();
    const kind = this.insertTab === "audio" ? "audio" : category;
    return filterAssets(this.library, chipFilter(kind))
      .filter((item) => !item.disabled && item.uri && (this.insertTab !== "media" || item.kind !== "audio"))
      .map(assetItem);
  },

  /** @returns {InsertItem[]} */
  _selectionItems() {
    const category = this._category();
    if (category === "filters")
      return allFilters().map((f) => /** @type {InsertItem} */ ({ id: `filter:${f.id}`, kind: "filter", refId: f.id, label: f.name, icon: f.icon || "palette", category }));
    if (category === "effects")
      return EFFECT_LIST.map((e) => /** @type {InsertItem} */ ({ id: `effect:${e.id}`, kind: "effect", refId: e.id, label: e.label, icon: e.icon || "wand-2", category }));
    if (category === "animations")
      return presetsFor(this.selectedClip?.type || "text").map((p) => /** @type {InsertItem} */ ({ id: `preset:${p.id}`, kind: "preset", refId: p.id, label: p.label, icon: p.icon || "sparkles", category }));
    return [];
  },

  /** @returns {InsertItem[]} */
  _items() {
    const tab = this.insertTab;
    const category = this._category();
    const base = catalogFor(tab, { kind: this._kind(), snippets: allSnippets() });
    if (tab === "media" || tab === "audio") return searchItems([...filterCategory(base, category === "all" ? "all" : "capture"), ...this._assetItems()], this.query);
    if (tab === "effects") return searchItems([...filterCategory(base, category), ...this._selectionItems()], this.query);
    return searchItems(filterCategory(base, category), this.query);
  },

  /** @param {string} id */
  async _ensureThumb(id) {
    if (!id || this.itemThumbs[id] !== undefined) return;
    const [kind, ref] = [id.slice(0, id.indexOf(":")), id.slice(id.indexOf(":") + 1)];
    let url = "";
    try {
      if (kind === "snippet") {
        const snip = getSnippet(ref);
        if (snip && snip.build) url = await studio.snippetPreview(snip, initialValues(/** @type {VariableSpec[]} */ (snip.inputs) || []));
      } else if (kind === "filter") url = await filterThumb(ref);
      else if (kind === "effect") url = await effectThumb(ref);
      else if (kind === "preset") url = await presetThumb(ref);
      else return;
    } catch {
      url = "";
    }
    this.itemThumbs = { ...this.itemThumbs, [id]: url };
  },

  /** @param {KeyboardEvent} e */
  async _onSearchKey(e) {
    if (e.key !== "Enter" || !isImportInput(this.query) || this.importing) return;
    const cls = classifyInput(this.query);
    if (cls.kind !== "url" && cls.kind !== "social-url") return;
    this.importing = true;
    try {
      const added = await studio.importFromUrl(cls.url, { audioOnly: this.insertTab === "audio" });
      dialogs.notify({ title: "Added to the library", body: added.name, kind: "success" });
      this.query = "";
    } catch (err) {
      dialogs.notify({ title: "Import failed", body: err instanceof Error ? err.message : String(err), kind: "error" });
    }
    this.importing = false;
  },

  /** @param {DragEvent} e @param {InsertItem} item */
  _onDragStart(e, item) {
    if (item.kind !== "asset" || !item.asset || !e.dataTransfer) return;
    setAssetDrag(e.dataTransfer, item.asset);
  },

  /** @param {MouseEvent} e @param {InsertItem} item */
  _onContextMenu(e, item) {
    /** @type {import("@lightstart/components/types.ts").ContextMenuItem[]} */
    const items = [{ label: "Insert", icon: "plus", action: () => studioDoc.insertItem(item) }];
    if (item.kind === "asset" && item.asset) items.push({ label: "Remove from library", icon: "trash-2", action: () => { void removeFromLibrary(/** @type {{ uri: string }} */ (item.asset).uri); } });
    if (item.kind === "snippet" && item.userDefined && item.snippetId) {
      const snippetId = item.snippetId;
      items.push({ label: "Delete snippet", icon: "trash-2", action: () => deleteUserSnippet(snippetId) });
    }
    e.preventDefault();
    openContextMenu(null, { items, point: { x: e.clientX, y: e.clientY } });
  },

  /** @param {InsertItem} item */
  _renderTile(item) {
    const thumb = item.kind === "asset" && item.asset ? this.thumbs[String(item.asset.uri)] : this.itemThumbs[item.id];
    return html`
      <lc-tile size="sm" aspect="16/9" interactive data-insert=${item.id} title=${item.description || item.label}
        src=${thumb || ""} icon=${thumb ? "" : item.icon} label=${item.label} meta=${item.meta || ""} badge=${item.configurable ? "Options" : ""}
        draggable=${item.kind === "asset" ? "true" : "false"}
        @dragstart=${(/** @type {DragEvent} */ e) => this._onDragStart(e, item)}
        @select=${() => studioDoc.insertItem(item)}
        @contextmenu=${(/** @type {MouseEvent} */ e) => this._onContextMenu(e, item)}></lc-tile>
    `;
  },

  _renderInsert() {
    const doc = studioDoc;
    const kind = this._kind();
    const category = this._category();
    const items = isImportInput(this.query) ? [] : this._items();
    const recent = this.recentInserts.map((id) => items.find((item) => item.id === id)).filter((item) => !!item).slice(0, 4);
    const needsSelection = this.insertTab === "effects" && category !== "transition" && !this.selectedClip;
    return html`
      <div class="ib-head">
        <lc-input size="sm" fullWidth icon=${this.importing ? "loader" : isImportInput(this.query) ? "link" : "search"} placeholder="Search or paste a URL" .value=${this.query}
          ?disabled=${this.importing}
          @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.query = String(e.detail.value || ""); }}
          @keydown=${(/** @type {KeyboardEvent} */ e) => this._onSearchKey(e)}></lc-input>
        <div class="ib-tabs" role="tablist">
          ${INSERT_TABS.map((t) => html`
            <button class="ib-tab ${this.insertTab === t.id ? "is-active" : ""}" role="tab" data-insert-tab=${t.id}
              aria-selected=${this.insertTab === t.id ? "true" : "false"} @click=${() => doc.openInsertBrowser(t.id)}>
              <lc-icon name=${t.icon} size="15"></lc-icon>
              <span>${t.label}</span>
            </button>
          `)}
        </div>
        <div class="ib-chips">
          ${categoriesFor(this.insertTab, kind).map((c) => html`
            <lc-tag size="sm" clickable ?selected=${category === c.id} @click=${() => { doc.insertCategory = c.id; }}>${c.label}</lc-tag>
          `)}
        </div>
      </div>
      <div class="ib-body">
        ${needsSelection ? html`<div class="ib-hint">Select a clip to apply these to it.</div>` : ""}
        ${recent.length && !this.query ? html`
          <section>
            <div class="ib-section-title">Recent</div>
            <div class="ib-grid">${recent.map((item) => this._renderTile(/** @type {InsertItem} */ (item)))}</div>
          </section>
        ` : ""}
        <section>
          ${recent.length && !this.query ? html`<div class="ib-section-title">All</div>` : ""}
          ${this.insertTab === "media" || this.insertTab === "audio"
            ? loaded(this._media, () => this._renderGrid(items), { loading: () => html`<div class="ib-hint">Loading…</div>` })
            : this._renderGrid(items)}
        </section>
      </div>
    `;
  },

  /** @param {InsertItem[]} items */
  _renderGrid(items) {
    if (!items.length) {
      if (isImportInput(this.query)) return html`<div class="ib-empty">Press Enter to import this link into the library.</div>`;
      if (this.query) return html`<div class="ib-empty">Nothing matches "${this.query}".</div>`;
      if (this.insertTab === "media" || this.insertTab === "audio")
        return html`<div class="ib-empty">
          <lc-icon name="cloud-upload" size="22" class="opacity-50"></lc-icon>
          <div class="mt-1.5 font-semibold">No assets yet</div>
        </div>`;
      return html`<div class="ib-empty">Nothing here for this project.</div>`;
    }
    return html`<div class="ib-grid">${items.map((item) => this._renderTile(item))}</div>`;
  },

  _renderProjects() {
    return renderProjectsSection({
      tree: this.tree,
      expanded: this.expanded,
      projectCount: this.projectCount,
      collapsed: false,
      projects: this._projects,
      on: {
        toggleCollapsed: () => {},
        showNewProjectMenu: () => open("templates://browse"),
        toggle: (/** @type {string} */ uri) => { this.expanded = { ...this.expanded, [uri]: !this.expanded[uri] }; },
        showProjectMenu: (/** @type {MouseEvent} */ e, /** @type {string} */ uri) => {
          e.stopPropagation();
          openContextMenu(e, { items: [{ label: "Open", icon: "arrow-up-right", action: () => openProject(uri) }], anchor: /** @type {Element} */ (e.currentTarget), position: "bottom-right" });
        },
      },
    });
  },

  render() {
    return html`
      <div class="ib-root">
        <div class="ib-mode">
          <lc-segmented size="sm" block .options=${[{ value: "insert", label: "Insert" }, { value: "projects", label: "Projects" }]} value=${this.mode}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.mode = e.detail.value; }}></lc-segmented>
        </div>
        ${this.mode === "projects" ? html`<div class="ib-body">${this._renderProjects()}</div>` : this._renderInsert()}
      </div>
    `;
  },
});
