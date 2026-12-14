import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { dialogs } from "../../../host/index.js";
import { open } from "../../../uri.js";
import crm from "../controllers/crm.js";
import { DEAL_FORMAT_LABELS, DEAL_STAGE_LABELS, DEAL_STAGES, dealStats, nextStage } from "../lib/deals.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { Deal } from "../types.ts" */

const COLUMNS = DEAL_STAGES.map((stage) => ({ stage, label: DEAL_STAGE_LABELS[stage] }));

const locale = () => document.documentElement.lang || navigator.language || "en";

/** @param {number} value @param {string} currency */
const money = (value, currency) =>
  new Intl.NumberFormat(locale(), { style: "currency", currency: currency || "BRL", maximumFractionDigits: 0 }).format(value);

/** @param {Deal} deal */
const valueOf = (deal) => (deal.barter ? "Barter" : money(deal.value, deal.currency));

/** @param {Deal} deal @param {string} today */
const isDue = (deal, today) => !!deal.next.date && deal.next.date.slice(0, 10) <= today;

/** @param {string} day */
const dayLabel = (day) => {
  const at = new Date(`${day.slice(0, 10)}T12:00:00`);
  return Number.isNaN(at.getTime()) ? "" : new Intl.DateTimeFormat(locale(), { weekday: "short", day: "numeric", month: "short" }).format(at);
};

/** @param {number} ms */
const quarterOf = (ms) => Math.floor(new Date(ms).getMonth() / 3) + 1;

/**
 * The deals board: the headline numbers, the five stages as columns (each card
 * offers the next stage), and, while something is in negotiation, the number
 * from the posts that reached furthest. A phone draws the same stages as a
 * list, one group under the next.
 */
export default defineComponent({
  tag: "crm-deals-view",
  style: true,
  props: {
    id: "",
    deals: /** @type {Prop<Deal[]>} */ (T.array({ defaultValue: [], sync: "crm" })),
    busy: false,
  },

  /** @param {string} id @param {string} stage */
  async _move(id, stage) {
    if (this.busy) return;
    this.busy = true;
    try {
      await crm.moveDeal(id, /** @type {import("../types.ts").DealStage} */ (stage));
    } catch (error) {
      dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
    } finally {
      this.busy = false;
    }
  },

  /** @param {Deal} deal @param {MouseEvent} event */
  async _advance(deal, event) {
    event.stopPropagation();
    const stage = nextStage(deal.stage);
    if (stage === null) return;
    await this._move(deal.id, stage);
  },

  async _newDeal() {
    if (this.busy) return;
    this.busy = true;
    try {
      const saved = await crm.saveDeal(crm.newDeal());
      await open(`crm://deal/${saved.id}`);
    } finally {
      this.busy = false;
    }
  },

  /** @param {Deal} deal @param {string} today */
  _renderCard(deal, today) {
    const due = deal.stage !== "done" && isDue(deal, today);
    const who = deal.brand || deal.contact.name || deal.title;
    const what = deal.title && deal.title !== who ? deal.title : DEAL_FORMAT_LABELS[deal.format];
    const next = deal.next.text || (deal.next.date ? "Next step" : "");
    const stage = nextStage(deal.stage);
    return html`
      <lc-card class="crm-deal-card ${due ? "is-due" : ""}" hover padding="sm" data-deal=${deal.id}
        @click=${() => open(`crm://deal/${deal.id}`)}>
        <div class="crm-deal-body">
          <span class="crm-deal-who">
            <lc-avatar size="xs" name=${who} seed=${deal.contact.id || deal.id}></lc-avatar>
            <strong>${who}</strong>
          </span>
          <span class="crm-deal-what">${what}</span>
          <span class="crm-deal-line">
            <span class="crm-deal-value" data-value>${valueOf(deal)}</span>
            ${next ? html`<span class="crm-deal-next ${due ? "is-due" : ""}">${next}${deal.next.date ? `, ${dayLabel(deal.next.date)}` : ""}</span>` : ""}
          </span>
          ${deal.contact.name ? html`<span class="crm-deal-contact">${deal.contact.name}</span>` : ""}
        </div>
        ${stage ? html`<button class="crm-advance" data-advance ?disabled=${this.busy}
          @click=${(/** @type {MouseEvent} */ event) => this._advance(deal, event)}>${DEAL_STAGE_LABELS[stage]} ›</button>` : ""}
      </lc-card>
    `;
  },

  /** @param {Deal[]} deals */
  _renderStats(deals) {
    const stats = dealStats(deals);
    const currency = deals.find((deal) => deal.currency)?.currency || "BRL";
    const delta = stats.closedQuarterDelta;
    return html`
      <lc-card padding="sm" data-stats>
        <div class="crm-stats">
          <lc-stat size="sm" title="In play" value=${money(stats.inPlay, currency)} desc=${`${stats.inPlayCount} ${stats.inPlayCount === 1 ? "deal" : "deals"}`} data-in-play></lc-stat>
          <lc-stat size="sm" title=${`Closed in Q${quarterOf(Date.now())}`} value=${money(stats.closedQuarter, currency)}
            delta=${delta ? `${delta > 0 ? "+" : "-"}${money(Math.abs(delta), currency)}` : ""} trend=${delta > 0 ? "up" : delta < 0 ? "down" : "flat"}></lc-stat>
          <lc-stat size="sm" title="Average per reel" value=${stats.avgPerReel ? money(stats.avgPerReel, currency) : "-"}></lc-stat>
          <lc-stat size="sm" title="Replies due" value=${String(stats.repliesDue)} desc=${stats.repliesDue ? "today or earlier" : "nothing waiting"}
            variant=${stats.repliesDue ? "warning" : "default"}></lc-stat>
        </div>
      </lc-card>
    `;
  },

  render() {
    const today = new Date().toISOString().slice(0, 10);
    return html`
      <div class="crm-page">
        <div class="crm-bar">
          <span class="crm-spacer"></span>
          <lc-button size="sm" icon="file-text" @click=${() => open("crm://mediakit")}>Media kit</lc-button>
          <lc-button size="sm" primary icon="plus" data-new-deal ?disabled=${this.busy} @click=${() => this._newDeal()}>New deal</lc-button>
        </div>
        ${this._renderStats(this.deals)}
        <div class="crm-board" data-board>
          ${COLUMNS.map((column) => {
            const deals = this.deals.filter((deal) => deal.stage === column.stage);
            return html`
              <section class="crm-column" data-column=${column.stage}>
                <header class="crm-column-head">
                  <span>${column.label}</span>
                  <span class="crm-count">${deals.length}</span>
                </header>
                <div class="crm-column-body">
                  ${deals.length ? deals.map((deal) => this._renderCard(deal, today)) : html`<span class="crm-empty">Nothing here.</span>`}
                </div>
              </section>
            `;
          })}
        </div>
      </div>
    `;
  },
});
