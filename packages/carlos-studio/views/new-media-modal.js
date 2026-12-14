/** @import { NewMediaTemplate, TemplateEntry } from "../types.ts" */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { renderVariableForm, initialValues, varKey } from "../lib/variable-form.js";
import { OBJECTIVES } from "../lib/objectives.js";
import { setProjectObjective } from "../timeline/ops.js";
import studio from "../controllers/studio.js";
import { getFs } from "../controllers/doc/shared.js";

const KIND_ICON = /** @type {Record<string, string>} */ ({ video: "clapperboard", image: "image", carousel: "layers" });
const TITLE_KEYS = ["title", "headline", "heading", "placeName", "coverTitle"];

const TYPES = [
  { kind: "video", label: "Video", icon: "clapperboard", desc: "Reels and shorts" },
  { kind: "carousel", label: "Carousel", icon: "layers", desc: "Multi-slide post" },
  { kind: "image", label: "Image", icon: "image", desc: "Cover or quote" },
];

/**
 * The template documents that make a project of this kind; a kind its
 * owner manages makes its projects elsewhere.
 * @param {string} kind
 * @param {TemplateEntry[]} documents
 * @returns {NewMediaTemplate[]}
 */
const templatesFor = (kind, documents) => {
  return documents.flatMap((entry) => {
    const templateKind = studio.templateKind(entry.kind);
    if (!templateKind || templateKind.creates !== kind || templateKind.manage) return [];
    return [{
      id: entry.id, name: entry.name, description: entry.description || templateKind.description, icon: templateKind.icon || KIND_ICON[kind] || "layout-template",
      variables: templateKind.variables.filter((v) => !v.advanced),
    }];
  });
};

export default defineComponent({
  tag: "studio-new-media-modal",
  style: true,
  props: {
    open: false,
    kind: "",
    step: "type",
    templateId: "",
    values: /** @type {import("@lightstart/light/types").TypeDefinition<Record<string, any>>} */ (T.object({ defaultValue: {} })),
    objective: "",
    creating: false,
    error: "",
    liveThumbs: /** @type {import("@lightstart/light/types").TypeDefinition<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    documents: /** @type {import("@lightstart/light/types").TypeDefinition<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    _lockedKind: T.boolean({ reactive: false, defaultValue: false }),
  },

  events: { "close": T.any() },

  async connected() {
    this._lockedKind = !!this.kind;
    this.step = this.kind ? "template" : "type";
    this.documents = await studio.templateEntries();
    if (this.kind) await this._loadLiveThumbs();
  },

  _templatesForKind() {
    return templatesFor(this.kind, this.documents);
  },

  async _loadLiveThumbs() {
    for (const t of this._templatesForKind()) {
      if (this.liveThumbs[t.id]) continue;
      const url = await studio.templatePreview(t.id, { width: 360 }).catch(() => null);
      if (url) this.liveThumbs = { ...this.liveThumbs, [t.id]: url };
    }
  },

  _template() {
    return this._templatesForKind().find((t) => t.id === this.templateId) || null;
  },

  /** @param {string} kind */
  _pickType(kind) {
    this.kind = kind;
    this.step = "template";
    this._loadLiveThumbs();
  },

  /** @param {NewMediaTemplate} t */
  async _pickTemplate(t) {
    this.templateId = t.id;
    const saved = await studio.templateDefaults(t.id);
    this.values = { ...initialValues(t.variables), ...saved };
    this.error = "";
    this.step = "config";
  },

  /**
   * @param {string} k
   * @param {unknown} v
   */
  _onChange(k, v) {
    this.values = { ...this.values, [k]: v };
    if (this.error) this.error = "";
  },

  /** @param {NewMediaTemplate | null} t */
  _valid(t) {
    return (t?.variables || [])
      .filter((v) => v.required)
      .every((v) => {
        const val = this.values[varKey(v)];
        return val !== undefined && val !== "";
      });
  },

  _back() {
    if (this.step === "config") this.step = "template";
    else if (this.step === "template" && !this._lockedKind) this.step = "type";
  },

  /**
   * @param {string} id
   * @param {Record<string, unknown>} values
   */
  _persist(id, values) {
    return studio.rememberTemplateDefaults(id, values);
  },

  async _create() {
    const t = this._template();
    if (!t) return;
    if (!this._valid(t)) { this.error = "Fill in the required fields."; return; }
    this.creating = true;
    this.error = "";
    try {
      const title = TITLE_KEYS.map((key) => this.values[key]).find((v) => typeof v === "string" && v.trim());
      const made = await studio.createProject({ name: String(title || t.name), templateId: t.id, inputs: this.values, open: true });
      if (made.ok === false) {
        this.error = made.errors?.join("; ") || "Failed to create.";
        this.creating = false;
        return;
      }
      await this._applyObjective(made.slug);
      await this._persist(t.id, this.values);
      this.creating = false;
      this._close();
    } catch (e) {
      this.error = e instanceof Error ? e.message : "Unexpected error.";
      this.creating = false;
    }
  },

  /** @param {string} [slug] */
  async _applyObjective(slug) {
    if (!this.objective || !slug) return;
    const fs = getFs();
    await setProjectObjective({ slug, fs, objective: this.objective }).catch(() => null);
  },

  _close() {
    this.open = false;
    this.$emit("close");
  },

  _renderTypePicker() {
    return html`
      <div class="nm-types">
        ${TYPES.map((ty) => html`
          <button class="nm-type" @click=${() => this._pickType(ty.kind)}>
            <lc-icon name=${ty.icon} size="26" class="nm-type-icon"></lc-icon>
            <span class="nm-type-label">${ty.label}</span>
            <span class="nm-type-desc">${ty.desc}</span>
          </button>
        `)}
      </div>
    `;
  },

  _renderTemplateGrid() {
    const list = this._templatesForKind();
    if (!list.length) return html`<div class="nm-empty">No ${this.kind} templates yet.</div>`;
    return html`
      <div class="cr-thumb-grid">
        ${list.map((t) => {
          const thumb = this.liveThumbs[t.id];
          return html`
          <button class="cr-thumb-card" @click=${() => this._pickTemplate(t)}>
            <div class="cr-thumb">
              ${thumb
                ? html`<img src=${thumb} alt="" loading="lazy" />`
                : html`<lc-icon name=${t.icon || "clapperboard"} size="28" class="nm-thumb-icon"></lc-icon>`}
            </div>
            <div class="nm-card-body">
              <div class="cr-thumb-name">${t.name}</div>
              <div class="nm-card-desc">${t.description || ""}</div>
            </div>
          </button>
        `;
        })}
      </div>
    `;
  },

  _renderConfig() {
    const t = this._template();
    if (!t) return html`<div class="nm-empty">Template not found.</div>`;
    return html`
      <div class="nm-config">
        ${this.liveThumbs[t.id] ? html`<div class="nm-config-thumb"><img src=${this.liveThumbs[t.id]} alt="" /></div>` : ""}
        ${t.description ? html`<div class="nm-config-desc">${t.description}</div>` : ""}
        ${renderVariableForm(t.variables, this.values, (k, v) => this._onChange(k, v))}
        <div class="nm-objective">
          <span class="nm-objective-label">Objective</span>
          <div class="nm-objective-chips">
            <button
              class="nm-chip ${this.objective ? "" : "nm-chip-active"}"
              @click=${() => { this.objective = ""; }}
            >None</button>
            ${OBJECTIVES.map((o) => html`
              <button
                class="nm-chip ${this.objective === o.id ? "nm-chip-active" : ""}"
                title=${o.description}
                @click=${() => { this.objective = o.id; }}
              >
                <lc-icon name=${o.icon} size="12"></lc-icon> ${o.label}
              </button>
            `)}
          </div>
        </div>
        ${this.error ? html`
          <div class="nm-error"><lc-icon name="alert-circle" size="12"></lc-icon> ${this.error}</div>
        ` : ""}
      </div>
    `;
  },

  render() {
    if (!this.open) return html``;
    const t = this.step === "config" ? this._template() : null;
    const title = this.step === "type" ? "Create new media"
      : this.step === "template" ? `Choose a ${this.kind} template`
        : (t?.name || "Configure");
    const canBack = this.step === "config" || (this.step === "template" && !this._lockedKind);
    return html`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          ${canBack ? html`
            <button class="nm-back" title="Back" @click=${() => this._back()}>
              <lc-icon name="arrow-left" size="15"></lc-icon>
            </button>
          ` : ""}
          <lc-icon name="plus" size="16"></lc-icon> ${title}
        </div>
        ${this.step === "type" ? this._renderTypePicker()
          : this.step === "template" ? this._renderTemplateGrid()
            : this._renderConfig()}
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${() => this._close()}>Cancel</lc-button>
          ${this.step === "config" ? html`
            <lc-button size="sm" variant="primary" ?disabled=${this.creating} @click=${() => this._create()}>
              ${this.creating
                ? html`<lc-icon name="loader" size="13"></lc-icon> Creating…`
                : html`<lc-icon name="sparkles" size="13"></lc-icon> Create`}
            </lc-button>
          ` : ""}
        </div>
      </lc-modal>
    `;
  },
});
