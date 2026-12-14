/**
 * Getting the document out: video renders through the studio controller,
 * image and OTIO exports, carousel slide bundles (download or a social post),
 * and screen recordings dropped onto the timeline.
 */
import { defineMixin } from "@lightstart/light/controller";
import studio from "../studio.js";
import { open } from "../../uri.js";
import { bump, rendersRevision } from "../../signals.js";
import { deleteRender, projectAssetUri, projectRenderUri, timestampId } from "../../timeline/ops.js";
import { exportScaleOptions } from "../../lib/formats.js";
import { timelineToOtio } from "../../lib/otio/export.js";
import { renderSceneToBlob } from "../../render/scene.js";
import { createZip } from "../../lib/zip.js";
import { getFs, notify, requireFs } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { EditOp, RenderEntry, RenderRequestOptions } from "../../types.ts" */

const DOWNLOAD_GAP_MS = 250;

/**
 * A written file's path as the host names it: Studio's root over the media root.
 * @param {{ getRootPath?: () => string }} fs
 * @param {string} uri
 */
const reportedPath = (fs, uri) => {
  const relative = uri.replace(/^file:\/\/\//, "");
  const root = typeof fs.getRootPath === "function" ? fs.getRootPath().replace(/\/+$/, "") : "";
  return root ? `${root}/${relative}` : relative;
};

export const docExport = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    exporting: false,
    exportIndex: 0,
    exportTotal: 0,
    exportPct: 0,
    exportScaleId: "2k",
  },
  sync: { exportScaleId: "local" },

  /** @param {{ width: number, height: number } | undefined} meta */
  exportScale(meta) {
    const opts = exportScaleOptions(meta);
    return (opts.find((o) => o.id === this.exportScaleId) || opts[0])?.scale ?? 1;
  },

  /** @param {Blob} blob @param {string} name */
  downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  /** @param {string} uri @param {string} name */
  async downloadUri(uri, name) {
    const fs = getFs();
    if (!fs) return;
    const blob = await fs.readFileAsBlob(uri);
    if (blob) this.downloadBlob(blob, name);
  },

  /** @param {RenderRequestOptions} [opts] */
  startRender({ slug, scale, fps, speed, noAudio } = {}) {
    if (slug && slug !== this.activeSlug) return;
    if (this.activeProject?.kind === "image") return this.openModal("image-export");
    return this.render({ scale, fps, speed, noAudio });
  },

  /** @param {{ scale?: number, fps?: number | null, speed?: string, noAudio?: boolean }} [opts] */
  async render({ scale = 1, fps = null, speed, noAudio } = {}) {
    if (!this.activeTimeline) return;
    await this.flushSave();
    const fs = getFs();
    const result = await studio.renderProject({
      slug: this.activeSlug, scale, fps, speed, noAudio, project: this.activeProject, timeline: this.activeTimeline,
    }).catch(() => null);
    if (!result?.blob) return null;
    this.downloadBlob(result.blob, `${this.activeSlug}-${result.id}.mp4`);
    const made = result.outputs?.find((/** @type {{ name?: string, uri?: string }} */ output) => output.name === "output.mp4") ?? result.outputs?.[0];
    return { path: made?.uri && fs ? reportedPath(fs, made.uri) : null, renderId: result.id };
  },

  /** @param {string} id */
  async deleteRender(id) {
    const fs = getFs();
    if (!fs) return;
    await deleteRender({ slug: this.activeSlug, id, fs });
    bump(rendersRevision);
  },

  exportOtio() {
    if (!this.activeTimeline) return;
    const otio = timelineToOtio({ project: this.activeProject, timeline: this.activeTimeline });
    this.downloadBlob(new Blob([JSON.stringify(otio, null, 2)], { type: "application/json" }), `${this.activeSlug}.otio`);
  },

  /** @param {{ format?: string, quality?: number, transparent?: boolean, scale?: number }} [opts] */
  async exportImage({ format: rawFormat = "png", quality = 0.92, transparent = false, scale } = {}) {
    const format = /** @type {"png" | "jpg" | "webp"} */ (rawFormat);
    const tl = this.activeTimeline;
    if (!tl) return;
    const meta = tl.meta;
    const outScale = scale ?? this.exportScale(meta);
    const fs = getFs();
    if (!fs) return;
    const blob = await renderSceneToBlob(tl, { format, quality, transparent, scale: outScale, fs, slug: this.activeSlug, assets: this.assets });
    if (!blob) return;
    const mime = format === "jpg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
    const ext = format === "jpg" ? "jpg" : format;
    const outW = Math.round(meta.width * outScale);
    const outH = Math.round(meta.height * outScale);
    const id = timestampId();
    await fs.writeFile(projectRenderUri(this.activeSlug, id, `output.${ext}`), blob);
    await fs.writeFile(projectRenderUri(this.activeSlug, id, "meta.json"), JSON.stringify({
      id, createdAt: new Date().toISOString(), duration: 0, frameCount: 1, size: blob.size, mimeType: mime, width: outW, height: outH, kind: format,
    }, null, 2));
    bump(rendersRevision);
    this.downloadBlob(blob, `${this.activeSlug}-${id}.${ext}`);
    notify({ title: `${format.toUpperCase()} exported`, body: `${Math.round(blob.size / 1024)} KB · ${outW}×${outH}` });
    return { path: reportedPath(fs, projectRenderUri(this.activeSlug, id, `output.${ext}`)), renderId: id };
  },

  exportPng() {
    return this.exportImage({ format: "png", quality: 1, transparent: false });
  },

  async renderCarouselBlobs() {
    const fs = requireFs();
    await this.flushSave();
    const pages = this.pages;
    const scale = this.exportScale(pages[0]?.meta);
    this.exportTotal = pages.length;
    this.exportIndex = 0;
    this.exportPct = 0;
    const { renderCarouselFiles } = await import("../../render/run.js");
    return await renderCarouselFiles({
      slug: this.activeSlug, fs, pages, scale,
      onProgress: (p) => {
        if (p.stage === "page") { this.exportIndex = p.index; this.exportPct = 0; }
        else if (p.stage === "frame" && p.total) this.exportPct = Math.round(((p.index ?? 0) / p.total) * 100);
        else if (p.stage === "page-done") this.exportPct = 100;
      },
    });
  },

  async createPostFromCarousel() {
    if (this.exporting) return;
    this.exporting = true;
    try {
      const fs = getFs();
      if (!fs) return;
      const socialApi = studio.social();
      if (!socialApi) return;
      const files = await this.renderCarouselBlobs();
      if (!files.length) return;
      const id = timestampId();
      const assetUris = [];
      for (const f of files) {
        const uri = projectRenderUri(this.activeSlug, id, f.name);
        await fs.writeFile(uri, f.blob);
        assetUris.push(uri);
      }
      let coverUri = assetUris[0] || null;
      if (files[0]?.name?.endsWith(".mp4")) {
        const poster = await renderSceneToBlob(this.pages[0], { format: "png", fs, slug: this.activeSlug, scale: this.exportScale(this.pages[0]?.meta) });
        if (poster) {
          coverUri = projectRenderUri(this.activeSlug, id, "cover.png");
          await fs.writeFile(coverUri, poster);
        }
      }
      const project = this.activeProject;
      const templateId = project?.templateId || null;
      const experimentId = project?.experimentId || null;
      const variant = project?.variant || null;
      const objective = project?.objective || null;
      const about = project?.about ?? [];
      const profile = await socialApi.getActiveProfile();
      const existing = socialApi.findPostByCarousel(this.activeSlug);
      const captions = { body: this.caption, perSlideCaptions: this.perSlideCaptions, slideCaptions: this.slideCaptions };
      const base = existing
        ? { ...existing, ...captions, assets: assetUris, coverUri, format: "carousel", carouselSlug: this.activeSlug, templateId: existing.templateId || templateId, experimentId: existing.experimentId || experimentId, variant: existing.variant || variant, objective: existing.objective || objective, about: existing.about.length ? existing.about : about }
        : socialApi.newPost({ title: project?.name || this.activeSlug, ...captions, assets: assetUris, coverUri, format: "carousel", carouselSlug: this.activeSlug, templateId, experimentId, variant, objective, about, profileIds: profile ? [profile.id] : [] });
      const saved = await socialApi.savePost(base);
      open(`social://post/${saved.id}`);
      notify({ title: existing ? "Carousel post updated" : "Carousel post created", body: `${assetUris.length} slide${assetUris.length === 1 ? "" : "s"}` });
      return { id: saved.id, assets: assetUris.length, updated: !!existing };
    } finally { this.exporting = false; }
  },

  async share() {
    if (this.activeProject?.kind === "carousel") return this.createPostFromCarousel();
    const newest = this.renders[0];
    if (newest) return this.createPostFromRender(newest);
    this.revealPanel("render");
  },

  /** @param {RenderEntry} r */
  async createPostFromRender(r) {
    const socialApi = studio.social();
    if (!socialApi) return;
    const kind = r.kind || (r.hasMp4 ? "mp4" : "image");
    const ext = kind === "mp4" ? "mp4" : r.kind || "png";
    const uri = projectRenderUri(this.activeSlug, r.id, kind === "mp4" ? "output.mp4" : `output.${ext}`);
    const profile = await socialApi.getActiveProfile().catch(() => null);
    const draft = socialApi.newPost({
      title: this.activeProject?.name || this.activeSlug || "Render",
      assets: [uri],
      coverUri: r.hasCover ? projectRenderUri(this.activeSlug, r.id, "cover.jpg") : null,
      templateId: this.activeProject?.templateId || null,
      objective: this.activeProject?.objective || null,
      about: this.activeProject?.about ?? [],
      profileIds: profile ? [profile.id] : [],
    });
    await socialApi.savePost(draft);
    open(`social://post/${draft.id}`);
    return { id: draft.id, assets: 1 };
  },

  async downloadCarousel() {
    if (this.exporting) return;
    this.exporting = true;
    try {
      const files = await this.renderCarouselBlobs();
      if (!files.length) return;
      const captionsTxt = this.captionsText();
      if (captionsTxt.trim()) files.push({ name: "captions.txt", blob: new Blob([captionsTxt], { type: "text/plain" }) });
      const zip = await createZip(files);
      this.downloadBlob(zip, `${this.activeSlug}.zip`);
      notify({ title: "Carousel downloaded", body: `${files.length} slide${files.length === 1 ? "" : "s"} · ${Math.round(zip.size / 1024)} KB` });
    } finally { this.exporting = false; }
  },

  async downloadEachCarousel() {
    if (this.exporting) return;
    this.exporting = true;
    try {
      for (const f of await this.renderCarouselBlobs()) {
        this.downloadBlob(f.blob, `${this.activeSlug}-${f.name}`);
        await new Promise((r) => setTimeout(r, DOWNLOAD_GAP_MS));
      }
    } finally { this.exporting = false; }
  },

  /** @param {{ blob?: Blob, durationMs?: number, ext?: string }} recording */
  async addRecording({ blob, durationMs, ext } = {}) {
    const tl = this.activeTimeline;
    const fs = getFs();
    if (!blob || !durationMs || !fs || !tl) return;
    const id = timestampId();
    const rel = `recording-${id}.${ext || "webm"}`;
    await fs.writeFile(projectAssetUri(this.activeSlug, rel), blob);
    const durMs = Math.round(durationMs);
    const start = this.playheadNow();
    const layer = { type: "video", track: "main", start, duration: durMs, src: `assets/${rel}`, in: 0, out: durMs, scale: 1, x: 0, y: 0 };
    /** @type {EditOp[]} */
    const ops = [{ op: "add_layer", layer }];
    if (start + durMs > (tl.meta.duration || 0)) ops.push({ op: "patch_meta", patch: { duration: start + durMs } });
    const { newIds } = await this.apply(ops, "Add screen recording");
    await this.flushSave();
    if (newIds[0]) this.selectClip(newIds[0]);
    notify({ title: "Screen recording added", body: `${Math.round(blob.size / 1024)} KB · ${(durMs / 1000).toFixed(1)}s` });
  },
}));
