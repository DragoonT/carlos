/**
 * The two local actions on an image layer: remove its background with MODNet,
 * or erase a painted region with LaMa. Both write the result into the
 * project's `assets/`, point the layer at it, and let the host's undo step put
 * the original back.
 */
import { currentBackend, MEDIA, ROOT } from "./seams.js";
import { inpaintBlob, removeBackgroundBlob } from "./jobs.js";
import { imagePlacement, mapStrokesToImage } from "./layer-mask.js";
import { maskBlob } from "./mask.js";
import { LAMA, MODNET, messageOf } from "./models.js";

/** @typedef {{ stage: string, pct: number, file?: string, model?: string, device?: string }} WorkerReport */
/** @typedef {(report: WorkerReport) => void} Report */
/** @typedef {{ x: number, y: number }} Point */
/** @typedef {Point[]} Stroke */

/** @param {string} slug */
const projectDir = (slug) => `${ROOT}/${MEDIA}/${slug}`;

/** @param {string} slug @param {string} src */
const assetPath = (slug, src) =>
  src.startsWith("file:///") ? src.slice("file:///".length) : `${projectDir(slug)}/${src.replace(/^\/+/, "")}`;

/** @param {string} slug @param {string} name */
const assetUri = (slug, name) => `${projectDir(slug)}/assets/${name}`;

/** @param {string} prefix */
const freshName = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.png`;

/**
 * @param {any} doc
 * @param {string} [clipId]
 * @returns {{ id: string, type: string, src: string, box?: unknown, fit?: string, panFrom?: unknown, panTo?: unknown, start?: number, duration?: number, mirror?: boolean }}
 */
const imageClipOf = (doc, clipId) => {
  const id = clipId || doc.selectedClip?.id || "";
  const clip = (doc.activeTimeline?.layers || []).find((/** @type {{ id: string }} */ layer) => layer.id === id);
  if (!clip) throw new Error("Select an image layer first.");
  if (clip.type !== "image" || typeof clip.src !== "string" || clip.src === "")
    throw new Error("Select an image layer first.");
  return /** @type {{ id: string, type: string, src: string, box?: unknown, fit?: string, panFrom?: unknown, panTo?: unknown, start?: number, duration?: number, mirror?: boolean }} */ (clip);
};

/**
 * @param {any} doc
 * @param {{ id: string, src: string }} clip
 * @returns {Promise<{ backend: import("@carlos/studio/host/types.ts").FilesBackend, blob: Blob }>}
 */
const readSource = async (doc, clip) => {
  const backend = currentBackend();
  if (!backend) throw new Error("The project's files are not available.");
  const blob = await backend.readBlob(assetPath(doc.activeSlug, clip.src));
  if (!blob) throw new Error("The layer's image could not be read.");
  return { backend, blob };
};

/** Whether this model's weights are already kept in this origin. @param {import("./models.js").LocalModel} model */
export const modelKept = (model) => {
  try {
    return localStorage.getItem(`image.model.${model.id}`) === "1";
  } catch {
    return false;
  }
};

/** Remember that this model's weights are kept. @param {import("./models.js").LocalModel} model */
export const keepModel = (model) => {
  try {
    localStorage.setItem(`image.model.${model.id}`, "1");
  } catch {
    // storage may be unavailable; the Cache API still keeps the weights
  }
};

/** The one line the action shows before its first download. @param {import("./models.js").LocalModel} model */
export const downloadLine = (model) => model.downloadLine;

/**
 * Remove the background of the selected image layer and point the layer at the
 * transparent PNG. Undo restores the original source through the host's
 * `history.snapshot`.
 * @param {any} doc
 * @param {{ clipId?: string, onProgress?: Report }} [options]
 * @returns {Promise<{ src: string, name: string }>}
 */
export const removeBackgroundOnLayer = async (doc, { clipId, onProgress } = {}) => {
  const clip = imageClipOf(doc, clipId);
  const { backend, blob } = await readSource(doc, clip);
  const cutout = await removeBackgroundBlob(blob, { onProgress });
  const name = freshName("cutout");
  await backend.write(assetUri(doc.activeSlug, name), cutout);
  await doc.updateClip(clip.id, { src: `assets/${name}` });
  keepModel(MODNET);
  return { src: `assets/${name}`, name };
};

/**
 * Erase the painted strokes from the selected image layer with LaMa.
 * @param {any} doc
 * @param {{ clipId?: string, strokes?: Stroke[], radius?: number, onProgress?: Report }} [options]
 * @returns {Promise<{ src: string, name: string }>}
 */
export const eraseOnLayer = async (doc, { clipId, strokes = [], radius = 40, onProgress } = {}) => {
  const clip = imageClipOf(doc, clipId);
  if (!strokes.length) throw new Error("Paint over what should be erased first.");
  const { backend, blob } = await readSource(doc, clip);
  const bitmap = await createImageBitmap(blob);
  const placement = imagePlacement(/** @type {any} */ (clip), doc.activeTimeline.meta, bitmap.width, bitmap.height, doc.playheadNow());
  const mapped = mapStrokesToImage(placement, strokes, radius);
  const mask = await maskBlob({ width: bitmap.width, height: bitmap.height, strokes: mapped.strokes, radius: mapped.radius });
  const erased = await inpaintBlob(blob, mask, { onProgress });
  const name = freshName("erased");
  await backend.write(assetUri(doc.activeSlug, name), erased);
  await doc.updateClip(clip.id, { src: `assets/${name}` });
  keepModel(LAMA);
  return { src: `assets/${name}`, name };
};

/** @param {unknown} error @param {string} fallback */
export const actionError = (error, fallback) => messageOf(error, fallback);
