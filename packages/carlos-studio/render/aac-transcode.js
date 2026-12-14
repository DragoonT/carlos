import { FFmpeg } from "../vendor/ffmpeg.js";
import { appUrl } from "@lightstart/app/base.ts";
import { getTranscode } from "../host/index.js";

const WORKER_URL = appUrl("/vendor/ffmpeg-worker.js");
const CORE_JS_URL = appUrl("/vendor/modules/@ffmpeg/core/dist/esm/ffmpeg-core.js");
const CORE_WASM_URL = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.wasm";

/**
 * @type {{
 *   on: <T>(event: string, cb: (payload: T) => void) => void,
 *   off?: (event: string, cb: (payload: unknown) => void) => void,
 *   load: (opts: { coreURL: string, wasmURL: string }) => Promise<void>,
 *   writeFile: (name: string, data: Uint8Array) => Promise<void>,
 *   exec: (args: string[]) => Promise<void>,
 *   readFile: (name: string) => Promise<Uint8Array>,
 *   deleteFile: (name: string) => Promise<void>,
 * } | null}
 */
let _instance = null;

/** @param {(msg: string) => void} [onLog] */
export const ensureFfmpeg = async (onLog) => {
  if (_instance) return _instance;
  const ff = new FFmpeg({ classWorkerURL: WORKER_URL });
  if (onLog) ff.on("log", (/** @type {{ message: string }} */ { message }) => onLog(message));
  await ff.load({
    coreURL: CORE_JS_URL,
    wasmURL: CORE_WASM_URL,
  });
  _instance = ff;
  return ff;
};

/**
 * Re-mux an MP4 swapping the audio track from Opus to AAC.
 * Video is stream-copied (no re-encode, fast and lossless).
 *
 * @param {Blob} mp4Blob
 * @param {(progress: number) => void} [onProgress] - 0..1
 * @returns {Promise<Blob>}
 */
export const transcodeAudioToAac = async (mp4Blob, onProgress) => {
  const hostTranscode = getTranscode();
  if (hostTranscode !== null) return await hostTranscode(mp4Blob, onProgress);
  const ff = await ensureFfmpeg((msg) => {
    if (/error|Error/.test(msg)) console.warn("[ffmpeg]", msg);
  });
  const progressHandler = (/** @type {{ progress: number }} */ { progress }) => onProgress?.(Math.max(0, Math.min(1, progress)));
  if (onProgress) ff.on("progress", progressHandler);

  await ff.writeFile("input.mp4", new Uint8Array(await mp4Blob.arrayBuffer()));
  await ff.exec([
    "-i", "input.mp4",
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "128k",
    "-movflags", "+faststart",
    "output.mp4",
  ]);
  const data = await ff.readFile("output.mp4");

  try { await ff.deleteFile("input.mp4"); } catch {}
  try { await ff.deleteFile("output.mp4"); } catch {}
  if (onProgress) ff.off?.("progress", progressHandler);

  const buf = /** @type {Uint8Array<ArrayBuffer>} */ (data);
  return new Blob([buf], { type: "video/mp4" });
};
