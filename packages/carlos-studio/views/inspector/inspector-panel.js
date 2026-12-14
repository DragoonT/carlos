/**
 * Inspector panel primitives: collapsible/closable panel chrome and the
 * sticky inspector top bar with the panels toggle menu. Plain lit-template
 * helpers (no custom element): the caller owns the state and passes it in.
 */
import { html } from "@lightstart/light/html";

/** @import { Renderable } from "@lightstart/light/html" */

/**
 * A panel with collapsible header chrome.
 * @param {{
 *   id: string,
 *   icon: string,
 *   title: string,
 *   badge?: number | null,
 *   actions?: Renderable,
 *   collapsed: boolean,
 *   onToggle: () => void,
 *   onClose?: (() => void) | null,
 *   body: Renderable,
 * }} opts
 */
export const inspectorPanel = ({ id, icon, title, badge = null, actions = "", collapsed, onToggle, onClose = null, body }) => html`
  <section class="insp-panel ${collapsed ? "is-collapsed" : ""}" data-panel=${id}>
    <header class="insp-panel-header" @click=${onToggle}>
      <lc-icon name=${collapsed ? "chevron-right" : "chevron-down"} size="11" class="insp-panel-chevron"></lc-icon>
      <lc-icon name=${icon} size="12"></lc-icon>
      <span class="insp-panel-title">${title}</span>
      ${badge != null && badge > 0 ? html`<span class="insp-panel-badge">${badge}</span>` : ""}
      <div class="insp-panel-actions" @click=${(e) => e.stopPropagation()}>${actions}</div>
      ${
        onClose
          ? html`
        <button class="insp-panel-close" title="Close panel" @click=${(e) => { e.stopPropagation(); onClose(); }}>
          <lc-icon name="x" size="12"></lc-icon>
        </button>
      `
          : ""
      }
    </header>
    ${collapsed ? "" : html`<div class="insp-panel-body">${body}</div>`}
  </section>
`;

/**
 * Sticky inspector top bar: title + context hint + panels toggle menu
 * (a `lc-dropdown` in items mode).
 * @param {{ context?: string, items: Array<object> }} opts
 */
export const inspectorTopBar = ({ context = "", items }) => html`
  <div class="insp-topbar">
    <span class="insp-topbar-title">Inspector</span>
    ${context ? html`<span class="insp-topbar-context">${context}</span>` : ""}
    <div class="insp-topbar-spacer"></div>
    <button class="insp-topbar-btn" title="Panels"
      @click=${(/** @type {MouseEvent} */ e) => /** @type {any} */ (/** @type {HTMLElement} */ (e.currentTarget).nextElementSibling)?.toggle(e.currentTarget)}>
      <lc-icon name="sliders-horizontal" size="14"></lc-icon>
    </button>
    <lc-dropdown position="bottom-right" .items=${items}></lc-dropdown>
  </div>
`;
