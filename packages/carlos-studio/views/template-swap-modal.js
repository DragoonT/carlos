import { html } from "@lightstart/light/html";
import studio from "../controllers/studio.js";
import { getFs } from "../controllers/doc/shared.js";
import { dialogs } from "../host/index.js";
import T from "@lightstart/light/types";
import { defineComponent } from "@lightstart/light";
import { renderVariableForm } from "../lib/variable-form.js";
import { withScenePreviews } from "./with-scene-previews.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { ScenePreviewJob, StudioProject, TemplateEntry, TemplateKind } from "../types.ts" */

/**
 * Change a project's template or its inputs within its kind: every template
 * of the kind drawn over the inputs in the form, and Apply refills the
 * project from the one picked, replacing edits made by hand. A kind whose
 * owner manages its projects takes the change itself, so its form is hidden.
 */
export default defineComponent({
  tag: "studio-template-swap-modal",
  style: true,
  mixins: [withScenePreviews({ build: "_previewJob", delay: 250 })],
  props: {
    open: false,
    slug: "",
    project: /** @type {Prop<StudioProject | null>} */ (T.object({ attribute: false, defaultValue: null })),
    selectedId: "",
    values: /** @type {Prop<Record<string, unknown>>} */ (T.object({ attribute: false, defaultValue: {} })),
    entries: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    applying: false,
  },
  events: {
    close: T.any(),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("open") && this.open && this.project) return this._start();
  },

  async _start() {
    const project = /** @type {StudioProject} */ (this.project);
    this.selectedId = project.templateId ?? "";
    this.values = structuredClone(project.templateInputs ?? {});
    this.entries = await studio.templateEntries({ kind: project.templateKind });
    this.resetPreviews();
    this.schedulePreviews();
  },

  /** @returns {TemplateKind | null} */
  _kind() {
    return this.project?.templateKind ? studio.templateKind(this.project.templateKind) : null;
  },

  /** @returns {Promise<ScenePreviewJob | null>} */
  async _previewJob() {
    const kind = this._kind();
    if (!this.open || !kind || !this.project) return null;
    const output = this.project.templateOutput && kind.outputs[this.project.templateOutput] ? this.project.templateOutput : Object.keys(kind.outputs)[0];
    const data = await studio.templateData(kind.id, this.values);
    const brand = await studio.brandKit();
    const items = [];
    for (const entry of this.entries) {
      const filled = await studio.fillTemplate({ templateId: entry.id, data, outputs: [output] }).catch(() => null);
      const scene = filled?.outputs[output]?.pages[0];
      if (scene) items.push({ id: entry.id, scene, options: { format: "webp", quality: 0.8, scale: 240 / scene.meta.width, fs: getFs(), brand } });
    }
    return { key: JSON.stringify([output, this.values, this.entries.map((e) => `${e.id}:${e.updatedAt ?? ""}`)]), items };
  },

  /** @param {string} key @param {unknown} value */
  _onChange(key, value) {
    this.values = { ...this.values, [key]: value };
    this.schedulePreviews();
  },

  _close() {
    this.open = false;
    this.$emit("close");
  },

  async _apply() {
    const project = this.project;
    const kind = this._kind();
    if (!this.selectedId || !project || !kind) return;
    const ok = await dialogs.confirm("Refill this project from the template?\n\nEdits made by hand to its layers are replaced; undo brings them back.");
    if (!ok) return;
    this.applying = true;
    try {
      if (kind.manage?.change) await studio.changeTemplate(this.slug, this.selectedId);
      else await studio.refillTemplate(this.slug, { templateId: this.selectedId, inputs: this.values });
      this._close();
    } finally {
      this.applying = false;
    }
  },

  render() {
    const kind = this._kind();
    if (!this.open || !this.project || !kind) return html``;
    const current = this.project.templateId;
    return html`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="layout-template" size="16"></lc-icon>
          ${kind.name} template
          ${this.previewsPending ? html`<span class="ts-rendering">drawing…</span>` : ""}
        </div>
        <div class="ts-grid ${kind.manage?.change ? "is-managed" : ""}">
          <div class="ts-cards">
            ${this.entries.map((entry) => html`
              <lc-tile size="fill" aspect="4/5" interactive data-template-card=${entry.id}
                ?selected=${entry.id === this.selectedId} src=${this.previews[entry.id] || ""} icon=${this.previews[entry.id] ? "" : "layout-template"}
                label=${entry.name} meta=${entry.id === current ? "Current" : entry.edited ? "Edited" : ""}
                @select=${() => { this.selectedId = entry.id; }}></lc-tile>
            `)}
          </div>
          ${kind.manage?.change ? "" : html`
            <div class="ts-form">
              ${renderVariableForm(kind.variables, this.values, (key, value) => this._onChange(key, value))}
            </div>
          `}
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" ghost @click=${() => this._close()}>Cancel</lc-button>
          <lc-button size="sm" primary icon="check" data-template-apply ?disabled=${!this.selectedId || this.applying} @click=${() => this._apply()}>Apply</lc-button>
        </div>
      </lc-modal>
    `;
  },
});
