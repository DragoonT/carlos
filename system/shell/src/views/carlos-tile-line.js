import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import apps from "../controllers/apps.js";
import home from "../controllers/home.js";
import { appById } from "../lib/apps.js";

/** @import { HomeTile } from "../lib/home.js" */

class LineTile extends View.props({
  entry: /** @type {import("@lightstart/light/types").TypeDefinition<HomeTile | null>} */ (T.object({ attribute: false, defaultValue: null })),
}) {
  connected() {
    this.classList.add("tile", "line");
    this.dataset.role = "live";
    this.style.setProperty("--carlos-tile", "var(--color-raised)");
    this.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("button") !== null) return;
      const line = this.entry?.line;
      if (line !== undefined) apps.launch(line.app);
    });
  }

  render() {
    const line = this.entry?.line;
    if (line === undefined) return nothing;
    const record = apps.byId(line.app) ?? appById(line.app);
    return html`
      <carlos-tile class="line-tile" .role=${"content"}>
        <span class="line-mark" aria-hidden="true">
          ${record === null ? html`<lc-icon name="os-apps"></lc-icon>` : html`<carlos-app-mark class="line-app-mark" .app=${record}></carlos-app-mark>`}
        </span>
        <span class="line-label">${line.label}</span>
        <span class="line-text">${line.text}</span>
        ${line.action === undefined ? nothing : html`
          <button type="button" class="line-act" @click=${(/** @type {Event} */ event) => {
            event.stopPropagation();
            home.actions?.live(line.app, line.action === undefined ? "" : line.action.id);
          }}>${line.action.label}</button>`}
      </carlos-tile>
    `;
  }
}

View.register("carlos-tile-line", LineTile);
