import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { open } from "../../../uri.js";
import { userScriptToDrill } from "../drills/index.js";

/** @import { Prop, Script } from "../types.ts" */

export default defineComponent({
  tag: "delivery-scripts",
  props: {
    uri: "",
    scripts: /** @type {Prop<Script[]>} */ (T.array({ defaultValue: [], sync: "delivery" })),
  },

  render() {
    const rows = this.scripts.map((script) => ({ script, drill: userScriptToDrill(script) }));
    return html`
      <div class="dl-place">
        <div class="dl-scroll">
          <header class="dl-review-head">
            <div>
              <h1 class="dl-h1">Scripts</h1>
              <p class="dl-quiet">${rows.length === 1 ? "1 saved script" : `${rows.length} saved scripts`}</p>
            </div>
            <button type="button" class="dl-action primary" @click=${() => open("delivery://script/new")}>New script</button>
          </header>
          ${rows.length === 0
            ? html`<p class="dl-quiet">No scripts yet. Write one, or paste a caption you want to read out loud.</p>`
            : html`<div class="dl-stack">
                ${rows.map(
                  ({ script, drill }) => html`
                    <button type="button" class="dl-script-row" @click=${() => open(`delivery://drill/${drill.id}`)}>
                      <span class="dl-strong">${script.title}</span>
                      <span class="dl-quiet">${script.script.split(/\s+/).filter(Boolean).length} words · target ${script.targetDurationSec}s</span>
                      <span class="dl-chevron">›</span>
                    </button>
                  `,
                )}
              </div>`}
        </div>
      </div>
    `;
  },
});
