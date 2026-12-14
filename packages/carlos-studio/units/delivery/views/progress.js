import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { open } from "../../../uri.js";

/** @import { Prop, AnalyzedTake, Feedback, Take } from "../types.ts" */

/**
 * @param {number[]} values
 * @param {{ width?: number, height?: number }} [opts]
 */
const spark = (values, { width = 220, height = 40 } = {}) => {
  const nums = values.filter((v) => Number.isFinite(v));
  if (nums.length < 2) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const range = max - min || 1;
  const step = width / (nums.length - 1);
  const points = nums.map((v, i) => `${(i * step).toFixed(1)},${(height - ((v - min) / range) * (height - 4) - 2).toFixed(1)}`);
  return html`<svg viewBox="0 0 ${width} ${height}" class="dl-spark">
    <polyline fill="none" stroke="currentColor" stroke-width="2" points=${points.join(" ")}></polyline>
  </svg>`;
};

export default defineComponent({
  tag: "delivery-progress",
  props: {
    uri: "",
    takes: /** @type {Prop<Take[]>} */ (T.array({ defaultValue: [], sync: "delivery" })),
  },

  render() {
    const takes = /** @type {AnalyzedTake[]} */ (this.takes.filter((take) => take.metrics).reverse());
    if (!takes.length)
      return html`<div class="dl-place"><p class="dl-quiet">Record a few takes first. Progress shows up here.</p></div>`;

    const scores = takes.map((t) => t.feedback?.score).filter((s) => typeof s === "number");
    const wpms = takes.map((t) => t.metrics.wpm);
    const fillerRates = takes.map((t) => t.metrics.fillerRate);
    const last = takes[takes.length - 1];

    /** @type {Record<string, AnalyzedTake & { feedback: Feedback & { score: number } }>} */
    const bestByCategory = {};
    for (const t of takes)
      if (typeof t.feedback?.score === "number" && (!bestByCategory[t.category] || t.feedback.score > bestByCategory[t.category].feedback.score))
        bestByCategory[t.category] = /** @type {AnalyzedTake & { feedback: Feedback & { score: number } }} */ (t);

    /**
     * @param {string} label
     * @param {number[]} values
     * @param {string} unit
     */
    const chart = (label, values, unit) => html`
      <div class="dl-chart">
        <div class="dl-chart-head">
          <span class="dl-metric-label">${label}</span>
          <span class="dl-chart-value">
            ${Number.isFinite(values[values.length - 1]) ? `${Math.round(values[values.length - 1])}${unit}` : ""}
          </span>
        </div>
        ${spark(values) || html`<span class="dl-quiet">Not enough takes yet.</span>`}
      </div>
    `;

    return html`
      <div class="dl-place">
        <div class="dl-scroll">
          <header class="dl-review-head">
            <div>
              <h1 class="dl-h1">Progress</h1>
              <p class="dl-quiet">${takes.length} analyzed takes · last one ${new Date(last.createdAt).toLocaleDateString()}</p>
            </div>
          </header>

          <div class="dl-charts">
            ${chart("score", scores, "")}
            ${chart("pace", wpms, " wpm")}
            ${chart("fillers per 100 words", fillerRates, "")}
          </div>

          ${Object.keys(bestByCategory).length
            ? html`<section class="dl-panel">
                <h2 class="dl-label">Best take per category</h2>
                <div class="dl-stack">
                  ${Object.entries(bestByCategory).map(
                    ([cat, t]) => html`
                      <button type="button" class="dl-best" @click=${() => open(`delivery://take/${t.id}`)}>
                        <span class="dl-muted">${cat}</span>
                        <span class="dl-strong">${t.drillTitle}</span>
                        <span class="dl-chart-value">${t.feedback.score}</span>
                      </button>
                    `,
                  )}
                </div>
              </section>`
            : null}
        </div>
      </div>
    `;
  },
});
