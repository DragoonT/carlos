/**
 * The inpainting job and the handlers the worker serves. LaMa runs at 512
 * square, then the inpainted square is composited over the full-resolution
 * source through the mask, so untouched areas stay sharp. The handlers take
 * their runner, so a test stubs the model and drives the wire protocol.
 */
import { LAMA, ORT_WASM, engineName, hasWebGPU, messageOf, wasmPaths } from "../lib/models.js";

/** @typedef {{ stage: string, pct: number, file?: string, model?: string, device?: string }} WorkerReport */
/** @typedef {(report: WorkerReport) => void} Report */

/** @type {Promise<any> | null} */
let ortPromise = null;
/** @type {Map<string, Promise<{ ort: any, session: any, size: number }>>} */
const sessions = new Map();

/**
 * @returns {Promise<any>}
 */
const loadOrt = () => {
  if (!ortPromise)
    ortPromise = import("onnxruntime-web").then(async (loaded) => {
      const ort = /** @type {any} */ (loaded);
      if (!ort.InferenceSession) throw new Error("ONNX runtime unavailable");
      ort.env.wasm.wasmPaths = (await wasmPaths()) ?? ORT_WASM;
      ort.env.wasm.numThreads = 1;
      return ort;
    });
  return ortPromise;
};

/**
 * Download the weights once, keeping them in the origin's Cache Storage.
 * @param {string} url
 * @param {Report} report
 * @returns {Promise<ArrayBuffer>}
 */
export const fetchModelBuffer = async (url, report) => {
  const cache = await caches.open(LAMA.cacheName).catch(() => null);
  const cached = cache && (await cache.match(url));
  if (cached) return await cached.arrayBuffer();

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Model download failed (${response.status})`);
  const total = Number(response.headers.get("content-length")) || 0;
  const reader = response.body?.getReader();
  if (!reader) return await response.arrayBuffer();

  /** @type {Uint8Array[]} */
  const chunks = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (total) report({ stage: "model", pct: received / total, model: LAMA.model, device: engineName() });
  }
  const buffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.length;
  }
  if (cache)
    await cache
      .put(url, new Response(buffer.slice(0), { headers: { "content-type": "application/octet-stream" } }))
      .catch(() => undefined);
  return buffer.buffer;
};

/**
 * @param {string} modelId
 * @param {Report} report
 * @param {string} device
 * @returns {Promise<{ ort: any, session: any, size: number }>}
 */
const getSession = async (modelId, report, device) => {
  const key = `${modelId}|${device}`;
  const cached = sessions.get(key);
  if (cached) return await cached;
  const ort = await loadOrt();
  const promise = (async () => {
    const buffer = await fetchModelBuffer(LAMA.url, report);
    const providers = device === "webgpu" ? ["webgpu", "wasm"] : ["wasm"];
    const session = await ort.InferenceSession.create(new Uint8Array(buffer), { executionProviders: providers });
    return { ort, session, size: LAMA.inputSize || 512 };
  })();
  sessions.set(key, promise);
  const resolved = await promise;
  sessions.set(key, Promise.resolve(resolved));
  return resolved;
};

/**
 * @param {Blob} blob
 * @param {number} size
 * @returns {Promise<ImageData>}
 */
const blobToSquareImageData = async (blob, size) => {
  const bitmap = await createImageBitmap(blob);
  const canvas = new OffscreenCanvas(size, size);
  const ctx = /** @type {OffscreenCanvasRenderingContext2D} */ (canvas.getContext("2d", { willReadFrequently: true }));
  ctx.drawImage(bitmap, 0, 0, size, size);
  return ctx.getImageData(0, 0, size, size);
};

/**
 * Erase the masked region of `payload.imageBlob`.
 * @param {{ imageBlob: Blob, maskBlob: Blob, modelId?: string, device?: string }} payload
 * @param {Report} report
 * @returns {Promise<Blob>}
 */
export const inpaint = async (payload, report) => {
  const device = payload.device === "wasm" || !hasWebGPU() ? "wasm" : "webgpu";
  const { ort, session, size } = await getSession(payload.modelId || LAMA.id, report, device);

  report({ stage: "inpaint", pct: 0, model: LAMA.model, device: engineName() });

  const imgData = await blobToSquareImageData(payload.imageBlob, size);
  const maskData = await blobToSquareImageData(payload.maskBlob, size);
  const n = size * size;

  const image = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) {
    image[i] = imgData.data[i * 4] / 255;
    image[n + i] = imgData.data[i * 4 + 1] / 255;
    image[2 * n + i] = imgData.data[i * 4 + 2] / 255;
  }
  const mask = new Float32Array(n);
  for (let i = 0; i < n; i++) mask[i] = maskData.data[i * 4] > 127 ? 1 : 0;

  const imageTensor = new ort.Tensor("float32", image, [1, 3, size, size]);
  const maskTensor = new ort.Tensor("float32", mask, [1, 1, size, size]);

  const inputNames = session.inputNames || [];
  /** @type {Record<string, unknown>} */
  const feeds = {};
  for (const name of inputNames) {
    const meta = session.inputMetadata?.[name];
    const dims = meta?.dimensions || meta?.shape || [];
    const channels = dims[1];
    feeds[name] = channels === 1 || /mask/i.test(name) ? maskTensor : imageTensor;
  }
  if (inputNames.length === 2 && Object.keys(feeds).length === 0) {
    feeds[inputNames[0]] = imageTensor;
    feeds[inputNames[1]] = maskTensor;
  }

  const results = await session.run(feeds);
  const outputName = (session.outputNames || [])[0] || Object.keys(results)[0];
  const output = results[outputName];
  const data = /** @type {Float32Array} */ (output.data);

  let max = 0;
  for (let i = 0; i < data.length; i++) if (data[i] > max) max = data[i];
  const scale = max <= 1.5 ? 255 : 1;

  const outImage = new ImageData(size, size);
  for (let i = 0; i < n; i++) {
    outImage.data[i * 4] = Math.max(0, Math.min(255, data[i] * scale));
    outImage.data[i * 4 + 1] = Math.max(0, Math.min(255, data[n + i] * scale));
    outImage.data[i * 4 + 2] = Math.max(0, Math.min(255, data[2 * n + i] * scale));
    outImage.data[i * 4 + 3] = 255;
  }

  report({ stage: "inpaint", pct: 0.9, model: LAMA.model, device: engineName() });

  const sourceBitmap = await createImageBitmap(payload.imageBlob);
  const W = sourceBitmap.width;
  const H = sourceBitmap.height;

  const outCanvas = new OffscreenCanvas(size, size);
  /** @type {OffscreenCanvasRenderingContext2D} */ (outCanvas.getContext("2d")).putImageData(outImage, 0, 0);

  const final = new OffscreenCanvas(W, H);
  const fctx = /** @type {OffscreenCanvasRenderingContext2D} */ (final.getContext("2d"));
  fctx.drawImage(sourceBitmap, 0, 0, W, H);

  const maskCanvas = new OffscreenCanvas(W, H);
  const mctx = /** @type {OffscreenCanvasRenderingContext2D} */ (maskCanvas.getContext("2d"));
  const maskBitmap = await createImageBitmap(payload.maskBlob);
  mctx.drawImage(maskBitmap, 0, 0, W, H);

  const upscaled = new OffscreenCanvas(W, H);
  const uctx = /** @type {OffscreenCanvasRenderingContext2D} */ (upscaled.getContext("2d"));
  uctx.drawImage(outCanvas, 0, 0, W, H);
  uctx.globalCompositeOperation = "destination-in";
  uctx.drawImage(maskCanvas, 0, 0, W, H);

  fctx.drawImage(upscaled, 0, 0);

  report({ stage: "inpaint", pct: 1, model: LAMA.model, device: engineName() });
  return await final.convertToBlob({ type: "image/png" });
};

/**
 * The handlers the worker serves. `run` replaces the model for a test.
 * @param {(payload: { imageBlob: Blob, maskBlob: Blob, modelId?: string, device?: string }, report: Report) => Promise<Blob>} [run]
 * @returns {Record<string, (payload: unknown, context: { progress: (value: unknown) => void }) => Promise<{ blob: Blob }>>}
 */
export const createInpaintHandlers = (run = inpaint) => ({
  inpaint: async (payload, { progress }) => {
    const request = /** @type {{ imageBlob?: Blob, maskBlob?: Blob, modelId?: string, device?: string }} */ (payload);
    if (!request || !(request.imageBlob instanceof Blob) || !(request.maskBlob instanceof Blob))
      throw new Error("inpaint needs { imageBlob, maskBlob }");
    try {
      return {
        blob: await run(
          /** @type {{ imageBlob: Blob, maskBlob: Blob, modelId?: string, device?: string }} */ (request),
          (report) => progress(report),
        ),
      };
    } catch (error) {
      throw new Error(messageOf(error, "inpainting failed"));
    }
  },
});
