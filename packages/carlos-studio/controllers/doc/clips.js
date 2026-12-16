/**
 * The named timeline mutations of the open document: clip and scene patches,
 * add/delete/duplicate, layer order, groups, snippets and dropped assets.
 * Each one is a call to `apply` with the matching op from `timeline/edit.js`
 * plus the extras only the editor wants: the selection that follows a new
 * layer, the text focus, the notice.
 */
import { defineMixin } from "@lightstart/light/controller";
import { childrenOfGroup, findClip } from "../../timeline/ops.js";
import { isLayerLocked } from "../../timeline/groups.js";
import { rememberInsert } from "../../lib/insert-catalog.js";
import { snapMs } from "../../timeline/geometry.js";
import { mainPhotoLayer } from "../../timeline/animate-slide.js";
import { moveClip, trimClip } from "../../lib/edits/clips.js";
import { CLIP_TYPES } from "../../clips/index.js";
import { getSnippet } from "../../snippets/registry.js";
import { invalidateAudio } from "./playback-audio.js";
import { findClipObj, notify } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Timeline, AssetDragPayloadItem, EditOp, InsertItem } from "../../types.ts" */

const KIND_TO_TYPE = /** @type {Record<string, string>} */ ({ image: "image", video: "video", audio: "audio" });
const DEFAULT_DURATION_MS = /** @type {Record<string, number>} */ ({ video: 5000, audio: 10000, image: 4000, gif: 4000 });

export const docClips = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  /** @param {string} id */
  layerIsAudio(id) {
    return findClipObj(this.requireTimeline(), id)?.type === "audio";
  },

  /** @param {Record<string, unknown>} patch */
  updateScene(patch) {
    const tl = this.activeTimeline;
    if (!patch || !tl) return;
    return this.apply([{ op: "replace_scene", timeline: { ...tl, ...patch } }], "Edit scene");
  },

  /** @param {string} id @param {Record<string, unknown>} patch */
  updateClip(id, patch) {
    if (!id || !patch || !this.activeTimeline) return;
    return this.apply([{ op: "patch_layer", id, patch }]);
  },

  /** @param {string[]} ids @param {Record<string, unknown>} patch */
  updateClips(ids, patch) {
    if (!ids?.length || !patch || !this.activeTimeline) return;
    return this.apply([{ op: "patch_layers", ids, patch }]);
  },

  /** @param {string} id */
  deleteClip(id) {
    const tl = this.activeTimeline;
    if (!id || !tl) return;
    if (findClip(tl, id)?.type === "group") return this.deleteGroupCascade(id);
    return this.apply([{ op: "remove_layer", id }]);
  },

  /** @param {string[]} ids @param {boolean} visible */
  setLaneVisibility(ids, visible) {
    if (!ids?.length || !this.activeTimeline) return;
    return this.apply([{ op: "patch_layers", ids, patch: { hidden: !visible } }], visible ? "Show lane" : "Hide lane");
  },

  /**
   * One insert from the browser: a clip, a shape, a snippet (asking first when
   * it has inputs), a library asset at the playhead, or a filter, effect or
   * preset on every selected clip. Remembered in `recentInserts`.
   * @param {InsertItem} item
   */
  async insertItem(item) {
    if (!item || !this.activeTimeline) return;
    if (item.kind === "clip" && item.clipType) await this.addClip({ type: item.clipType });
    else if (item.kind === "shape" && item.shape) await this.addClip({ type: "shape", shape: item.shape });
    else if (item.kind === "snippet" && item.snippetId)
      if (item.configurable) this.openModal("snippet-fill", { snippetId: item.snippetId });
      else await this.applySnippet(item.snippetId);
     else if (item.kind === "asset" && item.asset) await this.addClipsAt([item.asset], null);
    else if ((item.kind === "filter" || item.kind === "effect" || item.kind === "preset") && item.refId) {
      const ids = this.selectedClipIds.slice();
      if (!ids.length) {
        notify({ title: "Select a clip first", body: `${item.label} applies to the selected clip.` });
        return;
      }
      for (const id of ids)
        if (item.kind === "filter") this.addFilter(id, item.refId);
        else if (item.kind === "effect") this.addEffect(id, item.refId);
        else this.addAnimation(id, item.refId, "in");

    } else return;
    this.recentInserts = rememberInsert(this.recentInserts, item.id);
  },

  /** @param {string} id @param {number} [at] */
  canSplitLayer(id, at) {
    const tl = this.activeTimeline;
    const clip = tl ? findClipObj(tl, id) : null;
    if (!tl || !clip || clip.type === "group" || isLayerLocked(tl.layers, clip)) return false;
    const ms = Number.isFinite(at) ? Number(at) : this.playheadNow();
    const start = clip.start || 0;
    const span = clip.type === "audio" ? (clip.out ?? 0) - (clip.in ?? 0) : clip.duration || 0;
    return ms > start && ms < start + span;
  },

  /** @param {string[]} ids @param {number} [at] */
  splitLayers(ids, at) {
    if (!this.activeTimeline || !ids?.length) return;
    const ms = Number.isFinite(at) ? Number(at) : this.playheadNow();
    /** @type {EditOp[]} */
    const ops = ids.filter((id) => this.canSplitLayer(id, ms)).map((id) => ({ op: "split_layer", id, at: ms }));
    if (ops.length) return this.apply(ops, ops.length > 1 ? "Split layers" : "Split layer");
  },

  splitAtPlayhead() {
    return this.splitLayers(this.selectedClipIds.slice());
  },

  /** @param {"start" | "end"} edge */
  trimSelectionToPlayhead(edge) {
    const tl = this.activeTimeline;
    const clip = this.selectedClip;
    if (!tl || !clip || (edge !== "start" && edge !== "end")) return null;
    if (clip.type === "group" || isLayerLocked(tl.layers, clip)) return null;
    const ms = this.playheadNow();
    if (!Number.isFinite(ms)) return null;
    const start = Number(clip.start) || 0;
    const span = clip.type === "audio" ? (clip.out ?? 0) - (clip.in ?? 0) : clip.duration || 0;
    if (!(ms > start && ms < start + span)) return null;
    const options = edge === "start" ? { clipId: clip.id, startMs: ms } : { clipId: clip.id, endMs: ms };
    const result = trimClip(tl, options);
    return this.apply([{ op: "replace_scene", timeline: result.timeline }], edge === "start" ? "Trim start" : "Trim end");
  },

  moveSelectionToPlayhead() {
    const tl = this.activeTimeline;
    const clip = this.selectedClip;
    if (!tl || !clip) return null;
    if (clip.type === "group" || isLayerLocked(tl.layers, clip)) return null;
    const ms = this.playheadNow();
    if (!Number.isFinite(ms) || ms < 0 || ms === (Number(clip.start) || 0)) return null;
    const result = moveClip(tl, { clipId: clip.id, toMs: ms });
    return this.apply([{ op: "replace_scene", timeline: result.timeline }], "Move clip");
  },

  /** @param {string} [label] */
  addMarkerAtPlayhead(label) {
    if (!this.activeTimeline) return;
    return this.apply([{ op: "add_marker", ms: this.playheadNow(), label }], "Add marker");
  },

  /** @param {string} id */
  removeMarker(id) {
    if (!this.activeTimeline) return;
    return this.apply([{ op: "remove_marker", id }], "Remove marker");
  },

  /** @param {string} id */
  toggleLock(id) {
    const tl = this.activeTimeline;
    const clip = tl ? findClipObj(tl, id) : null;
    if (!clip) return;
    return this.apply([{ op: "patch_layer", id, patch: { locked: !clip.locked } }], clip.locked ? "Unlock layer" : "Lock layer");
  },

  /** @param {string[]} ids @param {boolean} locked */
  setLaneLocked(ids, locked) {
    if (!ids?.length || !this.activeTimeline) return;
    return this.apply([{ op: "patch_layers", ids, patch: { locked } }], locked ? "Lock lane" : "Unlock lane");
  },

  /** @param {string[]} ids @param {boolean} muted */
  setLaneMuted(ids, muted) {
    if (!ids?.length || !this.activeTimeline) return;
    return this.apply([{ op: "patch_layers", ids, patch: { muted } }], muted ? "Mute lane" : "Unmute lane");
  },

  /** @param {string[]} ids */
  deleteClips(ids) {
    if (!ids?.length || !this.activeTimeline) return;
    return this.apply([{ op: "remove_layers", ids }]);
  },

  /** @param {string} groupId @param {number} delta @param {Record<string, number>} origStarts */
  timeShiftGroupSet(groupId, delta, origStarts) {
    const tl = this.activeTimeline;
    if (!groupId || !tl || !origStarts) return;
    const layers = tl.layers.map((l) => origStarts[l.id] !== undefined ? { ...l, start: Math.max(0, origStarts[l.id] + (delta || 0)) } : l);
    this.activeTimeline = { ...tl, layers };
    if (Object.keys(origStarts).some((id) => this.layerIsAudio(id))) invalidateAudio();
    this.scheduleSave();
  },

  /** @param {string[]} ids @param {string} [name] */
  async createGroup(ids, name) {
    if (!ids?.length || !this.activeTimeline) return;
    const { newIds } = await this.apply([{ op: "group_layers", ids, name }]);
    if (newIds[0]) this.selectClip(newIds[0]);
  },

  /** @param {string} groupId */
  async ungroup(groupId) {
    if (!groupId || !this.activeTimeline) return;
    const childIds = childrenOfGroup(this.requireTimeline(), groupId).map((c) => c.id);
    const { ok } = await this.apply([{ op: "ungroup", id: groupId }]);
    if (ok && childIds.length) this.selectClips(childIds, "set");
  },

  /** @param {string} groupId */
  async deleteGroupCascade(groupId) {
    if (!groupId || !this.activeTimeline) return;
    await this.apply([{ op: "remove_layer", id: groupId }], "Delete group + children");
    this.selectClips([], "set");
  },

  /** @param {string} id */
  removeFromGroup(id) {
    if (!id || !this.activeTimeline) return;
    return this.apply([{ op: "remove_from_group", id }]);
  },

  /** @param {string} id @param {number} toIndex */
  moveLayer(id, toIndex) {
    if (!id || !this.activeTimeline || typeof toIndex !== "number") return;
    return this.apply([{ op: "move_layer", id, to: toIndex }]);
  },

  /** @param {string[]} ids @param {number} toIndex */
  moveLayers(ids, toIndex) {
    if (!ids?.length || !this.activeTimeline || typeof toIndex !== "number") return;
    return this.apply([{ op: "move_layers", ids, to: toIndex }]);
  },

  /** @param {string} id */
  layerUp(id) { return this.apply([{ op: "move_layer", id, to: "up" }]); },
  /** @param {string} id */
  layerDown(id) { return this.apply([{ op: "move_layer", id, to: "down" }]); },
  /** @param {string} id */
  layerFront(id) { return this.apply([{ op: "move_layer", id, to: "front" }]); },
  /** @param {string} id */
  layerBack(id) { return this.apply([{ op: "move_layer", id, to: "back" }]); },

  /** @param {string} id */
  async duplicateLayer(id) {
    if (!id || !this.activeTimeline) return;
    const { newIds } = await this.apply([{ op: "duplicate_layer", id }]);
    if (newIds[0]) this.selectClip(newIds[0]);
  },

  /** @param {string} snippetId @param {number} [atMs] @param {Record<string, unknown>} [inputs] */
  async applySnippet(snippetId, atMs, inputs) {
    if (!snippetId || !this.activeTimeline) return;
    const snip = getSnippet(snippetId);
    if (!snip) return;
    const playheadMs = typeof atMs === "number" && Number.isFinite(atMs) ? atMs : this.playheadNow();
    if (typeof snip.action === "function") {
      snip.action({ slug: this.activeSlug, playheadMs, inputs });
      return;
    }
    const { ok, newIds } = await this.apply([{ op: "apply_snippet", snippetId, atMs: playheadMs, inputs }]);
    if (!ok) return;
    if (newIds[0]) this.selectClip(newIds[0]);
    notify({ title: "Added snippet", body: `${snip.name} at ${(playheadMs / 1000).toFixed(1)}s` });
  },

  /** @param {{ type?: string, shape?: string, src?: string, duration?: number, in?: number, out?: number, clip?: Record<string, unknown> }} [payload] */
  async addClip(payload = {}) {
    const { type } = payload;
    if (!type || !CLIP_TYPES[type] || !this.activeTimeline) return;
    const { newIds } = await this.apply([{ op: "add_layer", layer: { ...payload, type } }]);
    if (!newIds[0]) return;
    if (type === "text") this.setPendingTextFocus(newIds[0]);
    this.selectClip(newIds[0]);
  },

  /**
   * Add library or render assets as one contiguous block starting at
   * `startMs` (the playhead when omitted) at `layerIdx` (top of stack when
   * omitted), staggered so each clip starts where the previous ends; one undo step.
   * @param {AssetDragPayloadItem[]} assets @param {number | null} [startMs] @param {number | null} [layerIdx]
   */
  async addClipsAt(assets, startMs, layerIdx) {
    const tl0 = this.activeTimeline;
    if (!tl0 || !Array.isArray(assets) || !assets.length) return;
    const effectiveStart = typeof startMs === "number" && Number.isFinite(startMs) ? startMs : this.playheadNow();
    let cursor = Math.max(0, snapMs(effectiveStart));
    const layersBefore = (tl0.layers || []).length;
    const placeAt = typeof layerIdx === "number" && Number.isFinite(layerIdx) ? Math.max(0, Math.min(layersBefore, layerIdx)) : null;
    /** @type {EditOp[]} */
    const ops = [];
    for (const a of assets) {
      const type = a?.ext === "gif" ? "gif" : KIND_TO_TYPE[String(a?.kind || "")] || null;
      if (!type || !CLIP_TYPES[type] || !a?.uri) continue;
      const dur = DEFAULT_DURATION_MS[type] || 3000;
      /** @type {Record<string, unknown>} */
      const layer = { type, start: cursor, src: a.uri, duration: dur };
      if (type === "video" || type === "audio") { layer.in = 0; layer.out = dur; }
      if (a.patch && typeof a.patch === "object") Object.assign(layer, a.patch);
      ops.push(placeAt === null ? { op: "add_layer", layer } : { op: "add_layer", layer, index: placeAt + ops.length });
      cursor += dur;
    }
    if (!ops.length) return;
    const { newIds } = await this.apply(ops, ops.length > 1 ? `Add ${ops.length} clips` : "Add clip");
    if (newIds.length) this.selectClips(newIds, "set");
  },

  /**
   * Assets dropped on the canvas: a single image or video on a carousel slide
   * that has a main photo replaces that photo; anything else lands at the playhead.
   * @param {AssetDragPayloadItem[]} assets
   */
  dropAssets(assets) {
    if (!assets.length) return;
    if (this.activeProject?.kind === "carousel" && assets.length === 1) {
      const a = assets[0];
      const isMedia = a?.ext === "gif" || a?.kind === "image" || a?.kind === "video";
      if (isMedia && mainPhotoLayer(this.requireTimeline())) return this.replaceSlideMedia(a);
    }
    return this.addClipsAt(assets, this.playheadNow());
  },

  /** @param {string} code @param {number} step */
  nudgeSelection(code, step) {
    const meta = this.activeTimeline?.meta;
    if (!meta?.width || !meta?.height) return;
    const dx = code === "ArrowLeft" ? -step / meta.width : code === "ArrowRight" ? step / meta.width : 0;
    const dy = code === "ArrowUp" ? -step / meta.height : code === "ArrowDown" ? step / meta.height : 0;
    /** @type {EditOp[]} */
    const ops = [];
    const tl = this.requireTimeline();
    for (const id of this.expandedSelectionIds(this.selectedClipIds, tl.layers)) {
      const clip = findClipObj(tl, id);
      if (!clip?.box || isLayerLocked(tl.layers, clip)) continue;
      ops.push({ op: "patch_layer", id, patch: { box: { ...clip.box, x: (clip.box.x ?? 0.5) + dx, y: (clip.box.y ?? 0.5) + dy } } });
    }
    if (ops.length) return this.apply(ops, "Nudge");
  },

  deleteSelection() {
    const ids = this.selectedClips.map((c) => c.id);
    if (ids.length > 1) return this.deleteClips(ids);
    if (ids[0]) return this.deleteClip(ids[0]);
  },

  /** @param {string} [name] */
  groupSelection(name) {
    const ids = this.selectedClips.filter((c) => c.type !== "group" && !c.parentId).map((c) => c.id);
    if (ids.length) return this.createGroup(ids, name);
  },

  ungroupSelection() {
    for (const c of this.selectedClips) if (c.type === "group") this.ungroup(c.id);
  },

  /** @param {Partial<Timeline["meta"]>} patch */
  patchMeta(patch) {
    if (this.activeTimeline?.meta) return this.apply([{ op: "patch_meta", patch }]);
  },

  fitToContent() {
    if (this.activeTimeline) return this.apply([{ op: "fit_duration" }]);
  },

  /** @param {number} ms */
  setDuration(ms) {
    const tl = this.activeTimeline;
    if (!tl?.meta || !Number.isFinite(ms) || ms < 1000 || ms === tl.meta.duration) return;
    return this.apply([{ op: "patch_meta", patch: { duration: ms } }]);
  },
}));
