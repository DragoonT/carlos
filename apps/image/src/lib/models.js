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

/** Where the runtimes load their WASM from when a job starts (not at build time). */
export const TRANSFORMERS_WASM = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/";
export const ORT_WASM = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/";

/** @param {unknown} error @param {string} fallback @returns {string} */
export const messageOf = (error, fallback) =>
  error instanceof Error && error.message ? error.message : error ? String(error) : fallback;

/** Whether this runtime can run a model on the GPU. */
export const hasWebGPU = () => typeof navigator !== "undefined" && "gpu" in navigator;

/** The engine's name for the progress line: WebGPU when it is there, else WASM. */
export const engineName = () => (hasWebGPU() ? "WebGPU" : "WASM");
