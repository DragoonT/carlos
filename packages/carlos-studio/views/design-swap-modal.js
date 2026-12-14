/**
 * Re-skin a carousel page: pick any design of the page's slide kind and edit
 * the inputs that design reads; every design draws live from them. Seeds
 * the inputs from the page's recorded provenance, else from a best guess at
 * the page. A design opens in the editor from here, and an edited built-in
 * resets.
 */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { renderVariableForm } from "../lib/variable-form.js";
import { guessSlideInputs } from "../lib/design-inputs.js";
import { fillTemplate } from "../templates/doc/fill.js";
import { kindData } from "../templates/doc/kind.js";
import { templateReads } from "../templates/doc/validate.js";
import { withScenePreviews } from "./with-scene-previews.js";
import studio from "../controllers/studio.js";
import { getFs } from "../controllers/doc/shared.js";
import { dialogs } from "../host/index.js";
import { open } from "../uri.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { ScenePreviewJob, TemplateDoc, TemplateEntry, TemplateKind, Timeline, VariableSpec } from "../types.ts" */

/**
 * The list variables whose items are a single uri, drawn as rows in the
 * form and held as plain uris in the data.
 * @param {TemplateKind} kind
 */
const uriLists = (kind) => kind.variables.filter((v) => v.type === "list" && v.itemSchema?.length === 1 && v.itemSchema[0].key === "uri").map((v) => String(v.key));

/**
 * @param {Record<string, unknown>} inputs
 * @param {string[]} lists
 */
const toForm = (inputs, lists) => {
  const out = { ...inputs };
  for (const key of lists) out[key] = (Array.isArray(inputs[key]) ? inputs[key] : []).map((uri) => (typeof uri === "string" ? { uri } : uri));
  return out;
};

/**
 * @param {Record<string, unknown>} values
 * @param {string[]} lists
 */
const toInputs = (values, lists) => {
  const out = { ...values };
  for (const key of lists) out[key] = (Array.isArray(values[key]) ? values[key] : []).map((item) => (item && typeof item === "object" ? /** @type {{ uri?: string }} */ (item).uri : item)).filter(Boolean);
  return out;
};

export default defineComponent({
  tag: "studio-design-swap-modal",
  style: true,
  mixins: [withScenePreviews({ build: "_previewJob" })],
  props: {
    open: false,
    slug: "",
    page: /** @type {Prop<Timeline | null>} */ (T.object({ defaultValue: null })),
    pageIdx: 0,
    values: /** @type {Prop<Record<string, any>>} */ (T.object({ defaultValue: {} })),
    selectedId: "",
    kindId: "",
    entries: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    _docsSeq: T.number({ reactive: false, defaultValue: 0 }),
    _docs: /** @type {Prop<Map<string, TemplateDoc>>} */ (T.object({ reactive: false, defaultValue: null })),
    _loadSeq: T.number({ reactive: false, defaultValue: 0 }),
  },

  events: {
    "apply": T.object({ idx: T.number(), templateId: T.string(), inputs: T.object() }),
    "close": T.any(),
  },

  /** @param {{ changedProps: Map<string, unknown> }} info */
  willUpdate({ changedProps }) {
    if (changedProps.has?.("open") && this.open && this.page) return this._load();
  },

  _pageKind() {
    const provenance = studio.projectTemplateKind({ templateId: this.page?.template?.id ?? null });
    if (provenance?.id.startsWith("slide-")) return provenance.id;
    return this.pageIdx === 0 ? "slide-cover" : "slide-item";
  },

  async _load() {
    const seq = ++this._loadSeq;
    const page = /** @type {Timeline} */ (this.page);
    const kindId = this._pageKind();
    const kind = studio.templateKind(kindId);
    const entries = await studio.templateEntries({ kind: kindId });
    const docs = await Promise.all(entries.map(async (entry) => /** @type {const} */ ([entry.id, await studio.loadTemplate(entry.id).catch(() => null)])));
    if (seq !== this._loadSeq || !kind) return;
    this._docs = new Map(/** @type {Array<[string, TemplateDoc]>} */ (docs.filter(([, doc]) => doc)));
    this.kindId = kindId;
    this.entries = entries;
    const current = page.template?.id;
    this.selectedId = current && this._docs.has(current) ? current : entries[0]?.id || "";
    const role = /** @type {"cover" | "item" | "cta"} */ (kindId.slice("slide-".length));
    this.values = toForm({ ...guessSlideInputs(page, role), ...(page.template?.inputs || {}) }, uriLists(kind));
    this._docsSeq += 1;
    this.resetPreviews();
    queueMicrotask(() => this.schedulePreviews());
  },

  _kind() {
    return this.kindId ? studio.templateKind(this.kindId) : null;
  },

  /**
   * The variables the selected design reads, a derived value standing for
   * the inputs it comes from.
   * @returns {VariableSpec[]}
   */
  _fields() {
    const kind = this._kind();
    const doc = this._docs?.get(this.selectedId);
    if (!kind || !doc) return [];
    const reads = templateReads(doc);
    for (const spec of kind.computed ?? [])
      if (reads.has(String(spec.key)) && Array.isArray(spec.from)) for (const key of spec.from) reads.add(String(key));
    return kind.variables.filter((v) => reads.has(String(v.key)));
  },

  /**
   * @param {string} key
   * @param {unknown} value
   */
  _onChange(key, value) {
    this.values = { ...this.values, [key]: value };
    this.schedulePreviews();
  },

  /** @returns {ScenePreviewJob | null} */
  _previewJob() {
    const kind = this._kind();
    if (!this.open || !kind || !this._docs) return null;
    const inputs = toInputs(this.values, uriLists(kind));
    const data = kindData(kind, inputs);
    const items = [];
    for (const entry of this.entries) {
      const doc = this._docs.get(entry.id);
      const scene = doc ? fillTemplate(doc, data, { kind, outputs: ["slide"] }).outputs.slide?.pages[0] : null;
      if (scene) items.push({ id: entry.id, scene, options: { format: "jpg", quality: 0.7, scale: 0.22, fs: getFs(), slug: this.slug } });
    }
    return { key: JSON.stringify([this.kindId, this._docsSeq, inputs]), items };
  },

  _close() {
    this.open = false;
    this.$emit("close");
  },

  _apply() {
    const kind = this._kind();
    if (!this.selectedId || !kind) return;
    this.$emit("apply", { idx: this.pageIdx, templateId: this.selectedId, inputs: toInputs(this.values, uriLists(kind)) });
    this._close();
  },

  async _edit() {
    const made = await studio.customizeTemplate(this.selectedId);
    this._close();
    if (made.outputs[0]) await open(made.outputs[0].uri);
  },

  async _reset() {
    const entry = this.entries.find((e) => e.id === this.selectedId);
    if (!entry?.edited || !entry.builtin) return;
    if (!(await dialogs.confirm(`Reset "${entry.name}"?\n\nYour changes to the design go; undo brings them back.`))) return;
    await studio.resetTemplate(entry.id);
    await this._load();
  },

  render() {
    if (!this.open || !this.page) return html``;
    const selected = this.entries.find((e) => e.id === this.selectedId) ?? null;
    return html`
      <lc-modal size="xl" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="palette" size="16"></lc-icon>
          Slide design · ${this.pageIdx === 0 ? "Cover" : `Slide ${this.pageIdx + 1}`}
          ${this.previewsPending ? html`<span class="ds-rendering">rendering…</span>` : ""}
        </div>
        <div class="ds-grid">
          <div class="cr-thumb-grid">
            ${this.entries.map((entry) => html`
              <button class="cr-thumb-card ${entry.id === this.selectedId ? "is-selected" : ""}" data-design=${entry.id}
                @click=${() => { this.selectedId = entry.id; }}>
                <div class="cr-thumb">
                  ${this.previews[entry.id]
                    ? html`<img src=${this.previews[entry.id]} alt=${entry.name} />`
                    : html`<div class="ds-thumb-empty"><lc-icon name="image" size="18"></lc-icon></div>`}
                </div>
                <span class="cr-thumb-name">${entry.name}${entry.edited ? html` <lc-tag size="xs">Edited</lc-tag>` : ""}</span>
              </button>
            `)}
          </div>
          <div class="ds-form">
            ${selected?.description ? html`<div class="ds-desc">${selected.description}</div>` : ""}
            ${renderVariableForm(this._fields(), this.values, (k, v) => this._onChange(k, v))}
          </div>
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" icon="pencil" ?disabled=${!selected} data-design-edit @click=${() => this._edit()}>Edit design</lc-button>
          ${selected?.edited && selected.builtin ? html`<lc-button size="sm" variant="ghost" icon="rotate-ccw" data-design-reset @click=${() => this._reset()}>Reset</lc-button>` : ""}
          <div class="flex-1"></div>
          <lc-button size="sm" variant="ghost" @click=${() => this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" data-design-apply @click=${() => this._apply()}>
            <lc-icon name="check" size="13"></lc-icon> Apply design
          </lc-button>
        </div>
      </lc-modal>
    `;
  },
});
