import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { getSnippet } from "../snippets/registry.js";
import { renderVariableForm, initialValues } from "../lib/variable-form.js";
import studio from "../controllers/studio.js";

/** @import { VariableSpec } from "../types.ts" */

const DEBOUNCE_MS = 150;

export default defineComponent({
  tag: "studio-snippet-fill-modal",
  style: true,
  props: {
    open: false,
    snippetId: "",
    values: /** @type {import("@lightstart/light/types").TypeDefinition<Record<string, any>>} */ (T.object({ defaultValue: {} })),
    previewUrl: "",
    rendering: false,
    _previewTimer: T.number({ reactive: false, defaultValue: 0 }),
  },

  events: {
    "insert": T.object({ snippetId: T.string(), inputs: T.any() }),
    "close": T.any(),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has?.("open") && this.open) {
      const snip = getSnippet(this.snippetId);
      this.values = initialValues(/** @type {VariableSpec[]} */ (snip?.inputs) || []);
      this.previewUrl = "";
      queueMicrotask(() => this._schedulePreview());
    }
    if (changedProps.has?.("snippetId") && this.open) {
      const snip = getSnippet(this.snippetId);
      this.values = initialValues(/** @type {VariableSpec[]} */ (snip?.inputs) || []);
      this.previewUrl = "";
      this._schedulePreview();
    }
  },

  disconnected() {
    if (this._previewTimer) { clearTimeout(this._previewTimer); this._previewTimer = 0; }
  },

  /**
   * @param {string} key
   * @param {unknown} value
   */
  _onChange(key, value) {
    this.values = { ...this.values, [key]: value };
    this._schedulePreview();
  },

  _schedulePreview() {
    if (this._previewTimer) clearTimeout(this._previewTimer);
    this._previewTimer = window.setTimeout(() => this._renderPreview(), DEBOUNCE_MS);
  },

  async _renderPreview() {
    const snip = getSnippet(this.snippetId);
    if (typeof snip?.build !== "function") return;
    this.rendering = true;
    try {
      const url = await studio.snippetPreview(snip, this.values);
      this.previewUrl = url;
    } catch (e) {
      console.warn("[studio/snippet-preview] failed:", e instanceof Error ? e.message : e);
    }
    this.rendering = false;
  },

  _close() { this.open = false; this.$emit("close"); },

  _insert() {
    if (!this.snippetId) return;
    this.$emit("insert", { snippetId: this.snippetId, inputs: this.values });
    this._close();
  },

  render() {
    if (!this.open) return html``;
    const snip = getSnippet(this.snippetId);
    if (!snip) return html``;
    return html`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name=${snip.icon || "sparkles"} size="16"></lc-icon>
          ${snip.name}
        </div>
        <div class="sf-grid">
          <div class="sf-form">
            ${snip.description ? html`<div class="sf-desc">${snip.description}</div>` : ""}
            ${renderVariableForm(/** @type {VariableSpec[]} */ (snip.inputs) || [], this.values, (k, v) => this._onChange(k, v))}
          </div>
          <div class="sf-preview-wrap">
            <div class="sf-preview-label">
              Preview ${this.rendering ? html`<span class="sf-rendering">rendering…</span>` : ""}
            </div>
            <div class="sf-preview-frame">
              ${this.previewUrl
                ? html`<img src=${this.previewUrl} alt="Snippet preview" />`
                : html`<div class="sf-preview-empty">Preparing preview…</div>`}
            </div>
          </div>
        </div>
        <div slot="footer" class="flex items-center justify-end gap-2">
          <lc-button size="sm" variant="ghost" @click=${() => this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" @click=${() => this._insert()}>
            <lc-icon name="check" size="13"></lc-icon> Insert
          </lc-button>
        </div>
      </lc-modal>
    `;
  },
});
