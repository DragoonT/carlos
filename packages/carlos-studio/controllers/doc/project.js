/**
 * The document's lifecycle: opening a project URI, closing it, reloading from
 * disk after a file-level undo, and the project-level edits (rename,
 * duplicate, delete, objective, cover frame, recurring-element toggles), each
 * one `apply` call.
 */
import { defineMixin } from "@lightstart/light/controller";
import studio from "../studio.js";
import { dialogs } from "../../host/index.js";
import { open } from "../../uri.js";
import { resourceReverted } from "../../timeline/reverted.js";
import { bump, projectsRevision } from "../../signals.js";
import { evaluateChecklist } from "../../lib/objectives.js";
import { applyElementToggles, deleteProject, duplicateProject, ensureRecurringMarks, loadProject, projectFromUri } from "../../timeline/ops.js";
import { invalidateAudio } from "./playback-audio.js";
import { formatTime, getFs, notify } from "./shared.js";
import { whenStudioReady } from "../../ready.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */


export const docProject = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    loading: false,
  },
  _reloading: false,
  _opening: /** @type {{ uri: string, done: Promise<void> } | null} */ (null),

  connected() {
    this.$own(resourceReverted.on(({ uri }) => {
      if (uri && uri === this.activeUri) this.reloadFromDisk();
    }));
  },

  /**
   * Make `uri` the open document. Re-opening the active URI is a no-op; a
   * different one flushes and closes the current document first. Opens of the
   * same URI that overlap share one load, so an edit made once it is open is
   * not overwritten by a second load of the file finishing after it.
   * @param {string} uri
   */
  async open(uri) {
    if (uri === this.activeUri && this.activeProject) return;
    if (this._opening?.uri === uri) return this._opening.done;
    const opening = { uri, done: this._open(uri) };
    this._opening = opening;
    try {
      await opening.done;
    } finally {
      if (this._opening === opening) this._opening = null;
    }
  },

  /** @param {string} uri */
  async _open(uri) {
    if (!(await whenStudioReady()).ready) return;
    await this.close();
    const ref = projectFromUri(uri);
    if (!ref) return;
    this.activeUri = uri;
    this.activeSlug = ref.slug;
    this.resetSaveState();
    this.loading = true;
    const fs = getFs();
    if (!fs) { this.loading = false; return; }
    const data = await loadProject(ref.slug, { fs });
    // debug
    if (this.activeUri !== uri) return;
    this.activeProject = data.project;
    if (data.project?.kind === "carousel") {
      this.pages = data.pages || [];
      this.activePage = Math.min(Number(data.project.activePage) || 0, Math.max(0, this.pages.length - 1));
      this.caption = data.project.caption || "";
      this.perSlideCaptions = !!data.project.perSlideCaptions;
      this.slideCaptions = Array.isArray(data.project.slideCaptions) ? data.project.slideCaptions : [];
      this.activeTimeline = this.pages[this.activePage] || null;
    } else {
      this.pages = [];
      this.activeTimeline = data.timeline;
    }
    this.loading = false;
    if (this.activeTimeline) {
      await this.reloadBrand();
      this.maybeAutoPlay();
    }
    await this.loadRenders();
  },

  /**
   * Flush and forget the open document. With a `uri`, only when it is the
   * open one, so a tab closing behind another tab's document leaves it alone.
   * @param {string} [uri]
   */
  async close(uri) {
    if (!this.activeUri || (uri && uri !== this.activeUri)) return;
    this.stopPlayback();
    await this.flushSave();
    this.cancelSave();
    this.resetSaveState();
    this.clearAssets();
    this.clearRenders();
    this.activeUri = "";
    this.activeSlug = "";
    this.activeProject = null;
    this.activeTimeline = null;
    this.pages = [];
    this.activePage = 0;
    this._resetPlayhead();
    this.drillInId = "";
    this.selectClips([], "set");
  },

  async reloadFromDisk() {
    if (this._reloading) return;
    this._reloading = true;
    try {
      this.cancelSave();
      const fs = getFs();
      if (!fs) return;
      const data = await loadProject(this.activeSlug, { fs });
      if (!data.project) return;
      this.assignState({ project: data.project, timeline: data.timeline, pages: data.pages, page: this.activePage });
      this.syncSelection();
      if (this.activeTimeline) await this.loadAssets();
      invalidateAudio();
    } finally {
      this._reloading = false;
    }
  },

  /** @param {string} name */
  async renameProject(name) {
    const next = (name || "").trim();
    if (!next || next === this.activeProject?.name) return;
    const { ok } = await this.apply([{ op: "patch_project", patch: { name: next } }], "Rename project");
    if (ok) bump(projectsRevision);
  },

  /** @param {string} [slug] */
  async duplicateProject(slug) {
    if (slug && slug !== this.activeSlug) return;
    const fs = getFs();
    if (!fs) return;
    const r = await duplicateProject({ slug: this.activeSlug, fs });
    if (!r) return;
    bump(projectsRevision);
    open(`studio://project/${r.slug}`);
  },

  /** @param {string} [slug] */
  async deleteProject(slug) {
    if (slug && slug !== this.activeSlug) return;
    if (!(await dialogs.confirm(`Delete "${this.activeProject?.name || this.activeSlug}"?\n\nThis removes the project folder including any renders.`))) return;
    const fs = getFs();
    if (!fs) return;
    await deleteProject({ slug: this.activeSlug, fs });
    bump(projectsRevision);
  },

  /** @param {string | null} objective */
  setObjective(objective) {
    if (!this.activeProject) return;
    return this.apply([{ op: "patch_project", patch: { objective: objective || null } }], "Set objective");
  },

  /** @returns {Array<{ id: string, label: string, done: boolean }>} */
  objectiveChecklist() {
    const project = this.activeProject;
    if (!this.activeSlug || !project?.objective) return [];
    return evaluateChecklist(project.objective, {
      project,
      timeline: this.activeTimeline,
      pages: project.kind === "carousel" ? this.pages : undefined,
      post: studio.social()?.findPostByCarousel(this.activeSlug) || null,
    });
  },

  async setCover() {
    if (!this.activeProject) return;
    const coverMs = this.playheadNow();
    await this.apply([{ op: "patch_project", patch: { coverMs } }], "Set cover frame");
    notify({ title: "Cover frame set", body: `Renders will emit cover.jpg from ${formatTime(coverMs)}.` });
  },

  /** @param {string} role @param {boolean} on */
  async toggleElement(role, on) {
    if (!role || this.activeProject?.kind !== "carousel") return;
    await this.flushSave();
    const toggles = { ...(this.activeProject.elementToggles || {}), [role]: !!on };
    let handle = "";
    try {
      handle = (await studio.socialSettings())?.cta?.handle || "";
      if (!handle) handle = (await studio.socialActiveProfile())?.handle || "";
    } catch { handle = ""; }
    const cover = /** @type {any} */ (this.pages[0])?.template?.inputs || {};
    const pages = applyElementToggles(
      ensureRecurringMarks([...this.pages], { title: cover.title || this.activeProject.name || this.activeSlug, handle, accent: cover.accent || "#FABD2F" }),
      toggles,
    );
    await this.apply([{ op: "replace_pages", pages }, { op: "patch_project", patch: { elementToggles: toggles } }], "Toggle element");
    await this.flushSave();
  },
}));
