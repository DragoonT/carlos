/**
 * studio/0.1 timeline -> OpenTimelineIO JSON.
 *
 * Editorial layers (video, image, gif, audio) become real OTIO Clips packed
 * onto Tracks (z-order preserving: an overlapping layer always lands on a
 * higher track than the layers it covers). Everything else (text, shapes,
 * lottie, captions, groups, nested scenes, hidden layers) rides verbatim in
 * metadata.studio for lossless round-trip, surfaced as Markers for
 * visibility in NLEs.
 */
/** @import { Timeline, Layer, StudioProject, OtioTrackChild, OtioTransition, OtioClip } from "../../types.ts" */
import { FORMAT } from "../../format/validate-core.js";
import {
  OTIO_METADATA_KEY,
  msToFrames,
  rationalTime,
  timeRange,
  externalReference,
  missingReference,
  otioClip,
  otioGap,
  otioTransition,
  otioTrack,
  otioStack,
  otioTimeline,
  otioMarker,
  linearTimeWarp,
} from "./schema.js";

const EDITORIAL_TYPES = new Set(["video", "image", "gif", "audio"]);

/** @param {Layer} layer */
const layerSpanMs = (layer) => {
  const start = Number(layer.start) || 0;
  const span = layer.type === "audio"
    ? Math.max(0, (layer.out ?? 0) - (layer.in ?? 0))
    : Number(layer.duration) || 0;
  return [start, start + span];
};

/** @param {Layer} layer */
const displayName = (layer) => {
  if (layer.name) return layer.name;
  if (layer.type === "text" && layer.text) return `"${String(layer.text).split("\n")[0].slice(0, 28)}"`;
  if (layer.src) return String(layer.src).split("/").pop();
  return layer.type;
};

/** @param {Layer} layer @param {"in" | "out"} dir */
const transitionSpec = (layer, dir) => {
  const nested = /** @type {{ type?: string, duration?: number } | undefined} */ (layer?.[dir === "in" ? "transitionIn" : "transitionOut"]);
  const flatType = /** @type {string | undefined} */ (layer?.[dir === "in" ? "transitionInType" : "transitionOutType"]);
  const type = nested?.type ?? flatType;
  if (!type || type === "cut") return null;
  const flatDuration = /** @type {number | undefined} */ (layer?.[dir === "in" ? "transitionInDuration" : "transitionOutDuration"]);
  const duration = Number(nested?.duration ?? flatDuration ?? 700);
  return { type, duration };
};

/**
 * Pack layers (given in z-order) onto tracks so that every layer sits on a
 * higher track than any earlier layer it overlaps in time. Non-overlapping
 * layers share tracks.
 * @param {Layer[]} layers
 * @returns {Layer[][]} tracks, index 0 = bottom
 */
export const packLayerTracks = (layers) => {
  const tracks = /** @type {Layer[][]} */ ([]);
  const placed = /** @type {Array<{ start: number, end: number, track: number }>} */ ([]);
  for (const layer of layers) {
    const [start, end] = layerSpanMs(layer);
    let idx = 0;
    for (const p of placed)
      if (start < p.end && p.start < end) idx = Math.max(idx, p.track + 1);
    (tracks[idx] ||= []).push(layer);
    placed.push({ start, end, track: idx });
  }
  return tracks;
};

/** @param {Layer} layer @param {number} fps @param {(src: string) => string} mediaUrl */
const clipForLayer = (layer, fps, mediaUrl) => {
  /** @param {number} frames */
  const rt = (frames) => rationalTime(frames, fps);
  const isAudio = layer.type === "audio";
  const layerIn = /** @type {number | undefined} */ (layer.in);
  const layerOut = /** @type {number | undefined} */ (layer.out);
  const srcStartMs = layerIn ?? 0;
  const durMs = isAudio ? Math.max(0, (layerOut ?? 0) - (layerIn ?? 0)) : (layer.duration || 0);
  const durF = Math.max(1, msToFrames(durMs, fps));
  const effects = /** @type {OtioClip["effects"]} */ ([]);
  if (layer.type === "video" && typeof layer.speed === "number" && Number.isFinite(layer.speed) && layer.speed !== 1)
    effects.push(linearTimeWarp(layer.speed));
  const layerSrc = /** @type {string | undefined} */ (layer.src);
  const hasMedia = typeof layerSrc === "string" && layerSrc.length > 0;
  return otioClip({
    name: displayName(layer),
    sourceRange: timeRange(rt(layer.type === "image" || layer.type === "gif" ? 0 : msToFrames(srcStartMs, fps)), rt(durF)),
    mediaReference: hasMedia ? externalReference(mediaUrl(/** @type {string} */ (layerSrc))) : missingReference(),
    metadata: { [OTIO_METADATA_KEY]: layer },
    effects,
    enabled: !layer.hidden,
  });
};

/** @param {Layer[]} trackLayers @param {number} fps @param {(src: string) => string} mediaUrl */
const buildTrackChildren = (trackLayers, fps, mediaUrl) => {
  /** @param {number} frames */
  const rt = (frames) => rationalTime(frames, fps);
  const items = trackLayers
    .map((layer) => {
      const [startMs] = layerSpanMs(layer);
      return { layer, startF: msToFrames(startMs, fps) };
    })
    .sort((a, b) => a.startF - b.startF);
  const children = /** @type {OtioTrackChild[]} */ ([]);
  let playhead = 0;
  let lastOutTransition = /** @type {OtioTransition | null} */ (null);
  for (const item of items) {
    const startF = Math.max(item.startF, playhead);
    if (startF > playhead) {
      children.push(otioGap(timeRange(rt(0), rt(startF - playhead))));
      lastOutTransition = null;
    }
    const inSpec = transitionSpec(item.layer, "in");
    if (inSpec) {
      const dF = Math.max(1, msToFrames(inSpec.duration, fps));
      if (lastOutTransition) lastOutTransition.out_offset = rt(dF);
      else children.push(otioTransition({ name: inSpec.type, inOffset: rt(0), outOffset: rt(dF) }));
    }
    const clip = clipForLayer(item.layer, fps, mediaUrl);
    children.push(clip);
    const clipDurF = /** @type {number} */ (clip.source_range?.duration.value);
    playhead = startF + clipDurF;
    const outSpec = transitionSpec(item.layer, "out");
    lastOutTransition = null;
    if (outSpec) {
      const dF = Math.max(1, msToFrames(outSpec.duration, fps));
      const tr = otioTransition({ name: outSpec.type, inOffset: rt(dF), outOffset: rt(0) });
      children.push(tr);
      lastOutTransition = tr;
    }
  }
  return children;
};

/**
 * @param {{ project?: StudioProject | null, timeline: Timeline, mediaUrl?: (src: string) => string }} args
 * @returns {object} OTIO Timeline.1 JSON object
 */
export const timelineToOtio = ({ project, timeline, mediaUrl = (src) => src }) => {
  const meta = timeline.meta || {};
  const fps = meta.fps || 30;
  /** @param {number} frames */
  const rt = (frames) => rationalTime(frames, fps);
  const layers = timeline.layers || [];

  const editorial = /** @type {Layer[]} */ ([]);
  const passthrough = /** @type {Layer[]} */ ([]);
  for (const layer of layers)
    (EDITORIAL_TYPES.has(layer.type) && !layer.hidden ? editorial : passthrough).push(layer);

  const visual = editorial.filter((l) => l.type !== "audio");
  const audio = editorial.filter((l) => l.type === "audio");

  const videoTracks = packLayerTracks(visual).map((trackLayers, i) =>
    otioTrack({ name: `V${i + 1}`, kind: "Video", children: buildTrackChildren(trackLayers, fps, mediaUrl) }));
  const audioTracks = packLayerTracks(audio).map((trackLayers, i) =>
    otioTrack({ name: `A${i + 1}`, kind: "Audio", children: buildTrackChildren(trackLayers, fps, mediaUrl) }));

  const markers = passthrough
    .filter((l) => l.type !== "group" && !l.hidden && (Number(l.duration) || 0) > 0)
    .map((l) => {
      const [startMs, endMs] = layerSpanMs(l);
      return otioMarker({
        name: `${l.type}: ${displayName(l)}`,
        markedRange: timeRange(rt(msToFrames(startMs, fps)), rt(Math.max(1, msToFrames(endMs - startMs, fps)))),
        comment: "studio overlay layer (not editorial media)",
      });
    });

  const stack = otioStack({ children: [...videoTracks, ...audioTracks], markers });

  return otioTimeline({
    name: project?.name || project?.slug || "studio timeline",
    tracks: stack,
    metadata: {
      [OTIO_METADATA_KEY]: {
        format: timeline.format || FORMAT,
        meta,
        project: project ? { slug: project.slug, name: project.name, kind: project.kind } : null,
        layerOrder: layers.map((l) => l.id),
        passthroughLayers: passthrough,
        filters: timeline.filters || undefined,
        effects: timeline.effects || undefined,
        template: timeline.template || undefined,
      },
    },
  });
};
