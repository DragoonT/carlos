/**
 * The editor's view state for the open document: which tool is armed, how the
 * canvas is zoomed and framed, which timeline style is showing, and which modal
 * is up. It lives with the document because it is per-document, not per-mount:
 * the safe-zone guide and the timeline style are persisted against the project
 * URI, and reopening a project should find them as they were left.
 *
 * Holding `modal` here is also what lets a command open one. The controller
 * names the modal it wants and the view renders it; nothing calls back into a
 * mounted view to do it.
 */
import { defineMixin } from "@lightstart/light/controller";
import { navigate } from "@lightstart/app/web";
import { clampZoom, zoomToFit } from "../../timeline/geometry.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { ModalKind } from "../../types.ts" */

export const docViewState = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    tool: "select",
    zoom: 0,
    browserCollapsed: false,
    exportOpenRequest: 0,
    insertTab: "media",
    insertCategory: "all",
    recentInserts: /** @type {string[]} */ ([]),
    safeGuide: true,
    timelineStyle: "layers",
    timelineZoom: 1,
    timelineFilmstrips: true,
    modal: /** @type {ModalKind | ""} */ (""),
    modalPayload: /** @type {Record<string, unknown>} */ ({}),
    editingName: false,
    editingDuration: false,
  },
  sync: {
    browserCollapsed: "local",
    insertTab: "local",
    insertCategory: "local",
    recentInserts: "local",
    safeGuide: { to: "local", scope: "activeUri" },
    timelineStyle: { to: "local", scope: "activeUri" },
    timelineZoom: { to: "local", scope: "activeUri" },
    timelineFilmstrips: "local",
  },

  /** @param {ModalKind} kind @param {Record<string, unknown>} [payload] */
  openModal(kind, payload = {}) {
    this.modalPayload = payload;
    this.modal = kind;
  },

  closeModal() {
    this.modal = "";
    this.modalPayload = {};
  },

  /** @param {number} idx */
  async openDesignSwap(idx) {
    await this.flushSave();
    this.openModal("design-swap", { idx });
  },

  /** @param {string} value */
  async commitRename(value) {
    this.editingName = false;
    await this.renameProject(value);
  },

  /** @param {string | number} value */
  commitDuration(value) {
    if (!this.editingDuration) return;
    this.editingDuration = false;
    return this.setDuration(Math.round(Number(value) * 1000));
  },

  async leaveEditor() {
    await this.flushSave();
    navigate("/");
  },

  openProjectSettings() {
    this.revealPanel("project");
  },

  /** @param {number} zoom */
  setTimelineZoom(zoom) {
    this.timelineZoom = clampZoom(zoom);
  },

  /** @param {1 | -1} direction */
  zoomTimeline(direction) {
    this.setTimelineZoom(this.timelineZoom * (direction > 0 ? 1.25 : 0.8));
  },

  /** @param {number} widthPx */
  fitTimeline(widthPx) {
    this.setTimelineZoom(zoomToFit(this.activeTimeline?.meta?.duration || 1000, widthPx));
  },

  /** @param {string} tab @param {string} [category] */
  openInsertBrowser(tab, category) {
    this.insertTab = tab || "media";
    if (category !== undefined) this.insertCategory = category;
    this.browserCollapsed = false;
  },

  openExportPanel() {
    this.exportOpenRequest += 1;
  },

  openScreenRecorder() {
    this.openModal("recorder");
  },

  /** @param {string} groupId */
  saveGroupAsSnippet(groupId) {
    if (this.selectedClips.find((l) => l.id === groupId)?.type !== "group") return;
    this.openModal("save-snippet", { groupId });
  },
}));
