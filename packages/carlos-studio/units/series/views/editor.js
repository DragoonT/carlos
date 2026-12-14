/**
 * A series' settings as one form: its title, the account it posts on, the
 * template and source its editions fill, the cadence, the mode and the lead time.
 */
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { dialogs } from "../../../host/index.js";
import { renderVariableForm } from "../../../lib/variable-form.js";
import { open } from "../../../uri.js";
import series from "../controllers/series.js";
import studio from "../../../controllers/studio.js";
import { WEEKDAYS } from "../lib/cadence.js";

/** @import { Prop, Series, SeriesCadence, TemplateEntry, VariableSpec } from "../../../types.ts" */
/** @import { SocialProfile } from "../../../social/types.ts" */

const EVERY = [
  { value: "week", label: "Every week" },
  { value: "2-weeks", label: "Every other week" },
  { value: "month", label: "Every month" },
  { value: "after-event", label: "After each event" },
];

const MONTH_DAYS = [...Array.from({ length: 28 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) })), { value: "last", label: "Last day" }];

/** @param {Series} item @returns {Record<string, unknown>} */
const toValues = (item) => ({
  title: item.title,
  accountId: item.accountId || "",
  sourceId: item.sourceId,
  templateId: item.templateId || "",
  every: item.cadence.every,
  weekday: String(item.cadence.weekday),
  day: String(item.cadence.day),
  time: item.cadence.time,
  tz: item.cadence.tz,
  anchor: item.cadence.anchor,
  mode: item.mode,
  leadTimeHours: item.leadTimeHours,
  minItems: item.minItems,
  enabled: item.enabled,
});

/**
 * @param {Series} base
 * @param {Record<string, unknown>} v
 * @param {TemplateEntry[]} templates
 * @returns {Series}
 */
const fromValues = (base, v, templates) => {
  const templateId = String(v.templateId || "") || null;
  /** @type {SeriesCadence} */
  const cadence = {
    every: /** @type {SeriesCadence["every"]} */ (v.every || "week"),
    weekday: Number(v.weekday),
    day: v.day === "last" ? "last" : Number(v.day) || 1,
    time: String(v.time || "16:00"),
    tz: String(v.tz || base.cadence.tz),
    anchor: String(v.anchor || ""),
  };
  return {
    ...base,
    title: String(v.title || "").trim() || "Untitled series",
    accountId: String(v.accountId || "") || null,
    sourceId: String(v.sourceId || "list"),
    templateId,
    kind: templates.find((entry) => entry.id === templateId)?.kind ?? (templateId === base.templateId ? base.kind : null),
    cadence,
    mode: v.mode === "auto" ? "auto" : "review",
    leadTimeHours: Number(v.leadTimeHours) || 0,
    minItems: Number(v.minItems) || 0,
    enabled: v.enabled !== false,
  };
};

export default defineComponent({
  tag: "series-editor",
  style: true,
  props: {
    id: "",
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    scope: T.string({ defaultValue: "all", sync: "social" }),
    _base: /** @type {Prop<Series | null>} */ (T.object({ defaultValue: null })),
    _values: /** @type {Prop<Record<string, unknown>>} */ (T.object({ defaultValue: {} })),
    _templates: /** @type {Prop<TemplateEntry[]>} */ (T.array({ defaultValue: [] })),
    _saving: false,
  },

  connected() {
    this._load();
  },

  /** @returns {string} */
  _editingId() {
    return decodeURIComponent(String(this.id || ""));
  },

  async _load() {
    const id = this._editingId();
    const scoped = this.scope !== "all" ? this.scope : this.profiles[0]?.id;
    const base = id ? await series.getSeries(id) : series.newSeries({ accountId: scoped || null });
    if (!base) return;
    this._base = base;
    this._values = toValues(base);
    this._templates = await studio.templateEntries().catch(() => []);
  },

  /** @returns {VariableSpec[]} */
  _spec() {
    const v = this._values;
    const sources = series.sources();
    const source = series.source(String(v.sourceId || "list"));
    const kinds = new Set(series.sourceKinds(source));
    const templates = this._templates.filter((entry) => kinds.has(entry.kind));
    const every = String(v.every || "week");
    /** @type {VariableSpec[]} */
    const spec = [
      { key: "title", label: "Title", type: "text", required: true, placeholder: "Top 5 in Rio" },
      { key: "accountId", label: "Account", type: "select", options: this.profiles.map((p) => ({ value: p.id, label: `@${p.handle || p.displayName}` })) },
      { key: "sourceId", label: "Editions come from", type: "select", options: sources.map((s) => ({ value: s.id, label: s.label })) },
      { key: "templateId", label: "Template", type: "select", required: true, options: templates.map((entry) => ({ value: entry.id, label: entry.name })) },
      { key: "every", label: "Cadence", type: "select", options: EVERY },
    ];
    if (every === "week" || every === "2-weeks") spec.push({ key: "weekday", label: "Day", type: "select", options: WEEKDAYS.map((label, i) => ({ value: String(i), label })) });
    if (every === "month") spec.push({ key: "day", label: "Day of the month", type: "select", options: MONTH_DAYS });
    if (every === "2-weeks") spec.push({ key: "anchor", label: "Starting from", type: "date", help: "The first edition goes out on the chosen day on or after this date." });
    if (every !== "after-event") spec.push({ key: "time", label: "Time", type: "time" });
    spec.push(
      { key: "tz", label: "Timezone", type: "text", placeholder: "America/Sao_Paulo" },
      {
        key: "mode", label: "Mode", type: "select",
        options: [{ value: "review", label: "Review first: each edition waits for your approval" }, { value: "auto", label: "Auto-publish: each edition is scheduled as soon as it renders" }],
      },
      { key: "leadTimeHours", label: "Make each edition this many hours ahead", type: "number", min: 1, step: 1 },
      { key: "minItems", label: "Fewest entries an edition goes out with", type: "number", min: 1, step: 1 },
      { key: "enabled", label: "Make editions on their own", type: "boolean" },
    );
    return spec;
  },

  async _save() {
    const base = this._base;
    if (!base || this._saving) return;
    this._saving = true;
    try {
      const saved = await series.saveSeries(fromValues(base, this._values, this._templates));
      open(`series://${saved.id}`);
    } catch (error) {
      dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
    } finally {
      this._saving = false;
    }
  },

  async _delete() {
    const base = this._base;
    if (!base) return;
    const confirmed = await dialogs.confirm(`Delete "${base.title}"? Its posts and projects stay.`, { confirmLabel: "Delete" });
    if (!confirmed) return;
    await series.deleteSeries(base.id);
    open("series://list");
  },

  render() {
    if (!this._base) return html`<lc-empty-state icon="repeat" title="Loading"></lc-empty-state>`;
    const editing = !!this._editingId();
    return html`
      <div class="series-editor">
        <lc-card icon="repeat" heading=${editing ? "Edit series" : "New series"} padding="md">
          ${renderVariableForm(this._spec(), this._values, (/** @type {string} */ key, /** @type {unknown} */ value) => {
            this._values = { ...this._values, [key]: value };
          })}
          <div slot="footer" class="series-editor-actions">
            ${editing ? html`<lc-button variant="ghost" @click=${() => this._delete()}>Delete</lc-button>` : nothing}
            <lc-button variant="primary" ?disabled=${this._saving || !String(this._values.templateId || "")} @click=${() => this._save()}>
              ${editing ? "Save" : "Create series"}
            </lc-button>
          </div>
        </lc-card>
      </div>`;
  },
});
