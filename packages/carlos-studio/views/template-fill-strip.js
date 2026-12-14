import { html } from "@lightstart/light/html";
import studio from "../controllers/studio.js";
import T from "@lightstart/light/types";
import { defineComponent } from "@lightstart/light";
import { sampleData } from "../templates/doc/kind.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */

/**
 * The pages a template output fills from its kind's sample, drawn small, with
 * what the fill had to cap or drop. Reloads when the template is saved (`savedAt`).
 */
export default defineComponent({
  tag: "studio-template-fill-strip",
  style: true,
  props: {
    templateId: "",
    output: "",
    lengths: /** @type {Prop<Record<string, number> | null>} */ (T.object({ attribute: false, defaultValue: null })),
    savedAt: 0,
    _thumbs: /** @type {Prop<Array<string | null>>} */ (T.array({ defaultValue: [] })),
    _warnings: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [] })),
    _pending: false,
    _seq: T.number({ reactive: false, defaultValue: 0 }),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (["templateId", "output", "lengths", "savedAt"].some((key) => changedProps.has(key))) return this._load();
  },

  async _load() {
    const seq = ++this._seq;
    if (!this.templateId || !this.output) return;
    this._pending = true;
    const lengths = /** @type {Record<string, number>} */ (this.lengths ?? {});
    const doc = await studio.loadTemplate(this.templateId).catch(() => null);
    const kind = doc ? studio.templateKind(doc.manifest.kind) : null;
    const filled = kind ? await studio.fillTemplate({ templateId: this.templateId, inputs: sampleData(kind, lengths), outputs: [this.output] }).catch(() => null) : null;
    if (seq !== this._seq) return;
    const pages = filled?.outputs[this.output]?.pages ?? [];
    this._warnings = filled?.warnings ?? [];
    const thumbs = await Promise.all(pages.map((_, page) => studio.templatePreview(this.templateId, { output: this.output, page, lengths, width: 120 })));
    if (seq !== this._seq) return;
    this._thumbs = thumbs;
    this._pending = false;
  },

  render() {
    const count = this._thumbs.length;
    return html`
      <div class="tfs-head">
        <span>The sample fills ${count} ${count === 1 ? "page" : "pages"}</span>
        ${this._pending ? html`<lc-icon name="loader-circle" size="11" class="animate-spin"></lc-icon>` : ""}
      </div>
      <div class="tfs-pages">
        ${this._thumbs.map((url, i) => url
          ? html`<img class="tfs-page" src=${url} alt=${`Page ${i + 1}`} title=${`Page ${i + 1}`}>`
          : html`<div class="tfs-page tfs-empty">${i + 1}</div>`)}
      </div>
      ${this._warnings.map((w) => html`<div class="tfs-warning">${w}</div>`)}
    `;
  },
});
