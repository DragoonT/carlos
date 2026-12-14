/**
 * Template mode: when the open project is an output of a template document
 * (`_templates/<id>/<output>`), the document knows its template, its kind
 * and its sibling outputs, and draws a preview filled from the kind's sample
 * through `resolvedTimeline()`. Every save tells the library a template
 * changed, so previews elsewhere redraw.
 */
import { defineMixin } from "@lightstart/light/controller";
import studio from "../studio.js";
import { dialogs } from "../../host/index.js";
import { open } from "../../uri.js";
import { bump, onRevision, templatesRevision } from "../../signals.js";
import { projectUri } from "../../timeline/ops.js";
import { sampleData } from "../../templates/doc/kind.js";
import { templateFromSlug, templateSlug } from "../../templates/doc/library.js";
import { previewPage, previewScope } from "../../templates/doc/preview.js";
import { unionBBox } from "../../clips/bbox.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { DocTemplateInfo, Timeline, TemplateRepeat, TemplateResolved } from "../../types.ts" */

const ROW_GAP = 0.012;

export const docTemplate = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    templateInfo: /** @type {DocTemplateInfo | null} */ (null),
    templatePreviewOn: true,
    templateLengths: /** @type {Record<string, number>} */ ({}),
    templatePageShown: true,
  },
  _templateData: /** @type {Record<string, unknown> | null} */ (null),
  _templateVersion: 0,
  _templateSeq: 0,
  _templateRefs: /** @type {Map<string, TemplateResolved | null>} */ (/** @type {unknown} */ (null)),

  connected() {
    this._templateRefs = new Map();
    this.$own(this.$state.subscribe("activeSlug", () => this.loadTemplateMode()));
    this.$own(this.$state.subscribe("savedAt", () => {
      if (this.templateInfo && this.savedAt) bump(templatesRevision);
    }));
    this.$own(onRevision(templatesRevision, () => {
      this._templateRefs.clear();
      this.redrawTemplatePreview();
    }));
  },

  async redrawTemplatePreview() {
    this._templateVersion += 1;
    this._resolved = null;
    if (this.activeTimeline) await this.loadAssets();
    this.publishAssets();
  },

  /**
   * Load templates the active page references, then redraw.
   * @param {string[]} ids
   */
  async loadTemplateRefs(ids) {
    for (const id of ids) this._templateRefs.set(id, null);
    const loaded = await Promise.all(ids.map((id) => studio.resolveTemplate(id)));
    ids.forEach((id, i) => this._templateRefs.set(id, loaded[i]));
    if (loaded.some(Boolean)) await this.redrawTemplatePreview();
  },

  async loadTemplateMode() {
    const seq = ++this._templateSeq;
    const ref = templateFromSlug(this.activeSlug || "");
    if (!ref) {
      if (this.templateInfo) this.templateInfo = null;
      this._templateData = null;
      return;
    }
    const doc = await studio.loadTemplate(ref.id).catch(() => null);
    if (seq !== this._templateSeq) return;
    const kind = doc ? studio.templateKind(doc.manifest.kind) : null;
    this.templateInfo = {
      id: ref.id,
      output: ref.output,
      name: doc?.manifest.name ?? ref.id,
      kind: doc?.manifest.kind ?? "",
      kindName: kind?.name ?? doc?.manifest.kind ?? "",
      outputs: Object.keys(kind?.outputs ?? doc?.outputs ?? {}).map((name) => ({
        name,
        label: kind?.outputs[name]?.label ?? name,
        uri: projectUri(templateSlug(ref.id, name)),
      })),
      variables: kind ? [...kind.variables, ...(kind.computed ?? [])] : [],
    };
    this.templateLengths = Object.fromEntries(Object.entries(kind?.sample ?? {}).filter(([, v]) => Array.isArray(v)).map(([key, v]) => [key, /** @type {unknown[]} */ (v).length]));
    await this.refreshTemplateData();
  },

  async refreshTemplateData() {
    const info = this.templateInfo;
    const kind = info ? studio.templateKind(info.kind) : null;
    this._templateData = kind ? await studio.templateData(kind.id, sampleData(kind, this.templateLengths)).catch(() => null) : null;
    await this.redrawTemplatePreview();
  },

  templatePreviewKey() {
    return this.templateInfo && this.templatePreviewOn && this._templateData ? `template:${this._templateVersion}` : "";
  },

  /**
   * The active page filled in place from the sample, or null to draw the
   * document as it is.
   * @returns {Timeline | null}
   */
  templatePreviewScene() {
    const info = this.templateInfo;
    if (!info || !this.templatePreviewKey() || !this.activeTimeline || !this._templateData) return null;
    const kind = studio.templateKind(info.kind);
    const carousel = this.activeProject?.kind === "carousel";
    const pages = carousel ? this.pages.map((p, i) => (i === this.activePage ? /** @type {Timeline} */ (this.activeTimeline) : p)) : [this.activeTimeline];
    const ctx = previewScope({ project: this.activeProject ?? undefined, pages }, kind?.outputs[info.output], this._templateData, carousel ? this.activePage : 0);
    if (!ctx) return null;
    if (this.templatePageShown !== ctx.shown) this.templatePageShown = ctx.shown;
    /** @type {Set<string>} */
    const missing = new Set();
    const scene = previewPage(this.activeTimeline, ctx.scope, { pageList: ctx.pageList, resolve: (id) => this._templateRefs.get(id) ?? null, missing });
    const load = [...missing].filter((id) => !this._templateRefs.has(id));
    if (load.length) this.loadTemplateRefs(load);
    return scene;
  },

  /** @param {boolean} on */
  setTemplatePreview(on) {
    this.templatePreviewOn = !!on;
    this._resolved = null;
    this.publishAssets();
  },

  /** @param {string} key @param {number} length */
  setTemplateLength(key, length) {
    const next = Math.max(0, Math.min(60, Math.floor(Number(length) || 0)));
    if (this.templateLengths[key] === next) return;
    this.templateLengths = { ...this.templateLengths, [key]: next };
    return this.refreshTemplateData();
  },

  /** @param {string} name */
  openTemplateOutput(name) {
    const target = this.templateInfo?.outputs.find((o) => o.name === name);
    if (target && target.name !== this.templateInfo?.output) return open(target.uri);
  },

  /** @param {string} name */
  async renameTemplateDoc(name) {
    const info = this.templateInfo;
    const next = String(name || "").trim();
    if (!info || !next || next === info.name) return;
    await studio.renameTemplate(info.id, next);
    this.templateInfo = { ...info, name: next };
  },

  async refillFromTemplate() {
    const project = this.activeProject;
    if (!project?.templateId) return;
    if (!(await dialogs.confirm("Refill this project from its template?\n\nEdits made by hand to its layers are replaced; undo brings them back."))) return;
    return studio.refillTemplate(this.activeSlug);
  },

  async editProjectTemplate() {
    const project = this.activeProject;
    if (!project?.templateId) return;
    const made = await studio.customizeTemplate(project.templateId);
    const target = made.outputs.find((o) => o.output === project.templateOutput) ?? made.outputs[0];
    if (target) await open(target.uri);
  },

  /**
   * Set page markup on the active page: `repeat` and `showIf`, null to drop one.
   * @param {Record<string, unknown>} patch
   */
  patchPageTemplate(patch) {
    return this.apply([{ op: "patch_page", patch }], "Page template");
  },

  /**
   * A repeated group's step, fitted to its children's height plus a small gap.
   * @param {string} groupId
   */
  fitRepeatStep(groupId) {
    const timeline = this.activeTimeline;
    const group = timeline?.layers.find((l) => l.id === groupId);
    const repeat = /** @type {TemplateRepeat | undefined} */ (group?.repeat);
    if (!timeline || !group || !repeat) return;
    const ctx = document.createElement("canvas").getContext("2d");
    const box = unionBBox(timeline.layers.filter((l) => l.parentId === groupId), timeline.meta, ctx, this.assets);
    if (!box) return;
    const y = Math.round((box.h / timeline.meta.height + ROW_GAP) * 1e4) / 1e4;
    return this.updateClip(groupId, { repeat: { ...repeat, place: { ...repeat.place, step: { x: repeat.place?.step?.x ?? 0, y } } } });
  },
}));
