/**
 * The editor's public surface: project/render/template access plus the brand
 * preview renderers other units consume. Cross-unit callers reach this ONLY
 * via the studio controller: planning's brand previews, social's trial
 * variants and render bridge; no deep imports. It is also where the editor
 * reaches back into social, which the catalog may leave uninstalled, so the
 * `social()` probe and its degrading reads live here and nowhere else.
 */
import { defineController } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import {
  listProjects,
  loadProject,
  projectUri,
  projectFile,
  renameProject,
  duplicateProject,
  deleteProject,
  writeProject,
  writeTimeline,
  writeCarouselPages,
  ensureRecurringMarks,
  applyElementToggles,
  listRenders,
  projectRenderUri,
  deleteRender,
  timestampId,
} from "../timeline/ops.js";
import { brandRevision, bump, projectsRevision, renderCancelled, renderFailed, renderFinished, renderProgress, renderStarted, rendersRevision } from "../signals.js";
import { renderSceneToBlob } from "../render/scene.js";
import { assetUrl } from "../host/assets.js";
import { brandHash } from "../lib/brand-tokens.js";
import { defaultBgFor } from "../templates/defaults.js";
import { DEFAULT_SETTINGS } from "../lib/social-settings.js";
import { presetKit } from "../lib/onboarding.js";
import { snippetPreviewTimeline } from "../lib/snippet-preview.js";
import { HOOKS_LIBRARY_PATH, hookLibraryLine, withHookLine } from "../lib/promote.js";
import { renderFrame, preloadSolidIcons } from "../clips/index.js";
import { preloadProjectFonts } from "../fonts/loader.js";
import { otioToTimeline } from "../lib/otio/import.js";
import { scaffoldFromImage, findFreeSlug, slugifyName } from "../templates/lib.js";
import { studioEdit } from "./studio/edit.js";
import { studioTemplates } from "./studio/templates.js";
import { studioBranding } from "./studio/branding.js";
import { MEDIA_ROOT } from "../lib/paths.js";
import { dialogs } from "../host/index.js";
import { configProvider } from "./config.js";
import { getFs } from "./fs.js";
import { importerFor, runImporter } from "../library.js";
import { library } from "./library.js";
import { withContentMutation } from "./records.js";
import { open } from "../uri.js";
import { loadSocial, socialController } from "./social-bridge.js";
import { whenStudioReady } from "../ready.js";

/** @import { Resource } from "@lightstart/light/controller" */
/** @import { StudioProject, Timeline, RenderRequestOptions, BrandKit } from "../types.ts" */
/** @import { LookPreset, BuildSnippet } from "../types.ts" */

const TEMPLATE_DEFAULTS_FILE = "template-defaults.json";

/**
 * Pairing is not ported, so there is no paired device host.
 * @returns {any}
 */
const pairedHost = () => null;

/** @param {string} title @param {string} body @param {string} level */
const notify = (title, body, level) => dialogs.notify({ title, body, kind: /** @type {import("../host/types.ts").AdminNotificationKind} */ (level === "warning" ? "warning" : level === "error" ? "error" : level === "success" ? "success" : "info") });

/** @param {{ size?: number, duration?: number, width?: number, height?: number, pageCount?: number }} meta */
const finishBody = (meta) => {
  const parts = [];
  if (meta.size) parts.push(`${Math.round(meta.size / 1024)} KB`);
  if (meta.duration) parts.push(`${(meta.duration / 1000).toFixed(1)}s`);
  if (meta.width && meta.height) parts.push(`${meta.width}×${meta.height}`);
  if (meta.pageCount) parts.push(`${meta.pageCount} pages`);
  return parts.join(" · ");
};

/** @param {string | undefined} text @param {number} [max] */
const firstLine = (text, max = 80) => {
  const line = String(text || "").split("\n").map((l) => l.trim()).find(Boolean) || "";
  return line.length > max ? `${line.slice(0, max - 1)}…` : line;
};

export default defineController({
  name: "studio",
  mixins: [studioEdit, studioTemplates, studioBranding],
  _renderJobs: /** @type {Map<string, { id: string, abort: AbortController }>} */ (/** @type {unknown} */ (null)),
  _lookThumbs: /** @type {Map<string, string>} */ (/** @type {unknown} */ (null)),
  _snippetPreviews: /** @type {Map<string, string>} */ (/** @type {unknown} */ (null)),
  _projectCovers: /** @type {Map<string, Promise<string | null>>} */ (/** @type {unknown} */ (null)),
  _drawnCovers: /** @type {Set<string>} */ (/** @type {unknown} */ (null)),
  _brand: /** @type {Resource<BrandKit | null>} */ (/** @type {unknown} */ (null)),
  async connected() {
    this._renderJobs = new Map();
    this._lookThumbs = new Map();
    this._snippetPreviews = new Map();
    this._projectCovers = new Map();
    this._drawnCovers = new Set();
    this._brand = resource(
      async () => /** @type {BrandKit | null} */ ((await this.getBrandKit()) || null),
      { name: "studio:brand" },
    );
    this.$own([
      brandRevision.subscribe(() => this._brand.invalidate()),
      projectsRevision.subscribe(() => this.clearProjectCovers()),
      rendersRevision.subscribe(() => this.clearProjectCovers()),
      renderFinished.on(() => this.clearProjectCovers()),
    ]);
    this.$own(() => this.clearProjectCovers());
    loadSocial();
    this.$own(() => this._brand.dispose());
  },

  /**
   * The active Brand Kit, fetched once and refetched when the brand changes.
   * Everything that resolves brand tokens takes the kit as an argument; this is
   * where the one copy lives.
   * @returns {Promise<BrandKit | null>}
   */
  async brandKit() {
    if (!(await whenStudioReady()).ready) return null;
    try { return (await this._brand.ensure()) ?? null; } catch { return null; }
  },

  /** @param {{ kinds?: string[] }} [opts] */
  listProjects({ kinds } = {}) {
    return listProjects({ fs: getFs(), kinds });
  },
  /** @param {string} slug */
  loadProject(slug) {
    return loadProject(slug, { fs: getFs() });
  },
  /** @param {string} slug @param {string} [path] */
  projectUri(slug, path) {
    return projectUri(slug, path);
  },
  /** @param {string} slug @param {string} file */
  projectFile(slug, file) {
    return projectFile(slug, file);
  },
  /** @param {string} slug @param {string} name */
  async renameProject(slug, name) {
    await renameProject({ slug, fs: getFs(), name });
    bump(projectsRevision);
  },
  /** @param {string} slug */
  async duplicateProject(slug) {
    const copy = await duplicateProject({ slug, fs: getFs() });
    bump(projectsRevision);
    return copy;
  },
  /** @param {string} slug */
  async deleteProject(slug) {
    await deleteProject({ slug, fs: getFs() });
    bump(projectsRevision);
  },

  /** @param {File[]} files @returns {Promise<string | null>} the slug of the last project imported */
  async importOtio(files) {
    const fs = getFs();
    const resolveMedia = async (/** @type {string} */ url) => {
      try {
        if (url.startsWith(MEDIA_ROOT)) return (await fs.exists(url)) ? url : null;
        if (!/^https?:\/\//.test(url)) return null;
        const res = await fetch(url);
        if (!res.ok) return null;
        const imported = await library.importToLibrary({ blob: await res.blob(), name: url.split("/").pop() });
        return imported.uri;
      } catch { return null; }
    };
    let lastSlug = null;
    for (const file of files)
      try {
        const { timeline, project, warnings } = await otioToTimeline(JSON.parse(await file.text()), { resolveMedia });
        const slug = await findFreeSlug(fs, slugifyName(project.name, "imported"));
        const now = new Date().toISOString();
        await writeProject({ slug, fs, project: { slug, name: project.name, kind: project.kind || "video", createdAt: now, updatedAt: now } });
        await writeTimeline({ slug, fs, timeline });
        lastSlug = slug;
        notify(`Imported ${file.name}`, warnings.length ? warnings.join("\n") : `${timeline.layers.length} layers → studio://project/${slug}`, warnings.length ? "warning" : "success");
      } catch (e) {
        notify(`Failed to import ${file.name}`, e instanceof Error ? e.message : String(e), "error");
      }
    bump(projectsRevision);
    if (lastSlug) open(`studio://project/${lastSlug}`);
    return lastSlug;
  },

  /** @param {File[]} files @returns {Promise<string | null>} the slug of the last project opened */
  async openImagesAsProjects(files) {
    const fs = getFs();
    let lastSlug = null;
    for (const file of files)
      try {
        const res = await scaffoldFromImage({ fs, blob: file, name: file.name });
        lastSlug = res.slug;
        notify(`Opened ${file.name}`, `${res.width}×${res.height} → studio://project/${res.slug}`, "success");
      } catch (e) {
        notify(`Failed to open ${file.name}`, e instanceof Error ? e.message : String(e), "error");
      }
    bump(projectsRevision);
    if (lastSlug) open(`studio://project/${lastSlug}`);
    return lastSlug;
  },

  /**
   * Fetch a link into the library through the library's importers on the dev
   * server: a direct media URL as it is, anything else through yt-dlp.
   * @param {string} url
   * @param {{ audioOnly?: boolean, title?: string }} [opts]
   * @returns {Promise<{ name: string, size: number, existed: boolean, uri: string }>}
   */
  async importFromUrl(url, { audioOnly = false, title } = {}) {
    const importerId = importerFor(url);
    const result = await runImporter(importerId, { url, mode: audioOnly && importerId === "yt-dlp" ? "audio" : undefined });
    if (result?.kind !== "asset" || !result.blob) throw new Error("Importer returned no asset.");
    const entry = await library.importToLibrary({
      blob: result.blob,
      name: result.name,
      metadata: { title: title || result.name, source: { importer: importerId, platform: importerId === "yt-dlp" ? "social" : "url", url } },
    });
    return { name: result.name ?? "", size: entry.size, existed: entry.existed, uri: entry.uri };
  },
  /** @param {{ slug: string, project: StudioProject }} args */
  writeProject({ slug, project }) {
    return writeProject({ slug, fs: getFs(), project });
  },
  /** @param {{ slug: string, timeline: Timeline }} args */
  writeTimeline({ slug, timeline }) {
    return writeTimeline({ slug, fs: getFs(), timeline });
  },

  /** @param {string} slug */
  listRenders(slug) {
    return listRenders({ slug, fs: getFs() });
  },
  /** @param {string} slug @param {string} id @param {string} file */
  projectRenderUri(slug, id, file) {
    return projectRenderUri(slug, id, file);
  },
  /** @param {string} slug @param {string} id */
  deleteRender(slug, id) {
    return deleteRender({ slug, id, fs: getFs() });
  },
  /** @param {RenderRequestOptions} [args] */
  async requestRender({ slug, scale, fps, speed, noAudio } = {}) {
    const { default: studioDoc } = await import("./studio-doc.js");
    return studioDoc.startRender({ slug, scale, fps, speed, noAudio });
  },

  /** @param {RenderRequestOptions & { id?: string, project?: StudioProject | null, timeline?: Timeline | null, pages?: Timeline[] | null }} [args] */
  async renderProject({ slug, id = timestampId(), scale = 1, fps = null, speed, noAudio, project = null, timeline = null, pages = null } = {}) {
    if (!slug) throw new Error("slug is required");
    const host = pairedHost();
    if (host) {
      const input = Object.fromEntries(Object.entries({ slug, scale, fps, noAudio }).filter(([, v]) => v != null));
      return host.tools.execute("studio_render", input, { scope: "ide" });
    }
    if (this._renderJobs.has(slug)) throw new Error(`render already running for "${slug}"`);
    const fs = getFs();
    const abort = new AbortController();
    this._renderJobs.set(slug, { id, abort });
    renderStarted.emit({ slug, id });
    try {
      const { runProjectRender } = await import("../render/run.js");
      const { meta, outputs, blob } = await runProjectRender({
        slug, fs, id, project, timeline, pages, scale, fps, speed, noAudio,
        signal: abort.signal,
        onProgress: (p) => renderProgress.emit({ slug, id, ...p }),
      });
      renderFinished.emit({ slug, id, outputUri: outputs[0]?.uri, meta });
      bump(rendersRevision);
      notify("Render complete", finishBody(meta), "info");
      return { id, meta, outputs, blob };
    } catch (err) {
      if (/** @type {any} */ (err)?.name === "AbortError") {
        renderCancelled.emit({ slug, id });
        await deleteRender({ slug, id, fs }).catch(() => {});
        bump(rendersRevision);
        return { id, cancelled: true };
      }
      console.error("[studio] render failed:", err);
      renderFailed.emit({ slug, id, error: String(err) });
      notify("Render failed", String(/** @type {any} */ (err)?.message || err), "error");
      throw err;
    } finally {
      this._renderJobs.delete(slug);
    }
  },
  /** @param {RenderRequestOptions} [opts] */
  startProjectRender(opts = {}) {
    const id = timestampId();
    this.renderProject({ ...opts, id }).catch(() => {});
    return { id, slug: opts.slug, started: true };
  },
  /** @param {string} slug */
  cancelRender(slug) {
    const host = pairedHost();
    if (host) {
      host.tools.execute("studio_render_cancel", { slug }, { scope: "ide" }).catch(() => {});
      return true;
    }
    const job = this._renderJobs.get(slug);
    if (!job) return false;
    job.abort.abort();
    return true;
  },
  /** @param {string} slug */
  async renderStatus(slug) {
    const host = pairedHost();
    if (host) return host.tools.execute("studio_render_status", { slug }, { scope: "ide" });
    const job = this._renderJobs.get(slug);
    return { rendering: job?.id ?? null, renders: await listRenders({ slug, fs: getFs() }) };
  },

  /** @param {Timeline} scene @param {Record<string, unknown>} [opts] */
  renderSceneToBlob(scene, opts) {
    return renderSceneToBlob(scene, opts);
  },
  /** @param {BrandKit | null} kit */
  brandHash(kit) {
    return brandHash(kit);
  },
  /** @param {BrandKit | null} kit */
  brandPreviewScenes(kit) {
    const identity = kit?.identity || {};
    const handle = identity.handle || "@yourbrand";
    const quote = firstLine(identity.mission) || "Travel more.\nWorry less.";
    const items = [
      { id: "reel", label: "Reel", ratio: "9 / 16", scene: this.builtinScene("instagram-story", { detail: handle }) },
      {
        id: "carousel",
        label: "Carousel",
        ratio: "3 / 4",
        scene: this.builtinScene("cover/big-title", { title: "5 places you can't miss", accent: "token:color.accent|#FABD2F", handle, photoUri: defaultBgFor("nature") }),
      },
      { id: "quote", label: "Quote card", ratio: "1 / 1", scene: this.builtinScene("quote-card-image", { quote, author: identity.name || handle }) },
    ];
    return items.filter((item) => item.scene);
  },

  /**
   * A quote card rendered in a preset look, as an object URL kept for the
   * controller's lifetime, so the onboarding wizard's look step draws each
   * preset once.
   * @param {LookPreset} look @param {string} [author] @returns {Promise<string | null>}
   */
  async lookThumb(look, author = "@yourbrand") {
    const cached = this._lookThumbs.get(look.id);
    if (cached) return cached;
    const scene = this.builtinScene("quote-card-image", { quote: "Travel more.\nWorry less.", author });
    if (!scene) return null;
    const blob = await renderSceneToBlob(scene, { format: "webp", scale: 0.16, brand: presetKit(look) }).catch(() => null);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    this._lookThumbs.set(look.id, url);
    return url;
  },

  /**
   * A snippet drawn at its preview frame, as a PNG data URL kept for the
   * controller's lifetime by snippet and inputs, so the snippet browser and
   * the fill modal draw each combination once.
   * @param {BuildSnippet} snippet A snippet that places layers; an action snippet has nothing to draw.
   * @param {Record<string, unknown>} [inputs] User-edited inputs (or undefined for defaults).
   * @returns {Promise<string>}
   */
  async snippetPreview(snippet, inputs) {
    const key = `${snippet.id}::${JSON.stringify(inputs ?? null)}`;
    const cached = this._snippetPreviews.get(key);
    if (cached) return cached;
    const timeline = snippetPreviewTimeline(snippet, inputs);
    await preloadSolidIcons(timeline);
    await preloadProjectFonts(timeline);
    const meta = timeline.meta;
    const canvas = document.createElement("canvas");
    canvas.width = meta.width;
    canvas.height = meta.height;
    const ctx = canvas.getContext("2d");
    if (ctx) renderFrame(ctx, timeline, snippet.preview?.frameMs ?? 0, new Map());
    const url = canvas.toDataURL("image/png");
    this._snippetPreviews.set(key, url);
    return url;
  },

  /**
   * The inputs last used for a template, so starting the same one again offers
   * them back. Kept in Studio's root config.
   * @param {string} templateId @returns {Promise<Record<string, unknown>>}
   */
  async templateDefaults(templateId) {
    const cp = configProvider;
    if (!cp) return {};
    const all = /** @type {Record<string, Record<string, unknown>> | null} */ (await cp.read(TEMPLATE_DEFAULTS_FILE).catch(() => null));
    return all?.[templateId] || {};
  },

  /** @param {string} templateId @param {Record<string, unknown>} values */
  async rememberTemplateDefaults(templateId, values) {
    const cp = configProvider;
    if (!cp) return;
    try {
      const all = /** @type {Record<string, Record<string, unknown>>} */ ((await cp.read(TEMPLATE_DEFAULTS_FILE)) || {});
      all[templateId] = values;
      await cp.write(TEMPLATE_DEFAULTS_FILE, all);
      await cp.flush?.();
    } catch {}
  },

  /**
   * A project's cover for a tile: the newest render's cover or poster when
   * there is one, else the project's own first frame drawn 320px wide.
   * Memoised per `slug:updatedAt` as an object URL and cleared when projects
   * or renders change, so a grid of them draws each once.
   * @param {StudioProject} project @returns {Promise<string | null>}
   */
  projectCover(project) {
    const key = `${project.slug}:${project.updatedAt || ""}`;
    const cached = this._projectCovers.get(key);
    if (cached) return cached;
    const promise = this._drawProjectCover(project).catch(() => null);
    this._projectCovers.set(key, promise);
    return promise;
  },

  /** @param {StudioProject} project @returns {Promise<string | null>} */
  async _drawProjectCover(project) {
    const fs = getFs();
    const { slug } = project;
    const newest = (await listRenders({ slug, fs }))[0];
    if (newest) {
      const file = newest.hasCover ? "cover.jpg"
        : newest.hasPng ? "poster.png"
          : newest.hasOutputJpg ? "output.jpg"
            : newest.hasOutputPng ? "output.png"
              : newest.hasOutputWebp ? "output.webp" : null;
      if (file) {
        const url = await assetUrl(projectRenderUri(slug, newest.id, file));
        if (url) return url;
      }
    }
    const data = await loadProject(slug, { fs });
    const scene = data.pages?.[0] || data.timeline;
    if (!scene?.meta?.width) return null;
    const blob = await renderSceneToBlob(scene, { format: "webp", quality: 0.8, scale: 320 / scene.meta.width, fs, slug, t: project.coverMs || 0 });
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    this._drawnCovers.add(url);
    return url;
  },

  clearProjectCovers() {
    for (const url of this._drawnCovers) try { URL.revokeObjectURL(url); } catch {}
    this._drawnCovers.clear();
    this._projectCovers.clear();
  },

  /** @param {{ toggles?: Record<string, boolean>, handle?: string }} [args] */
  async applyElementDefaults({ toggles = {}, handle = "" } = {}) {
    const fs = getFs();
    const projects = await listProjects({ fs });
    let n = 0;
    for (const p of projects) {
      if (p.kind !== "carousel") continue;
      const data = await loadProject(p.slug, { fs });
      const cover = data.pages?.[0]?.template?.inputs || {};
      const pages = applyElementToggles(
        ensureRecurringMarks(data.pages || [], {
          title: String(cover.title || data.project?.name || p.name || ""),
          handle,
          accent: String(cover.accent || "#FABD2F"),
        }),
        toggles,
      );
      await writeCarouselPages({ slug: p.slug, fs, pages });
      await writeProject({ slug: p.slug, fs, project: { ...data.project, elementToggles: toggles, updatedAt: new Date().toISOString() } });
      n++;
    }
    return n;
  },

  /**
   * Append a post's hook to the strategy hooks library note under "## From
   * posts", one undo step, and say so.
   * @param {{ id?: string, title?: string, hook?: unknown }} post
   * @param {{ views?: string | number }} [opts]
   * @returns {Promise<string>} the line the library holds
   */
  async saveHookToLibrary(post, opts) {
    const line = hookLibraryLine(post, opts);
    await withContentMutation(
      `notes:///${HOOKS_LIBRARY_PATH}`,
      HOOKS_LIBRARY_PATH,
      "Save hook to library",
      (/** @type {Record<string, unknown>} */ record) => withHookLine(record, line),
    );
    dialogs.message(`Hook saved to ${HOOKS_LIBRARY_PATH}`, { kind: "info" });
    return line;
  },

  social() {
    return socialController();
  },

  async socialSettings() {
    return (await this.social()?.getSettings()) || DEFAULT_SETTINGS;
  },

  async socialActiveProfile() {
    return (await this.social()?.getActiveProfile()) || null;
  },

  socialPosts() {
    return this.social()?.listPosts() || [];
  },

  socialProfiles() {
    return this.social()?.listProfiles() || [];
  },

  /** @param {string} id */
  postStatus(id) {
    return this.social()?.status(id) || { id, label: id, variant: "default" };
  },

  /** @param {string} id */
  platformMeta(id) {
    return this.social()?.platform(id) || { id, label: id, icon: "at-sign" };
  },
});
