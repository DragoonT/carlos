import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import { defineComponent } from "@lightstart/light";
import { dialogs } from "../host/index.js";
import { runningExtensions } from "@lightstart/app";
import { onRevision, templatesRevision } from "../signals.js";
import { renderVariableForm } from "../lib/variable-form.js";
import { withDefaults } from "../templates/doc/kind.js";
import { open } from "../uri.js";
import studio from "../controllers/studio.js";
import { withLazyThumbs } from "./with-lazy-thumbs.js";
import { openContextMenu } from "./context-menu.js";
import { whenStudioReady } from "../ready.js";

/** @import { ContextMenuItem, Prop } from "@lightstart/components/types.ts" */
/** @import { TemplateEntry, TemplateKind } from "../types.ts" */

const TABS = [
  { id: "all", label: "All" },
  { id: "reels", label: "Reels" },
  { id: "carousels", label: "Carousels" },
  { id: "stories", label: "Stories" },
  { id: "series", label: "Series" },
  { id: "yours", label: "Yours" },
];

const TYPE_LABEL = /** @type {Record<string, string>} */ ({ video: "Reel", carousel: "Carousel", image: "Image" });

const SAMPLE_TITLE_KEYS = ["coverTitle", "title", "headline", "heading", "placeName", "hook", "quote"];

/** @param {string} uri */
const kindFromUri = (uri) => /[?&]kind=([^&]+)/.exec(uri || "")?.[1] ?? "";

/** @param {string} id */
const installed = (id) => runningExtensions.value.includes(id);

/** @param {TemplateKind} kind */
const isStory = (kind) => {
  const meta = Object.values(kind.outputs)[0]?.meta;
  return kind.id.includes("story") || (!!meta?.width && !!meta.height && Math.abs(meta.width / meta.height - 0.5625) < 0.02 && kind.creates !== "video");
};

/** @param {TemplateKind} kind */
const takesList = (kind) => !!kind.creates && kind.variables.some((v) => v.type === "list");

/** @param {TemplateKind} kind */
const typeLabel = (kind) => (isStory(kind) ? "Story" : TYPE_LABEL[kind.creates || ""] || "Building block");

/** @param {TemplateKind} kind */
const sampleTitle = (kind) => {
  const value = SAMPLE_TITLE_KEYS.map((key) => kind.sample?.[key]).find((v) => typeof v === "string" && v.trim());
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
};

/**
 * @param {string} tab
 * @param {TemplateEntry} entry
 * @param {TemplateKind} kind
 */
const inTab = (tab, entry, kind) => {
  if (tab === "reels") return kind.creates === "video";
  if (tab === "carousels") return kind.creates === "carousel";
  if (tab === "stories") return isStory(kind);
  if (tab === "series") return takesList(kind);
  if (tab === "yours") return entry.source === "workspace";
  return true;
};

/**
 * The template library as a gallery: tabs by what a template makes, each
 * template drawn from its kind's sample with how often it was used and how
 * those posts did. A card's click uses the template (a project from it, or
 * the kind's owner takes it), its pencil opens an output in the editor
 * (customizing a built-in first), and its menu duplicates, renames, sets the
 * default, starts a series, resets or deletes. Each change is one undo step
 * on this tab.
 */
export default defineComponent({
  tag: "studio-templates-view",
  style: true,
  mixins: [withLazyThumbs({ selector: "[data-template]", key: "template", load: "_ensureThumb" })],
  props: {
    uri: "",
    entries: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    defaults: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    filter: "",
    tab: T.string({ defaultValue: "all", enum: TABS.map((t) => t.id) }),
    creates: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [] })),
    myLook: true,
    usage: /** @type {Prop<Record<string, { n: number, ratio: number | null }>>} */ (T.object({ attribute: false, defaultValue: {} })),
    using: /** @type {Prop<{ entry: TemplateEntry, name: string, values: Record<string, unknown> } | null>} */ (T.object({ attribute: false, defaultValue: null })),
    creating: /** @type {Prop<{ kind: string, name: string } | null>} */ (T.object({ attribute: false, defaultValue: null })),
    busy: false,
    _pending: /** @type {Prop<Set<string>>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  async connected() {
    this._pending = new Set();
    if (!(await whenStudioReady()).ready) return;
    this.filter = kindFromUri(this.uri);
    const reload = () => {
      this._pending.clear();
      this.thumbs = {};
      return this._load();
    };
    this.$own(onRevision(templatesRevision, reload));
    this.$own(runningExtensions.subscribe(reload));
    const social = studio.social();
    if (social) {
      const usage = () => this._loadUsage();
      this.$own(social.$state.subscribe("posts", usage));
      this.$own(social.$state.subscribe("scope", usage));
      this._loadUsage();
    }
    return this._load();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("uri")) this.filter = kindFromUri(this.uri);
  },

  async _load() {
    this.entries = await studio.templateEntries();
    /** @type {Record<string, string>} */
    const defaults = {};
    for (const kind of studio.templateKinds()) defaults[kind.id] = (await studio.defaultTemplateId(kind.id)) ?? "";
    this.defaults = defaults;
  },

  _loadUsage() {
    const social = studio.social();
    if (!social) return;
    const posts = social.scopedPosts();
    const average = social.kpis(posts).avgViews;
    const cuts = /** @type {{ byTemplate: Array<{ key: unknown, n: number, avgViews: number }> }} */ (social.buildCuts(posts));
    /** @type {Record<string, { n: number, ratio: number | null }>} */
    const usage = {};
    for (const row of cuts.byTemplate)
      usage[String(row.key)] = { n: row.n, ratio: average && row.avgViews ? Math.round((row.avgViews / average) * 10) / 10 : null };
    this.usage = usage;
  },

  /** @param {string} id */
  async _ensureThumb(id) {
    if (!id || this.thumbs[id] || this._pending.has(id)) return;
    this._pending.add(id);
    const brand = this.myLook;
    const url = await studio.templatePreview(id, { width: 360, brand });
    if (url && brand === this.myLook) this.thumbs = { ...this.thumbs, [id]: url };
  },

  /** @param {boolean} on */
  _setMyLook(on) {
    if (on === this.myLook) return;
    this.myLook = on;
    this._pending.clear();
    this.thumbs = {};
  },

  /** @param {TemplateEntry} entry */
  _startSeries(entry) {
    return open(`series://new?templateId=${encodeURIComponent(entry.id)}`);
  },

  /** @param {TemplateEntry} entry */
  async _use(entry) {
    const kind = studio.templateKind(entry.kind);
    if (!kind) return;
    if (kind.manage?.use) return kind.manage.use(entry.id);
    this.using = { entry, name: entry.name, values: withDefaults(kind, {}) };
  },

  async _createFromUse() {
    const using = this.using;
    if (!using || !using.name.trim()) return;
    this.busy = true;
    try {
      await studio.createFromTemplate({ templateId: using.entry.id, name: using.name.trim(), inputs: using.values, open: true });
      this.using = null;
    } finally {
      this.busy = false;
    }
  },

  /** @param {TemplateEntry} entry */
  async _edit(entry) {
    const made = await studio.customizeTemplate(entry.id);
    if (made.outputs[0]) await open(made.outputs[0].uri);
  },

  /** @param {MouseEvent} e @param {TemplateEntry} entry */
  _menu(e, entry) {
    e.stopPropagation();
    /** @type {ContextMenuItem[]} */
    const items = [
      { label: "Edit", icon: "pencil", action: () => this._edit(entry) },
      { label: "Duplicate", icon: "copy", action: () => studio.duplicateTemplate(entry.id) },
      { label: "Rename", icon: "text-cursor-input", action: async () => {
        const name = await dialogs.prompt("Rename template", { value: entry.name });
        if (name?.trim()) await studio.renameTemplate(entry.id, name.trim());
      } },
      { label: "Use for every new one", icon: "star", disabled: this.defaults[entry.kind] === entry.id, action: () => studio.setDefaultTemplate(entry.kind, entry.id) },
      ...(this._canStartSeries(entry) ? [{ label: "Start a series", icon: "repeat", action: () => this._startSeries(entry) }] : []),
      { separator: true },
      entry.builtin
        ? { label: "Reset to the built-in", icon: "rotate-ccw", disabled: !entry.edited, action: async () => {
          if (await dialogs.confirm(`Reset "${entry.name}"?\n\nYour changes to it go; undo brings them back.`)) await studio.resetTemplate(entry.id);
        } }
        : { label: "Delete", icon: "trash-2", group: "danger", action: async () => {
          if (await dialogs.confirm(`Delete "${entry.name}"?\n\nProjects made from it keep their pages.`)) await studio.deleteTemplate(entry.id);
        } },
    ];
    openContextMenu(e, { items, anchor: /** @type {Element} */ (e.currentTarget), position: "bottom-right" });
  },

  _startNew() {
    const kinds = studio.templateKinds();
    const kind = this.filter && kinds.some((k) => k.id === this.filter) ? this.filter : kinds[0]?.id ?? "";
    this.creating = { kind, name: "" };
  },

  async _createNew() {
    const creating = this.creating;
    if (!creating?.kind || !creating.name.trim()) return;
    this.busy = true;
    try {
      const made = await studio.createTemplate({ kind: creating.kind, name: creating.name.trim() });
      this.creating = null;
      if (made.outputs[0]) await open(made.outputs[0].uri);
    } finally {
      this.busy = false;
    }
  },

  /** @param {TemplateEntry} entry */
  _canStartSeries(entry) {
    const kind = studio.templateKind(entry.kind);
    return !!kind && takesList(kind) && installed("series");
  },

  /** @param {TemplateEntry} entry @param {TemplateKind} kind */
  _usageLine(entry, kind) {
    const used = this.usage[entry.id];
    return [
      typeLabel(kind),
      used?.n ? `used ${used.n} ${used.n === 1 ? "time" : "times"}` : "",
      used?.ratio ? `${used.ratio}x` : "",
    ].filter(Boolean).join(", ");
  },

  /** @param {TemplateEntry} entry @param {TemplateKind} kind */
  _renderCard(entry, kind) {
    const sample = sampleTitle(kind);
    const src = this.thumbs[entry.id] || "";
    const isDefault = this.defaults[kind.id] === entry.id;
    return html`
      <div class="tv-card" data-kind=${kind.id}>
        <lc-media-card aspect="4/5" data-template=${entry.id} src=${src} alt=${entry.name} .scrim=${!!sample}
          @click=${() => this._use(entry)}>
          ${src ? "" : html`<span slot="top" class="tv-card-placeholder"><lc-icon name=${kind.icon || "layout-template"} size="16"></lc-icon></span>`}
          ${takesList(kind) ? html`<lc-tag slot="top" size="sm" data-series-tag>Series</lc-tag>` : ""}
          ${isDefault ? html`<lc-tag slot="top" size="sm" variant="primary">Default</lc-tag>` : ""}
          ${sample ? html`<strong slot="bottom" class="tv-card-sample">${sample}</strong>` : ""}
          <div class="tv-card-body">
            <div class="tv-card-text">
              <span class="tv-card-name">${entry.name}</span>
              <span class="tv-card-meta">${entry.name === kind.name ? this._usageLine(entry, kind) : `${kind.name}. ${this._usageLine(entry, kind)}`}</span>
            </div>
            <div class="tv-card-actions">
              ${this._canStartSeries(entry) ? html`<lc-button size="xs" iconOnly icon="repeat" tooltip="Start a series" data-template-series=${entry.id}
                @click=${(/** @type {Event} */ e) => { e.stopPropagation(); this._startSeries(entry); }}></lc-button>` : ""}
              <lc-button size="xs" iconOnly icon="pencil" tooltip="Edit" data-template-edit=${entry.id}
                @click=${(/** @type {Event} */ e) => { e.stopPropagation(); this._edit(entry); }}></lc-button>
              <lc-button size="xs" iconOnly icon="ellipsis-vertical" tooltip="More" data-template-menu=${entry.id}
                @click=${(/** @type {MouseEvent} */ e) => this._menu(e, entry)}></lc-button>
            </div>
          </div>
        </lc-media-card>
      </div>
    `;
  },

  /** @returns {Array<{ entry: TemplateEntry, kind: TemplateKind }>} */
  _pairs() {
    const kinds = new Map(studio.templateKinds().map((kind) => [kind.id, kind]));
    const creates = Array.isArray(this.creates) && this.creates.length ? this.creates : null;
    return this.entries
      .filter((entry) => !this.filter || entry.kind === this.filter)
      .map((entry) => ({ entry, kind: kinds.get(entry.kind) }))
      .filter((pair) => {
        if (!pair.kind) return false;
        if (!creates) return true;
        const made = pair.kind.creates;
        return !!made && creates.includes(made);
      })
      .map((pair) => /** @type {{ entry: TemplateEntry, kind: TemplateKind }} */ (pair));
  },

  _renderUse() {
    const using = this.using;
    if (!using) return "";
    const kind = studio.templateKind(using.entry.kind);
    if (!kind) return "";
    const basic = kind.variables.filter((v) => !v.advanced);
    const advanced = kind.variables.filter((v) => v.advanced);
    /** @param {string} key @param {unknown} value */
    const set = (key, value) => { this.using = { ...using, values: { ...using.values, [key]: value } }; };
    return html`
      <lc-modal size="lg" open @modal-close=${() => { this.using = null; }}>
        <div slot="header" class="text-sm font-semibold">New from ${using.entry.name}</div>
        <div class="tv-use">
          ${renderVariableForm([{ key: "name", label: "Project name", type: "text", required: true }], { name: using.name }, (_key, value) => { this.using = { ...using, name: String(value ?? "") }; })}
          ${renderVariableForm(basic, using.values, set)}
          ${advanced.length ? html`
            <details class="tv-advanced">
              <summary>More settings</summary>
              ${renderVariableForm(advanced, using.values, set)}
            </details>
          ` : ""}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${() => { this.using = null; }}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" data-template-create ?disabled=${this.busy || !using.name.trim()} @click=${() => this._createFromUse()}>Create</lc-button>
        </div>
      </lc-modal>
    `;
  },

  _renderNew() {
    const creating = this.creating;
    if (!creating) return "";
    const kinds = studio.templateKinds();
    const spec = [
      { key: "kind", label: "Kind", type: "select", options: kinds.map((k) => ({ label: k.name, value: k.id })) },
      { key: "name", label: "Name", type: "text", required: true },
    ];
    return html`
      <lc-modal size="md" open @modal-close=${() => { this.creating = null; }}>
        <div slot="header" class="text-sm font-semibold">New template</div>
        ${renderVariableForm(spec, creating, (key, value) => { this.creating = { ...creating, [key]: String(value ?? "") }; })}
        <p class="tv-kind-desc">It starts blank at the kind's sizes and opens in the editor.</p>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${() => { this.creating = null; }}>Cancel</lc-button>
          <lc-button size="sm" primary icon="plus" ?disabled=${this.busy || !creating.name.trim() || !creating.kind} @click=${() => this._createNew()}>Create</lc-button>
        </div>
      </lc-modal>
    `;
  },

  render() {
    const all = studio.templateKinds();
    const pairs = this._pairs();
    const shown = pairs.filter(({ entry, kind }) => inTab(this.tab, entry, kind));
    const filterKind = this.filter ? all.find((k) => k.id === this.filter) : null;
    const active = Math.max(0, TABS.findIndex((t) => t.id === this.tab));
    const showTabs = !(Array.isArray(this.creates) && this.creates.length === 1);
    return html`
      <div class="tv-root">
        <header class="tv-head">
          ${showTabs ? html`
            <lc-tabs class="tv-tabs" variant="underline" .activeTab=${active}
              @tab-change=${(/** @type {CustomEvent<number>} */ e) => { this.tab = TABS[e.detail]?.id ?? "all"; }}>
              ${TABS.map((t) => html`<button slot="tab" data-tab=${t.id}>${t.label} <span class="tv-tab-count">${pairs.filter(({ entry, kind }) => inTab(t.id, entry, kind)).length}</span></button>`)}
              <div slot="panel"></div>
            </lc-tabs>
          ` : html`<span class="tv-note">${this.creates[0] === "video" ? "Reels" : this.creates[0] === "carousel" ? "Carousels" : "Templates"}</span>`}
          <div class="tv-head-actions">
            <lc-switch size="sm" label="My look" ?checked=${this.myLook} data-my-look
              @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => this._setMyLook(e.detail.checked)}></lc-switch>
            <lc-button size="sm" primary icon="plus" ?disabled=${!all.length} @click=${() => this._startNew()}>New template</lc-button>
          </div>
        </header>
        ${filterKind ? html`
          <div class="tv-filter">
            <lc-tag clickable selected data-kind-filter @click=${() => { this.filter = ""; }}>${filterKind.name} <lc-icon name="x" size="12"></lc-icon></lc-tag>
            ${filterKind.description ? html`<span class="tv-note">${filterKind.description}</span>` : ""}
          </div>
        ` : ""}
        ${showTabs && this.tab === "series" ? html`<p class="tv-note">Series templates take a list or a data source and fill themselves.</p>` : ""}
        ${!all.length
          ? html`<lc-empty-state icon="layout-template" description="No template kinds are installed here."></lc-empty-state>`
          : shown.length
            ? html`<div class="tv-cards">${shown.map(({ entry, kind }) => this._renderCard(entry, kind))}</div>`
            : html`<lc-empty-state icon="layout-template" description=${this.tab === "yours" ? "Templates you make or edit show here." : "No templates here yet."}></lc-empty-state>`}
        ${this._renderUse()}
        ${this._renderNew()}
      </div>
    `;
  },
});
