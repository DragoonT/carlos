/**
 * Trial variants modal: spawn A/B/C... variations of the current project for
 * Instagram Reel Trials. Shows the template's string inputs per row; each row
 * becomes a duplicated project with the changed text swapped in, all linked
 * to one experiment (the trial hub).
 */
import T from "@lightstart/light/types";
import { bump, projectsRevision } from "../lib/signals.js";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { createTrialVariants } from "../lib/trials.js";
import { dialogs } from "../../host/index.js";
import { open } from "../../uri.js";

/** @import { Prop } from "../types.ts" */
/** @import { LinkedProject } from "../types.ts" */

const LABELS = ["B", "C", "D", "E", "F"];

export default defineComponent({
  tag: "social-trial-variants-modal",
  props: {
    open: false,
    slug: "",
    project: /** @type {Prop<LinkedProject | null>} */ (T.object()),
    rows: /** @type {Prop<Record<string, string>[]>} */ (T.array({ defaultValue: [] })),
    creating: false,
  },

  events: { "close": T.any() },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("open") && this.open) this._reset();
  },

  /**
   * The project's text inputs, as its template kind declares them.
   * @returns {Array<{ key: string, label: string, current: string }>}
   */
  _fields() {
    return [];
  },

  _reset() {
    const fields = this._fields();
    const base = Object.fromEntries(fields.map((f) => [f.key, f.current]));
    this.rows = [{ ...base }];
    this.creating = false;
  },

  /**
   * @param {number} i
   * @param {string} key
   * @param {string} value
   */
  _setRow(i, key, value) {
    const rows = this.rows.slice();
    rows[i] = { ...rows[i], [key]: value };
    this.rows = rows;
  },

  _addRow() {
    if (this.rows.length >= LABELS.length) return;
    const fields = this._fields();
    const base = Object.fromEntries(fields.map((f) => [f.key, f.current]));
    this.rows = [...this.rows, { ...base }];
  },

  /** @param {number} i */
  _removeRow(i) {
    this.rows = this.rows.filter((/** @type {Record<string, string>} */ _, /** @type {number} */ idx) => idx !== i);
  },

  _close() {
    this.open = false;
    this.$emit("close");
  },

  async _create() {
    if (this.creating || !this.rows.length) return;
    this.creating = true;
    try {
      const variations = this.rows.map((row, i) => ({
        label: LABELS[i],
        overrides: { ...row },
      }));
      const result = await createTrialVariants({ slug: this.slug, variations });
      if (!result) return;
      bump(projectsRevision);
      const unswapped = result.created.filter((c) =>
        c.swapped === 0 && Object.keys(variations.find((v) => v.label === c.variant)?.overrides || {}).length);
      dialogs.notify({
        title: `${result.created.length + 1} trial variants ready`,
        body: unswapped.length
          ? `Variant${unswapped.length === 1 ? "" : "s"} ${unswapped.map((c) => c.variant).join(", ")}: text was hand-edited, update the copies manually.`
          : "Open the experiment to manage projects, posts and results per variant.",
        kind: "info",
      });
      this._close();
      open(`social://experiment/${result.experimentId}`);
    } finally {
      this.creating = false;
    }
  },

  render() {
    if (!this.open) return html``;
    const fields = this._fields();
    const rows = this.rows;
    return html`
      <lc-modal size="lg" ?open=${this.open} @modal-close=${() => this._close()}>
        <div slot="header" class="flex items-center gap-2 text-sm font-semibold">
          <lc-icon name="flask-conical" size="16"></lc-icon> Create trial variants
        </div>
        <div class="flex flex-col gap-3">
          <p class="m-0 text-xs text-muted">
            Each row becomes a copy of this project with the changed text swapped in.
            All variants join one experiment: render each, post as a Reel Trial, log results.
          </p>

          <div class="flex flex-col gap-1.5 p-2.5 rounded border border-dim bg-surface-dark">
            <div class="text-[11px] font-semibold text-muted">A · this project</div>
            ${fields.length ? fields.map((f) => html`
              <div class="text-xs"><span class="text-muted">${f.label}:</span> <span class="text-default">${f.current}</span></div>
            `) : html`<div class="text-[11px] text-muted italic">No template text fields to vary. Copies will be exact duplicates to edit by hand.</div>`}
          </div>

          ${rows.map((row, i) => html`
            <div class="flex flex-col gap-2 p-2.5 rounded border border-dim bg-surface">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold text-default">${LABELS[i]}</span>
                <button class="p-1 rounded text-muted hover:text-danger cursor-pointer" title="Remove"
                  @click=${() => this._removeRow(i)}>
                  <lc-icon name="trash-2" size="12"></lc-icon>
                </button>
              </div>
              ${fields.map((f) => html`
                <div class="flex flex-col gap-1">
                  <label class="text-[10px] text-muted">${f.label}</label>
                  <textarea rows="2"
                    class="w-full text-xs px-2 py-1.5 rounded border border-dim bg-surface-darker text-default resize-y"
                    .value=${row[f.key] ?? ""}
                    @input=${(e) => this._setRow(i, f.key, e.target.value)}></textarea>
                </div>
              `)}
            </div>
          `)}

          <lc-button size="sm" variant="ghost" ?disabled=${rows.length >= LABELS.length} @click=${() => this._addRow()}>
            <lc-icon name="plus" size="12"></lc-icon> Add variation
          </lc-button>
        </div>
        <div slot="footer">
          <lc-button size="sm" variant="ghost" @click=${() => this._close()}>Cancel</lc-button>
          <lc-button size="sm" variant="primary" ?disabled=${this.creating || !rows.length} @click=${() => this._create()}>
            ${this.creating ? "Creating…" : `Create ${rows.length} variant${rows.length === 1 ? "" : "s"}`}
          </lc-button>
        </div>
      </lc-modal>
    `;
  },
});
