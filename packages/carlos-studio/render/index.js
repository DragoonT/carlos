/** @import { Timeline, RenderProgress, RenderResult } from "../types.ts" */
/** @import { StudioFs } from "../types.ts" */
import { renderFrame, listAssetSources, listGifSources, listLottieSources, listVideoClips, preloadSolidIcons } from "../clips/index.js";
import { decodeGifAsset } from "../lib/gif.js";
import { decodeLottieAsset, destroyLottie } from "./lottie.js";
import { projectAssetUri } from "../timeline/ops.js";
import { createMp4Output, createVideoEncoder, createAudioEncoder } from "./encoder.js";
import { mixdownAudio, encodeAudioBuffer } from "./audio.js";
import { createVideoSource, disposeVideoSource, awaitFrameAt, videoSourceMs } from "./video-sources.js";
import { createDecodedVideoSource } from "./decoded-video.js";
import { preloadProjectFonts } from "../fonts/loader.js";
import { resolveTokensInScene } from "../lib/brand-tokens.js";
import { currentBrandKit } from "./seams.js";
import { evenDim } from "../lib/formats.js";
import { fetchLibraryBlob } from "./library-media.js";

const KEYFRAME_INTERVAL = 60;

/**
 * @param {string} slug
 * @param {string} src
 */
const resolveAssetUri = (slug, src) =>
  src.startsWith("file:///") ? src : projectAssetUri(slug, src.replace(/^assets\//, ""));

/**
 * @param {StudioFs} fs
 * @param {string} slug
 * @param {string} src
 */
const decodeImageAsset = async (fs, slug, src) => {
  const blob = (await fetchLibraryBlob(src)) ?? ((/^https?:\/\//.test(src) || src.startsWith("/"))
    ? await fetch(src).then((r) => (r.ok ? r.blob() : null)).catch(() => null)
    : await fs.readFileAsBlob?.(resolveAssetUri(slug, src)));
  if (!blob) throw new Error(`Asset not found: ${src}`);
  return await createImageBitmap(blob);
};

/**
 * @param {{ slug: string, timeline: Timeline, fs: any, onProgress?: (p: RenderProgress) => void, signal?: AbortSignal, scale?: number, fps?: number | null, speed?: string, noAudio?: boolean }} args
 * @returns {Promise<RenderResult>}
 */
export const renderTimeline = async ({ slug, timeline, fs, onProgress, signal, scale = 1, fps = null, speed = "normal", noAudio = false }) => {
  onProgress?.({ stage: "init" });
  const checkAbort = () => { if (signal?.aborted) throw new DOMException("Render cancelled", "AbortError"); };

  if (fps)
    timeline = { ...timeline, meta: { ...timeline.meta, fps } };
  timeline = resolveTokensInScene(timeline, await currentBrandKit());
  await preloadProjectFonts(timeline);
  await preloadSolidIcons(timeline);
  const { meta } = timeline;
  const imageSources = listAssetSources(timeline);
  const gifSources = listGifSources(timeline);
  const videoClips = listVideoClips(timeline);
  const totalAssetSteps = imageSources.length + gifSources.length + videoClips.length;
  const assets = new Map();

  let assetStep = 0;
  for (const src of imageSources) {
    checkAbort();
    onProgress?.({ stage: "decode", index: assetStep++, total: totalAssetSteps });
    const bitmap = await decodeImageAsset(fs, slug, src);
    assets.set(src, bitmap);
  }
  const gifMaxDim = Math.round(Math.max(timeline.meta.width, timeline.meta.height) * scale);
  for (const src of gifSources) {
    checkAbort();
    onProgress?.({ stage: "decode", index: assetStep++, total: totalAssetSteps });
    const entry = await decodeGifAsset(fs, slug, src, { maxDim: gifMaxDim });
    if (entry) assets.set(src, entry);
  }
  for (const vc of videoClips) {
    checkAbort();
    onProgress?.({ stage: "decode", index: assetStep++, total: totalAssetSteps });
    if (assets.has(vc.src)) continue;
    const blob = (await fetchLibraryBlob(vc.src)) ?? (await fs.readFileAsBlob?.(resolveAssetUri(slug, vc.src)));
    if (!blob) continue;
    const entry = (await createDecodedVideoSource(blob)) || (await createVideoSource(blob));
    assets.set(vc.src, entry);
  }
  for (const src of listLottieSources(timeline)) {
    checkAbort();
    try {
      const blob = /^https?:\/\//.test(src)
        ? await fetch(src).then((r) => (r.ok ? r.blob() : null)).catch(() => null)
        : await fs.readFileAsBlob?.(resolveAssetUri(slug, src));
      if (!blob) continue;
      const entry = await decodeLottieAsset(JSON.parse(await blob.text()));
      if (entry) assets.set(src, entry);
    } catch { }
  }

  const hasAudioLayers = !noAudio && (timeline.layers || []).some((l) =>
    (l.type === "audio" || l.type === "video") && !l.muted && !l.hidden
    && !/** @type {any} */ (l).audioDetached && !/** @type {any} */ (l).muteAudio && !/** @type {any} */ (l).audioMuted);
  const audioBuffer = hasAudioLayers ? await mixdownAudio({ slug, timeline, fs }) : null;
  const hasAudio = !!audioBuffer;

  const outW = evenDim(meta.width * scale);
  const outH = evenDim(meta.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  canvas.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:-1;";
  document.body.appendChild(canvas);
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d"));
  ctx.setTransform(outW / meta.width, 0, 0, outH / meta.height, 0, 0);

  const outMeta = { ...meta, width: outW, height: outH };
  const { videoSource, audioSource, audioWcCodec, finalize } = await createMp4Output(outMeta, { audio: hasAudio });
  const videoEncoder = createVideoEncoder(outMeta, videoSource);
  const audioEncoder = audioSource && audioWcCodec ? createAudioEncoder(audioSource, audioWcCodec) : null;

  const frameCount = Math.ceil((meta.duration / 1000) * meta.fps);
  const frameDurationUs = Math.round(1_000_000 / meta.fps);

  const decodedClips = videoClips.filter((vc) => assets.get(vc.src)?.type === "video-decoded");
  const fallbackClips = videoClips.filter((vc) => assets.get(vc.src)?.videoEl);

  const SPEED_TO_SLOWDOWN = /** @type {Record<string, number>} */ ({ fast: 1, normal: 2, quality: 4, max: 8 });
  const RENDER_SLOWDOWN = SPEED_TO_SLOWDOWN[speed] ?? 2;
  const RENDER_PLAYBACK_RATE = 1 / RENDER_SLOWDOWN;

  const firstClipBySrc = new Map();
  for (const vc of fallbackClips) {
    const prev = firstClipBySrc.get(vc.src);
    if (!prev || vc.start < prev.start) firstClipBySrc.set(vc.src, vc);
  }
  for (const vc of firstClipBySrc.values()) {
    const entry = assets.get(vc.src);
    checkAbort();
    try { entry.videoEl.playbackRate = RENDER_PLAYBACK_RATE; } catch {}
    await awaitFrameAt(entry, vc.in || 0);
  }

  const playState = new Map();

  const boomerangClips = fallbackClips.filter((vc) => vc.loopMode === "boomerang");

  /** @param {number} t */
  const seekBoomerangs = async (t) => {
    for (const vc of boomerangClips) {
      const entry = assets.get(vc.src);
      if (t < vc.start || t >= vc.start + vc.duration) continue;
      await awaitFrameAt(entry, videoSourceMs(vc, t - vc.start));
    }
  };

  /** @param {number} t */
  const syncRenderVideos = (t) => {
    for (const vc of fallbackClips) {
      if (vc.loopMode === "boomerang") continue;
      const entry = assets.get(vc.src);
      const videoEl = entry.videoEl;
      const inWindow = t >= vc.start && t < vc.start + vc.duration;
      const prev = playState.get(vc) || { playing: false };

      if (!inWindow) {
        if (prev.playing) {
          try { videoEl.pause(); } catch {}
          playState.set(vc, { playing: false });
        }
        continue;
      }

      if (!prev.playing) {
        const targetSec = (vc.in || 0) / 1000;
        if (Math.abs(videoEl.currentTime - targetSec) > 0.01)
          try { videoEl.currentTime = targetSec; } catch {}
        try { videoEl.playbackRate = RENDER_PLAYBACK_RATE; } catch {}
        videoEl.play().catch((/** @type {{ message?: unknown }} */ e) => console.warn("[studio/render] play failed:", e?.message || e));
        playState.set(vc, { playing: true });
      }
    }
  };

  const pauseFallbackVideos = () => {
    for (const vc of fallbackClips) {
      const entry = assets.get(vc.src);
      if (entry?.videoEl) try { entry.videoEl.pause(); } catch {}
    }
  };

  /** @param {number} t */
  const setDecodedFrames = async (t) => {
    for (const vc of decodedClips) {
      const entry = assets.get(vc.src);
      if (t < vc.start || t >= vc.start + vc.duration) {
        entry.frames.delete(vc.id);
        continue;
      }
      const frame = await entry.frameAt(vc.id, videoSourceMs(vc, t - vc.start));
      if (frame) entry.frames.set(vc.id, frame);
      else entry.frames.delete(vc.id);
    }
  };

  /** @param {number} ms */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const useRealtimePacing = fallbackClips.length > 0;
  const tickIntervalMs = (1000 / meta.fps) * RENDER_SLOWDOWN;

  const videoTask = (async () => {
    const startTime = performance.now();
    try {
      for (let frameIndex = 0; frameIndex < frameCount; frameIndex++) {
        checkAbort();
        const t = (frameIndex * 1000) / meta.fps;
        if (decodedClips.length) await setDecodedFrames(t);
        if (boomerangClips.length) await seekBoomerangs(t);
        if (fallbackClips.length) syncRenderVideos(t);
        renderFrame(ctx, timeline, t, assets);

        const frame = new VideoFrame(/** @type {any} */ (canvas), {
          timestamp: frameIndex * frameDurationUs,
          duration: frameDurationUs,
        });
        videoEncoder.encode(frame, { keyFrame: frameIndex % KEYFRAME_INTERVAL === 0 });
        frame.close();

        if ((frameIndex + 1) % 12 === 0)
          onProgress?.({ stage: "frame", index: frameIndex + 1, total: frameCount });

        while (videoEncoder.encodeQueueSize > 4) await sleep(4);
        if (useRealtimePacing) {
          const delay = startTime + (frameIndex + 1) * tickIntervalMs - performance.now();
          if (delay > 0) await sleep(delay);
        }
      }
      pauseFallbackVideos();
      await videoEncoder.flush();
      videoEncoder.close();
    } catch (e) {
      pauseFallbackVideos();
      throw e;
    }
  })();

  const audioTask = audioEncoder && audioBuffer
    ? (async () => {
        await encodeAudioBuffer(audioBuffer, audioEncoder);
        await audioEncoder.flush();
        audioEncoder.close();
      })()
    : Promise.resolve();

  await Promise.all([videoTask, audioTask]);

  onProgress?.({ stage: "mux" });
  let blob = await finalize();

  if (audioWcCodec === "opus" && hasAudioLayers) {
    onProgress?.({ stage: "transcode", index: 0, total: 100 });
    try {
      const { transcodeAudioToAac } = await import("./aac-transcode.js");
      blob = await transcodeAudioToAac(blob, (p) => {
        onProgress?.({ stage: "transcode", index: Math.round(p * 100), total: 100 });
      });
    } catch (e) {
      console.warn("[studio/render] AAC transcode failed; keeping Opus output:", e);
    }
  }

  for (const v of assets.values())
    if (v?.type === "video") disposeVideoSource(v);
    else if (v?.type === "video-decoded") v.dispose();
    else if (v?.type === "gif") for (const f of v.frames) try { f.bitmap.close?.(); } catch {}
    else if (v?.type === "lottie") destroyLottie(v);
    else try { v.close?.(); } catch {}

  try { canvas.remove(); } catch {}

  onProgress?.({ stage: "done" });
  return {
    blob,
    mimeType: "video/mp4",
    duration: meta.duration,
    frameCount,
    width: outW,
    height: outH,
    fps: meta.fps,
  };
};
