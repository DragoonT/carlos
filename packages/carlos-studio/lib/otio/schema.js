/**
 * Minimal constructors for the OpenTimelineIO JSON serialization (v0.18 schemas).
 * Pure data helpers: no DOM, no host, no dependencies.
 */

/** @import { OtioRationalTime, OtioTimeRange, OtioExternalReference, OtioMissingReference, OtioClip, OtioGap, OtioTransition, OtioTrack, OtioStack, OtioTimelineDoc, OtioMarker, OtioLinearTimeWarp } from "../../types.ts" */

export const OTIO_METADATA_KEY = "studio";

/** @param {number} ms @param {number} fps */
export const msToFrames = (ms, fps) => Math.round(((Number(ms) || 0) * fps) / 1000);

/** @param {OtioRationalTime | null | undefined} rt */
export const rtToMs = (rt) => {
  if (!rt || !Number.isFinite(rt.value) || !Number.isFinite(rt.rate) || rt.rate <= 0) return 0;
  return (rt.value / rt.rate) * 1000;
};

/**
 * @param {number} value @param {number} rate
 * @returns {OtioRationalTime}
 */
export const rationalTime = (value, rate) => ({
  OTIO_SCHEMA: "RationalTime.1",
  rate,
  value,
});

/**
 * @param {OtioRationalTime} startTime @param {OtioRationalTime} duration
 * @returns {OtioTimeRange}
 */
export const timeRange = (startTime, duration) => ({
  OTIO_SCHEMA: "TimeRange.1",
  duration,
  start_time: startTime,
});

/**
 * @param {string} targetUrl @param {{ availableRange?: OtioTimeRange | null, name?: string }} [args]
 * @returns {OtioExternalReference}
 */
export const externalReference = (targetUrl, { availableRange = null, name = "" } = {}) => ({
  OTIO_SCHEMA: "ExternalReference.1",
  metadata: {},
  name,
  available_range: availableRange,
  available_image_bounds: null,
  target_url: targetUrl,
});

/**
 * @param {{ name?: string }} [args]
 * @returns {OtioMissingReference}
 */
export const missingReference = ({ name = "" } = {}) => ({
  OTIO_SCHEMA: "MissingReference.1",
  metadata: {},
  name,
  available_range: null,
  available_image_bounds: null,
});

/**
 * @param {{ name?: string, sourceRange?: OtioTimeRange | null, mediaReference?: OtioExternalReference | OtioMissingReference | null, metadata?: Record<string, unknown>, effects?: OtioClip["effects"], markers?: OtioMarker[], enabled?: boolean }} [args]
 * @returns {OtioClip}
 */
export const otioClip = ({ name = "", sourceRange = null, mediaReference = null, metadata = {}, effects = [], markers = [], enabled = true } = {}) => ({
  OTIO_SCHEMA: "Clip.2",
  metadata,
  name,
  source_range: sourceRange,
  effects,
  markers,
  enabled,
  media_references: { DEFAULT_MEDIA: mediaReference || missingReference() },
  active_media_reference_key: "DEFAULT_MEDIA",
});

/**
 * @param {OtioTimeRange | null} sourceRange
 * @returns {OtioGap}
 */
export const otioGap = (sourceRange) => ({
  OTIO_SCHEMA: "Gap.1",
  metadata: {},
  name: "",
  source_range: sourceRange,
  effects: [],
  markers: [],
  enabled: true,
});

/**
 * @param {{ name?: string, inOffset: OtioRationalTime, outOffset: OtioRationalTime, transitionType?: string, metadata?: Record<string, unknown> }} args
 * @returns {OtioTransition}
 */
export const otioTransition = ({ name = "", inOffset, outOffset, transitionType = "SMPTE_Dissolve", metadata = {} }) => ({
  OTIO_SCHEMA: "Transition.1",
  metadata,
  name,
  transition_type: transitionType,
  in_offset: inOffset,
  out_offset: outOffset,
});

/**
 * @param {{ name?: string, kind?: string, children?: import("../../types.ts").OtioTrackChild[], metadata?: Record<string, unknown> }} [args]
 * @returns {OtioTrack}
 */
export const otioTrack = ({ name = "", kind = "Video", children = [], metadata = {} } = {}) => ({
  OTIO_SCHEMA: "Track.1",
  metadata,
  name,
  source_range: null,
  effects: [],
  markers: [],
  enabled: true,
  children,
  kind,
});

/**
 * @param {{ name?: string, children?: OtioTrack[], markers?: OtioMarker[], metadata?: Record<string, unknown> }} [args]
 * @returns {OtioStack}
 */
export const otioStack = ({ name = "tracks", children = [], markers = [], metadata = {} } = {}) => ({
  OTIO_SCHEMA: "Stack.1",
  metadata,
  name,
  source_range: null,
  effects: [],
  markers,
  enabled: true,
  children,
});

/**
 * @param {{ name?: string, tracks: OtioStack, metadata?: Record<string, unknown> }} args
 * @returns {OtioTimelineDoc}
 */
export const otioTimeline = ({ name = "", tracks, metadata = {} }) => ({
  OTIO_SCHEMA: "Timeline.1",
  metadata,
  name,
  global_start_time: null,
  tracks,
});

/**
 * @param {{ name?: string, markedRange: OtioTimeRange, color?: string, comment?: string, metadata?: Record<string, unknown> }} args
 * @returns {OtioMarker}
 */
export const otioMarker = ({ name = "", markedRange, color = "PURPLE", comment = "", metadata = {} }) => ({
  OTIO_SCHEMA: "Marker.2",
  metadata,
  name,
  color,
  marked_range: markedRange,
  comment,
});

/**
 * @param {number} timeScalar
 * @returns {OtioLinearTimeWarp}
 */
export const linearTimeWarp = (timeScalar) => ({
  OTIO_SCHEMA: "LinearTimeWarp.1",
  metadata: {},
  name: "",
  effect_name: "LinearTimeWarp",
  time_scalar: timeScalar,
});

/** @param {{ OTIO_SCHEMA?: string } | null | undefined} obj */
export const schemaName = (obj) => String(obj?.OTIO_SCHEMA || "").split(".")[0];
