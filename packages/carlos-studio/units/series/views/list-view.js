/**
 * Every series in scope as a card (mode, cadence, account and template, the
 * next edition), with the picked one's detail beside the list. `/series`
 * picks the first; `/series/:id` opens the same page on that series.
 */
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { pickColorFromName } from "../../../lib/color-hash.js";
import { open } from "../../../uri.js";
import series from "../controllers/series.js";
import studio from "../../../controllers/studio.js";
import { STATUS_META } from "../lib/editions.js";
import { formatShort } from "../lib/format.js";

/** @import { Prop, Series } from "../../../types.ts" */
/** @import { SocialProfile } from "../../../social/types.ts" */

export default defineComponent({
  tag: "series-list-view",
  style: true,
  props: {
    id: "",
    series: /** @type {Prop<Series[]>} */ (T.array({ defaultValue: [], sync: "series" })),
    busy: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {}, sync: "series" })),
    scope: T.string({ defaultValue: "all", sync: "social" }),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    selected: "",
    _templateNames: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
  },

  connected() {
    studio.templateEntries().then((entries) => {
      this._templateNames = Object.fromEntries(entries.map((entry) => [entry.id, entry.name]));
    }).catch(() => {});
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("id")) this.selected = this.id;
  },

  /** @returns {Series[]} */
  _inScope() {
    const rows = this.scope === "all" ? this.series : this.series.filter((s) => s.accountId === this.scope);
    const picked = this.series.find((s) => s.id === this.selected);
    return picked && !rows.includes(picked) ? [picked, ...rows] : rows;
  },

  /** @param {Series} item */
  _renderAccount(item) {
    const profile = this.profiles.find((p) => p.id === item.accountId);
    if (!profile) return html`<span class="series-card-muted">No account</span>`;
    return html`<span class="series-card-account"><span class="series-card-dot" style="background:${pickColorFromName(profile.id)}"></span>@${String(profile.handle || profile.displayName).replace(/^@/, "")}</span>`;
  },

  /** @param {Series} item */
  _template(item) {
    if (!item.templateId) return "No template";
    return this._templateNames[item.templateId] || item.templateId;
  },

  /** @param {Series} item */
  _nextLine(item) {
    if (this.busy[item.id]) return "Rendering now";
    const next = series.nextEdition(item);
    if (!next) return "Waits for the next event";
    const label = series.editionLabel(item, next);
    const when = formatShort(next.at, item.cadence.tz);
    const status = next.status === "listed" ? "" : `, ${STATUS_META[next.status].label.toLowerCase()}`;
    return `${label === item.title ? when : `${label}, ${when}`}${status}`;
  },

  /** @param {Series} item @param {boolean} active */
  _renderCard(item, active) {
    const auto = item.mode === "auto";
    return html`
      <lc-card class=${active ? "series-card series-card-active" : "series-card"} icon="repeat" heading=${item.title} padding="md" hover
        data-series=${item.id} @click=${() => {
          open(`series://${item.id}`);
        }}>
        <lc-badge slot="actions" soft dot data-mode-pill variant=${auto ? "success" : "warning"}>${auto ? "Auto-publish" : "Review first"}</lc-badge>
        <div class="series-card-lines">
          <span data-cadence>${series.describeCadence(item.cadence)}${item.enabled ? "" : " (paused)"}</span>
          <span class="series-card-muted">${this._renderAccount(item)} · ${this._template(item)}</span>
          <span data-next><span class="series-card-muted">Next</span> ${this._nextLine(item)}</span>
        </div>
      </lc-card>`;
  },

  render() {
    const rows = this._inScope();
    if (!rows.length) return html`
      <div class="series-list-empty">
        <lc-empty-state icon="repeat" title="No series yet" description="A series is a post that comes back on a cadence. Each edition fills one template and lands on your calendar.">
          <lc-button variant="primary" @click=${() => open("series://new")}>
            <lc-icon name="plus" size="14"></lc-icon> New series
          </lc-button>
        </lc-empty-state>
      </div>`;
    const current = rows.find((s) => s.id === this.selected) ?? rows[0];
    return html`
      <div class="series-list-page">
        <div class="series-list-column">
          ${rows.map((entry) => this._renderCard(entry, entry.id === current.id))}
          <lc-alert variant="info" class="series-list-note">A series publishes through the same queue as a scheduled post, so an edition you approve goes out on time without you.</lc-alert>
        </div>
        ${current ? html`<series-detail-view class="series-list-detail" .seriesId=${current.id}></series-detail-view>` : nothing}
      </div>`;
  },
});
