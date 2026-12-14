/**
 * OpenTimelineIO JSON -> studio/0.1 timeline.
 *
 * Two paths:
 * - Round-trip (exported by us): metadata.studio restores every layer
 *   verbatim, then timing/src edits made in an external NLE are folded back
 *   into the matched editorial layers.
 * - Foreign (any other OTIO): tracks are walked bottom-up into editorial
 *   layers; media is resolved through the caller-provided resolveMedia.
 */
import { FORMAT } from "../../format/validate-core.js";
import { MEDIA_ROOT } from "../paths.js";
import { OTIO_METADATA_KEY, rtToMs, schemaName } from "./schema.js";

/** @import { Layer, Timeline, OtioTimelineDoc, OtioStack, OtioClip, OtioWalkEntry, OtioStoredMeta, StudioKind, OtioExternalReference, OtioMissingReference, OtioGap, OtioTransition } from "../../types.ts" */

const IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "webp", "avif", "bmp"]);
const AUDIO_EXTS = new Set(["mp3", "wav", "m4a", "aac", "ogg", "opus", "flac"]);

/** @param {string | null | undefined} url */
const urlExt = (url) => {
  const clean = String(url || "").split(/[?#]/)[0];
  const dot = clean.lastIndexOf(".");
  return dot >= 0 ? clean.slice(dot + 1).toLowerCase() : "";
};

/**
 * @param {OtioClip} clip
 * @returns {OtioExternalReference | OtioMissingReference | null}
 */
const activeMediaRef = (clip) => {
  const refs = clip.media_references;
  if (refs && typeof refs === "object")
    return refs[clip.active_media_reference_key || "DEFAULT_MEDIA"] || Object.values(refs)[0] || null;
  return clip.media_reference || null;
};

/** @param {OtioClip} clip */
const targetUrlOf = (clip) => {
  const ref = activeMediaRef(clip);
  return schemaName(ref) === "ExternalReference" ? /** @type {OtioExternalReference} */ (ref).target_url || null : null;
};

/** @param {OtioClip} clip */
const timeScalarOf = (clip) => {
  for (const fx of clip.effects || [])
    if (schemaName(fx) === "LinearTimeWarp" && Number.isFinite(fx.time_scalar)) return fx.time_scalar;
  return 1;
};

/**
 * @param {OtioStack | null | undefined} stack
 * @returns {OtioWalkEntry[]}
 */
const walkTracks = (stack) => {
  const parsed = /** @type {OtioWalkEntry[]} */ ([]);
  const tracks = (stack?.children || []).filter((c) => schemaName(c) === "Track");
  tracks.forEach((track, trackIdx) => {
    let playheadMs = 0;
    let pendingTransitionMs = 0;
    let lastClip = /** @type {OtioWalkEntry | null} */ (null);
    for (const child of track.children || []) {
      const kind = schemaName(child);
      if (kind === "Gap") {
        playheadMs += rtToMs(/** @type {OtioGap} */ (child).source_range?.duration);
        lastClip = null;
        continue;
      }
      if (kind === "Transition") {
        const tr = /** @type {OtioTransition} */ (child);
        const total = rtToMs(tr.in_offset) + rtToMs(tr.out_offset);
        if (total > 0) {
          if (lastClip && rtToMs(tr.in_offset) > 0) lastClip.transitionOutMs = total;
          pendingTransitionMs = rtToMs(tr.out_offset) > 0 ? total : 0;
        }
        continue;
      }
      if (kind !== "Clip" && kind !== "Stack") continue;
      const clip = /** @type {OtioClip} */ (child);
      const durMs = rtToMs(clip.source_range?.duration);
      const entry = {
        name: clip.name || "",
        trackKind: track.kind || "Video",
        trackIdx,
        startMs: playheadMs,
        durMs,
        srcStartMs: rtToMs(clip.source_range?.start_time),
        targetUrl: kind === "Clip" ? targetUrlOf(clip) : null,
        timeScalar: kind === "Clip" ? timeScalarOf(clip) : 1,
        enabled: clip.enabled !== false,
        storedLayer: /** @type {OtioWalkEntry["storedLayer"]} */ (clip.metadata?.[OTIO_METADATA_KEY]) || null,
        transitionInMs: pendingTransitionMs || 0,
        transitionOutMs: 0,
      };
      pendingTransitionMs = 0;
      lastClip = entry;
      parsed.push(entry);
      playheadMs += durMs;
    }
  });
  return parsed;
};

/** @param {OtioWalkEntry} entry @param {string | null} [src] */
const layerTypeFor = (entry, src) => {
  if (entry.trackKind === "Audio") return "audio";
  const ext = urlExt(src || entry.targetUrl);
  if (ext === "gif") return "gif";
  if (IMAGE_EXTS.has(ext)) return "image";
  if (AUDIO_EXTS.has(ext)) return "audio";
  return "video";
};

/** @param {Partial<Layer> & Record<string, unknown>} layer @param {OtioWalkEntry} entry */
const applyClipTiming = (layer, entry) => {
  const next = /** @type {Partial<Layer> & Record<string, unknown>} */ ({ ...layer, start: Math.round(entry.startMs) });
  if (!entry.enabled) next.hidden = true;
  if (layer.type === "audio") {
    next.in = Math.round(entry.srcStartMs);
    next.out = Math.round(entry.srcStartMs + entry.durMs);
    delete next.duration;
    return next;
  }
  next.duration = Math.max(1, Math.round(entry.durMs));
  if (layer.type === "video") {
    const layerSpeed = /** @type {number | undefined} */ (layer.speed);
    const speed = Number.isFinite(entry.timeScalar) && entry.timeScalar !== 1 ? entry.timeScalar : (layerSpeed || 1);
    if (speed !== 1) next.speed = speed;
    next.in = Math.round(entry.srcStartMs);
    const needed = Math.ceil(/** @type {number} */ (next.duration) * Math.max(1, speed));
    if (next.loopMode !== "boomerang") next.out = Math.max(/** @type {number | undefined} */ (layer.out) ?? 0, /** @type {number} */ (next.in) + needed);
  }
  return next;
};

/**
 * @param {OtioWalkEntry} entry @param {string | null} src @param {() => string} idGen @param {string[]} warnings
 * @returns {(Partial<Layer> & Record<string, unknown>) | null}
 */
const synthLayer = (entry, src, idGen, warnings) => {
  const type = layerTypeFor(entry, src);
  if (type === "audio" && !src) {
    warnings.push(`skipped audio clip "${entry.name}": media unresolved (${entry.targetUrl || "no reference"})`);
    return null;
  }
  const base = /** @type {Partial<Layer> & Record<string, unknown>} */ ({ id: idGen(), type, name: entry.name || undefined, start: Math.round(entry.startMs) });
  if (entry.transitionInMs > 0) {
    base.transitionInType = "crossfade";
    base.transitionInDuration = Math.round(entry.transitionInMs);
  }
  if (entry.transitionOutMs > 0) {
    base.transitionOutType = "crossfade";
    base.transitionOutDuration = Math.round(entry.transitionOutMs);
  }
  const layer = applyClipTiming({ ...base, src: src || "" }, entry);
  if (type === "image" || type === "gif") layer.fit = layer.fit || "cover";
  if (type === "video" && !src)
    warnings.push(`video clip "${entry.name}" imported as placeholder: media unresolved (${entry.targetUrl || "no reference"})`);
  return layer;
};

/** @param {Array<Partial<Layer> & Record<string, unknown>>} layers */
const contentEnd = (layers) => {
  let end = 0;
  for (const l of layers) {
    const lOut = /** @type {number | undefined} */ (l.out);
    const lIn = /** @type {number | undefined} */ (l.in);
    const span = l.type === "audio" ? (lOut ?? 0) - (lIn ?? 0) : (l.duration || 0);
    end = Math.max(end, (l.start || 0) + span);
  }
  return end;
};

/**
 * @param {OtioTimelineDoc} otio OTIO Timeline.1 JSON object
 * @param {{ resolveMedia?: (targetUrl: string, kind: string) => Promise<string | null> }} [opts]
 * @returns {Promise<{ timeline: Timeline, project: { name: string, kind: StudioKind }, warnings: string[] }>}
 */
export const otioToTimeline = async (otio, { resolveMedia } = {}) => {
  if (schemaName(otio) !== "Timeline") throw new Error("not an OTIO Timeline document");
  const warnings = /** @type {string[]} */ ([]);
  const stored = /** @type {OtioStoredMeta | null} */ (otio.metadata?.[OTIO_METADATA_KEY]) || null;
  const entries = walkTracks(otio.tracks);

  let counter = 0;
  const idGen = () => `l-otio-${++counter}`;

  /** @param {OtioWalkEntry} entry */
  const resolve = async (entry) => {
    const url = entry.targetUrl;
    if (!url) return null;
    if (!resolveMedia) return url.startsWith(MEDIA_ROOT) ? url : null;
    return resolveMedia(url, entry.trackKind === "Audio" ? "audio" : "video");
  };

  const layers = /** @type {Array<Partial<Layer> & Record<string, unknown>>} */ ([]);
  if (stored?.meta) {
    const byId = /** @type {Map<string, Partial<Layer> & Record<string, unknown>>} */ (new Map());
    for (const entry of entries) {
      if (!entry.storedLayer?.id) continue;
      const storedSrc = /** @type {string | undefined} */ (entry.storedLayer.src);
      const src = (await resolve(entry)) || storedSrc;
      byId.set(entry.storedLayer.id, applyClipTiming({ ...entry.storedLayer, src }, entry));
      entry.consumed = true;
    }
    for (const l of stored.passthroughLayers || []) byId.set(l.id, l);
    for (const id of stored.layerOrder || [])
      if (byId.has(id)) {
        layers.push(/** @type {Partial<Layer> & Record<string, unknown>} */ (byId.get(id)));
        byId.delete(id);
      }
    layers.push(...byId.values());
    for (const entry of entries) {
      if (entry.consumed) continue;
      const layer = synthLayer(entry, await resolve(entry), idGen, warnings);
      if (layer) layers.push(layer);
    }
    const meta = { ...stored.meta, duration: Math.max(stored.meta.duration || 0, Math.ceil(contentEnd(layers))) };
    const timeline = /** @type {Timeline} */ ({ format: FORMAT, meta, layers });
    if (stored.filters) timeline.filters = stored.filters;
    if (stored.effects) timeline.effects = stored.effects;
    if (stored.template) timeline.template = stored.template;
    return {
      timeline,
      project: { name: stored.project?.name || otio.name || "Imported", kind: stored.project?.kind || "video" },
      warnings,
    };
  }

  const audioEntries = entries.filter((e) => e.trackKind === "Audio");
  const visualEntries = entries.filter((e) => e.trackKind !== "Audio");
  for (const entry of [...visualEntries, ...audioEntries]) {
    const layer = synthLayer(entry, await resolve(entry), idGen, warnings);
    if (layer) layers.push(layer);
  }

  let fps = 30;
  const firstChild = /** @type {{ source_range?: { duration?: { rate?: number } } } | undefined} */
    (otio.tracks?.children?.[0]?.children?.find((c) => /** @type {{ source_range?: unknown }} */ (c).source_range));
  const firstRate = firstChild?.source_range?.duration?.rate;
  if (Number.isFinite(firstRate) && /** @type {number} */ (firstRate) > 0 && /** @type {number} */ (firstRate) <= 240) fps = /** @type {number} */ (firstRate);

  const duration = Math.max(1000, Math.ceil(contentEnd(layers)));
  const bg = { id: idGen(), type: "color-bg", start: 0, duration, color: "#0a0a0a" };
  const timeline = /** @type {Timeline} */ ({
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps, duration, background: "#0a0a0a" },
    layers: [bg, ...layers],
  });
  return { timeline, project: { name: otio.name || "Imported", kind: "video" }, warnings };
};
