import insights from "../controllers/insights.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { PERIODS } from "../lib/results.js";

export default defineComponent({
  tag: "insights-period-control",
  props: {
    uri: "",
    period: T.string({ defaultValue: "30", sync: "insights" }),
  },

  render() {
    return html`
      <lc-segmented size="sm" .value=${this.period}
        .options=${PERIODS.map((days) => ({ value: days, label: `${days} days` }))}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => insights.setPeriod(e.detail.value)}></lc-segmented>
    `;
  },
});
