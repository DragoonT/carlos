/**
 * One series: its cadence, account and template, the next edition with its
 * entries, the editions coming up and the ones already published with their reach.
 */
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { dialogs } from "../../../host/index.js";
import { pickColorFromName } from "../../../lib/color-hash.js";
import { renderVariableForm, varKey } from "../../../lib/variable-form.js";
import { run } from "../../../commands.js";
import series from "../controllers/series.js";
import studio from "../../../controllers/studio.js";
import social from "../../../social/controllers/social.js";
import { STATUS_META, isOpen } from "../lib/editions.js";
import { formatDay, formatWhen } from "../lib/format.js";
import { loadRunningUnits, runningUnits } from "../lib/units.js";

/** @import { Prop, Series, SeriesEdition, VariableSpec } from "../../../types.ts" */
/** @import { SocialProfile } from "../../../social/types.ts" */
/** @import { TableRow } from "@lightstart/components/types.ts" */

const SAVE_DELAY_MS = 400;
const SLOTS = 5;
const PREVIEW_PAGES = 12;
const READY = new Set(["filled", "rendering", "rendered", "approved", "failed"]);
const EDITABLE = new Set(["listed", "filled", "rendered", "failed"]);
const PLANNING_CONTROLLER = new URL("../../planning/controllers/planning.js", import.meta.url).href;

/**
 * The planning controller when that unit runs, or null.
 * @returns {Promise<{ ideasReady?: () => Array<Record<string, unknown>>, saveIdea?: (idea: Record<string, unknown>) => Promise<unknown> } | null>}
 */
const planning = async () => {
  if (!runningUnits().includes("planning")) return null;
  try {
    const mod = /** @type {{ default?: { ideasReady?: () => Array<Record<string, unknown>>, saveIdea?: (idea: Record<string, unknown>) => Promise<unknown> } }} */ (
      /** @type {unknown} */ (await import(/* @vite-ignore */ PLANNING_CONTROLLER))
    );
    return mod.default ?? null;
  } catch {
    return null;
  }
};

const PAST_COLUMNS = [
  { name: "edition", label: "Edition" },
  { name: "published", label: "Published" },
  { name: "reach", label: "Reach", align: "right" },
  {
    name: "vs",
    label: "vs avg",
    align: "right",
    render: (/** @type {unknown} */ value) => (value ? html`<span class=${String(value).startsWith("+") ? "series-up" : "series-down"}>${value}</span>` : ""),
  },
];

/** @param {unknown} error */
const report = (error) => dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });

/** @param {unknown} src */
const drawable = (src) => (typeof src === "string" && /^(https?:|data:|blob:)/.test(src) ? src : "");

/** @param {SeriesEdition} edition */
const statusBadge = (edition) => {
  const meta = STATUS_META[edition.status];
  return html`<lc-badge soft dot variant=${meta.variant}>${meta.label}</lc-badge>`;
};

/** @param {number} ratio */
const versus = (ratio) => {
  const pct = Math.round((ratio - 1) * 100);
  return `${pct >= 0 ? "+" : ""}${pct}%`;
};

/** @param {VariableSpec[]} fields */
const listFieldOf = (fields) => fields.find((field) => field.type === "list") ?? null;

/** @param {VariableSpec | null} list @param {Record<string, unknown>} inputs */
const entriesOf = (list, inputs) => {
  const value = list ? inputs[varKey(list)] : null;
  return Array.isArray(value) ? /** @type {Array<Record<string, unknown>>} */ (value) : [];
};

/** @param {VariableSpec | null} list */
const thumbKey = (list) => {
  const items = list?.itemSchema || [];
  const media = items.find((item) => item.media === "image") ?? items.find((item) => /photo|image/i.test(varKey(item)));
  return media ? varKey(media) : "";
};

export default defineComponent({
  tag: "series-detail-view",
  style: true,
  props: {
    seriesId: "",
    series: /** @type {Prop<Series[]>} */ (T.array({ defaultValue: [], sync: "series" })),
    busy: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {}, sync: "series" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    _templateNames: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
    _draft: /** @type {Prop<Record<string, unknown> | null>} */ (T.object({ defaultValue: null })),
    _draftAt: "",
    _inputsOpen: false,
    _previewOpen: false,
    _previewPending: false,
    _previewUrls: /** @type {Prop<string[]>} */ (T.array({ defaultValue: [] })),
    _ideasOpen: false,
    _ideas: /** @type {Prop<Array<Record<string, unknown>>>} */ (T.array({ defaultValue: [] })),
    _saveTimer: T.number({ reactive: false, defaultValue: 0 }),
    _listed: /** @type {Prop<Set<string>>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  connected() {
    this._listed = new Set();
    this.$own(() => clearTimeout(this._saveTimer));
    loadRunningUnits().then(() => this.$requestUpdate()).catch(() => {});
    studio.templateEntries().then((entries) => {
      this._templateNames = Object.fromEntries(entries.map((entry) => [entry.id, entry.name]));
    }).catch(() => {});
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (!changedProps.has("seriesId") && !changedProps.has("series")) return;
    const current = this._series();
    if (!current || this._listed.has(current.id)) return;
    this._listed.add(current.id);
    series.ensureUpcoming(current).catch(report);
  },

  /** @returns {Series | null} */
  _series() {
    return this.series.find((s) => s.id === this.seriesId) ?? null;
  },

  /** @param {Series} current @param {boolean} auto */
  _setMode(current, auto) {
    series.saveSeries({ ...current, mode: auto ? "auto" : "review" }).catch(report);
  },

  /** @param {Series} current */
  _runNow(current) {
    run("series.runNow", { id: current.id });
  },

  /**
   * @param {Series} current
   * @param {string} at
   * @param {Partial<SeriesEdition>} patch
   */
  _write(current, at, patch) {
    const known = current.editions.some((e) => Date.parse(e.at) === Date.parse(at));
    return known ? series.setEdition(current.id, at, patch) : series.addEdition(current.id, at, patch);
  },

  /**
   * @param {Series} current
   * @param {SeriesEdition} edition
   * @param {Record<string, unknown>} values
   */
  _editInputs(current, edition, values) {
    this._draft = values;
    this._draftAt = edition.at;
    clearTimeout(this._saveTimer);
    this._saveTimer = window.setTimeout(() => {
      this._write(current, edition.at, { inputs: values }).catch(report);
    }, SAVE_DELAY_MS);
  },

  /** @param {Series} current @param {SeriesEdition} edition @param {"approveEdition" | "unapproveEdition" | "skipEdition" | "retryEdition"} action */
  _act(current, edition, action) {
    series[action](current.id, edition.at).catch(report);
  },

  /** @param {Series} current @param {SeriesEdition} edition */
  async _preview(current, edition) {
    if (!current.templateId) return;
    const source = series.source(current.sourceId);
    const kind = current.kind ? studio.templateKind(current.kind) : null;
    if (!source || !kind) return;
    this._previewOpen = true;
    this._previewPending = true;
    this._previewUrls = [];
    try {
      const inputs = await source.inputs(current, edition);
      const output = Object.keys(kind.outputs).find((name) => !kind.outputs[name].preview) ?? Object.keys(kind.outputs)[0];
      const filled = await studio.fillTemplate({ templateId: current.templateId, inputs, outputs: [output] });
      const count = Math.min(PREVIEW_PAGES, filled.outputs[output]?.pages.length ?? 0);
      const urls = await Promise.all(Array.from({ length: count }, (_, page) =>
        studio.templatePreview(String(current.templateId), { output, page, data: filled.data, width: 240 })));
      this._previewUrls = urls.filter((url) => typeof url === "string");
    } catch (error) {
      report(error);
    } finally {
      this._previewPending = false;
    }
  },

  /** @param {Series} current @param {SeriesEdition | null} next @returns {SeriesEdition | null} */
  _ideaTarget(current, next) {
    const open = current.editions.filter((e) => (e.status === "listed" || e.status === "filled") && !e.ideaId && Date.parse(e.at) > Date.now());
    if (next && !next.ideaId && (next.status === "listed" || next.status === "filled")) return next;
    return open[0] ?? null;
  },

  async _openIdeas() {
    const controller = await planning();
    if (!controller?.ideasReady) return;
    this._ideas = controller.ideasReady();
    this._ideasOpen = true;
  },

  /**
   * Copies an idea into an edition: its title as the edition's title, its
   * hook as the first entry, and links the two both ways.
   * @param {Series} current
   * @param {SeriesEdition} edition
   * @param {Record<string, unknown>} idea
   */
  async _linkIdea(current, edition, idea) {
    const fields = series.sourceFields(current);
    const list = listFieldOf(fields);
    const titleField = fields.find((field) => field.type === "text");
    /** @type {Record<string, unknown>} */
    const inputs = { ...edition.inputs };
    const title = String(idea.title || "");
    if (titleField) inputs[varKey(titleField)] = title;
    const firstKey = (list?.itemSchema || []).map(varKey).find(Boolean);
    const hook = String(idea.hook || "");
    if (list && firstKey && hook) {
      const entries = [...entriesOf(list, inputs)];
      entries[0] = { ...(entries[0] || {}), [firstKey]: hook };
      inputs[varKey(list)] = entries;
    }
    this._ideasOpen = false;
    try {
      await this._write(current, edition.at, { inputs, ideaId: String(idea.id || "") });
      const controller = await planning();
      await controller?.saveIdea?.({ ...idea, seriesId: current.id, editionAt: edition.at });
    } catch (error) {
      report(error);
    }
  },

  /** @param {Series} current @param {SeriesEdition} target */
  _renderIdeasModal(current, target) {
    return html`
      <lc-modal size="md" ?open=${this._ideasOpen} @modal-close=${() => {
        this._ideasOpen = false;
      }}>
        <div slot="header" class="series-modal-title"><lc-icon name="lightbulb" size="16"></lc-icon> Add from Ideas</div>
        <p class="series-muted">For ${formatWhen(target.at, current.cadence.tz)}. The idea's title becomes the edition's title and its hook the first entry.</p>
        ${this._ideas.length
          ? this._ideas.map((idea) => html`
            <lc-list-row flat size="sm" icon="lightbulb" data-idea=${String(idea.id || "")} label=${String(idea.title || "Untitled idea")} hint=${String(idea.hook || "")}
              @select=${() => this._linkIdea(current, target, idea)}></lc-list-row>`)
          : html`<lc-empty-state size="sm" icon="lightbulb" title="No scripted ideas" description="An idea shows here once it is scripted and has no project yet."></lc-empty-state>`}
      </lc-modal>`;
  },

  /** @param {Series} current */
  _renderAccount(current) {
    const profile = this.profiles.find((p) => p.id === current.accountId);
    if (!profile) return html`<span class="series-value">No account</span>`;
    return html`<span class="series-value series-account"><span class="series-dot" style="background:${pickColorFromName(profile.id)}"></span>@${String(profile.handle || profile.displayName).replace(/^@/, "")}</span>`;
  },

  /** @param {Series} current */
  _template(current) {
    if (!current.templateId) return "No template";
    return this._templateNames[current.templateId] || current.templateId;
  },

  /** @param {Series} current */
  _renderSummary(current) {
    const auto = current.mode === "auto";
    const running = !!this.busy[current.id];
    return html`
      <lc-card class="series-summary" icon="repeat" heading=${current.title} padding="md">
        <div slot="actions" class="series-actions">
          <lc-switch size="sm" label="Auto-publish" data-mode ?checked=${auto} @change=${(/** @type {CustomEvent} */ e) => this._setMode(current, !!e.detail.checked)}></lc-switch>
          <lc-button size="sm" variant="primary" ?disabled=${running} @click=${() => this._runNow(current)}>
            <lc-icon name=${running ? "loader" : "play"} size="13"></lc-icon> ${running ? "Running" : "Run now"}
          </lc-button>
        </div>
        <div class="series-columns-3">
          <div class="series-column" data-column="cadence">
            <span class="series-label">Cadence</span>
            <span class="series-value">${series.describeCadence(current.cadence)}</span>
          </div>
          <div class="series-column" data-column="account">
            <span class="series-label">Account</span>
            ${this._renderAccount(current)}
          </div>
          <div class="series-column" data-column="template">
            <span class="series-label">Template</span>
            <span class="series-value">${this._template(current)}</span>
          </div>
        </div>
        ${current.enabled ? nothing : html`<p class="series-muted">Paused: no edition is made on its own.</p>`}
      </lc-card>`;
  },

  /**
   * @param {Series} current
   * @param {VariableSpec[]} fields
   * @param {Record<string, unknown>} inputs
   * @param {boolean} editable
   */
  _renderItems(current, fields, inputs, editable) {
    const list = listFieldOf(fields);
    if (!list) return nothing;
    const keys = (list.itemSchema || []).map(varKey).filter(Boolean);
    const thumb = thumbKey(list);
    const entries = entriesOf(list, inputs);
    const noun = String(list.label || "entry").toLowerCase().replace(/ies$/, "y").replace(/s$/, "");
    const Noun = `${noun.charAt(0).toUpperCase()}${noun.slice(1)}`;
    const empty = Math.max(editable ? 1 : 0, Math.max(SLOTS, current.minItems || 0) - entries.length);
    const show = () => {
      if (editable) this._inputsOpen = true;
    };
    return html`
      <div class="series-items">
        ${entries.map((entry, i) => html`
          <lc-tile size="fill" aspect="4/5" icon="image" interactive data-entry=${i}
            src=${drawable(thumb ? entry[thumb] : "")}
            label=${String(entry[keys[0]] || `${Noun} ${i + 1}`)}
            meta=${String(entry[keys[1]] || "")}
            @select=${show}></lc-tile>`)}
        ${Array.from({ length: empty }, (_, i) => html`
          <lc-tile class="series-item-empty" size="fill" aspect="4/5" icon="plus" ?interactive=${editable} data-add
            label=${`${Noun} ${entries.length + i + 1}`}
            meta=${`Add a ${noun}`}
            @select=${show}></lc-tile>`)}
      </div>`;
  },

  /** @param {Series} current @param {SeriesEdition} edition @param {VariableSpec[]} fields @param {Record<string, unknown>} inputs */
  _renderInputsModal(current, edition, fields, inputs) {
    return html`
      <lc-modal size="lg" ?open=${this._inputsOpen} @modal-close=${() => {
        this._inputsOpen = false;
      }}>
        <div slot="header" class="series-modal-title"><lc-icon name="list" size="16"></lc-icon> ${series.editionLabel(current, { ...edition, inputs })}</div>
        ${this._inputsOpen
          ? renderVariableForm(fields, inputs, (/** @type {string} */ key, /** @type {unknown} */ value) => this._editInputs(current, edition, { ...inputs, [key]: value }), { addLabel: "Add", emptyLabel: "Nothing listed yet." })
          : nothing}
      </lc-modal>`;
  },

  _renderPreviewModal() {
    return html`
      <lc-modal size="xl" ?open=${this._previewOpen} @modal-close=${() => {
        this._previewOpen = false;
      }}>
        <div slot="header" class="series-modal-title"><lc-icon name="eye" size="16"></lc-icon> Preview</div>
        ${this._previewPending
          ? html`<div class="series-preview"><lc-tile size="fill" aspect="4/5" loading></lc-tile></div>`
          : this._previewUrls.length
            ? html`<div class="series-preview">${this._previewUrls.map((url, i) => html`<lc-tile size="fill" aspect="4/5" src=${url} alt=${`Page ${i + 1}`}></lc-tile>`)}</div>`
            : html`<lc-empty-state size="sm" icon="image-off" title="Nothing to draw" description="The template drew no page from these entries."></lc-empty-state>`}
      </lc-modal>`;
  },

  /** @param {Series} current @param {SeriesEdition | null} edition */
  _renderNext(current, edition) {
    if (!edition) return html`
      <lc-card icon="calendar-clock" heading="Next edition" padding="md">
        <lc-empty-state size="sm" icon="calendar-off" title="Nothing scheduled" description="This series runs after each event; its next edition appears once the event is set."></lc-empty-state>
      </lc-card>`;
    const tz = current.cadence.tz;
    const fields = series.sourceFields(current);
    const inputs = this._draft && this._draftAt === edition.at ? this._draft : edition.inputs;
    const label = series.editionLabel(current, { ...edition, inputs });
    const editable = EDITABLE.has(edition.status);
    const known = current.editions.some((e) => e.at === edition.at);
    return html`
      <lc-card class="series-next" icon="calendar-clock" heading="Next edition" padding="md">
        <div slot="actions" class="series-actions">
          <lc-badge soft>${formatWhen(edition.at, tz)}</lc-badge>
          ${statusBadge(edition)}
        </div>
        <div class="series-next-head">
          <span class="series-next-label">${label}</span>
          <div class="series-actions">
            ${fields.length && editable ? html`<lc-button size="sm" variant="ghost" data-edit-inputs @click=${() => {
              this._inputsOpen = true;
            }}><lc-icon name="pencil" size="13"></lc-icon> Entries</lc-button>` : nothing}
            <lc-button size="sm" variant="ghost" data-preview ?disabled=${!READY.has(edition.status) || !current.templateId}
              title=${READY.has(edition.status) ? "" : "Fill the edition first"} @click=${() => this._preview(current, edition)}>
              <lc-icon name="eye" size="13"></lc-icon> Preview
            </lc-button>
            ${edition.status === "rendered" ? html`<lc-button size="sm" variant="primary" data-approve @click=${() => this._act(current, edition, "approveEdition")}>
              <lc-icon name="check" size="13"></lc-icon> Approve
            </lc-button>` : nothing}
            ${edition.status === "approved" ? html`<lc-button size="sm" variant="ghost" @click=${() => this._act(current, edition, "unapproveEdition")}>Unapprove</lc-button>` : nothing}
            ${edition.status === "failed" ? html`<lc-button size="sm" variant="ghost" @click=${() => this._act(current, edition, "retryEdition")}>Retry</lc-button>` : nothing}
            ${(edition.status === "listed" || edition.status === "filled") && known
              ? html`<lc-button size="sm" variant="ghost" @click=${() => this._act(current, edition, "skipEdition")}>Skip</lc-button>` : nothing}
          </div>
        </div>
        ${edition.error ? html`<p class="series-error">${edition.error}</p>` : nothing}
        ${this._renderItems(current, fields, inputs, editable && fields.length > 0)}
        ${this._renderInputsModal(current, edition, fields, inputs)}
        ${this._renderPreviewModal()}
      </lc-card>`;
  },

  /** @param {Series} current @param {SeriesEdition[]} upcoming @param {SeriesEdition | null} next */
  _renderUpcoming(current, upcoming, next) {
    const tz = current.cadence.tz;
    const planningUnit = runningUnits().includes("planning");
    const target = planningUnit ? this._ideaTarget(current, next) : null;
    return html`
      <lc-card class="series-upcoming" icon="list" heading="Upcoming" padding="md">
        ${planningUnit ? html`<lc-button slot="actions" size="sm" variant="ghost" data-add-idea ?disabled=${!target} @click=${() => this._openIdeas()}>
          <lc-icon name="lightbulb" size="13"></lc-icon> Add from Ideas
        </lc-button>` : nothing}
        ${upcoming.length
          ? upcoming.map((edition) => html`
            <lc-list-row flat size="sm" icon="calendar" data-at=${edition.at} label=${series.editionLabel(current, edition)} hint=${formatDay(edition.at, tz)}>
              <span slot="trailing" class="series-actions">
                ${statusBadge(edition)}
                ${edition.ideaId ? html`<lc-badge soft variant="info">Idea</lc-badge>` : nothing}
              </span>
            </lc-list-row>`)
          : html`<p class="series-muted">No other edition is listed yet.</p>`}
        ${target ? this._renderIdeasModal(current, target) : nothing}
      </lc-card>`;
  },

  /** @param {Series} current */
  _renderPast(current) {
    const tz = current.cadence.tz;
    /** @type {TableRow[]} */
    const rows = series.pastEditions(current).map((past) => ({
      edition: past.label,
      published: formatDay(past.publishedAt || past.at, tz),
      reach: past.reach == null ? "" : social.compactNumber(past.reach),
      vs: past.vsAvg == null ? "" : versus(past.vsAvg),
    }));
    return html`
      <lc-card class="series-past" icon="history" heading="Past editions" padding="md">
        <lc-table .columns=${PAST_COLUMNS} .rows=${rows} empty-message="No edition has gone out yet."></lc-table>
      </lc-card>`;
  },

  render() {
    const current = this._series();
    if (!current) return html`<lc-empty-state icon="repeat" title="Series not found" description="It may have been deleted."></lc-empty-state>`;
    const next = series.nextEdition(current);
    const upcoming = current.editions.filter((e) => isOpen(e.status) && (!next || e.at !== next.at) && Date.parse(e.at) > Date.parse(next?.at || new Date().toISOString()));
    return html`
      <div class="series-detail">
        ${this._renderSummary(current)}
        ${this._renderNext(current, next)}
        <div class="series-grid-2">
          ${this._renderUpcoming(current, upcoming, next)}
          ${this._renderPast(current)}
        </div>
      </div>`;
  },
});
