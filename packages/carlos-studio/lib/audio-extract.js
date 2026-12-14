/**
 * In-browser audio extraction from video blobs via the already-shipped
 * ffmpeg.wasm instance. Powers "Extract audio" on library videos, "Detach
 * audio" on timeline clips, and the 16kHz mono feed for transcription.
 *
 * m4a extraction tries a lossless stream-copy first (most videos already
 * carry AAC); if the source codec can't live in an mp4 container the exec
 * fails and we fall back to a 160k AAC re-encode.
 */

import { ensureFfmpeg } from "../render/aac-transcode.js";

const FORMATS = {
  m4a: { args: ["-c:a", "aac", "-b:a", "160k"], mime: "audio/mp4", ext: "m4a" },
  mp3: { args: ["-c:a", "libmp3lame", "-b:a", "160k"], mime: "audio/mpeg", ext: "mp3" },
  wav16k: { args: ["-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le"], mime: "audio/wav", ext: "wav" },
};

/**
 * @param {Blob} videoBlob
 * @param {{ format?: "m4a"|"mp3"|"wav16k", onProgress?: (p: number) => void }} [opts]
 * @returns {Promise<{ blob: Blob, ext: string }>}
 */
export const extractAudioBlob = async (videoBlob, { format = "m4a", onProgress } = {}) => {
  const def = FORMATS[format] || FORMATS.m4a;
  const ff = await ensureFfmpeg();
  const progressHandler = (/** @type {{ progress: number }} */ { progress }) => onProgress?.(Math.max(0, Math.min(1, progress)));
  if (onProgress) ff.on("progress", progressHandler);
  const input = "extract-in.bin";
  const output = `extract-out.${def.ext}`;
  const read = async () => {
    const data = await ff.readFile(output).catch(() => null);
    const buf = /** @type {Uint8Array<ArrayBuffer> | null} */ (data);
    return buf?.length ? { blob: new Blob([buf], { type: def.mime }), ext: def.ext } : null;
  };
  try {
    await ff.writeFile(input, new Uint8Array(await videoBlob.arrayBuffer()));
    if (format === "m4a") {
      const ret = await ff.exec(["-i", input, "-vn", "-c:a", "copy", output]);
      const copied = ret === 0 ? await read() : null;
      if (copied) return copied;
      try { await ff.deleteFile(output); } catch {}
    }
    await ff.exec(["-i", input, "-vn", ...def.args, output]);
    const result = await read();
    if (!result) throw new Error("ffmpeg produced no audio output. The video may have no audio track.");
    return result;
  } finally {
    try { await ff.deleteFile(input); } catch {}
    try { await ff.deleteFile(output); } catch {}
    if (onProgress) ff.off?.("progress", progressHandler);
  }
};
