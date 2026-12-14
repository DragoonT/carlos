/**
 * Image's templates page: the Studio templates that make a single image
 * (`creates: "image"`, the story and quote cards), each drawn from its kind's
 * sample. Using one makes a project and opens it.
 */
import View, { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { onRevision, templatesRevision } from "@carlos/studio/signals.js";
import studio from "@carlos/studio/controllers/studio.js";
import { withDefaults } from "@carlos/studio/templates/doc/kind.js";
import { dialogs } from "@carlos/studio/host/index.js";
import { whenStudioReady } from "@carlos/studio/ready.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { TemplateEntry } from "@carlos/studio/types.ts" */

const ImageTemplatesView = defineComponent({
  tag: "image-templates-view",
  style: false,
  props: {
    entries: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    loaded: false,
    busy: false,
    unavailable: "",
  },

  async connected() {
    const ready = await whenStudioReady();
    if (!ready.ready) {
      this.unavailable = ready.error;
      this.loaded = true;
      return;
    }
    this.$own(onRevision(templatesRevision, () => this._load()));
    return this._load();
  },

  async _load() {
    const all = await studio.templateEntries().catch(() => []);
    this.entries = all.filter((entry) => studio.templateKind(entry.kind)?.creates === "image");
    this.loaded = true;
    this.thumbs = {};
    for (const entry of this.entries) {
      const url = await studio.templatePreview(entry.id, { width: 360 }).catch(() => null);
      if (url) this.thumbs = { ...this.thumbs, [entry.id]: url };
    }
  },

  /** @param {TemplateEntry} entry */
  async _use(entry) {
    const kind = studio.templateKind(entry.kind);
    if (!kind || this.busy) return;
    this.busy = true;
    try {
      const made = await studio.createFromTemplate({ templateId: entry.id, name: entry.name, inputs: withDefaults(kind, {}), open: true });
      if (made?.projects?.length === 0) dialogs.message("The template could not be used.", { kind: "error" });
    } finally {
      this.busy = false;
    }
  },

  /** @param {TemplateEntry} entry */
  _card(entry) {
    const kind = studio.templateKind(entry.kind);
    const thumb = this.thumbs[entry.id];
    return html`
      <lc-card class="it-card" data-template=${entry.id} role="button" tabindex="0"
        @click=${() => this._use(entry)} @keydown=${(/** @type {KeyboardEvent} */ e) => { if (e.key === "Enter") this._use(entry); }}>
        <lc-tile class="it-thumb" aspect="4/5" src=${thumb || ""} icon=${thumb ? "" : kind?.icon || "layout-template"}></lc-tile>
        <span class="it-name">${entry.name}</span>
        <span class="it-desc">${entry.description || kind?.description || ""}</span>
      </lc-card>
    `;
  },

  render() {
    if (this.unavailable)
      return html`
        <div class="it-root">
          <div class="it-inner">
            <lc-empty-state icon="layout-template" title="Studio is unavailable" description=${this.unavailable}></lc-empty-state>
          </div>
        </div>
      `;
    return html`
      <div class="it-root">
        <div class="it-inner">
          <div class="it-head">
            <h1 class="it-title">Image templates</h1>
            <span class="it-spacer"></span>
          </div>
          <div class="it-grid">${this.entries.map((entry) => this._card(entry))}</div>
          ${this.loaded && !this.entries.length ? html`<p class="it-none">No image templates yet.</p>` : ""}
        </div>
      </div>
    `;
  },
});

View.define(ImageTemplatesView);

class ImageTemplatesPage extends View {
  render() {
    return html`<div class="image-page"><image-templates-view></image-templates-view></div>`;
  }
}

View.register("image-templates-page", ImageTemplatesPage);

export default ImageTemplatesView;
