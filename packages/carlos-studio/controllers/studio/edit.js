/**
 * The agent-facing operations of the studio: describe, read, create, edit,
 * write a scene, post. Each is one call a `studio_*` tool delegates to, and
 * every mutation is one undo step: through the open document's `apply` when
 * the project is the one on screen, so the canvas follows, or through
 * the admin's `history` when it is not.
 */
import { defineMixin } from "@lightstart/light/controller";
import { getFs } from "../fs.js";
import { library } from "../library.js";
import { withFileSnapshot } from "../snapshots.js";
import { open as openUri } from "../../uri.js";
import { bump, projectsRevision } from "../../signals.js";
import { OBJECTIVES, getObjective } from "../../lib/objectives.js";
import { listProjects, loadProject, projectFile, projectUri, SLUG_RE, writeCarouselPages, writeProject, writeTimeline } from "../../timeline/ops.js";
import { applyOps, OP_SPECS, opTemplateIds, validateEditState } from "../../timeline/edit.js";
import { findFreeSlug, slugifyName } from "../../templates/lib.js";
import { PROJECT_FILES, validateProjectFiles, writeBlankProject } from "../../templates/create.js";
import { allSnippets, getSnippet } from "../../snippets/registry.js";
import { formatFacts } from "../../lib/format-facts.js";
import { FORMAT_ROOTS } from "../../lib/paths.js";
import { COMPOSE_GUIDE } from "../../compose/guide.js";

/** @import { StudioController } from "../controller-types.d.ts" */

/** @import { EditOp, EditState, Timeline } from "../../types.ts" */

const PROJECTS_CAP = 50;
const LIBRARY_CAP = 100;
const LABEL_CAP = 60;
const OPEN_TIMEOUT_MS = 10000;

/** @param {() => boolean} check */
const waitFor = (check) => new Promise((resolve, reject) => {
  const started = Date.now();
  const tick = () => {
    if (check()) return resolve(undefined);
    if (Date.now() - started > OPEN_TIMEOUT_MS) return reject(new Error("the project did not open in time"));
    setTimeout(tick, 50);
  };
  tick();
});

/** @param {string[]} labels */
const labelOf = (labels) => {
  const joined = labels.join(", ");
  return joined.length > LABEL_CAP ? `${joined.slice(0, LABEL_CAP - 1)}…` : joined;
};

/** @param {string | undefined} query @returns {(...parts: unknown[]) => boolean} */
const matcher = (query) => {
  const q = String(query || "").trim().toLowerCase();
  return (...parts) => !q || parts.join(" ").toLowerCase().includes(q);
};

export const studioEdit = defineMixin(/** @satisfies {ThisType<StudioController>} */ ({
  /** @param {string | undefined} slug */
  async _resolveSlug(slug) {
    if (slug) return slug;
    const { default: doc } = await import("../studio-doc.js");
    const target = doc.activeSlug;
    if (!target) throw new Error("no slug given and no project is open; see studio_describe");
    return target;
  },

  /**
   * @param {{ slug: string, page?: number, ops: EditOp[], label?: string }} args
   * @returns {Promise<{ ok: boolean, slug: string, touched?: string[], newIds?: string[], errors?: string[], warnings: string[] }>}
   */
  async _commit({ slug, page, ops, label }) {
    const { default: doc } = await import("../studio-doc.js");
    const fs = getFs();
    const templateIds = opTemplateIds(ops);
    const getTemplate = templateIds.length ? await this.templateResolver(templateIds) : undefined;
    if (doc.activeSlug === slug && doc.activeProject) {
      if (page !== undefined && page !== doc.activePage) await doc.selectPage(page);
      const state = doc.editState();
      if (!state) throw new Error(`project "${slug}" is not open`);
      const preview = applyOps(state, ops, { getSnippet, getTemplate, playheadMs: doc.playheadNow(), slug });
      if (preview.errors.length) return { ok: false, slug, errors: preview.errors, warnings: [] };
      const validation = validateEditState(preview.state, preview.touched);
      if (validation.errors.length) return { ok: false, slug, errors: validation.errors, warnings: validation.warnings };
      const applied = await doc.apply(ops, label || labelOf(preview.labels));
      await doc.flushSave();
      return { ok: true, slug, touched: applied.touched, newIds: applied.newIds, warnings: validation.warnings };
    }
    const uri = projectUri(slug);
    const fileUris = PROJECT_FILES.map((file) => projectFile(slug, file));
    return withFileSnapshot(uri, fileUris, label || "Edit project", async () => {
      const data = await loadProject(slug, { fs: getFs() });
      if (!data.project) throw new Error(`unknown project "${slug}"; see studio_describe`);
      /** @type {EditState} */
      const state = { project: data.project, timeline: data.timeline, pages: data.pages, page: page ?? (Number(data.project.activePage) || 0) };
      const result = applyOps(state, ops, { getSnippet, getTemplate, playheadMs: 0, slug });
      if (result.errors.length) return { ok: false, slug, errors: result.errors, warnings: [] };
      const validation = validateEditState(result.state, result.touched);
      if (validation.errors.length) return { ok: false, slug, errors: validation.errors, warnings: validation.warnings };
      const next = result.state;
      if (result.touched.includes("project")) await writeProject({ slug, fs, project: { ...next.project, updatedAt: new Date().toISOString() } });
      if (result.touched.includes("timeline") && next.timeline) await writeTimeline({ slug, fs, timeline: next.timeline });
      if (result.touched.includes("pages") && next.pages) await writeCarouselPages({ slug, fs, pages: next.pages });
      bump(projectsRevision);
      return { ok: true, slug, touched: result.touched, newIds: result.newIds, warnings: validation.warnings };
    });
  },

  /** @param {{ slug?: string, page?: number, ops: EditOp[], label?: string }} args */
  async edit({ slug, page, ops, label }) {
    if (!Array.isArray(ops) || !ops.length) throw new Error("ops must be a non-empty array; studio_describe lists the vocabulary");
    return this._commit({ slug: await this._resolveSlug(slug), page, ops, label });
  },

  /** @param {{ slug?: string, timeline?: Timeline, pages?: Timeline[], page?: number }} args */
  async writeScene({ slug, timeline, pages, page }) {
    if (!!timeline === !!pages) throw new Error("pass exactly one of timeline or pages");
    /** @type {EditOp[]} */
    const ops = pages ? [{ op: "replace_pages", pages }] : [{ op: "replace_scene", timeline }];
    return this._commit({ slug: await this._resolveSlug(slug), page, ops, label: pages ? "Replace pages" : "Replace scene" });
  },

  /**
   * @param {{ name: string, templateId?: string, kind?: "video" | "image" | "carousel", format?: string, slug?: string, inputs?: Record<string, unknown>, open?: boolean }} args
   */
  async createProject({ name, templateId, kind = "video", format, slug, inputs = {}, open = false }) {
    if (!name?.trim()) throw new Error("name is required");
    const fs = getFs();
    if (templateId) {
      if (!(await this.templateEntries()).some((entry) => entry.id === templateId))
        throw new Error(`unknown template "${templateId}"; see studio_describe { topic: "templates" }`);
      const made = await this.createFromTemplate({ templateId, inputs, name, slug, open });
      return { ...made, kind: made.projects[0].kind, files: [], errors: [] };
    }
    if (slug && !SLUG_RE.test(slug)) throw new Error(`slug "${slug}" must be kebab-case`);
    const finalSlug = await findFreeSlug(fs, slug || slugifyName(name, kind));
    const scaffold = () => writeBlankProject({ fs, slug: finalSlug, name, kind, format });
    const fileUris = ["project.json", "timeline.json", "pages.json"].map((file) => projectFile(finalSlug, file));
    const made = await withFileSnapshot(projectUri(finalSlug), fileUris, `Create ${name}`, scaffold);
    const validation = await validateProjectFiles(fs, finalSlug);
    const uri = projectUri(finalSlug);
    bump(projectsRevision);
    if (open) openUri(uri);
    return { ok: validation.errors.length === 0, slug: finalSlug, kind, files: made.files, errors: validation.errors, warnings: validation.warnings };
  },

  /** @param {{ topic?: string, query?: string, include?: string }} [args] */
  async describe({ topic = "overview", query, include = "library" } = {}) {
    const matches = matcher(query);
    if (topic === "format") return { facts: formatFacts(FORMAT_ROOTS), guide: COMPOSE_GUIDE };
    if (topic === "templates") return this.describeTemplates(matches);
    if (topic === "designs")
      return {
        designs: (await this.templateEntries())
          .filter((entry) => entry.kind.startsWith("slide-") && matches(entry.id, entry.name, entry.kind, entry.description))
          .map((entry) => ({ id: entry.id, role: entry.kind.slice("slide-".length), name: entry.name, description: entry.description ?? "", edited: entry.edited })),
      };
    if (topic === "snippets")
      return { snippets: allSnippets().filter((s) => matches(s.id, s.name, s.category, s.description)).map(({ build, action, ...rest }) => ({ ...rest, interactive: typeof action === "function" })) };
    if (topic === "library") {
            const assets = /** @type {Array<Record<string, unknown>>} */ (/** @type {unknown} */ (
        include === "all" ? await library.mediaItems() : await library.mediaItems()
      ));
      const listed = assets.filter((a) => matches(a.title, a.uri, a.kind));
      return { assets: listed.slice(0, LIBRARY_CAP), total: listed.length };
    }
    const fs = getFs();
    const projects = await listProjects({ fs });
    const { default: doc } = await import("../studio-doc.js");
    const opened = doc.activeSlug && doc.activeProject
      ? {
        uri: doc.activeUri, slug: doc.activeSlug, kind: doc.activeProject.kind || "video",
        layers: doc.activeTimeline?.layers.length ?? 0, pages: doc.pages.length, activePage: doc.activePage,
        selection: doc.selectedClipIds, playheadMs: doc.playheadNow(),
      }
      : null;
    return {
      projects: projects.slice(0, PROJECTS_CAP).map((p) => ({ slug: p.slug, name: p.name, kind: p.kind || "video", updatedAt: p.updatedAt ?? null, objective: p.objective ?? null })),
      total: projects.length,
      open: opened,
      brand: await this.brandKit(),
      objectives: OBJECTIVES,
      positioning: this.positioningGuidance() || null,
      ops: OP_SPECS,
    };
  },

  /** @param {{ slug?: string, page?: number, validate?: boolean }} [args] */
  async readProject({ slug, page, validate } = {}) {
    const target = await this._resolveSlug(slug);
    const { default: doc } = await import("../studio-doc.js");
    const live = doc.activeSlug === target ? doc.editState() : null;
    /** @type {EditState} */
    let state;
    if (live) state = live;
    else {
      const data = await loadProject(target, { fs: getFs() });
      if (!data.project) throw new Error(`unknown project "${target}"; see studio_describe`);
      state = { project: data.project, timeline: data.timeline, pages: data.pages, page: Number(data.project.activePage) || 0 };
    }
    const kind = state.project.kind || "video";
    /** @type {Record<string, unknown>} */
    const out = {
      slug: target, open: !!live, kind, project: state.project,
      objective: state.project.objective ?? null,
      objectiveGuidance: getObjective(state.project.objective)?.tips.join(" ") ?? null,
    };
    if (kind === "carousel") {
      out.pageCount = state.pages?.length ?? 0;
      if (page !== undefined) out.page = state.pages?.[page] ?? null;
      else out.pages = state.pages;
    } else out.timeline = state.timeline;
    if (validate) out.validation = validateEditState(state, kind === "carousel" ? ["project", "pages"] : ["project", "timeline"]);
    return out;
  },

  /** @param {{ slug?: string, renderId?: string }} [args] */
  async createPost({ slug, renderId } = {}) {
    if (!this.social()) throw new Error("the social unit is not installed");
    const target = await this._resolveSlug(slug);
    const { default: doc } = await import("../studio-doc.js");
    if (doc.activeSlug !== target) {
      openUri(projectUri(target));
      await waitFor(() => doc.activeSlug === target && !!doc.activeProject);
    }
    if (renderId) {
      await doc.loadRenders();
      const render = doc.renders.find((r) => r.id === renderId);
      if (!render) throw new Error(`no render "${renderId}" on "${target}"; see studio_render_status`);
      const post = await doc.createPostFromRender(render);
      if (!post) throw new Error("the post was not created");
      return { ok: true, slug: target, postId: post.id, uri: `social://post/${post.id}`, assets: post.assets };
    }
    if (doc.activeProject?.kind !== "carousel") throw new Error("pass renderId for a video or image project; only a carousel posts its slides without one");
    const post = await doc.createPostFromCarousel();
    if (!post) throw new Error("no slides to post");
    return { ok: true, slug: target, postId: post.id, uri: `social://post/${post.id}`, assets: post.assets, updated: post.updated };
  },
}));
