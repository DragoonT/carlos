/**
 * Library asset trimming. Two paths:
 *  - fast: ffmpeg stream copy (instant, bit-identical; video cut snaps to the
 *    nearest keyframe, audio is effectively precise)
 *  - precise: sample-accurate re-encode of video through the WebCodecs render
 *    pipeline (single-clip mini-timeline)
 */

import { FORMAT } from "../format/validate-core.js";
import { ensureFfmpeg } from "../render/aac-transcode.js";

/** @param {number} ms */
const sec = (ms) => (ms / 1000).toFixed(3);

const AUDIO_REENCODE = /** @type {Record<string, string[]>} */ ({
  m4a: ["-c:a", "aac", "-b:a", "160k"],
  mp3: ["-c:a", "libmp3lame", "-b:a", "160k"],
  wav: ["-c:a", "pcm_s16le"],
});

/**
 * @param {Blob} blob
 * @param {{ inMs: number, outMs: number, ext: string, mime: string, kind: string, onProgress?: (p: number) => void }} opts
 * @returns {Promise<{ blob: Blob, ext: string }>}
 */
export const trimMediaBlobFast = async (blob, { inMs, outMs, ext, mime, kind, onProgress }) => {
  const ff = await ensureFfmpeg();
  const progressHandler = (/** @type {{ progress: number }} */ { progress }) => onProgress?.(Math.max(0, Math.min(1, progress)));
  if (onProgress) ff.on("progress", progressHandler);
  const input = `trim-in.${ext}`;
  const output = `trim-out.${ext}`;
  const read = async () => {
    const data = await ff.readFile(output).catch(() => null);
    const buf = /** @type {Uint8Array<ArrayBuffer> | null} */ (data);
    return buf?.length ? { blob: new Blob([buf], { type: mime }), ext } : null;
  };
  try {
    await ff.writeFile(input, new Uint8Array(await blob.arrayBuffer()));
    const ret = await ff.exec(["-ss", sec(inMs), "-to", sec(outMs), "-i", input, "-c", "copy", output]);
    const copied = ret === 0 ? await read() : null;
    if (copied) return copied;
    try { await ff.deleteFile(output); } catch {}
    if (kind === "video") throw new Error("Fast trim failed for this file. Use Precise mode instead.");
    const args = AUDIO_REENCODE[ext] || AUDIO_REENCODE.m4a;
    await ff.exec(["-ss", sec(inMs), "-to", sec(outMs), "-i", input, ...args, output]);
    const result = await read();
    if (!result) throw new Error("ffmpeg produced no output for this trim window.");
    return result;
  } finally {
    try { await ff.deleteFile(input); } catch {}
    try { await ff.deleteFile(output); } catch {}
    if (onProgress) ff.off?.("progress", progressHandler);
  }
};

/**
 * @param {{ fs: any, asset: { uri: string, width: number, height: number, [k: string]: any }, inMs: number, outMs: number, onProgress?: (p: { stage: string, pct?: number }) => void, signal?: AbortSignal }} args
 * @returns {Promise<{ blob: Blob, ext: string, width: number, height: number, duration: number }>}
 */
export const trimVideoPrecise = async ({ fs, asset, inMs, outMs, onProgress, signal }) => {
  const { renderTimeline } = await import("../render/index.js");
  const duration = outMs - inMs;
  const { width, height } = asset;
  const timeline = /** @type {import("../types.ts").Timeline} */ ({
    format: FORMAT,
    meta: {
      width,
      height,
      fps: 30,
      duration,
      background: "#000000",
    },
    layers: [{
      id: "trim",
      type: "video",
      src: asset.uri,
      start: 0,
      duration,
      in: inMs,
      out: outMs,
    }],
  });
  const result = await renderTimeline({
    slug: "_library-trim",
    timeline,
    fs,
    signal,
    onProgress: (p) => {
      if (p?.stage === "frame" && p.total)
        onProgress?.({ stage: "render", pct: (p.index || 0) / p.total });
      else if (p?.stage) onProgress?.({ stage: p.stage });
    },
  });
  return { blob: result.blob, ext: "mp4", width: result.width, height: result.height, duration: result.duration };
};
