import { html } from "@lightstart/light/html";
import T from "@lightstart/light/types";
import { defineComponent } from "@lightstart/light";
import { runningExtensions } from "@lightstart/app";
import { timeAgo } from "@lightstart/components/utils/time-ago.js";
import { onRevision, projectsRevision, rendersRevision, templatesRevision } from "../signals.js";
import { projectUri } from "../timeline/ops.js";
import { withDefaults } from "../templates/doc/kind.js";
import { open } from "../uri.js";
import { run } from "../commands.js";
import studio from "../controllers/studio.js";
import { withLazyThumbs } from "./with-lazy-thumbs.js";
import { whenStudioReady } from "../ready.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { StudioProject, TemplateEntry } from "../types.ts" */

const RECENT_MS = 30 * 86400000;
const IN_PROGRESS_LIMIT = 9;

const KINDS = [
  { value: "", label: "All" },
  { value: "video", label: "Reel" },
  { value: "carousel", label: "Carousel" },
  { value: "image", label: "Image" },
  { value: "story", label: "Story" },
];

const KIND_ICON = /** @type {Record<string, string>} */ ({ video: "clapperboard", image: "image", carousel: "layers", story: "smartphone" });
const KIND_LABEL = /** @type {Record<string, string>} */ ({ video: "Reel", image: "Image", carousel: "Carousel", story: "Story" });

/** @param {string} id */
const installed = (id) => runningExtensions.value.includes(id);

/** @param {StudioProject} project */
const kindOf = (project) => {
  const kind = project.kind || "video";
  const width = Number(project.width) || 0;
  const height = Number(project.height) || 0;
  return kind === "image" && width && height / width > 1.7 ? "story" : kind;
};

const locale = () => document.documentElement.lang || navigator.language || "en";

export default defineComponent({
  tag: "studio-projects-view",
  style: true,
  mixins: [withLazyThumbs([
    { selector: "[data-cover]", key: "cover", load: "_ensureCover" },
    { selector: "[data-template]", key: "template", load: "_ensureTemplateThumb" },
  ])],
  props: {
    uri: T.string(),
    projects: /** @type {Prop<StudioProject[]>} */ (T.array({ defaultValue: [] })),
    rendered: /** @type {Prop<Record<string, number>>} */ (T.object({ attribute: false, defaultValue: {} })),
    covers: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    templates: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    templateTotal: 0,
    templateThumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    kind: "",
    kinds: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [] })),
    show: "progress",
    loaded: false,
    unavailable: "",
  },

  async connected() {
    const ready = await whenStudioReady();
    if (!ready.ready) {
      this.unavailable = ready.error;
      this.loaded = true;
      return;
    }
    const reload = () => {
      this.covers = {};
      return this._loadProjects();
    };
    this.$own([
      onRevision(projectsRevision, reload),
      onRevision(rendersRevision, reload),
      onRevision(templatesRevision, () => this._loadTemplates()),
    ]);
    return Promise.all([this._loadProjects(), this._loadTemplates()]);
  },

  async _loadProjects() {
    const kinds = Array.isArray(this.kinds) && this.kinds.length ? this.kinds : undefined;
    const projects = /** @type {StudioProject[]} */ (await studio.listProjects({ kinds }).catch(() => []));
    const counts = await Promise.all(projects.map((project) => studio.listRenders(project.slug).then((/** @type {unknown[]} */ renders) => renders.length).catch(() => 0)));
    this.rendered = Object.fromEntries(projects.map((project, i) => [project.slug, counts[i]]));
    this.projects = projects;
    this.loaded = true;
  },

  async _loadTemplates() {
    const entries = await studio.templateEntries().catch(() => []);
    const usable = entries.filter((entry) => studio.templateKind(entry.kind)?.creates);
    this.templateTotal = usable.length;
    this.templates = usable.slice(0, 4);
  },

  /** @param {string} slug */
  async _ensureCover(slug) {
    if (!slug || this.covers[slug] !== undefined) return;
    const project = this.projects.find((p) => p.slug === slug);
    if (!project) return;
    this.covers = { ...this.covers, [slug]: "" };
    const url = await studio.projectCover(project);
    this.covers = { ...this.covers, [slug]: url || "" };
  },

  /** @param {string} id */
  async _ensureTemplateThumb(id) {
    if (!id || this.templateThumbs[id] !== undefined) return;
    this.templateThumbs = { ...this.templateThumbs, [id]: "" };
    const url = await studio.templatePreview(id, { width: 160 }).catch(() => null);
    this.templateThumbs = { ...this.templateThumbs, [id]: url || "" };
  },

  _fromIdea() {
    if (installed("planning")) return open("planning://ideas");
    run("studio.newMedia", { kind: this.kind === "story" ? "image" : this.kind });
  },

  /** @param {TemplateEntry} entry */
  async _use(entry) {
    const kind = studio.templateKind(entry.kind);
    if (!kind) return;
    if (kind.manage?.use) return kind.manage.use(entry.id);
    await studio.createFromTemplate({ templateId: entry.id, name: entry.name, inputs: withDefaults(kind, {}), open: true });
  },

  /** @param {StudioProject} project */
  _status(project) {
    if (this.rendered[project.slug]) return { label: "Rendered", variant: "success" };
    if (project.updatedAt && project.updatedAt !== project.createdAt) return { label: "Editing", variant: "warning" };
    return { label: "Draft", variant: "default" };
  },

  /** @param {StudioProject} project */
  _kindLine(project) {
    const kind = kindOf(project);
    const parts = [KIND_LABEL[kind] || kind];
    if (kind === "video" && project.durationMs) parts.push(`${Math.round(Number(project.durationMs) / 1000)}s`);
    const ago = project.updatedAt ? timeAgo(project.updatedAt, locale()) : "";
    if (ago) parts.push(ago);
    return parts.join(", ");
  },

  _visible() {
    const byKind = this.kind ? this.projects.filter((project) => kindOf(project) === this.kind) : this.projects;
    if (this.show === "all") return byKind;
    const cutoff = Date.now() - RECENT_MS;
    const recent = byKind.filter((project) => (Date.parse(project.updatedAt || "") || 0) >= cutoff);
    return (recent.length ? recent : byKind).slice(0, IN_PROGRESS_LIMIT);
  },

  /** @param {StudioProject} project */
  _renderProject(project) {
    const status = this._status(project);
    const cover = this.covers[project.slug];
    const openProject = () => open(projectUri(project.slug));
    return html`
      <lc-media-card class="pv-card" role="button" tabindex="0" aspect="4/5" .scrim=${false} src=${cover || ""} alt=${project.name}
        data-cover=${project.slug} data-project=${project.slug}
        @click=${openProject} @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") openProject(); }}>
        <lc-badge slot="top" soft dot size="sm" variant=${status.variant}>${status.label}</lc-badge>
        ${cover ? "" : html`<lc-icon slot="bottom" class="pv-kind-icon" name=${KIND_ICON[kindOf(project)] || "clapperboard"} size="20"></lc-icon>`}
        <span class="pv-name">${project.name}</span>
        <span class="pv-meta">${this._kindLine(project)}</span>
      </lc-media-card>
    `;
  },

  _renderGrid() {
    const visible = this._visible();
    return html`
      <section class="pv-section">
        <div class="pv-head">
          <lc-segmented size="sm" .options=${[{ value: "progress", label: "In progress" }, { value: "all", label: `All ${this.projects.length} projects` }]} value=${this.show}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.show = e.detail.value; }}></lc-segmented>
          <span class="pv-spacer"></span>
          <lc-segmented size="sm" .options=${KINDS} value=${this.kind}
            @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.kind = e.detail.value; }}></lc-segmented>
        </div>
        <div class="pv-grid">
          ${visible.map((project) => this._renderProject(project))}
          <lc-card class="pv-idea" border-style="dashed" hover role="button" tabindex="0" data-from-idea
            @click=${() => this._fromIdea()} @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this._fromIdea(); }}>
            <lc-empty-state size="sm" icon="lightbulb" title="From an idea" description=${installed("planning") ? "Turn a scripted idea into a project." : "Start a new project."}></lc-empty-state>
          </lc-card>
        </div>
        ${this.loaded && !visible.length ? html`<p class="pv-none">No projects of this kind yet.</p>` : ""}
      </section>
    `;
  },

  _renderTemplates() {
    if (!this.templates.length) return "";
    return html`
      <lc-card class="pv-templates" icon="layout-template" heading="Start from a template" padding="none">
        <lc-button slot="actions" size="xs" ghost @click=${() => open("studio://templates")}>Browse all ${this.templateTotal}</lc-button>
        ${this.templates.map((entry) => {
          const kind = studio.templateKind(entry.kind);
          const thumb = this.templateThumbs[entry.id];
          return html`
            <lc-list-row flat class="pv-template" data-template-row=${entry.id} label=${entry.name} hint=${entry.description || kind?.description || ""}
              @select=${() => this._use(entry)}>
              <lc-tile slot="leading" size="sm" aspect="4/5" data-template=${entry.id} src=${thumb || ""} icon=${thumb ? "" : kind?.icon || "layout-template"}></lc-tile>
              <lc-button slot="trailing" size="sm" @click=${(/** @type {Event} */ e) => { e.stopPropagation(); this._use(entry); }}>Use</lc-button>
            </lc-list-row>
          `;
        })}
      </lc-card>
    `;
  },

  render() {
    if (this.unavailable)
      return html`
        <div class="pv-root">
          <div class="pv-inner">
            <lc-empty-state icon="folder" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `;
    return html`
      <div class="pv-root">
        <div class="pv-inner">
          ${this._renderGrid()}
          ${this._renderTemplates()}
        </div>
      </div>
    `;
  },
});
