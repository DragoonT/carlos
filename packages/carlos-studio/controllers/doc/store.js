/**
 * Save, snapshot and undo for the open document. `apply(ops, label)` is the
 * one mutation entry: every named method wraps it. Around it: the debounced
 * timeline write, document snapshots and undo batches that fold several
 * mutations (a drag) into one step.
 */
import { defineMixin } from "@lightstart/light/controller";
import { writeCarouselPages, writeProject, writeTimeline, projectFile } from "../../timeline/ops.js";
import { applyOps, opTemplateIds, sceneOf } from "../../timeline/edit.js";
import { getSnippet } from "../../snippets/registry.js";
import { invalidateAudio } from "./playback-audio.js";
import { withFileSnapshot } from "../snapshots.js";
import { findClipObj, getFs, sameState } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Timeline, DocSnapshot, EditOp, EditState, UndoBatch } from "../../types.ts" */

const SAVE_DEBOUNCE_MS = 400;

/** @param {string} _slug @param {Timeline | null | undefined} _timeline */
const devValidate = (_slug, _timeline) => {};

/**
 * The layers that differ between two scenes: changed, added or removed.
 * @param {Timeline | null} a @param {Timeline | null} b
 * @returns {Array<Record<string, unknown>>}
 */
const changedLayers = (a, b) => {
  const before = new Map((a?.layers || []).map((l) => [l.id, JSON.stringify(l)]));
  const after = new Map((b?.layers || []).map((l) => [l.id, JSON.stringify(l)]));
  /** @type {Array<Record<string, unknown>>} */
  const out = [];
  for (const l of b?.layers || []) if (before.get(l.id) !== after.get(l.id)) out.push(l);
  for (const l of a?.layers || []) if (!after.has(l.id)) out.push(l);
  return out;
};

export const docStore = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    saving: false,
    dirty: false,
    savedAt: 0,
  },
  _saveTimer: /** @type {number | ReturnType<typeof setTimeout>} */ (0),
  _undoBatch: /** @type {UndoBatch | null} */ (null),

  /** @returns {EditState | null} */
  editState() {
    const project = this.activeProject;
    if (!project) return null;
    const carousel = project.kind === "carousel";
    const pages = carousel
      ? this.pages.map((p, i) => (i === this.activePage && this.activeTimeline ? this.activeTimeline : p))
      : null;
    return {
      project: { ...project, caption: this.caption, perSlideCaptions: this.perSlideCaptions, slideCaptions: this.slideCaptions, activePage: this.activePage },
      timeline: carousel ? null : this.activeTimeline,
      pages,
      page: this.activePage,
    };
  },

  /** @returns {DocSnapshot | null} */
  snapshot() {
    const state = this.editState();
    return state ? structuredClone(state) : null;
  },

  /** @param {DocSnapshot} snap */
  async restoreSnapshot(snap) {
    this.cancelSave();
    this.assignState(snap);
    this.syncSelection();
    invalidateAudio();
    if (this.activeTimeline) await this.loadAssets();
  },

  /** @param {EditState} state */
  assignState(state) {
    this.activeProject = state.project;
    this.caption = state.project.caption || "";
    this.perSlideCaptions = !!state.project.perSlideCaptions;
    this.slideCaptions = Array.isArray(state.project.slideCaptions) ? state.project.slideCaptions : [];
    if (state.project.kind === "carousel") {
      this.pages = state.pages || [];
      this.activePage = Math.min(state.page, Math.max(0, this.pages.length - 1));
      this.activeTimeline = this.pages[this.activePage] || null;
    } else {
      if (this.pages.length) this.pages = [];
      this.activeTimeline = state.timeline;
    }
  },

  syncSelection() {
    const kept = this.selectedClipIds.filter((id) => findClipObj(this.activeTimeline, id));
    if (kept.length !== this.selectedClipIds.length) this.selectClips(kept, "set");
    else this.refreshSelectedClips();
  },

  /** The files an undo step over the open project records. */
  _projectFiles() {
    const files = ["project.json", "timeline.json"];
    if (this.activeProject?.kind === "carousel") files.push("pages.json");
    return files.map((file) => projectFile(this.activeSlug, file));
  },

  /**
   * @param {EditOp[]} ops
   * @param {string} [label]
   * @returns {Promise<{ ok: boolean, touched: string[], labels: string[], errors: string[], newIds: string[] }>}
   */
  async apply(ops, label) {
    const { default: studio } = await import("../studio.js");
    const templateIds = opTemplateIds(ops);
    const getTemplate = templateIds.length ? await studio.templateResolver(templateIds) : undefined;
    const state = this.editState();
    if (!state) return { ok: false, touched: [], labels: [], errors: ["no open project"], newIds: [] };
    const { state: next, touched, labels, errors, newIds } = applyOps(state, ops, { getSnippet, getTemplate, playheadMs: this.playheadNow(), slug: this.activeSlug });
    if (errors.length || !touched.length) return { ok: !errors.length, touched, labels, errors, newIds };

    const changed = changedLayers(sceneOf(state), sceneOf(next));
    const pageChanged = touched.includes("pages") && (next.page !== state.page || next.pages?.length !== state.pages?.length);
    this.assignState(next);
    if (pageChanged) this.selectClips([], "set");
    else this.syncSelection();
    if (changed.some((l) => l.type === "audio")) invalidateAudio();
    if (this.activeTimeline && changed.some((l) => l.type === "shape" && l.shape === "icon" && l.icon)) {
      const { preloadSolidIcons } = await import("../../clips/index.js");
      await preloadSolidIcons(this.activeTimeline);
    }
    if (pageChanged || changed.some((l) => l.src)) await this.loadAssets();
    if (touched.includes("timeline") || touched.includes("pages") || touched.includes("project")) {
      if (!this._undoBatch) {
        const stepLabel = label || labels.join(", ") || "Edit";
        await withFileSnapshot(this.activeUri, this._projectFiles(), stepLabel, async () => {
          await this.persistScene(/** @type {Timeline} */ (this.activeTimeline));
          if (touched.includes("project") || touched.includes("timeline") || touched.includes("pages")) await this.persistProjectMeta();
        });
        this.dirty = false;
        this.savedAt = Date.now();
      } else this.scheduleSave();
    }
    return { ok: true, touched, labels, errors: [], newIds };
  },

  /** @param {string} label */
  async pushTx(label) {
    if (!this.activeUri) return;
    await withFileSnapshot(this.activeUri, this._projectFiles(), label, async () => {
      if (this.activeTimeline) await this.persistScene(this.activeTimeline);
      await this.persistProjectMeta();
    });
  },

  /** @param {string} [label] */
  beginUndoBatch(label) {
    if (this._undoBatch) return;
    this._undoBatch = { label: label || "Edit", before: this.snapshot() };
  },

  async commitUndoBatch() {
    if (!this._undoBatch) return;
    const { label, before } = this._undoBatch;
    this._undoBatch = null;
    const after = this.snapshot();
    if (!before || !after || sameState(before, after)) return;
    await this.pushTx(label);
  },

  async flushSave() {
    if (this._saveTimer) { clearTimeout(this._saveTimer); this._saveTimer = 0; }
    const t = this.activeTimeline;
    if (!getFs() || !t) return;
    devValidate(this.activeSlug, t);
    this.saving = true;
    try {
      await this.persistScene(t);
      this.dirty = false;
      this.savedAt = Date.now();
    } finally {
      this.saving = false;
    }
  },

  scheduleSave() {
    this.dirty = true;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => { this._saveTimer = 0; this.flushSave(); }, SAVE_DEBOUNCE_MS);
  },

  cancelSave() {
    if (this._saveTimer) { clearTimeout(this._saveTimer); this._saveTimer = 0; }
    this._undoBatch = null;
    this.dirty = false;
  },

  resetSaveState() {
    this.saving = false;
    this.dirty = false;
    this.savedAt = 0;
  },

  /** @param {Timeline} t */
  async persistScene(t) {
    const fs = getFs();
    if (!fs || !t) return;
    if (this.activeProject?.kind === "carousel") {
      const pages = [...this.pages];
      pages[this.activePage] = t;
      this.pages = pages;
      await writeCarouselPages({ slug: this.activeSlug, fs, pages });
    } else
      await writeTimeline({ slug: this.activeSlug, fs, timeline: t });
  },

  async persistProjectMeta() {
    const fs = getFs();
    if (!fs || !this.activeProject) return;
    await writeProject({ slug: this.activeSlug, fs, project: {
      ...this.activeProject, caption: this.caption, activePage: this.activePage,
      perSlideCaptions: this.perSlideCaptions, slideCaptions: this.slideCaptions,
      updatedAt: new Date().toISOString(),
    } });
    this.savedAt = Date.now();
  },
}));
