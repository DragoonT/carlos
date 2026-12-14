import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { dialogs } from "../../../host/index.js";
import { open } from "../../../uri.js";
import crm from "../controllers/crm.js";
import { getMediaKit, normalizeMediaKit } from "../lib/mediakit.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { AssembledMediaKit, Deal, MediaKit, MediaKitRate } from "../types.ts" */
/** @import { FormField } from "@lightstart/components/types.ts" */

const locale = () => document.documentElement.lang || navigator.language || "en";

/** @param {number} value @param {string} currency */
const money = (value, currency) =>
  new Intl.NumberFormat(locale(), { style: "currency", currency: currency || "BRL", maximumFractionDigits: 0 }).format(value);

/** @param {number} value */
const count = (value) => new Intl.NumberFormat(locale()).format(Math.round(value));

/** @param {string | null} iso */
const dayOf = (iso) => {
  const at = new Date(iso || "");
  return Number.isNaN(at.getTime()) ? "" : new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(at);
};

/** @type {FormField[]} */
const RATE_FIELDS = [
  {
    name: "rates",
    label: "Formats and rates",
    type: "array",
    addLabel: "Add a format",
    emptyLabel: "No rates yet.",
    itemFields: [
      { name: "label", label: "Format", type: "text", placeholder: "Reel" },
      { name: "price", label: "Price", type: "number", min: 0, step: 50 },
    ],
  },
];

/** The fields the person fills when Posts has no results to read. */
const KIT_FIELDS = /** @type {FormField[]} */ ([
  { name: "name", label: "Name", type: "text" },
  { name: "handle", label: "Handle", type: "text", placeholder: "without the @" },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "description", label: "About", type: "textarea", rows: 4 },
  { name: "currency", label: "Currency", type: "select", options: ["BRL", "USD", "EUR"] },
  { name: "highlights", label: "Highlights", type: "array", itemField: { name: "highlight", type: "text" }, addLabel: "Add a highlight", emptyLabel: "No highlights yet." },
]);

const NUMBER_FIELDS = /** @type {FormField[]} */ ([
  { name: "followers", label: "Followers", type: "number", min: 0, step: 100 },
  { name: "reach", label: "Reach", type: "number", min: 0, step: 100 },
  { name: "engagementPct", label: "Engagement, %", type: "number", min: 0, step: 0.1 },
  { name: "best", label: "Best post views", type: "number", min: 0, step: 100 },
]);

/**
 * The media kit a brand receives: who the creator is, the headline numbers
 * (from Posts' results when it can read them, else filled in here), formats and
 * rates, and past collaborations. Export PDF prints the kit alone and the
 * browser's sheet saves it as a PDF or an image.
 */
export default defineComponent({
  tag: "crm-mediakit-view",
  style: true,
  props: {
    id: "",
    deals: /** @type {Prop<Deal[]>} */ (T.array({ defaultValue: [], sync: "crm" })),
    record: /** @type {Prop<MediaKit | null>} */ (T.object({ attribute: false, defaultValue: null })),
    kit: /** @type {Prop<AssembledMediaKit | null>} */ (T.object({ attribute: false, defaultValue: null })),
    editingRates: false,
    draftRates: /** @type {Prop<MediaKitRate[]>} */ (T.array({ defaultValue: [] })),
    busy: false,
  },

  async connected() {
    this._refresh();
    await crm.mediaKitResource().ensure();
    this._refresh();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("deals")) this._refresh();
  },

  async _refresh() {
    this.record = (await getMediaKit()) || normalizeMediaKit(null);
    this.kit = await crm.mediaKit().catch(() => null);
  },

  /** @param {Partial<MediaKit>} patch */
  async save(patch) {
    if (this.busy) return null;
    this.busy = true;
    try {
      const saved = await crm.saveMediaKit(patch);
      this.record = saved;
      this.kit = await crm.mediaKit().catch(() => this.kit);
      return saved;
    } catch (error) {
      dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
      return null;
    } finally {
      this.busy = false;
    }
  },

  /** @param {string} name @param {unknown} value */
  async editField(name, value) {
    if (!this.record) return;
    if (name === "highlights" && Array.isArray(value)) {
      await this.save({ highlights: value.map((entry) => (typeof entry === "object" && entry !== null ? String(/** @type {Record<string, unknown>} */ (entry).highlight ?? "") : String(entry))).filter(Boolean) });
      return;
    }
    await this.save({ [name]: typeof value === "string" ? value : String(value ?? "") });
  },

  /** @param {string} name @param {unknown} value */
  async editNumbers(name, value) {
    if (!this.record) return;
    const numbers = { ...this.record.numbers };
    if (name === "engagementPct") numbers.engagement = Math.max(0, Number(value) || 0) / 100;
    else if (name === "followers" || name === "reach" || name === "best") numbers[name] = Math.max(0, Number(value) || 0);
    else return;
    await this.save({ numbers });
  },

  _editRates() {
    this.draftRates = (this.record?.rates || []).map((rate) => ({ ...rate }));
    this.editingRates = true;
  },

  async saveRates() {
    const rates = this.draftRates
      .filter((rate) => String(rate.label || "").trim())
      .map((rate, i) => ({ id: rate.id || `rate-${i + 1}`, label: String(rate.label).trim(), price: Math.max(0, Number(rate.price) || 0) }));
    await this.save({ rates });
    this.editingRates = false;
  },

  /** @param {AssembledMediaKit} kit */
  _renderStats(kit) {
    return html`
      <div class="mk-stats" data-numbers>
        <lc-stat size="sm" title="Followers" value=${count(kit.numbers.followers)}></lc-stat>
        <lc-stat size="sm" title=${kit.source === "posts" ? "Reach, latest" : "Reach"} value=${count(kit.numbers.reach)}></lc-stat>
        <lc-stat size="sm" title="Engagement" value=${`${(kit.numbers.engagement * 100).toFixed(1)}%`}></lc-stat>
        <lc-stat size="sm" title="Best post" value=${count(kit.numbers.best)}></lc-stat>
      </div>
    `;
  },

  /** @param {AssembledMediaKit} kit */
  _renderKit(kit) {
    return html`
      <lc-card class="mk-kit" padding="none" data-kit>
        <div class="mk-cover"></div>
        <div class="mk-body">
          <div class="mk-who">
            <lc-avatar size="lg" name=${kit.name || kit.handle}></lc-avatar>
            <div class="mk-who-text">
              <span class="mk-name" data-name>${kit.name || (kit.handle ? `@${kit.handle}` : "Your name")}</span>
              ${kit.tagline ? html`<span class="mk-tagline">${kit.tagline}</span>` : ""}
              ${kit.handle ? html`<span class="mk-muted">@${kit.handle}</span>` : ""}
            </div>
          </div>
          ${kit.description ? html`<p class="mk-description">${kit.description}</p>` : ""}
          ${kit.highlights.length ? html`<div class="mk-chips">${kit.highlights.map((chip) => html`<lc-tag size="sm">${chip}</lc-tag>`)}</div>` : ""}
          ${this._renderStats(kit)}
          <section class="mk-section" data-rates>
            <h3 class="mk-heading">Formats and rates</h3>
            ${kit.rates.length
              ? kit.rates.map((rate) => html`<div class="mk-rate"><span>${rate.label}</span><strong>${money(rate.price, kit.currency)}</strong></div>`)
              : html`<p class="mk-muted">No rates yet. Edit rates to add them.</p>`}
          </section>
          ${kit.collaborations.length ? html`
            <section class="mk-section" data-collaborations>
              <h3 class="mk-heading">Past collaborations</h3>
              <div class="mk-collabs">
                ${kit.collaborations.map((item) => html`
                  <lc-tile size="sm" icon="star" label=${item.name} meta=${[item.what, item.when].filter(Boolean).join(", ")}></lc-tile>
                `)}
              </div>
            </section>
          ` : ""}
        </div>
      </lc-card>
    `;
  },

  /** @param {AssembledMediaKit} kit */
  _renderNumbers(kit) {
    return html`
      <lc-card icon="bar-chart-3" heading="Numbers" data-settings>
        <span class="mk-muted">${kit.source === "posts"
          ? `Read from Posts' results: ${kit.postsCount} ${kit.postsCount === 1 ? "post" : "posts"}${kit.pulledAt ? `, latest ${dayOf(kit.pulledAt)}` : ""}.`
          : "Posts has no results to read, so the kit shows the numbers filled in below."}</span>
        ${kit.source === "posts" ? "" : html`
          <lc-form layout="stacked" .fields=${NUMBER_FIELDS}
            .data=${{ followers: this.record?.numbers.followers ?? 0, reach: this.record?.numbers.reach ?? 0, engagementPct: Number(((this.record?.numbers.engagement ?? 0) * 100).toFixed(1)), best: this.record?.numbers.best ?? 0 }}
            @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) => this.editNumbers(e.detail.name, e.detail.value)}></lc-form>
        `}
      </lc-card>
    `;
  },

  /** @param {AssembledMediaKit} kit */
  _renderRates(kit) {
    const avg = kit.avgPerReel;
    if (this.editingRates)
      return html`
        <lc-card icon="tag" heading="Rates" data-rates-editor>
          <lc-form layout="stacked" .fields=${RATE_FIELDS} .data=${{ rates: this.draftRates }}
            @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) => { this.draftRates = /** @type {MediaKitRate[]} */ (e.detail.value || []); }}></lc-form>
          <div class="mk-actions">
            <lc-button size="sm" primary data-save-rates ?disabled=${this.busy} @click=${() => this.saveRates()}>Save rates</lc-button>
            <lc-button size="sm" ghost @click=${() => { this.editingRates = false; }}>Cancel</lc-button>
          </div>
        </lc-card>
      `;
    return html`
      <lc-card icon="tag" heading="Rates">
        <span class="mk-muted">Set by hand. ${avg ? `Closed deals averaged ${money(avg, kit.currency)} per reel.` : "No paid reel has closed yet."}</span>
        <div class="mk-actions">
          <lc-button size="sm" icon="pencil" data-edit-rates @click=${() => this._editRates()}>Edit rates</lc-button>
        </div>
      </lc-card>
    `;
  },

  _renderSent() {
    const sent = this.deals.filter((deal) => deal.proposalStatus && deal.proposalStatus !== "draft");
    return html`
      <lc-card icon="send" heading="Sent to" data-sent>
        ${sent.length
          ? sent.map((deal) => html`
            <lc-list-row flat size="sm" label=${deal.brand || deal.title}
              meta=${deal.proposalStatus === "sent" ? `sent ${dayOf(deal.updatedAt)}` : deal.proposalStatus}
              @click=${() => open(`crm://deal/${deal.id}`)}></lc-list-row>
          `)
          : html`<span class="mk-muted">No proposal has gone out yet.</span>`}
      </lc-card>
    `;
  },

  _renderSettings() {
    if (!this.record) return "";
    return html`
      <lc-card icon="pencil" heading="The kit" data-kit-settings>
        <lc-form layout="stacked" .fields=${KIT_FIELDS} .data=${this.record}
          @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) => this.editField(e.detail.name, e.detail.value)}></lc-form>
      </lc-card>
    `;
  },

  render() {
    const kit = this.kit;
    return html`
      <div class="mk-page">
        <div class="mk-bar">
          <lc-button size="sm" ghost icon="arrow-left" @click=${() => open("crm://deals")}>Deals</lc-button>
          <span class="mk-spacer"></span>
          <lc-button size="sm" icon="printer" data-export @click=${() => window.print()}>Export PDF</lc-button>
        </div>
        ${kit
          ? html`
            <div class="mk-layout">
              ${this._renderKit(kit)}
              <div class="mk-side">
                ${this._renderNumbers(kit)}
                ${this._renderRates(kit)}
                ${this._renderSettings()}
                ${this._renderSent()}
                <p class="mk-muted">Export PDF prints the kit. A published link is not part of this kit yet.</p>
              </div>
            </div>
          `
          : html`<lc-empty-state icon="file-text" title="The media kit could not be put together"
              description="Check your records, then open it again."></lc-empty-state>`}
      </div>
    `;
  },
});
