/**
 * Lane projection for the "tracks" timeline view. Projects a flat
 * `layers[]` (no schema change) into type-lanes (Text / Overlay / Scenes /
 * Video / Audio / Background), packing overlapping clips into sub-rows. Phase-V
 * groups render as a single block in the Scenes lane (children are represented
 * by the group block, not exploded). Pure: no DOM, reusable by the editor-ui
 * canvas clip too.
 */

/** @import { Layer, Timeline, TimelineLane } from "../types.ts" */
import { groupSpan } from "./ops.js";
import { CLIP_TYPES } from "../clips/index.js";

const LANE_DEFS = [
  { id: "text", label: "Text", icon: CLIP_TYPES["text"]?.icon || "type", types: ["text"] },
  { id: "overlay", label: "Overlay", icon: "layers", types: ["shape", "scene", "editor-ui"] },
  { id: "scenes", label: "Scenes", icon: "folder", types: ["group"] },
  { id: "video", label: "Video", icon: CLIP_TYPES["video"]?.icon || "film", types: ["video", "image"] },
  { id: "audio", label: "Audio", icon: CLIP_TYPES["audio"]?.icon || "audio-lines", types: ["audio"] },
  { id: "background", label: "Background", icon: CLIP_TYPES["color-bg"]?.icon || "square", types: ["color-bg"] },
];

/** @param {string} type */
const laneIdForType = (type) => LANE_DEFS.find((l) => l.types.includes(type))?.id || "overlay";

/** @param {Layer} clip */
const clipDurationMs = (clip) =>
  clip.type === "audio"
    ? Math.max(0, (Number(clip.out) || 0) - (Number(clip.in) || 0))
    : Number(clip.duration) || 0;

/**
 * @template {{ startMs: number, durationMs: number, subRow: number }} T
 * @param {T[]} items
 */
const packSubRows = (items) => {
  const sorted = [...items].sort((a, b) => a.startMs - b.startMs);
  const rowEnds = /** @type {number[]} */ ([]);
  for (const it of sorted) {
    let row = rowEnds.findIndex((end) => end <= it.startMs);
    if (row === -1) { row = rowEnds.length; rowEnds.push(0); }
    it.subRow = row;
    rowEnds[row] = it.startMs + it.durationMs;
  }
  return { items: sorted, subRowCount: Math.max(1, rowEnds.length) };
};

/**
 * @param {Timeline} timeline
 * @returns {TimelineLane[]}
 */
export const buildLanes = (timeline) => {
  const layers = timeline?.layers || [];
  /** @type {Record<string, any[]>} */
  const buckets = Object.fromEntries(LANE_DEFS.map((l) => [l.id, []]));

  for (const clip of layers) {
    if (clip.parentId) continue;
    if (clip.type === "group") {
      const span = groupSpan(timeline, clip.id);
      buckets.scenes.push({
        clip, isGroup: true,
        startMs: span.start, durationMs: Math.max(0, span.end - span.start),
        subRow: 0,
      });
      continue;
    }
    const laneId = laneIdForType(clip.type);
    buckets[laneId].push({
      clip,
      startMs: Number(clip.start) || 0,
      durationMs: clipDurationMs(clip),
      subRow: 0,
    });
  }

  /** @type {TimelineLane[]} */
  const lanes = [];
  for (const def of LANE_DEFS) {
    const items = buckets[def.id];
    if (!items.length) continue;
    const packed = packSubRows(items);
    lanes.push({ id: def.id, label: def.label, icon: def.icon, items: packed.items, subRowCount: packed.subRowCount });
  }
  return lanes;
};

/**
 * A lane is off when every clip in it is: muted for the audio lane, hidden
 * for every other lane.
 * @param {TimelineLane} lane
 */
export const laneIsOff = (lane) => lane.items.length > 0 && lane.items.every((item) => lane.id === "audio" ? !!item.clip.muted : !!item.clip.hidden);

/** @param {TimelineLane} lane */
export const laneIsLocked = (lane) => lane.items.length > 0 && lane.items.every((item) => !!item.clip.locked);
