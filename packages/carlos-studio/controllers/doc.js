/**
 * The editor's document: the open project, its timeline, selection, playhead,
 * undo and save as reactive controller properties, and every mutation as a
 * method. Panels bind the properties with `sync: "studioDoc"`;
 * commands, context menus, interaction controllers and other units call the
 * methods. The project view mounts a canvas over it and asks it to `open` the
 * tab's URI. Composed from the fragments under `./doc/`.
 */
import { defineController } from "@lightstart/light/controller";
import { docStore } from "./doc/store.js";
import { docAssets } from "./doc/assets.js";
import { docPlayback } from "./doc/playback.js";
import { docClips } from "./doc/clips.js";
import { docClipEdits } from "./doc/clip-edits.js";
import { docProject } from "./doc/project.js";
import { docCarousel } from "./doc/carousel.js";
import { docExport } from "./doc/export.js";
import { docRenders } from "./doc/renders.js";
import { docInspector } from "./doc/inspector.js";
import { docMedia } from "./doc/media.js";
import { docViewState } from "./doc/view-state.js";
import { docHistory } from "./doc/history.js";
import { docTemplate } from "./doc/template.js";
import { findClipObj } from "./doc/shared.js";

/** @import { Timeline, StudioProject, Layer } from "../types.ts" */

export default defineController({
  name: "studioDoc",
  mixins: [docStore, docAssets, docPlayback, docClips, docClipEdits, docProject, docCarousel, docExport, docRenders, docInspector, docMedia, docViewState, docHistory, docTemplate],
  props: {
    activeUri: "",
    activeSlug: "",
    activeTimeline: /** @type {Timeline | null} */ (null),
    activeProject: /** @type {StudioProject | null} */ (null),
    selectedClip: /** @type {Layer | null} */ (null),
    selectedClipIds: /** @type {string[]} */ ([]),
    selectedClips: /** @type {Layer[]} */ ([]),
    drillInId: "",
    playheadMs: 0,
  },
  _pendingTextFocusId: "",

  disconnected() {
    return this.close();
  },

  requireTimeline() {
    return /** @type {Timeline} */ (this.activeTimeline);
  },

  /** @param {string | null | undefined} id @param {string} [mode] */
  selectClip(id, mode) {
    if (mode === "toggle" || mode === "append") {
      const exists = id && this.selectedClipIds.includes(id);
      const next = id
        ? (exists ? (mode === "toggle" ? this.selectedClipIds.filter((x) => x !== id) : this.selectedClipIds) : [...this.selectedClipIds, id])
        : this.selectedClipIds;
      this.selectClips(next, "set");
      return;
    }
    this.selectClips(id ? [id] : [], "set");
    const clip = id ? findClipObj(this.activeTimeline, id) : null;
    if (clip && clip.type !== "group" && clip.type !== "audio") {
      const start = clip.start || 0;
      const end = start + (clip.duration || 0);
      if (this.playheadNow() < start || this.playheadNow() >= end) this.setPlayhead(start);
    }
  },

  /** @param {string[]} ids @param {string} [mode] */
  selectClips(ids, mode = "set") {
    let next;
    if (mode === "toggle") {
      const cur = new Set(this.selectedClipIds);
      for (const id of ids) cur.has(id) ? cur.delete(id) : cur.add(id);
      next = [...cur];
    } else if (mode === "append") next = [...new Set([...this.selectedClipIds, ...ids])];
    else next = [...new Set(ids)];
    this.selectedClipIds = next;
    if (!next.length || !next.some((id) => id === this.drillInId)) this.drillInId = "";
    this.refreshSelectedClips();
    if (!this.hasSelection()) this.clearSessionExpanded();
  },

  refreshSelectedClips() {
    const clips = this.selectedClipIds.map((id) => findClipObj(this.activeTimeline, id)).filter((c) => c !== null);
    this.selectedClips = clips;
    this.selectedClip = clips[0] || null;
  },

  /** @param {string} id */
  setDrillInId(id) {
    const next = id || "";
    if (next !== this.drillInId) this.drillInId = next;
  },

  /** @param {string} id */
  setPendingTextFocus(id) {
    this._pendingTextFocusId = id || "";
  },

  takePendingTextFocus() {
    const v = this._pendingTextFocusId;
    this._pendingTextFocusId = "";
    return v;
  },

  /** @param {string[]} ids @param {Layer[]} layers */
  expandedSelectionIds(ids, layers) {
    if (!Array.isArray(ids) || !ids.length) return [];
    const byId = new Map((layers || []).map((l) => [l.id, l]));
    const out = new Set();
    for (const id of ids) {
      out.add(id);
      if (byId.get(id)?.type === "group")
        for (const child of (layers || [])) if (child.parentId === id) out.add(child.id);
    }
    return [...out];
  },
});
