/**
 * The page's side of the two local jobs: a request over `@lightstart/rpc` to
 * the app's worker, with progress frames before the answer. A test can replace
 * the engine, so the browser test runs without the models.
 */
import { client } from "@lightstart/rpc";
import { imageWorker } from "../connect.js";
import { LAMA, MODNET } from "./models.js";

/** @typedef {{ stage: string, pct: number, file?: string, model?: string, device?: string }} WorkerReport */
/** @typedef {(report: WorkerReport) => void} Report */

/** @typedef {{ removeBackground?: (blob: Blob, options?: { onProgress?: Report }) => Promise<Blob>, inpaint?: (image: Blob, mask: Blob, options?: { onProgress?: Report }) => Promise<Blob> }} JobEngine */

/** @type {JobEngine | null} */
let engine = null;

/** Replace the engine for a test; pass null to use the worker again. @param {JobEngine | null} next */
export const setJobEngine = (next) => {
  engine = next;
};

/** @type {ReturnType<typeof client> | null} */
let channel = null;

const channelFor = () => {
  if (channel === null) channel = client(imageWorker(), { idPrefix: "image", timeoutMs: 0 });
  return channel;
};

/**
 * @param {Blob} blob
 * @param {{ onProgress?: Report }} [options]
 * @returns {Promise<Blob>}
 */
export const removeBackgroundBlob = async (blob, { onProgress } = {}) => {
  if (engine?.removeBackground) return await engine.removeBackground(blob, { onProgress });
  const result = await channelFor().request(
    "remove-bg",
    { blob, modelId: MODNET.id },
    { onProgress: (value) => onProgress?.(/** @type {WorkerReport} */ (value)), timeoutMs: 0 },
  );
  return /** @type {{ blob: Blob }} */ (result).blob;
};

/**
 * @param {Blob} imageBlob
 * @param {Blob} maskBlob
 * @param {{ onProgress?: Report }} [options]
 * @returns {Promise<Blob>}
 */
export const inpaintBlob = async (imageBlob, maskBlob, { onProgress } = {}) => {
  if (engine?.inpaint) return await engine.inpaint(imageBlob, maskBlob, { onProgress });
  const result = await channelFor().request(
    "inpaint",
    { imageBlob, maskBlob, modelId: LAMA.id },
    { onProgress: (value) => onProgress?.(/** @type {WorkerReport} */ (value)), timeoutMs: 0 },
  );
  return /** @type {{ blob: Blob }} */ (result).blob;
};
