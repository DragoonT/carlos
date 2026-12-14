/**
 * Image's projects page: only `kind: image` projects, each a card with its
 * render preview, plus a card that makes a new 1080×1350 image. Studio's own
 * projects page also lists reels and carousels, so this one narrows it.
 */
import View, { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { onRevision, projectsRevision } from "@carlos/studio/signals.js";
import { open } from "@carlos/studio/uri.js";
import studio from "@carlos/studio/controllers/studio.js";
import { dialogs } from "@carlos/studio/host/index.js";
import { whenStudioReady } from "@carlos/studio/ready.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { StudioProject } from "@carlos/studio/types.ts" */

/** @param {StudioProject} project */
const isImage = (project) => (project.kind || "video") === "image";

const ImageProjectsView = defineComponent({
  tag: "image-projects-view",
  style: false,
  props: {
    projects: /** @type {Prop<StudioProject[]>} */ (T.array({ defaultValue: [] })),
    covers: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    loaded: T.boolean({ defaultValue: false }),
    unavailable: "",
  },

  async connected() {
    const ready = await whenStudioReady();
    if (!ready.ready) {
      this.unavailable = ready.error;
      this.loaded = true;
      return;
    }
    this.$own(onRevision(projectsRevision, () => this._load()));
    return this._load();
  },

  async _load() {
    const projects = await studio.listProjects().catch(() => []);
    this.projects = /** @type {StudioProject[]} */ (projects.filter(isImage));
    this.covers = {};
    this.loaded = true;
    for (const project of this.projects) {
      const url = await studio.projectCover(project).catch(() => null);
      this.covers = { ...this.covers, [project.slug]: url || "" };
    }
  },

  async _new() {
    const name = await dialogs.prompt("Name the image", { value: "Untitled image" });
    const title = (name ?? "").trim();
    if (!title) return;
    const made = await studio.createProject({ name: title, kind: "image", format: "portrait-45", open: true });
    if (made?.ok === false) dialogs.message((made.errors || []).join("; ") || "The image could not be made.", { kind: "error" });
  },

    /** @param {StudioProject} project */
  _card(project) {
    const cover = this.covers[project.slug];
    const openProject = () => open(`studio://project/${project.slug}`);
    const size = project.width && project.height ? `${project.width}×${project.height}` : "";
    return html`
      <lc-media-card class="iv-card" role="button" tabindex="0" aspect="4/5" .scrim=${false} src=${cover || ""} alt=${project.name}
        data-project=${project.slug}
        @click=${openProject} @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") openProject(); }}>
        ${cover ? "" : html`<lc-icon slot="bottom" class="iv-kind-icon" name="image" size="20"></lc-icon>`}
        <span class="iv-name">${project.name}</span>
        <span class="iv-meta">Image${size ? ` · ${size}` : ""}</span>
      </lc-media-card>
    `;
  },

  render() {
    if (this.unavailable)
      return html`
        <div class="iv-root">
          <div class="iv-inner">
            <lc-empty-state icon="folder" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `;
    return html`
      <div class="iv-root">
        <div class="iv-inner">
          <div class="iv-head">
            <h1 class="iv-title">Images</h1>
            <span class="iv-spacer"></span>
            <lc-button primary size="sm" icon="plus" @click=${() => this._new()}>New</lc-button>
          </div>
          <div class="iv-grid">
            ${this.projects.map((project) => this._card(project))}
            <lc-card class="iv-new" border-style="dashed" hover role="button" tabindex="0" data-new
              @click=${() => this._new()} @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this._new(); }}>
              <lc-empty-state size="sm" icon="plus" title="New image" description="A blank 1080×1350 canvas."></lc-empty-state>
            </lc-card>
          </div>
          ${this.loaded && !this.projects.length ? html`<p class="iv-none">No images yet. Make one, or start from a template.</p>` : ""}
        </div>
      </div>
    `;
  },
});

View.define(ImageProjectsView);

class ImageProjectsPage extends View {
  render() {
    return html`<div class="image-page"><image-projects-view></image-projects-view></div>`;
  }
}

View.register("image-projects-page", ImageProjectsPage);

export default ImageProjectsView;
