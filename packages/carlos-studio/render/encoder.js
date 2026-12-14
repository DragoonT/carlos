/** @import { Timeline } from "../types.ts" */
import {
  Output, Mp4OutputFormat, BufferTarget,
  EncodedVideoPacketSource, EncodedAudioPacketSource, EncodedPacket,
} from "../vendor/mediabunny.js";
import { AUDIO_TARGET_SAMPLE_RATE, AUDIO_TARGET_CHANNELS } from "./audio.js";

const H264_CODEC = "avc1.4D4028";

/** @type {Array<{ wcCodec: string, muxCodec: import("../vendor/mediabunny.js").AudioCodec }>} */
const AUDIO_CONFIGS = [
  { wcCodec: "mp4a.40.2", muxCodec: "aac" },
  { wcCodec: "opus",      muxCodec: "opus" },
];

/**
 * Resolve the first AAC/Opus codec the runtime supports for our target sample
 * rate + channel layout. Returns null if no audio codec is available.
 *
 * @returns {Promise<{ wcCodec: string, muxCodec: import("../vendor/mediabunny.js").AudioCodec } | null>}
 */
const pickAudioCodec = async () => {
  for (const cfg of AUDIO_CONFIGS) {
    const sup = await AudioEncoder.isConfigSupported({
      codec: cfg.wcCodec,
      sampleRate: AUDIO_TARGET_SAMPLE_RATE,
      numberOfChannels: AUDIO_TARGET_CHANNELS,
      bitrate: 128_000,
    });
    if (sup.supported) return cfg;
  }
  return null;
};

/**
 * @param {Timeline["meta"]} meta
 * @param {{ audio: boolean }} [opts]
 * @returns {Promise<{
 *   videoSource: import("../vendor/mediabunny.js").EncodedVideoPacketSource,
 *   audioSource: import("../vendor/mediabunny.js").EncodedAudioPacketSource | null,
 *   audioWcCodec: string | null,
 *   finalize: () => Promise<Blob>,
 * }>}
 */
export const createMp4Output = async (meta, opts = { audio: false }) => {
  const output = new Output({
    target: new BufferTarget(),
    format: new Mp4OutputFormat({ fastStart: "in-memory" }),
  });
  const videoSource = new EncodedVideoPacketSource("avc");
  output.addVideoTrack(videoSource, { frameRate: meta.fps });

  let audioSource = null;
  let audioWcCodec = null;
  if (opts.audio) {
    const cfg = await pickAudioCodec();
    if (cfg) {
      audioSource = new EncodedAudioPacketSource(cfg.muxCodec);
      audioWcCodec = cfg.wcCodec;
      output.addAudioTrack(audioSource, {
        decoderConfig: {
          codec: cfg.wcCodec,
          numberOfChannels: AUDIO_TARGET_CHANNELS,
          sampleRate: AUDIO_TARGET_SAMPLE_RATE,
        },
      });
      console.log(`[studio/render] audio codec: ${cfg.muxCodec} (${cfg.wcCodec})${cfg.muxCodec === "opus" ? ". Note: Opus-in-MP4 is rejected by WhatsApp + iOS Photos. Use 'Strip audio' for those targets." : ""}`);
    } else
      console.warn("[studio/render] No supported audio codec; rendering video-only.");
  }

  await output.start();
  return {
    videoSource,
    audioSource,
    audioWcCodec,
    finalize: async () => {
      await output.finalize();
      const buffer = /** @type {ArrayBuffer} */ (/** @type {any} */ (output.target).buffer);
      return new Blob([buffer], { type: "video/mp4" });
    },
  };
};

/**
 * @param {Timeline["meta"]} meta
 * @param {import("../vendor/mediabunny.js").EncodedVideoPacketSource} videoSource
 * @returns {VideoEncoder}
 */
export const createVideoEncoder = (meta, videoSource) => {
  const encoder = new VideoEncoder({
    output: (chunk, metadata) => {
      const packet = EncodedPacket.fromEncodedChunk(chunk);
      /** @type {any} */ (videoSource).add(packet, metadata);
    },
    error: (e) => console.error("[studio/render] VideoEncoder error:", e),
  });
  encoder.configure({
    codec: H264_CODEC,
    width: meta.width,
    height: meta.height,
    framerate: meta.fps,
    bitrate: Math.round(meta.width * meta.height * meta.fps * 0.12),
    bitrateMode: "variable",
    latencyMode: "quality",
  });
  return encoder;
};

/**
 * @param {import("../vendor/mediabunny.js").EncodedAudioPacketSource} audioSource
 * @param {string} wcCodec: WebCodecs codec string (e.g. "mp4a.40.2" or "opus")
 * @returns {AudioEncoder}
 */
export const createAudioEncoder = (audioSource, wcCodec) => {
  const encoder = new AudioEncoder({
    output: (chunk, metadata) => {
      const packet = EncodedPacket.fromEncodedChunk(chunk);
      /** @type {any} */ (audioSource).add(packet, metadata);
    },
    error: (e) => console.error("[studio/render] AudioEncoder error:", e),
  });
  encoder.configure({
    codec: wcCodec,
    sampleRate: AUDIO_TARGET_SAMPLE_RATE,
    numberOfChannels: AUDIO_TARGET_CHANNELS,
    bitrate: 128_000,
  });
  return encoder;
};
