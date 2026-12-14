/**
 * The studio editing toolbar: the browser toggle, the select tool, the
 * insert button that opens the browser, and the name of the selection. Every
 * insert lives in the browser, so nothing here adds to the scene.
 *
 * Shape of `ctx`:
 *  { tool, browserCollapsed, selectionLabel }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";

/** @param {{ tool: string, browserCollapsed: boolean, selectionLabel: string }} ctx */
export const renderProjectToolbar = ({ tool, browserCollapsed, selectionLabel }) => {
  const doc = studioDoc;
  return html`
    <div class="toolbar">
      <button class="tool-button" data-browser-toggle
        title=${browserCollapsed ? "Show browser" : "Hide browser"}
        @click=${() => { doc.browserCollapsed = !browserCollapsed; }}>
        <lc-icon name=${browserCollapsed ? "panel-left-open" : "panel-left-close"} size="15"></lc-icon>
      </button>
      <div class="toolbar-divider"></div>
      <button class="tool-button ${tool === "select" ? "is-active" : ""}" title="Select" @click=${() => { doc.tool = "select"; }}>
        <lc-icon name="mouse-pointer-2" size="15"></lc-icon>
      </button>
      <button class="tool-button" title="Insert" data-insert-open @click=${() => doc.openInsertBrowser(doc.insertTab)}>
        <lc-icon name="plus" size="15"></lc-icon>
      </button>
      <div class="toolbar-spacer"></div>
      ${selectionLabel ? html`<span class="toolbar-selection">${selectionLabel}</span>` : ""}
    </div>
  `;
};
