/**
 * Experiment detail: editable hypothesis/variable/variants, side-by-side
 * variant comparison (n / avg views / avg ER + bar chart), per-variant post
 * lists, and a conclusion. Autosaves like the post editor.
 */
import T from "@lightstart/light/types";
import { onRevision, projectsRevision } from "../lib/signals.js";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { getExperiment, saveExperiment, deleteExperiment, VERDICTS, verdictMeta } from "../lib/store.js";
import { experimentSummary, latestSnapshot, compactNumber, formatER } from "../../lib/social-metrics.js";
import { dialogs } from "../../host/index.js";
import studio from "../../controllers/studio.js";
import social from "../controllers/social.js";
import { hasBacking } from "../lib/storage.js";
import { open } from "../../uri.js";
import { contentChanged, contentIndexChanged, onChange } from "../../host/signals.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop } from "../types.ts" */
/** @import { Post, SocialExperiment } from "../types.ts" */
/** @import { LinkedProject } from "../types.ts" */

export default defineComponent({
  tag: "social-experiment-detail-view",
  props: {
    _saveTimer: /** @type {Prop<ReturnType<typeof setTimeout> | undefined>} */ (T.object({ reactive: false })),
    uri: "",
    experimentId: "",
    experiment: /** @type {Prop<SocialExperiment | null>} */ (T.object()),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    projects: /** @type {Prop<LinkedProject[]>} */ (T.array({ defaultValue: [] })),
    saving: false,
    error: "",
    verdictDraft: "",
    verdictNotes: "",
  },

  async _loadProjects() {
    const expId = this.experiment?.id;
    if (!hasBacking() || !expId) { this.projects = []; return; }
    try {
      const all = await studio.listProjects();
      this.projects = /** @type {LinkedProject[]} */ (/** @type {unknown} */ (all.filter((p) => p.experimentId === expId)));
    } catch { this.projects = []; }
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    await social.refresh();
    this.experimentId = this._idFromUri(this.uri);
    await this._load();
    this.$own([
      contentChanged.on(() => this._reload()),
      onRevision(projectsRevision, () => this._loadProjects()),
    ]);
    this.$own(onChange(contentIndexChanged, () => this._reload()));
  },

  disconnected() {
    if (this._saveTimer) clearTimeout(this._saveTimer);
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("uri")) {
      const id = this._idFromUri(this.uri);
      if (id !== this.experimentId) { this.experimentId = id; this._load(); }
    }
  },

  /** @param {string} uri */
  _idFromUri(uri) {
    const m = String(uri || "").match(/social:\/\/experiment\/([^?]+)/);
    return m ? decodeURIComponent(m[1]) : "";
  },

  async _load() {
    this.error = "";
    if (!this.experimentId) return;
    const exp = await getExperiment(this.experimentId);
    if (!exp) { this.error = `Experiment ${this.experimentId} not found.`; return; }
    this.experiment = exp;
    this.verdictDraft = exp.decision?.verdict || "";
    this.verdictNotes = exp.decision?.notes || exp.conclusion || "";
    this._loadProjects();
  },

  async _reload() {
    if (!this.experimentId) return;
    const fresh = await getExperiment(this.experimentId);
    if (fresh) this.experiment = fresh;
    this._loadProjects();
  },

  /** @param {Partial<SocialExperiment>} patch */
  _patch(patch) {
    this.experiment = /** @type {SocialExperiment} */ ({ ...(this.experiment || {}), ...patch });
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => this._save(), 600);
  },

  async _save() {
    const exp = this.experiment;
    if (!exp?.id) return;
    this.saving = true;
    try { await saveExperiment(exp); }
    catch (e) { this.error = /** @type {{ message?: string }} */ (e)?.message || String(e); }
    this.saving = false;
  },

  _conclude() {
    if (!this.verdictDraft) return;
    this._patch({
      status: "concluded",
      conclusion: this.verdictNotes,
      decision: { verdict: /** @type {"keep" | "kill" | "scale"} */ (this.verdictDraft), notes: this.verdictNotes, at: new Date().toISOString() },
    });
  },

  _reopen() {
    this.verdictDraft = "";
    this._patch({ status: "running", decision: null });
  },

  async _delete() {
    const exp = this.experiment;
    if (!exp?.id) return;
    if (!(await dialogs.confirm(`Delete experiment "${exp.title}"? Posts keep their data.`))) return;
    await deleteExperiment(exp.id);
    open("social://experiments");
  },

  /**
   * @param {number} idx
   * @param {string} value
   */
  _setVariant(idx, value) {
    const exp = this.experiment;
    const variants = [...(exp?.variants || [])];
    variants[idx] = value;
    this._patch({ variants });
  },

  _addVariant() {
    const exp = this.experiment;
    const variants = [...(exp?.variants || [])];
    variants.push(String.fromCharCode(65 + variants.length));
    this._patch({ variants });
  },

  /** @param {number} idx */
  _removeVariant(idx) {
    const exp = this.experiment;
    this._patch({ variants: (exp?.variants || []).filter((/** @type {string} */ _, /** @type {number} */ i) => i !== idx) });
  },

  /** @param {Post} post */
  _openPost(post) {
    open(`social://post/${post.id}`);
  },

  /** @param {Post} post */
  _renderPostRow(post) {
    const snap = latestSnapshot(post);
    return html`
      <div class="flex items-center justify-between gap-2 px-2 py-1 rounded hover:bg-surface-light cursor-pointer text-xs"
        @click=${() => this._openPost(post)}>
        <span class="truncate text-default">${post.title || "Untitled"}</span>
        <span class="text-[10px] text-muted whitespace-nowrap">
          ${post.postedAt ? new Date(post.postedAt).toLocaleDateString() : "not posted"}
          ${snap ? html` · ${compactNumber(snap.views)} views` : ""}
        </span>
      </div>
    `;
  },

  render() {
    const exp = this.experiment;
    if (!exp) return html`
      <div class="w-full h-full flex items-center justify-center text-muted text-sm">
        ${this.error || "Loading experiment…"}
      </div>
    `;
    const summary = experimentSummary(exp, this.posts);
    const measured = summary.variants.filter((v) => v.n > 0);
    const chartData = measured.map((v) => ({ label: v.label, value: v.avgViews }));
    const running = exp.status === "running";
    /** @type {Record<string, LinkedProject[]>} */
    const projectsByVariant = {};
    for (const p of this.projects)
      (projectsByVariant[p.variant || ""] ||= []).push(p);

    return html`
      <div class="block w-full h-full overflow-y-auto bg-surface">
        <div class="max-w-[900px] mx-auto px-8 pt-6 pb-16 flex flex-col gap-5">
          <header class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex items-start gap-3 flex-1 min-w-0">
              <a class="inline-flex items-center gap-1 text-primary text-xs cursor-pointer mt-2 hover:underline whitespace-nowrap"
                @click=${() => open("social://experiments")}>
                <lc-icon name="arrow-left" size="12"></lc-icon> Experiments
              </a>
              <div class="flex-1 min-w-0">
                <input type="text" class="bg-transparent border-0 outline-none text-2xl font-semibold text-default w-full"
                  placeholder="Experiment title"
                  .value=${exp.title || ""}
                  @input=${(e) => this._patch({ title: e.target.value })} />
                <div class="flex items-center gap-2 mt-1">
                  <lc-tag size="sm" variant=${running ? "warning" : "success"}>${running ? "Running" : "Concluded"}</lc-tag>
                  ${exp.decision ? html`
                    <lc-tag size="sm" variant=${verdictMeta(exp.decision.verdict)?.variant || "default"}>
                      ${verdictMeta(exp.decision.verdict)?.label || exp.decision.verdict}
                    </lc-tag>
                  ` : ""}
                  ${this.saving ? html`<span class="text-[10px] text-muted">Saving…</span>` : ""}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <lc-button size="sm" variant="ghost" @click=${() => this._delete()}>
                <lc-icon name="trash-2" size="13"></lc-icon>
              </lc-button>
            </div>
          </header>

          <lc-card icon="flask-conical" heading="Setup" padding="md" gap="md">
          <div class="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            <div class="flex flex-col gap-1.5">
              <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Hypothesis</label>
              <lc-textarea rows="3" fullWidth resize="vertical"
                placeholder="e.g. Question hooks get higher engagement than statements"
                .value=${exp.hypothesis || ""}
                @input=${(/** @type {any} */ e) => this._patch({ hypothesis: e.detail.value })}></lc-textarea>
              <label class="text-[11px] font-semibold uppercase tracking-wider text-muted mt-2">Weeks to run</label>
              <lc-input size="sm" type="number" min="1" max="12" data-duration
                .value=${String(exp.durationWeeks)}
                @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._patch({ durationWeeks: Math.max(1, Math.floor(Number(e.detail.value)) || exp.durationWeeks) })}></lc-input>
            </div>
            <div class="flex flex-col gap-3">
              <div class="flex flex-col gap-1.5">
                <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Variable tested</label>
                <lc-input size="sm" fullWidth placeholder="e.g. hook style"
                  .value=${exp.variable || ""}
                  @input=${(/** @type {any} */ e) => this._patch({ variable: e.detail.value })}></lc-input>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-[11px] font-semibold uppercase tracking-wider text-muted">Variants</label>
                <div class="flex flex-col gap-1">
                  ${(exp.variants || []).map((v, i) => html`
                    <div class="flex items-center gap-1.5">
                      <input type="text" class="bg-surface-darker border border-dim rounded px-2 py-1 text-xs text-default flex-1"
                        .value=${v}
                        @change=${(e) => this._setVariant(i, e.target.value)} />
                      <button class="text-muted hover:text-danger" title="Remove variant"
                        @click=${() => this._removeVariant(i)}>
                        <lc-icon name="x" size="12"></lc-icon>
                      </button>
                    </div>
                  `)}
                  <lc-button size="xs" variant="ghost" @click=${() => this._addVariant()}>
                    <lc-icon name="plus" size="11"></lc-icon> Add variant
                  </lc-button>
                </div>
              </div>
            </div>
          </div>

          </lc-card>

          <lc-card icon="chart-bar" heading="Results" padding="md" gap="md">
            <span slot="actions" class="text-xs text-muted">${summary.total} post${summary.total === 1 ? "" : "s"}</span>
            ${measured.length ? html`
              <lc-bar-chart .data=${chartData} height="140" showLabels showValues variant="primary"></lc-bar-chart>
            ` : ""}
            <div class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
              ${summary.variants.map((v) => html`
                <lc-card padding="sm" gap="sm">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-semibold text-default">${v.label}</span>
                    <span class="text-[10px] text-muted">${v.n} post${v.n === 1 ? "" : "s"}</span>
                  </div>
                  <div class="flex items-center gap-4 text-xs">
                    <span><span class="text-default font-semibold">${compactNumber(v.avgViews)}</span> <span class="text-muted">avg views</span></span>
                    <span><span class="text-default font-semibold">${formatER(v.avgER)}</span> <span class="text-muted">avg ER</span></span>
                  </div>
                  ${(projectsByVariant[v.label] || []).map((p) => html`
                    <div class="flex items-center justify-between gap-2 px-2 py-1 rounded bg-surface-dark border border-dim text-xs">
                      <span class="inline-flex items-center gap-1.5 truncate min-w-0">
                        <lc-icon name=${p.kind === "carousel" ? "layers" : p.kind === "image" ? "image" : "clapperboard"} size="11"></lc-icon>
                        <span class="truncate text-default">${p.name}</span>
                      </span>
                      <a class="text-primary hover:underline cursor-pointer whitespace-nowrap"
                        @click=${() => open(`studio://project/${p.slug}`)}>Open</a>
                    </div>
                  `)}
                  ${v.posts.length ? html`
                    <div class="flex flex-col border-t border-dim pt-1">
                      ${v.posts.map((p) => this._renderPostRow(p))}
                    </div>
                  ` : html`<div class="text-[10px] text-muted">${(projectsByVariant[v.label] || []).length ? "Render the project, then create a post from it." : "Assign posts via the post editor's Strategy card."}</div>`}
                </lc-card>
              `)}
            </div>
            ${summary.unassigned.length ? html`
              <lc-card padding="sm" gap="sm">
                <span class="text-[11px] font-semibold text-muted">Unassigned variant (${summary.unassigned.length})</span>
                <div class="flex flex-col">${summary.unassigned.map((p) => this._renderPostRow(p))}</div>
              </lc-card>
            ` : ""}
          </lc-card>

          ${exp.decision ? html`
            <lc-card padding="md" gap="sm">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <lc-tag variant=${verdictMeta(exp.decision.verdict)?.variant || "default"}>
                    <lc-icon name=${verdictMeta(exp.decision.verdict)?.icon || "check"} size="12"></lc-icon>
                    ${verdictMeta(exp.decision.verdict)?.label || exp.decision.verdict}
                  </lc-tag>
                  ${exp.decision.at ? html`<span class="text-[10px] text-muted">Concluded ${new Date(exp.decision.at).toLocaleDateString()}</span>` : ""}
                </div>
                <lc-button size="xs" variant="ghost" @click=${() => this._reopen()}>
                  <lc-icon name="rotate-ccw" size="11"></lc-icon> Reopen
                </lc-button>
              </div>
              ${exp.decision.notes ? html`<div class="text-xs text-default leading-relaxed whitespace-pre-wrap">${exp.decision.notes}</div>` : ""}
            </lc-card>
          ` : html`
            <div class="flex flex-col gap-1.5">
              <lc-card icon="flag" heading="Verdict" padding="md" gap="md">
                <div class="flex items-center gap-2 flex-wrap">
                  ${VERDICTS.map((v) => html`
                    <lc-button size="sm" variant=${this.verdictDraft === v.id ? v.variant : "ghost"}
                      @click=${() => this.verdictDraft = v.id}>
                      <lc-icon name=${v.icon} size="13"></lc-icon> ${v.label}
                    </lc-button>
                  `)}
                  ${this.verdictDraft ? html`<span class="text-[11px] text-muted">${verdictMeta(this.verdictDraft)?.hint}</span>` : ""}
                </div>
                <lc-textarea rows="3" fullWidth resize="vertical"
                  placeholder="What did you learn? What's the next experiment?"
                  .value=${this.verdictNotes}
                  @input=${(/** @type {any} */ e) => this.verdictNotes = e.detail.value}></lc-textarea>
                <div class="flex items-center gap-2">
                  <lc-button size="sm" variant="primary" ?disabled=${!this.verdictDraft}
                    @click=${() => this._conclude()}>
                    <lc-icon name="flag" size="13"></lc-icon> Conclude experiment
                  </lc-button>
                  ${!running ? html`
                    <lc-button size="sm" variant="ghost" @click=${() => this._reopen()}>Reopen</lc-button>
                  ` : ""}
                </div>
              </lc-card>
            </div>
          `}
        </div>
      </div>
    `;
  },
});
