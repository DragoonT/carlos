/**
 * Asset usage tracking and reference rewriting across projects. Scans every
 * project's timeline (and carousel pages), template outputs included, for
 * clips whose `src` points at a library hash; powers the "Used in N projects" chip, honest delete warnings,
 * and the trim "Replace original" flow.
 */

import { listProjects, loadProject, writeTimeline, writeCarouselPages, projectUri } from "../timeline/ops.js";
import { forEachClipDeep } from "../clips/deep-walk.js";
import { resourceReverted } from "../timeline/reverted.js";
import { listTemplateOutputs } from "../templates/doc/library.js";

/** @import { Timeline, Layer } from "../types.ts" */

/** @type {(uri: string) => string | null} */
let hashFromUri = () => null;

/**
 * The library hash a uri names, supplied by the host. A seam for the
 * controllers phase, which wires it to the admin's files.
 * @param {{ libraryHashFromUri?: (uri: string) => string | null }} [seams]
 */
export const configureAssetUsage = (seams = {}) => {
  if (seams.libraryHashFromUri) hashFromUri = seams.libraryHashFromUri;
};

/** @param {string} hash */
export const assetRefMatcher = (hash) => (/** @type {string | undefined} */ src) => typeof src === "string" && hashFromUri(src) === hash;

/**
 * @param {Timeline} scene
 * @param {(src: string | undefined) => boolean} matches
 * @param {number | null} pageIdx
 * @param {Array<{ clipId: string, clipType: string, pageIdx: number | null }>} refs
 */
const collectSceneRefs = (scene, matches, pageIdx, refs) => {
  forEachClipDeep(scene, (clip) => {
    if (matches(clip?.src))
      refs.push({ clipId: clip.id, clipType: clip.type, pageIdx });
  });
};

/**
 * Every project and every template output, by slug and name: what a scan for references walks.
 * @param {any} fs
 * @returns {Promise<Array<{ slug: string, name: string }>>}
 */
const scannedProjects = async (fs) => [
  ...(await listProjects({ fs })),
  ...(await listTemplateOutputs(fs)).map((t) => ({ slug: t.slug, name: `Template ${t.name}` })),
];

/**
 * @param {{ fs: any, hash: string }} args
 * @returns {Promise<Array<{ slug: string, name: string, kind: string, refs: Array<{ clipId: string, clipType: string, pageIdx: number | null }> }>>}
 */
export const findAssetUsage = async ({ fs, hash }) => {
  const matches = assetRefMatcher(hash);
  const projects = await scannedProjects(fs);
  const out = [];
  for (const p of projects) {
    const { project, timeline, pages } = await loadProject(p.slug, { fs });
    const refs = /** @type {Array<{ clipId: string, clipType: string, pageIdx: number | null }>} */ ([]);
    if (timeline) collectSceneRefs(timeline, matches, null, refs);
    if (Array.isArray(pages))
      pages.forEach((page, i) => collectSceneRefs(page, matches, i, refs));
    if (refs.length)
      out.push({ slug: p.slug, name: p.slug.startsWith("_") ? p.name : project?.name || p.name || p.slug, kind: project?.kind || "video", refs });
  }
  return out;
};

/**
 * @param {number} v
 * @param {number} lo
 * @param {number} hi
 */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/**
 * @param {Layer} clip
 * @param {{ matches: (src: string | undefined) => boolean, newUri: string, trimInMs: number, newDurMs: number }} opts
 * @returns {Layer}
 */
const rewriteClip = (clip, { matches, newUri, trimInMs, newDurMs }) => {
  const withSrc = /** @type {{ src?: string, in?: number, out?: number, duration?: number }} */ (clip);
  if (!matches(withSrc.src)) return clip;
  const next = /** @type {Partial<Layer> & Record<string, unknown>} */ ({ ...clip, src: newUri });
  if (clip.type === "video" || clip.type === "audio") {
    const newIn = clamp((withSrc.in || 0) - trimInMs, 0, Math.max(0, newDurMs - 50));
    next.in = newIn;
    if (withSrc.out != null) next.out = clamp(withSrc.out - trimInMs, newIn + 50, newDurMs);
    else if (clip.type === "video" && withSrc.duration != null && newIn + withSrc.duration > newDurMs)
      next.out = newDurMs;
  }
  return /** @type {Layer} */ (next);
};

/**
 * Pure: returns a rewritten copy of the scene plus the number of clips touched.
 *
 * @param {Timeline} scene
 * @param {{ hash: string, newUri: string, trimInMs: number, newDurMs: number }} opts
 */
export const rewriteSceneRefs = (scene, { hash, newUri, trimInMs, newDurMs }) => {
  const matches = assetRefMatcher(hash);
  let count = 0;
  /** @param {Layer} clip */
  const rewriteLayer = (clip) => {
    let next = /** @type {Partial<Layer> & Record<string, unknown>} */ (rewriteClip(clip, { matches, newUri, trimInMs, newDurMs }));
    if (next !== clip) count++;
    const nested = /** @type {{ scene?: { layers?: Layer[] } }} */ (clip).scene;
    const nestedLayers = nested?.layers;
    if (Array.isArray(nestedLayers)) {
      const inner = nestedLayers.map((child) => {
        const rewritten = rewriteClip(child, { matches, newUri, trimInMs, newDurMs });
        if (rewritten !== child) count++;
        return rewritten;
      });
      if (inner.some((c, i) => c !== nestedLayers[i]))
        next = /** @type {Partial<Layer> & Record<string, unknown>} */ ({ ...next, scene: { ...nested, layers: inner } });
    }
    return /** @type {Layer} */ (next);
  };
  const layers = (scene?.layers || []).map(rewriteLayer);
  if (!count) return { scene, count: 0 };
  return { scene: { ...scene, layers }, count };
};

/**
 * Rewrite every project reference to `hash` so it points at `newUri` with
 * in/out shifted by the trim offset. Emits `studio:timeline-reverted` per
 * changed project so open editors reload from disk.
 *
 * @param {{ fs: any, hash: string, newUri: string, trimInMs: number, newDurMs: number }} args
 * @returns {Promise<Array<{ slug: string, count: number }>>}
 */
export const replaceAssetReferences = async ({ fs, hash, newUri, trimInMs, newDurMs }) => {
  const projects = await scannedProjects(fs);
  const changed = [];
  for (const p of projects) {
    const { project, timeline, pages } = await loadProject(p.slug, { fs });
    let total = 0;
    if (timeline) {
      const { scene, count } = rewriteSceneRefs(timeline, { hash, newUri, trimInMs, newDurMs });
      if (count) {
        await writeTimeline({ slug: p.slug, fs, timeline: scene });
        total += count;
      }
    }
    if (project?.kind === "carousel" && Array.isArray(pages)) {
      let pageChanges = 0;
      const nextPages = pages.map((page) => {
        const { scene, count } = rewriteSceneRefs(page, { hash, newUri, trimInMs, newDurMs });
        pageChanges += count;
        return scene;
      });
      if (pageChanges) {
        await writeCarouselPages({ slug: p.slug, fs, pages: nextPages });
        total += pageChanges;
      }
    }
    if (total) {
      changed.push({ slug: p.slug, count: total });
      resourceReverted.emit({ uri: projectUri(p.slug) });
    }
  }
  return changed;
};
