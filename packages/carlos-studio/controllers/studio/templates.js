/**
 * The template library on the studio controller: kinds and documents, filling, the
 * default template per kind, the document edits the gallery and the agent
 * make (each one undo step on `studio://templates`), projects made from a
 * template, and refilling one of them in place, from the same template or
 * another of its kind.
 */
import { defineMixin } from "@lightstart/light/controller";
import BUILTINS from "../../data/builtin-templates.js";
import KINDS from "../../data/template-kinds.js";
import { getFs } from "../fs.js";
import { library } from "../library.js";
import { withFileSnapshot } from "../snapshots.js";
import { open as openUri } from "../../uri.js";
import { brandRevision, bump, projectsRevision, templatesRevision } from "../../signals.js";
import { TEMPLATES_URI } from "../../lib/paths.js";
import { loadProject, projectAssetUri, projectFile, projectUri, SLUG_RE, writeCarouselPages, writeProject, writeTimeline } from "../../timeline/ops.js";
import { findFreeSlug, slugifyName } from "../../templates/lib.js";
import { fillTemplate, MAX_REF_DEPTH } from "../../templates/doc/fill.js";
import { applyElementToggles, ensureRecurringMarks } from "../../timeline/ops.js";
import { kindData, sampleData, TEMPLATE_ID_RE } from "../../templates/doc/kind.js";
import {
  blankDoc,
  DEFAULTS_FILE,
  docFileUris,
  docFromModule,
  freeTemplateId,
  listWorkspaceManifests,
  mergeLibrary,
  readDefaults,
  readTemplateDoc,
  resolveDefault,
  templateIdFromName,
  templateRoot,
  templateSlug,
  writeDefaults,
  writeTemplateDoc,
} from "../../templates/doc/library.js";
import { renderSceneToBlob } from "../../render/scene.js";
import { brandHash } from "../../lib/brand-tokens.js";

/** @import { StudioController } from "../controller-types.d.ts" */

/** @import { StudioKind, StudioProject, TemplateDoc, TemplateDocRef, TemplateEntry, TemplateFillResult, TemplateKind, TemplateModule, TemplateResolved, Timeline } from "../../types.ts" */

/** @param {string} text */
const hashText = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};

/**
 * Where each output of a template opens.
 * @param {string} id
 * @param {string[]} outputs
 */
const outputRefs = (id, outputs) => outputs.map((output) => {
  const slug = templateSlug(id, output);
  return { output, slug, uri: projectUri(slug) };
});

/**
 * The project fields a kind's `prepare` hands a new project: its caption and per-page captions.
 * @param {unknown} fields
 * @returns {Partial<StudioProject>}
 */
const projectFields = (fields) => {
  if (!fields || typeof fields !== "object") return {};
  const { caption, perSlideCaptions, slideCaptions } = /** @type {Partial<StudioProject>} */ (fields);
  return {
    ...(typeof caption === "string" ? { caption } : {}),
    ...(perSlideCaptions ? { perSlideCaptions: true } : {}),
    ...(Array.isArray(slideCaptions) ? { slideCaptions } : {}),
  };
};

/**
 * Pages with every src inside a template folder copied into the project's
 * own assets, so the project keeps its photos when the template changes or goes.
 * @param {import("../../types.ts").StudioFs} fs
 * @param {Timeline[]} pages
 * @param {string} templateId
 * @param {string} slug
 * @returns {Promise<Timeline[]>}
 */
const localizeAssets = async (fs, pages, templateId, slug) => {
  const root = templateRoot(templateId);
  /** @type {Map<string, string>} */
  const copied = new Map();
  /** @param {string} src */
  const copy = async (src) => {
    if (!copied.has(src)) {
      const blob = await fs.readFileAsBlob(src).catch(() => null);
      const target = projectAssetUri(slug, src.split("/").pop() || "asset");
      if (blob) await fs.writeFile(target, blob);
      copied.set(src, blob ? target : src);
    }
    return /** @type {string} */ (copied.get(src));
  };
  const out = [];
  for (const page of pages) {
    const layers = [];
    for (const layer of page.layers) {
      const src = typeof layer.src === "string" ? layer.src : "";
      layers.push(src.startsWith(root) ? /** @type {typeof layer} */ ({ ...layer, src: await copy(src) }) : layer);
    }
    out.push({ ...page, layers });
  }
  return out;
};

export const studioTemplates = defineMixin(/** @satisfies {ThisType<StudioController>} */ ({
  _templatePreviews: /** @type {Map<string, Promise<string | null>>} */ (/** @type {unknown} */ (null)),
  _templatePreviewUrls: /** @type {Set<string>} */ (/** @type {unknown} */ (null)),
  _libraryEntries: /** @type {TemplateEntry[] | null} */ (null),

  connected() {
    this._templatePreviews = new Map();
    this._templatePreviewUrls = new Set();
    this.$own([templatesRevision.subscribe(() => this.clearTemplatePreviews()), brandRevision.subscribe(() => this.clearTemplatePreviews())]);
    this.$own(() => this.clearTemplatePreviews());
  },

  /**
   * The kinds, each select that lists a kind's templates (`optionsFrom`)
   * filled from the library as last read, the built-ins before that.
   * @returns {TemplateKind[]}
   */
  templateKinds() {
    const entries = this._libraryEntries ?? mergeLibrary(this.builtinTemplates(), []);
    /** @type {TemplateKind[]} */
    const kinds = KINDS;
    return kinds.map((kind) => (kind.variables.some((v) => v.optionsFrom)
      ? { ...kind, variables: kind.variables.map((v) => (typeof v.optionsFrom === "string"
        ? { ...v, options: entries.filter((entry) => entry.kind === v.optionsFrom).map((entry) => ({ value: entry.id, label: entry.name })) }
        : v)) }
      : kind));
  },

  /** @param {string} id @returns {TemplateKind | null} */
  templateKind(id) {
    return this.templateKinds().find((kind) => kind.id === id) ?? null;
  },

  /**
   * The kind of the template a project was made from: the one it names, else
   * the kind its template id has in the library as last read.
   * @param {{ templateId?: string | null, templateKind?: string | null } | null | undefined} project
   * @returns {TemplateKind | null}
   */
  projectTemplateKind(project) {
    if (project?.templateKind) return this.templateKind(project.templateKind);
    const id = project?.templateId;
    if (!id) return null;
    const entries = this._libraryEntries ?? mergeLibrary(this.builtinTemplates(), []);
    const entry = entries.find((e) => e.id === id);
    return entry ? this.templateKind(entry.kind) : null;
  },

  /** @param {string} id @returns {TemplateKind} */
  _requireKind(id) {
    const kind = this.templateKind(id);
    if (!kind) throw new Error(`unknown template kind "${id}"; see studio_describe { topic: "templates" }`);
    return kind;
  },

  /** @returns {Array<TemplateModule & { extensionId: string }>} */
  builtinTemplates() {
    return BUILTINS.map((module) => ({ ...module, extensionId: "studio" }));
  },

  /** @param {string} id @returns {(TemplateModule & { extensionId: string }) | null} */
  _builtin(id) {
    return this.builtinTemplates().find((module) => module.manifest.id === id) ?? null;
  },

  /**
   * A built-in's first page filled from inputs, synchronously, for previews
   * drawn as they render, such as the brand page's; null when there is no
   * such built-in.
   * @param {string} id
   * @param {Record<string, unknown>} [inputs]
   * @returns {Timeline | null}
   */
  builtinScene(id, inputs = {}) {
    const module = this._builtin(id);
    const kind = module ? this.templateKind(module.manifest.kind) : null;
    if (!module || !kind) return null;
    const output = Object.keys(kind.outputs).find((name) => !kind.outputs[name].preview) ?? Object.keys(kind.outputs)[0];
    const filled = fillTemplate(docFromModule(module), kindData(kind, inputs), { kind, outputs: [output] });
    return filled.outputs[output]?.pages[0] ?? null;
  },

  /**
   * A carousel's pages with the recurring marks every content page carries,
   * the title reminder and the handle, shown as the element defaults say.
   * @param {Timeline[]} pages
   * @param {string} title
   * @param {Record<string, boolean>} [toggles]
   */
  async carouselMarks(pages, title, toggles) {
    const settings = /** @type {{ cta?: { handle?: string }, elementDefaults?: Record<string, boolean> }} */ (await this.socialSettings());
    const profile = await this.socialActiveProfile().catch(() => null);
    const cover = /** @type {{ title?: string, accent?: string }} */ (pages[0]?.template?.inputs ?? {});
    const shown = toggles ?? settings.elementDefaults ?? {};
    const marked = ensureRecurringMarks(pages, { title: cover.title || title, handle: settings.cta?.handle || profile?.handle || "", accent: cover.accent || "#FABD2F" });
    return { pages: applyElementToggles(marked, shown), toggles: shown };
  },

  /**
   * The library: every built-in, shadowed by its workspace copy, then every workspace document.
   * @param {{ kind?: string }} [opts]
   * @returns {Promise<TemplateEntry[]>}
   */
  async templateEntries({ kind } = {}) {
    const entries = mergeLibrary(this.builtinTemplates(), await listWorkspaceManifests(getFs()));
    this._libraryEntries = entries;
    return kind ? entries.filter((entry) => entry.kind === kind) : entries;
  },

  /**
   * A document as the library resolves it: the workspace copy, else the built-in.
   * @param {string} id
   * @returns {Promise<TemplateDoc>}
   */
  async loadTemplate(id) {
    const own = await readTemplateDoc(getFs(), id);
    if (own) return own;
    const builtin = this._builtin(id);
    if (builtin) return docFromModule(builtin);
    throw new Error(`unknown template "${id}"; see studio_describe { topic: "templates" }`);
  },

  /**
   * What a kind's templates fill from: the inputs over the kind's defaults,
   * plus what its `derive` and `prepare` compute. Only a fill that makes a
   * project lets `prepare` bring remote media into the library.
   * @param {string} kindId
   * @param {Record<string, unknown>} [inputs]
   * @param {{ importMedia?: boolean }} [opts]
   * @returns {Promise<Record<string, unknown>>}
   */
  async templateData(kindId, inputs = {}, { importMedia = false } = {}) {
    const kind = this._requireKind(kindId);
    const base = kindData(kind, inputs);
    if (!kind.prepare) return base;
    const social = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (await this.socialSettings()));
    const profile = await this.socialActiveProfile().catch(() => null);
    const ctx = { social, profile, market: this.positioningCached()?.market ?? null, ...(importMedia ? { importMedia: (/** @type {string} */ uri, /** @type {string} */ name) => this.importRemoteMedia(uri, name) } : {}) };
    return { ...base, ...(await kind.prepare(base, ctx)) };
  },

  /**
   * A remote image brought into the library, answering its uri.
   * @param {string} uri
   * @param {string} [name]
   * @returns {Promise<string>}
   */
  async importRemoteMedia(uri, name = "photo") {
    const res = await fetch(uri);
    if (!res.ok) throw new Error(`${uri}: ${res.status}`);
    const asset = await library.importToLibrary({ blob: await res.blob(), name: `${name}.jpg` });
    return asset.uri;
  },

  /**
   * A template as a page of another one uses it: the document, its kind,
   * and its data made from the inputs the page passes over the kind's
   * defaults. The kind's `prepare` does not run for a referenced page.
   * @param {string} id
   * @returns {Promise<TemplateResolved | null>}
   */
  async resolveTemplate(id) {
    const doc = await this.loadTemplate(id).catch(() => null);
    if (!doc) return null;
    const kind = this.templateKind(doc.manifest.kind);
    return { doc, kind, data: (inputs) => (kind ? kindData(kind, inputs) : inputs) };
  },

  /**
   * A synchronous lookup over the given templates, loaded first: what an
   * edit that names templates, such as apply_design, runs with.
   * @param {string[]} ids
   * @returns {Promise<(id: string) => TemplateResolved | null>}
   */
  async templateResolver(ids) {
    /** @type {Map<string, TemplateResolved | null>} */
    const found = new Map();
    for (const id of new Set(ids)) found.set(id, await this.resolveTemplate(id));
    return (id) => found.get(id) ?? null;
  },

  /**
   * A document filled with the templates its pages reference: each fill
   * names what it could not resolve, those load, and it fills again.
   * @param {TemplateDoc} doc
   * @param {Record<string, unknown>} data
   * @param {{ kind?: TemplateKind | null, outputs?: string[] }} opts
   * @returns {Promise<TemplateFillResult>}
   */
  async fillDoc(doc, data, opts) {
    /** @type {Map<string, TemplateResolved | null>} */
    const found = new Map();
    for (let round = 0; ; round++) {
      const filled = fillTemplate(doc, data, { ...opts, resolve: (id) => found.get(id) ?? null });
      const load = filled.missing.filter((id) => !found.has(id));
      if (!load.length || round >= MAX_REF_DEPTH) return filled;
      for (const id of load) found.set(id, await this.resolveTemplate(id));
    }
  },

  /**
   * A template filled, without writing anything.
   * @param {{ templateId: string, inputs?: Record<string, unknown>, data?: Record<string, unknown>, outputs?: string[], importMedia?: boolean }} args
   * @returns {Promise<TemplateFillResult & { templateId: string, kind: string, data: Record<string, unknown> }>}
   */
  async fillTemplate({ templateId, inputs = {}, data, outputs, importMedia = false }) {
    const doc = await this.loadTemplate(templateId);
    const kind = this._requireKind(doc.manifest.kind);
    const filledFrom = data ?? (await this.templateData(kind.id, inputs, { importMedia }));
    const filled = await this.fillDoc(doc, filledFrom, { kind, outputs });
    return { templateId, kind: kind.id, data: filledFrom, ...filled };
  },

  /** @param {string} kindId @returns {Promise<string | null>} */
  async defaultTemplateId(kindId) {
    const kind = this._requireKind(kindId);
    return resolveDefault(kind, await readDefaults(getFs()), await this.templateEntries({ kind: kindId }));
  },

  /** @param {string} kindId @param {string} templateId */
  async setDefaultTemplate(kindId, templateId) {
    this._requireKind(kindId);
    if (!(await this.templateEntries({ kind: kindId })).some((entry) => entry.id === templateId))
      throw new Error(`no ${kindId} template "${templateId}"`);
    const fs = getFs();
    await withFileSnapshot(TEMPLATES_URI, [DEFAULTS_FILE], "Set default template", async () => {
      await writeDefaults(fs, { ...(await readDefaults(fs)), [kindId]: templateId });
    });
    bump(templatesRevision);
    return { kind: kindId, templateId };
  },

  /** @param {TemplateDoc} doc @param {string} label @returns {Promise<TemplateDocRef>} */
  async _writeTemplateDoc(doc, label) {
    const fs = getFs();
    const outputs = Object.keys(doc.outputs);
    await withFileSnapshot(TEMPLATES_URI, docFileUris(doc.manifest.id, outputs), label, () => writeTemplateDoc(fs, doc));
    bump(templatesRevision);
    return { id: doc.manifest.id, kind: doc.manifest.kind, outputs: outputRefs(doc.manifest.id, outputs) };
  },

  /**
   * A new workspace document: blank outputs sized by the kind, or a copy of `from`.
   * @param {{ kind?: string, name: string, id?: string, from?: string }} args
   * @returns {Promise<TemplateDocRef>}
   */
  async createTemplate({ kind: kindId, name, id, from }) {
    const title = String(name || "").trim();
    if (!title) throw new Error("name is required");
    if (id && !TEMPLATE_ID_RE.test(id)) throw new Error(`id "${id}" must be lowercase words joined by dashes, with at most one "/"`);
    const taken = new Set((await this.templateEntries()).map((entry) => entry.id));
    if (id && taken.has(id)) throw new Error(`a template "${id}" exists; pick another id`);
    const source = from ? await this.loadTemplate(from) : null;
    if (source && kindId && source.manifest.kind !== kindId) throw new Error(`"${from}" is a ${source.manifest.kind} template, not ${kindId}`);
    const kind = this._requireKind(source?.manifest.kind ?? String(kindId || ""));
    const newId = id || freeTemplateId(templateIdFromName(title), taken);
    const updatedAt = new Date().toISOString();
    const doc = source
      ? { manifest: { ...source.manifest, id: newId, name: title, updatedAt }, outputs: source.outputs }
      : blankDoc(kind, { id: newId, name: title });
    return this._writeTemplateDoc(doc, `Create template ${title}`);
  },

  /**
   * A workspace copy of a built-in, the one the editor opens. A template that
   * already has one answers it unchanged.
   * @param {string} id
   * @returns {Promise<TemplateDocRef>}
   */
  async customizeTemplate(id) {
    const own = await readTemplateDoc(getFs(), id);
    if (own) return { id, kind: own.manifest.kind, customized: false, outputs: outputRefs(id, Object.keys(own.outputs)) };
    const builtin = this._builtin(id);
    if (!builtin) throw new Error(`unknown template "${id}"; see studio_describe { topic: "templates" }`);
    const doc = docFromModule(builtin);
    doc.manifest.updatedAt = new Date().toISOString();
    return { ...(await this._writeTemplateDoc(doc, `Customize ${builtin.manifest.name}`)), customized: true };
  },

  /** @param {string} id @param {string} verb */
  async _removeTemplateDoc(id, verb) {
    const fs = getFs();
    const doc = await readTemplateDoc(fs, id);
    if (!doc) throw new Error(`"${id}" has no workspace copy`);
    const outputs = Object.keys(doc.outputs);
    const { default: studioDoc } = await import("../studio-doc.js");
    if (outputs.some((output) => studioDoc.activeSlug === templateSlug(id, output))) await studioDoc.close();
    for (const output of outputs) void (projectUri(templateSlug(id, output)));
    await withFileSnapshot(TEMPLATES_URI, docFileUris(id, outputs), `${verb} ${doc.manifest.name}`, async () => {
      await fs.deleteFolder(templateRoot(id));
      const group = id.includes("/") ? templateRoot(id.split("/")[0]) : null;
      if (group && !(await fs.list(group).catch(() => [])).length) await fs.deleteFolder(group).catch(() => {});
    });
    bump(templatesRevision);
    return { id, removed: true };
  },

  /** Drop the workspace copy of a built-in, so the built-in shows again. @param {string} id */
  async resetTemplate(id) {
    if (!this._builtin(id)) throw new Error(`"${id}" is not a built-in; delete it instead`);
    return this._removeTemplateDoc(id, "Reset");
  },

  /** @param {string} id */
  async deleteTemplate(id) {
    if (this._builtin(id)) throw new Error(`"${id}" is a built-in; reset it to drop your changes`);
    return this._removeTemplateDoc(id, "Delete");
  },

  /** @param {string} id @param {{ name?: string, id?: string }} [opts] @returns {Promise<TemplateDocRef>} */
  async duplicateTemplate(id, { name, id: newId } = {}) {
    const source = await this.loadTemplate(id);
    return this.createTemplate({ kind: source.manifest.kind, name: name || `${source.manifest.name} copy`, id: newId, from: id });
  },

  /** A built-in is customized first, so its copy carries the name. @param {string} id @param {string} name */
  async renameTemplate(id, name) {
    const title = String(name || "").trim();
    if (!title) throw new Error("name is required");
    const fs = getFs();
    if (!(await readTemplateDoc(fs, id))) await this.customizeTemplate(id);
    const doc = /** @type {TemplateDoc} */ (await readTemplateDoc(fs, id));
    const uri = `${templateRoot(id)}template.json`;
    await withFileSnapshot(TEMPLATES_URI, [uri], `Rename ${doc.manifest.name}`, () =>
      fs.writeFile(uri, JSON.stringify({ ...doc.manifest, name: title, updatedAt: new Date().toISOString() }, null, 2)));
    bump(templatesRevision);
    return { id, name: title };
  },

  /**
   * New projects filled from a template, one per output (the first takes the
   * slug, the others add their output's name). Each create is its own undo
   * step. `about` is the records the projects are about, which the posts
   * shared from them keep.
   * @param {{ templateId: string, inputs?: Record<string, unknown>, name: string, slug?: string, outputs?: string[], open?: boolean, about?: string[] }} args
   */
  async createFromTemplate({ templateId, inputs = {}, name, slug, outputs, open = false, about = [] }) {
    const title = String(name || "").trim();
    if (!title) throw new Error("name is required");
    if (slug && !SLUG_RE.test(slug)) throw new Error(`slug "${slug}" must be kebab-case`);
    const fs = getFs();
    const doc = await this.loadTemplate(templateId);
    const made = outputs ?? Object.entries(this._requireKind(doc.manifest.kind).outputs).filter(([, spec]) => !spec.preview).map(([output]) => output);
    const filled = await this.fillTemplate({ templateId, inputs, outputs: made, importMedia: true });
    const names = Object.keys(filled.outputs);
    if (!names.length) throw new Error(filled.warnings.join("; ") || `"${templateId}" filled nothing`);
    const kind = this._requireKind(filled.kind);
    const base = await findFreeSlug(fs, slug || slugifyName(title, templateId.split("/").pop() || "template"));
    /** @type {Array<{ output: string, slug: string, kind: StudioKind, uri: string }>} */
    const projects = [];
    for (const [i, output] of names.entries()) {
      const { kind: outKind } = filled.outputs[output];
      const outSlug = i === 0 ? base : await findFreeSlug(fs, `${base}-${output}`);
      const label = i === 0 ? title : `${title} (${kind.outputs[output]?.label || output})`;
      let pages = await localizeAssets(fs, filled.outputs[output].pages, templateId, outSlug);
      const now = new Date().toISOString();
      /** @type {StudioProject} */
      const project = { slug: outSlug, name: label, kind: outKind, templateId, templateKind: kind.id, templateOutput: output, templateInputs: inputs, ...projectFields(filled.data.project), ...(about.length ? { about } : {}), createdAt: now, updatedAt: now };
      if (outKind === "carousel" && kind.marks !== false) {
        const marked = await this.carouselMarks(pages, label);
        pages = marked.pages;
        project.elementToggles = marked.toggles;
      }
      const write = async () => {
        await writeProject({ slug: outSlug, fs, project });
        if (outKind === "carousel") await writeCarouselPages({ slug: outSlug, fs, pages });
        else await writeTimeline({ slug: outSlug, fs, timeline: pages[0] });
      };
      const fileUris = ["project.json", "timeline.json", "pages.json"].map((file) => projectFile(outSlug, file));
      await withFileSnapshot(projectUri(outSlug), fileUris, `Create ${label}`, write);
      projects.push({ output, slug: outSlug, kind: outKind, uri: projectUri(outSlug) });
    }
    bump(projectsRevision);
    if (open) openUri(projects[0].uri);
    return { ok: true, slug: base, templateId, templateKind: kind.id, projects, warnings: filled.warnings };
  },

  /**
   * Refill a project from its template, or from another template of the same
   * kind, with its inputs or new ones. Manual edits are replaced; it is one undo step.
   * @param {string} slug
   * @param {{ templateId?: string, inputs?: Record<string, unknown>, about?: string[] }} [opts]
   */
  async refillTemplate(slug, { templateId, inputs, about } = {}) {
    const fs = getFs();
    const { project } = await loadProject(slug, { fs });
    if (!project) throw new Error(`unknown project "${slug}"; see studio_describe`);
    const id = templateId || project.templateId;
    if (!id) throw new Error(`"${slug}" was not made from a template`);
    const doc = await this.loadTemplate(id);
    if (project.templateKind && doc.manifest.kind !== project.templateKind)
      throw new Error(`"${id}" is a ${doc.manifest.kind} template; "${slug}" takes a ${project.templateKind} one`);
    const kind = this._requireKind(doc.manifest.kind);
    const output = project.templateOutput && kind.outputs[project.templateOutput] ? project.templateOutput : Object.keys(kind.outputs).find((name) => !kind.outputs[name].preview) ?? Object.keys(kind.outputs)[0];
    const nextInputs = inputs ?? project.templateInputs ?? {};
    const filled = await this.fillDoc(doc, await this.templateData(kind.id, nextInputs, { importMedia: true }), { kind, outputs: [output] });
    const out = filled.outputs[output];
    if (!out) throw new Error(filled.warnings.join("; ") || `"${id}" has no ${output} output`);
    const { default: studioDoc } = await import("../studio-doc.js");
    const isOpen = studioDoc.activeSlug === slug;
    if (isOpen) await studioDoc.flushSave();
    const [projectJson, timelineJson, pagesJson] = ["project.json", "timeline.json", "pages.json"].map((file) => projectFile(slug, file));
    const label = id === project.templateId ? "Refill from template" : `Change template to ${doc.manifest.name}`;
    await withFileSnapshot(projectUri(slug), [projectJson, timelineJson, pagesJson], label, async () => {
      const localized = await localizeAssets(fs, out.pages, id, slug);
      const pages = out.kind === "carousel" && kind.marks !== false ? (await this.carouselMarks(localized, project.name, project.elementToggles)).pages : localized;
      await writeProject({ slug, fs, project: { ...project, kind: out.kind, activePage: 0, templateId: id, templateKind: kind.id, templateOutput: output, templateInputs: nextInputs, ...(about ? { about } : {}), updatedAt: new Date().toISOString() } });
      if (out.kind === "carousel") {
        await writeCarouselPages({ slug, fs, pages });
        if (await fs.exists(timelineJson)) await fs.delete(timelineJson);
      } else {
        await writeTimeline({ slug, fs, timeline: pages[0] });
        if (await fs.exists(pagesJson)) await fs.delete(pagesJson);
      }
    });
    if (isOpen) await studioDoc.reloadFromDisk();
    bump(projectsRevision);
    return { ok: true, slug, templateId: id, kind: out.kind, pages: out.pages.length, warnings: filled.warnings };
  },

  /**
   * What changes in a project's text when its template fills from other
   * inputs: each text layer, by its stable id, whose filled text or spans
   * differ, with what it was and what it becomes.
   * @param {StudioProject} project
   * @param {Record<string, unknown>} inputs
   * @returns {Promise<Array<{ page: number, id: string, from: { text: string, spans?: unknown }, to: { text: string, spans?: unknown } }>>}
   */
  async templateTextSwaps(project, inputs) {
    if (!project.templateId) return [];
    const outputs = project.templateOutput ? [project.templateOutput] : undefined;
    const fill = (/** @type {Record<string, unknown>} */ values) => this.fillTemplate({ templateId: String(project.templateId), inputs: values, outputs }).catch(() => null);
    const [before, after] = await Promise.all([fill(project.templateInputs ?? {}), fill(inputs)]);
    if (!before || !after) return [];
    const name = project.templateOutput ?? Object.keys(before.outputs)[0];
    const pagesAfter = after.outputs[name]?.pages ?? [];
    /** @type {Array<{ page: number, id: string, from: { text: string, spans?: unknown }, to: { text: string, spans?: unknown } }>} */
    const swaps = [];
    (before.outputs[name]?.pages ?? []).forEach((page, i) => {
      const next = new Map((pagesAfter[i]?.layers ?? []).map((layer) => [layer.id, layer]));
      for (const layer of page.layers) {
        const other = next.get(layer.id);
        if (layer.type !== "text" || !other || (other.text === layer.text && JSON.stringify(other.spans ?? null) === JSON.stringify(layer.spans ?? null))) continue;
        swaps.push({ page: i, id: layer.id, from: { text: String(layer.text ?? ""), spans: layer.spans }, to: { text: String(other.text ?? ""), spans: other.spans } });
      }
    });
    return swaps;
  },

  /**
   * Swap a project's template for another of its kind. A kind whose owner
   * manages its projects takes the change itself.
   * @param {string} slug @param {string} templateId
   */
  async changeTemplate(slug, templateId) {
    const { project } = await loadProject(slug, { fs: getFs() });
    const kind = project?.templateKind ? this.templateKind(project.templateKind) : null;
    if (project && kind?.manage?.change) return { ok: true, slug, templateId, managed: true, result: await kind.manage.change(project, templateId) };
    return this.refillTemplate(slug, { templateId });
  },

  /**
   * A template's page drawn as an object URL, in the active brand unless
   * `brand` is false, filled from `data`, else from the kind's sample with its
   * lists at `lengths`. Memoised until a template or the brand changes.
   * @param {string} templateId
   * @param {{ output?: string, page?: number, data?: Record<string, unknown>, lengths?: Record<string, number>, width?: number, brand?: boolean }} [opts]
   * @returns {Promise<string | null>}
   */
  async templatePreview(templateId, { output = "", page = 0, data, lengths, width = 360, brand = true } = {}) {
    const kit = brand ? await this.brandKit() : null;
    const key = [templateId, output, page, width, hashText(JSON.stringify(data ?? lengths ?? null)), brand ? brandHash(kit) : "unbranded"].join(":");
    const cached = this._templatePreviews.get(key);
    if (cached) return cached;
    const drawn = (async () => {
      const doc = await this.loadTemplate(templateId);
      const kind = this._requireKind(doc.manifest.kind);
      const name = output && kind.outputs[output] ? output : Object.keys(kind.outputs).find((key) => kind.outputs[key].preview) ?? Object.keys(kind.outputs)[0];
      const filled = await this.fillDoc(doc, data ?? (await this.templateData(kind.id, sampleData(kind, lengths))), { kind, outputs: [name] });
      const pages = filled.outputs[name]?.pages ?? [];
      const scene = pages[Math.min(page, pages.length - 1)];
      if (!scene?.meta?.width) return null;
      const blob = await renderSceneToBlob(scene, { format: "webp", quality: 0.85, scale: width / scene.meta.width, brand: kit, fs: getFs() });
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      this._templatePreviewUrls.add(url);
      return url;
    })().catch(() => null);
    this._templatePreviews.set(key, drawn);
    return drawn;
  },

  /**
   * The kinds and documents as the agent reads them: variables, outputs and
   * the default per kind, without the functions.
   * @param {(...parts: unknown[]) => boolean} [matches]
   */
  async describeTemplates(matches = () => true) {
    const entries = await this.templateEntries();
    const kinds = [];
    for (const kind of this.templateKinds()) {
      const { prepare, derive, manage, extensionId, ...rest } = /** @type {TemplateKind & { extensionId?: string }} */ (kind);
      kinds.push({ ...rest, defaultTemplate: await this.defaultTemplateId(kind.id), managedBy: manage ? extensionId ?? null : null, computes: !!(prepare || derive) });
    }
    return {
      kinds: kinds.filter((kind) => matches(kind.id, kind.name, kind.description)),
      documents: entries.filter((entry) => matches(entry.id, entry.name, entry.kind, entry.description)),
    };
  },

  /**
   * One management call over the library, as the agent's `studio_template` makes it.
   * @param {{ action: string, id?: string, name?: string, newId?: string, kind?: string, slug?: string, templateId?: string, inputs?: Record<string, unknown> }} args
   */
  async manageTemplate({ action, id = "", name = "", newId, kind = "", slug = "", templateId, inputs }) {
    /** @param {string} value @param {string} field */
    const need = (value, field) => {
      if (!value) throw new Error(`${action} needs ${field}`);
      return value;
    };
    if (action === "customize") return this.customizeTemplate(need(id, "id"));
    if (action === "reset") return this.resetTemplate(need(id, "id"));
    if (action === "delete") return this.deleteTemplate(need(id, "id"));
    if (action === "duplicate") return this.duplicateTemplate(need(id, "id"), { name, id: newId });
    if (action === "rename") return this.renameTemplate(need(id, "id"), need(name, "name"));
    if (action === "set_default") return this.setDefaultTemplate(need(kind, "kind"), need(id, "id"));
    if (action === "refill") return this.refillTemplate(need(slug, "slug"), { templateId, inputs });
    if (action === "change") return this.changeTemplate(need(slug, "slug"), need(templateId || "", "templateId"));
    throw new Error(`unknown action "${action}"`);
  },

  clearTemplatePreviews() {
    for (const url of this._templatePreviewUrls) try { URL.revokeObjectURL(url); } catch {}
    this._templatePreviewUrls.clear();
    this._templatePreviews.clear();
  },
}));
