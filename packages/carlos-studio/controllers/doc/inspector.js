/**
 * The inspector's panel layout: which panels are closed (hidden, toggled from
 * the sidebar's top-bar menu), which are collapsed, and the session-only
 * expansions a selection allows. Persisted state is a controller property with
 * `sync: "local"`; the inspector binds it and dispatches here.
 *
 * Two tiers on purpose. `inspectorPanelsState` is the layout the user keeps,
 * closed and collapsed, global across projects. While a clip is selected the
 * project-scope panels collapse to make room for the element ones, and
 * `sessionExpanded` names the project panels opened on top of that; it clears
 * with the selection, which is also what clears it when a project closes.
 *
 * `revealPanel(id)` opens a panel from anywhere, a command or another
 * fragment: the state half happens here, and the scroll, the one part that
 * needs the DOM, is asked of the inspector through `panelScrollRequest`.
 * The render settings and history live in the header's Export panel, so
 * revealing `render` or `history` opens that instead.
 */
import { defineMixin } from "@lightstart/light/controller";

/** @import { StudioDocController } from "../controller-types.d.ts" */


export const docInspector = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    inspectorPanelsState: /** @type {{ closed: Record<string, boolean>, collapsed: Record<string, boolean> }} */ ({ closed: {}, collapsed: {} }),
    sessionExpanded: /** @type {string[]} */ ([]),
    panelScrollRequest: /** @type {{ id: string, seq: number } | null} */ (null),
  },
  sync: { inspectorPanelsState: "local" },
  _panelScrollSeq: 0,

  hasSelection() {
    return !!this.selectedClip || this.selectedClips.length > 1;
  },

  panelState() {
    const state = this.inspectorPanelsState || { closed: {}, collapsed: {} };
    return { closed: state.closed || {}, collapsed: state.collapsed || {} };
  },

  /** @param {string} id */
  isPanelClosed(id) {
    return !!this.panelState().closed[id];
  },

  /** @param {{ id: string, scope: string }} panel */
  isPanelCollapsed(panel) {
    if (panel.scope === "project" && this.hasSelection()) return !this.sessionExpanded.includes(panel.id);
    return !!this.panelState().collapsed[panel.id];
  },

  /** @param {{ id: string, scope: string }} panel */
  togglePanel(panel) {
    if (panel.scope === "project" && this.hasSelection()) {
      const set = new Set(this.sessionExpanded);
      if (set.has(panel.id)) set.delete(panel.id);
      else set.add(panel.id);
      this.sessionExpanded = [...set];
      return;
    }
    const state = this.panelState();
    this.inspectorPanelsState = { ...state, collapsed: { ...state.collapsed, [panel.id]: !state.collapsed[panel.id] } };
  },

  /** @param {string} id */
  togglePanelClosed(id) {
    const state = this.panelState();
    this.inspectorPanelsState = { ...state, closed: { ...state.closed, [id]: !state.closed[id] } };
    this.sessionExpanded = this.sessionExpanded.filter((p) => p !== id);
  },

  clearSessionExpanded() {
    if (this.sessionExpanded.length) this.sessionExpanded = [];
  },

  /** @param {string} id @param {"project" | "element"} [scope] */
  revealPanel(id, scope = "project") {
    if (!id) return;
    if (id === "render" || id === "history") return this.openExportPanel();
    const state = this.panelState();
    if (state.closed[id]) this.inspectorPanelsState = { ...state, closed: { ...state.closed, [id]: false } };
    if (scope === "project" && this.hasSelection()) this.sessionExpanded = [...new Set([...this.sessionExpanded, id])];
    else if (this.panelState().collapsed[id]) this.togglePanel({ id, scope });
    this._panelScrollSeq += 1;
    this.panelScrollRequest = { id, seq: this._panelScrollSeq };
  },
}));
