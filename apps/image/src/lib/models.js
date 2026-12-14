/**
 * The local models behind Image's two actions, with the facts the person is
 * owed before a download: the Hugging Face id, where it comes from, the
 * licence it is used under, and how big the file is.
 *
 * Both run on the phone. The background model is MODNet, the only one offered:
 * RMBG-1.4 gives better cutouts but its licence is non-commercial, so it is not
 * an option here. Erasing uses Carve's ONNX export of LaMa.
 */

/** @typedef {{ id: string, model: string, url: string, page: string, licence: string, bytes: number, size: string, downloadLine: string, cacheName: string, inputSize?: number }} LocalModel */

/**
 * MODNet, a portrait matting model, Apache-2.0.
 * Hugging Face: https://huggingface.co/Xenova/modnet · `onnx/model.onnx`, 25,888,640 bytes (about 25 MB).
 * @type {LocalModel}
 */
export const MODNET = {
  id: "Xenova/modnet",
  model: "MODNet",
  url: "https://huggingface.co/Xenova/modnet/resolve/main/onnx/model.onnx",
  page: "https://huggingface.co/Xenova/modnet",
  licence: "Apache-2.0",
  bytes: 25_888_640,
  size: "25 MB",
  downloadLine: "Downloads a 25 MB model from Hugging Face, once.",
  cacheName: "transformers-cache",
};

/**
 * LaMa's ONNX export for inpainting, Apache-2.0.
 * Hugging Face: https://huggingface.co/Carve/LaMa-ONNX · `lama_fp32.onnx`, 208,044,816 bytes (about 208 MB).
 * @type {LocalModel}
 */
export const LAMA = {
  id: "Carve/LaMa-ONNX",
  model: "LaMa",
  url: "https://huggingface.co/Carve/LaMa-ONNX/resolve/main/lama_fp32.onnx",
  page: "https://huggingface.co/Carve/LaMa-ONNX",
  licence: "Apache-2.0",
  bytes: 208_044_816,
  size: "208 MB",
  downloadLine: "Downloads a 208 MB model from Hugging Face, once.",
  cacheName: "image-inpaint-models",
  inputSize: 512,
};

/** The ONNX Runtime version carlOS ships, the one `@huggingface/transformers` 3.8.1 expects. */
export const ORT_VERSION = "1.22.0-dev.20250409-89f8206ba4";

/** On the phone, carlOS serves the WASM on the app's own origin, once, for every app. */
export const SHIPPED_WASM = `/.carlos/runtime/onnxruntime/${ORT_VERSION}/`;

/** In a tab outside carlOS there is no shell to serve it, so the CDNs are the fallback. */
export const TRANSFORMERS_WASM = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/";
export const ORT_WASM = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VERSION}/dist/`;

/** A file the shipped folder holds; asking for it once tells whether this is carlOS. */
export const WASM_PROBE = "ort-wasm-simd-threaded.wasm";

/**
 * The WASM base this page should load from: carlOS's shipped folder when it answers, else null (a
 * tab outside carlOS, where the caller falls back to the CDN). It asks once, with a HEAD.
 * @param {(input: string, init?: { method?: string }) => Promise<{ ok: boolean }>} [fetchImpl]
 * @param {string} [probe]
 * @returns {Promise<string | null>}
 */
export const chooseWasmPaths = async (fetchImpl = fetch, probe = WASM_PROBE) => {
  try {
    const response = await fetchImpl(SHIPPED_WASM + probe, { method: "HEAD" });
    if (response.ok) return SHIPPED_WASM;
  } catch {
    // No shell on this origin (a plain tab): the CDN it is.
  }
  return null;
};

/** @type {Promise<string | null> | null} */
let wasmPathsPromise = null;

/** The choice above, made once for the whole page and shared by both runtimes. */
export const wasmPaths = () => {
  if (!wasmPathsPromise) wasmPathsPromise = chooseWasmPaths();
  return wasmPathsPromise;
};

/** @param {unknown} error @param {string} fallback @returns {string} */
export const messageOf = (error, fallback) =>
  error instanceof Error && error.message ? error.message : error ? String(error) : fallback;

/** Whether this runtime can run a model on the GPU. */
export const hasWebGPU = () => typeof navigator !== "undefined" && "gpu" in navigator;

/** The engine's name for the progress line: WebGPU when it is there, else WASM. */
export const engineName = () => (hasWebGPU() ? "WebGPU" : "WASM");
