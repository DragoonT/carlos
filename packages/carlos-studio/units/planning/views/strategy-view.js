import { html, nothing } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { open } from "../../../uri.js";
import planning from "../controllers/planning.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { StrategyDoc } from "../types.ts" */

/**
 * The strategy docs under `strategy/`: the list beside the selected document,
 * read from the same markdown records the old workspace keeps.
 */
export default defineComponent({
  tag: "planning-strategy-view",
  style: true,
  props: {
    id: "",
    strategyDocs: /** @type {Prop<StrategyDoc[]>} */ (T.array({ defaultValue: [], sync: "planning" })),
    doc: /** @type {Prop<StrategyDoc | null>} */ (T.object({ attribute: false, defaultValue: null })),
  },

  connected() {
    return this._load();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("id")) return this._load();
  },

  async _load() {
    const slug = this.id || this.strategyDocs[0]?.slug || "";
    this.doc = slug ? await planning.getStrategyDoc(slug) : null;
  },

  /** @param {StrategyDoc} doc */
  _select(doc) {
    open(`planning://strategy/${doc.slug.split("/").pop()}`);
  },

  render() {
    const docs = this.strategyDocs;
    if (!docs.length)
      return html`
        <lc-empty-state icon="compass" title="No strategy docs yet"
          description="Strategy docs live under strategy/ in the workspace. Add one there and it shows here."></lc-empty-state>
      `;
    const doc = this.doc;
    return html`
      <div class="strategy-page">
        <lc-card class="strategy-list" icon="compass" heading="Strategy docs" padding="none">
          ${docs.map((entry) => html`
            <lc-list-row flat class="strategy-row" label=${entry.title} meta=${entry.template || entry.tags.join(", ")}
              ?selected=${doc?.slug === entry.slug} data-strategy=${entry.slug} @click=${() => this._select(entry)}></lc-list-row>
          `)}
        </lc-card>
        ${doc
          ? html`
            <lc-card class="strategy-doc" icon="file-text" heading=${doc.title} padding="md">
              <pre class="strategy-body" data-strategy-body>${doc.body}</pre>
            </lc-card>
          `
          : nothing}
      </div>
    `;
  },
});
