/**
 * Shared render runner: one entry point that loads a project (unless the
 * caller passes in-memory state), renders it per kind, and writes the
 * outputs under media/<slug>/renders/<id>/: used by both the editor
 * (views/project-view.js) and the headless CLI (`light studio:render`).
 *
 * kind "video"    → output.mp4 + cover.jpg + meta.json (renderTimeline)
 * kind "image"    → output.png + meta.json (renderSceneToBlob)
 * kind "carousel" → NN.mp4 (animated pages) / NN.png (still pages) + meta.json
 */

import { loadProject, projectRenderUri, timestampId } from "../timeline/ops.js";
import { isPageAnimated } from "../timeline/animate-slide.js";
import { renderSceneToBlob } from "./scene.js";
import { renderTimeline } from "./index.js";
import { renderTimelineFrameToBlob } from "./frame.js";

/**
 * Render carousel pages to files (no writes): animated slides → MP4, still
 * slides → PNG. Progress: {stage:"page"} at each page start, {stage:"page-done"}
 * after it, plus renderTimeline's own stages (tagged with page/pages).
 *
 * @param {{ slug: string, fs: any, pages: any[], scale?: number, signal?: AbortSignal, onProgress?: (p: any) => void }} args
 * @returns {Promise<Array<{ name: string, blob: Blob }>>}
 */
export const renderCarouselFiles = async ({ slug, fs, pages, scale = 1, signal, onProgress }) => {
  const out = [];
  for (let i = 0; i < pages.length; i++) {
    if (signal?.aborted) throw new DOMException("Render cancelled", "AbortError");
    onProgress?.({ stage: "page", index: i + 1, total: pages.length });
    const n = String(i + 1).padStart(2, "0");
    if (isPageAnimated(pages[i])) {
      const result = await renderTimeline({
        slug, timeline: pages[i], fs, scale, signal,
        onProgress: (p) => onProgress?.({ ...p, page: i + 1, pages: pages.length }),
      }).catch((e) => {
        if (e?.name === "AbortError") throw e;
        console.warn("[studio] slide video render failed:", e);
        return null;
      });
      if (result?.blob) {
        out.push({ name: `${n}.mp4`, blob: result.blob });
        onProgress?.({ stage: "page-done", index: i + 1, total: pages.length });
        continue;
      }
    }
    const blob = await renderSceneToBlob(pages[i], { format: "png", fs, slug, scale });
    if (blob) out.push({ name: `${n}.png`, blob });
    onProgress?.({ stage: "page-done", index: i + 1, total: pages.length });
  }
  return out;
};

/**
 * @param {{ slug: string, fs: any, id?: string, project?: any, timeline?: any, pages?: any[] | null, scale?: number, fps?: number | null, speed?: string, noAudio?: boolean, signal?: AbortSignal, onProgress?: (p: any) => void }} args
 * @returns {Promise<{ id: string, kind: string, meta: any, outputs: Array<{ uri: string, name: string, size: number }>, blob?: Blob }>}
 */
export const runProjectRender = async ({
  slug, fs, id = timestampId(),
  project = null, timeline = null, pages = null,
  scale = 1, fps = null, speed = "normal", noAudio = false,
  signal, onProgress,
}) => {
  if (!project || (!timeline && !pages)) {
    const loaded = await loadProject(slug, { fs });
    project = project || loaded.project;
    timeline = timeline || loaded.timeline;
    pages = pages || loaded.pages;
  }
  if (!project) throw new Error(`project "${slug}" not found`);
  const kind = project.kind || "video";
  const createdAt = new Date().toISOString();
  const outputs = [];
  /** @param {Record<string, unknown>} meta */
  const writeMeta = async (meta) => {
    await fs.writeFile(projectRenderUri(slug, id, "meta.json"), JSON.stringify(meta, null, 2));
    return meta;
  };

  if (kind === "carousel") {
    if (!pages?.length) throw new Error(`carousel "${slug}" has no pages`);
    const files = await renderCarouselFiles({ slug, fs, pages, scale, signal, onProgress });
    if (!files.length) throw new Error("carousel render produced no files");
    for (const f of files) {
      const uri = projectRenderUri(slug, id, f.name);
      await fs.writeFile(uri, f.blob);
      outputs.push({ uri, name: f.name, size: f.blob.size });
    }
    const meta = await writeMeta({ id, createdAt, kind, pageCount: pages.length, files: files.map((f) => f.name) });
    return { id, kind, meta, outputs };
  }

  if (!timeline) throw new Error(`project "${slug}" has no timeline.json (kind: ${kind})`);

  if (kind === "image") {
    const blob = await renderSceneToBlob(timeline, { format: "png", fs, slug, scale });
    if (!blob) throw new Error("image render failed");
    const uri = projectRenderUri(slug, id, "output.png");
    await fs.writeFile(uri, blob);
    outputs.push({ uri, name: "output.png", size: blob.size });
    const meta = await writeMeta({
      id, createdAt, kind, size: blob.size, mimeType: "image/png",
      width: Math.round((timeline.meta?.width || 0) * scale),
      height: Math.round((timeline.meta?.height || 0) * scale),
    });
    return { id, kind, meta, outputs, blob };
  }

  const result = await renderTimeline({ slug, timeline, fs, scale, fps, speed, noAudio, signal, onProgress });
  const outputUri = projectRenderUri(slug, id, "output.mp4");
  await fs.writeFile(outputUri, result.blob);
  outputs.push({ uri: outputUri, name: "output.mp4", size: result.blob.size });
  const coverMs = project?.coverMs ?? 0;
  try {
    const coverBlob = await renderTimelineFrameToBlob({ timeline, tMs: coverMs, fs, slug, scale });
    if (coverBlob) {
      const coverUri = projectRenderUri(slug, id, "cover.jpg");
      await fs.writeFile(coverUri, coverBlob);
      outputs.push({ uri: coverUri, name: "cover.jpg", size: coverBlob.size });
    }
  } catch (e) {
    console.warn("[studio] cover render failed:", e);
  }
  const meta = await writeMeta({
    id, createdAt,
    duration: result.duration,
    frameCount: result.frameCount,
    size: result.blob.size,
    mimeType: result.mimeType,
    width: result.width,
    height: result.height,
    fps: result.fps,
    coverMs,
  });
  return { id, kind, meta, outputs, blob: result.blob };
};
