/**
 * The Reviews page: the last weeks with where each stands, and the review
 * card of the chosen one. The card draws the week's numbers from
 * `insights.weekSummary(start)` and edits the three sections of its
 * review note; "Start week N" in the header writes the current week's note.
 */
import { dialogs } from "../../../host/index.js";
import insights from "../controllers/insights.js";
import studio from "../../../controllers/studio.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { compactNumber } from "../../../lib/social-metrics.js";
import { REVIEW_SECTIONS, decisionLine, weekRange, weekRows } from "../lib/review-note.js";

/** @import { Prop, ReviewEntry, ReviewSections, WeekSummary } from "../types.ts" */
/** @import { AccountInsightsDay, Post, SocialProfile } from "../../../social/types.ts" */

const EMPTY = { worked: "", didNot: "", change: "" };

const STATE = /** @type {Record<string, { label: string, variant: string }>} */ ({
  now: { label: "Now", variant: "info" },
  done: { label: "Done", variant: "success" },
  skipped: { label: "Skipped", variant: "default" },
});

const PLACEHOLDER = /** @type {Record<string, string>} */ ({
  worked: "The posts, times and hooks that pulled their weight, and why.",
  didNot: "What missed, and what it cost.",
  change: "One thing to do differently next week.",
});

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

export default defineComponent({
  tag: "insights-reviews-view",
  style: true,
  props: {
    uri: "",
    scope: T.string({ defaultValue: "all", sync: "social" }),
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    accountDays: /** @type {Prop<Record<string, Record<string, AccountInsightsDay>>>} */ (T.object({ defaultValue: {}, sync: "insights" })),
    reviews: /** @type {Prop<ReviewEntry[]>} */ (T.array({ defaultValue: [], sync: "insights" })),
    selectedWeek: T.string({ defaultValue: "", sync: "insights" }),
    _drafts: /** @type {Prop<ReviewSections | null>} */ (T.object({ defaultValue: null })),
    _busy: "",
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("selectedWeek")) this._drafts = null;
  },

  _selected() {
    return this.selectedWeek || insights.currentWeek();
  },

  /** @param {ReviewEntry | null} review @returns {ReviewSections} */
  _values(review) {
    return this._drafts ?? review?.sections ?? EMPTY;
  },

  /**
   * @param {ReviewEntry | null} review
   * @param {keyof ReviewSections} key
   * @param {string} value
   */
  _edit(review, key, value) {
    this._drafts = { ...this._values(review), [key]: value };
  },

  /**
   * @template R
   * @param {string} busy
   * @param {() => Promise<R>} work
   * @returns {Promise<R | null>}
   */
  async _run(busy, work) {
    if (this._busy) return null;
    this._busy = busy;
    try {
      return await work();
    } catch (error) {
      dialogs.message(messageOf(error), { kind: "error" });
      return null;
    } finally {
      this._busy = "";
    }
  },

  /** @param {string} start @param {ReviewEntry | null} review */
  async _save(start, review) {
    const sections = this._values(review);
    const saved = await this._run("save", () => insights.saveReview(start, sections));
    if (!saved) return;
    this._drafts = null;
    dialogs.message("Review saved.", { kind: "info" });
  },

  /** @param {WeekSummary} summary */
  _promote(summary) {
    const post = summary.hookPost;
    if (!post) return null;
    return this._run("promote", () => studio.saveHookToLibrary(post, { views: compactNumber(summary.bestReach) }));
  },

  /** @param {ReturnType<typeof weekRows>} rows @param {string} selected */
  _renderWeeks(rows, selected) {
    return html`
      <lc-card class="rvw-weeks" icon="calendar" heading="Weeks" padding="none">
        ${rows.map((row) => html`
          <lc-list-row flat class="rvw-week" data-week=${row.start} ?selected=${row.start === selected}
            label=${row.state === "now" ? `Week ${row.number}, ${weekRange(row.start)}` : `Week ${row.number}`}
            hint=${decisionLine(row)}
            @click=${() => insights.selectWeek(row.start)}>
            <lc-badge slot="trailing" soft size="sm" variant=${STATE[row.state].variant} data-state=${row.state}>${STATE[row.state].label}</lc-badge>
          </lc-list-row>
        `)}
      </lc-card>
    `;
  },

  /** @param {WeekSummary} summary */
  _renderDonut(summary) {
    const left = Math.max(0, summary.target - summary.posted);
    const data = summary.posted || left
      ? [
          { label: "Posted", value: summary.posted, color: "var(--color-primary)" },
          { label: "To go", value: left, color: "var(--color-surface-darker, var(--color-surface-dark))" },
        ]
      : [{ label: "To go", value: 1, color: "var(--color-surface-darker, var(--color-surface-dark))" }];
    return html`
      <lc-pie-chart class="rvw-donut" donut .size=${104} .donutWidth=${12} .showLegend=${false} .data=${data}
        center-label=${summary.target ? `${summary.posted}/${summary.target}` : String(summary.posted)} center-sub="posts"></lc-pie-chart>
    `;
  },

  /** @param {WeekSummary} summary */
  _renderStrip(summary) {
    const followers = summary.followers;
    return html`
      <lc-grid class="rvw-strip" min-column-width="120px" gap="sm">
        <lc-stat size="sm" data-stat="followers" value=${`${followers > 0 ? "+" : followers < 0 ? "-" : ""}${Math.abs(followers).toLocaleString("en-US")}`} desc="followers"></lc-stat>
        <lc-stat size="sm" data-stat="reach" value=${summary.reach.toLocaleString("en-US")} delta=${summary.reachChange?.delta ?? ""} trend=${summary.reachChange?.trend ?? "flat"} desc="reach"></lc-stat>
        <lc-stat size="sm" data-stat="best" value=${summary.bestReach.toLocaleString("en-US")} desc="best post reach"></lc-stat>
        ${summary.editions == null ? "" : html`<lc-stat size="sm" data-stat="editions" value=${String(summary.editions)} desc="series editions"></lc-stat>`}
      </lc-grid>
    `;
  },

  /** @param {WeekSummary} summary @param {ReviewEntry | null} review */
  _renderCard(summary, review) {
    const values = this._values(review);
    const busy = Boolean(this._busy);
    return html`
      <lc-card class="rvw-card" padding="lg" gap="lg" data-review=${summary.start}>
        <div class="rvw-head">
          <span class="rvw-number">${summary.number}</span>
          <div class="rvw-titles">
            <span class="rvw-title">Week ${summary.number}</span>
            <span class="rvw-sub">${summary.range}, ${summary.accounts}</span>
          </div>
          ${this._renderDonut(summary)}
        </div>
        ${this._renderStrip(summary)}
        ${REVIEW_SECTIONS.map(({ key, heading }) => html`
          <div class="rvw-field" data-section=${key}>
            <span class="rvw-label">${heading}</span>
            <lc-textarea rows="3" fullWidth resize="vertical" placeholder=${PLACEHOLDER[key]} .value=${values[key]}
              @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._edit(review, key, e.detail.value)}></lc-textarea>
          </div>
        `)}
        <div class="rvw-actions">
          <lc-button size="sm" primary data-save ?disabled=${busy} @click=${() => this._save(summary.start, review)}>Save the review</lc-button>
          <lc-button size="sm" ghost data-promote ?disabled=${busy || !summary.hookPost}
            title=${summary.hookPost ? `From ${summary.hookPost.title || "the best post"}` : "No post of this week has a hook"}
            @click=${() => this._promote(summary)}>Promote the hook to the library</lc-button>
        </div>
      </lc-card>
    `;
  },

  render() {
    const selected = this._selected();
    const rows = weekRows(this.reviews, insights.currentWeek());
    const review = this.reviews.find((entry) => entry.week === selected) ?? null;
    return html`
      <div class="rvw-inner">
        ${this._renderWeeks(rows, selected)}
        ${this._renderCard(insights.weekSummary(selected), review)}
      </div>
    `;
  },
});
