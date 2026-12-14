/**
 * The background-removal job and the handlers the worker serves. MODNet keeps
 * its model and processor per model id; its predicted matte becomes the alpha
 * channel of the source image, and a transparent PNG comes back. The handlers
 * take their runner, so a test stubs the model and drives the wire protocol.
 */
import { MODNET, TRANSFORMERS_WASM, engineName, hasWebGPU, messageOf, wasmPaths } from "../lib/models.js";

/** @typedef {{ stage: string, pct: number, file?: string, model?: string, device?: string }} WorkerReport */
/** @typedef {(report: WorkerReport) => void} Report */

/** @type {Promise<any> | null} */
let transformersPromise = null;
/** @type {Map<string, Promise<{ model: any, processor: any }>>} */
const models = new Map();

/**
 * Load `@huggingface/transformers` once, pointing its ONNX runtime at the
 * served WASM and keeping the browser cache on so a model downloads once.
 * @returns {Promise<any>}
 */
const loadTransformers = () => {
  if (!transformersPromise)
    transformersPromise = import("@huggingface/transformers").then(async (loaded) => {
      const transformers = /** @type {any} */ (loaded);
      transformers.env.backends.onnx.wasm.wasmPaths = (await wasmPaths()) ?? TRANSFORMERS_WASM;
      transformers.env.backends.onnx.wasm.numThreads = 1;
      transformers.env.useBrowserCache = true;
      return transformers;
    });
  return transformersPromise;
};

/**
 * @param {string} modelId
 * @param {string} device
 * @param {Report} report
 * @returns {Promise<{ model: any, processor: any }>}
 */
const getModel = async (modelId, device, report) => {
  const key = `${modelId}|${device}`;
  const cached = models.get(key);
  if (cached) return await cached;
  const { AutoModel, AutoProcessor } = await loadTransformers();
  const promise = (async () => {
    const model = await AutoModel.from_pretrained(modelId, {
      device,
      dtype: "fp32",
      progress_callback: (/** @type {any} */ info) => {
        if (info.status === "progress" && info.total)
          report({ stage: "model", pct: (info.progress ?? 0) / 100, file: info.file, model: MODNET.model, device: engineName() });
      },
    });
    const processor = await AutoProcessor.from_pretrained(modelId);
    return { model, processor };
  })();
  models.set(key, promise);
  const resolved = await promise;
  models.set(key, Promise.resolve(resolved));
  return resolved;
};

/**
 * Remove the background from `payload.blob`, answering a transparent PNG.
 * @param {{ blob: Blob, modelId?: string, device?: string }} payload
 * @param {Report} report
 * @returns {Promise<Blob>}
 */
export const removeBackground = async (payload, report) => {
  const { RawImage } = await loadTransformers();
  const device = payload.device === "wasm" || !hasWebGPU() ? "wasm" : "webgpu";
  report({ stage: "model", pct: 0, model: MODNET.model, device: engineName() });

  let loaded;
  try {
    loaded = await getModel(payload.modelId || MODNET.id, device, report);
  } catch (error) {
    if (device === "wasm") throw error;
    loaded = await getModel(payload.modelId || MODNET.id, "wasm", report);
  }
  const { model, processor } = loaded;

  report({ stage: "matte", pct: 0, model: MODNET.model, device: engineName() });
  const image = await RawImage.fromBlob(payload.blob);
  const { pixel_values } = await processor(image);
  const result = await model({ input: pixel_values });
  const output = result.output ?? result[Object.keys(result)[0]];
  const maskTensor = Array.isArray(output) ? output[0] : output;
  const mask = await RawImage.fromTensor(maskTensor.mul(255).to("uint8")).resize(image.width, image.height);
  const maskData = /** @type {Uint8Array} */ (mask.data);

  const bitmap = await createImageBitmap(payload.blob);
  const canvas = new OffscreenCanvas(image.width, image.height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D context unavailable");
  ctx.drawImage(bitmap, 0, 0, image.width, image.height);
  const frame = ctx.getImageData(0, 0, image.width, image.height);
  const pixels = frame.data;
  for (let i = 0; i < maskData.length; i++) pixels[i * 4 + 3] = maskData[i];
  ctx.putImageData(frame, 0, 0);

  report({ stage: "matte", pct: 1, model: MODNET.model, device: engineName() });
  return await canvas.convertToBlob({ type: "image/png" });
};

/**
 * The handlers the worker serves. `run` replaces the model for a test.
 * @param {(payload: { blob: Blob, modelId?: string, device?: string }, report: Report) => Promise<Blob>} [run]
 * @returns {Record<string, (payload: unknown, context: { progress: (value: unknown) => void }) => Promise<{ blob: Blob }>>}
 */
export const createBgRemovalHandlers = (run = removeBackground) => ({
  "remove-bg": async (payload, { progress }) => {
    const request = /** @type {{ blob?: Blob, modelId?: string, device?: string }} */ (payload);
    if (!request || !(request.blob instanceof Blob)) throw new Error("remove-bg needs a { blob } payload");
    try {
      return { blob: await run(/** @type {{ blob: Blob, modelId?: string, device?: string }} */ (request), (report) => progress(report)) };
    } catch (error) {
      throw new Error(messageOf(error, "background removal failed"));
    }
  },
});
