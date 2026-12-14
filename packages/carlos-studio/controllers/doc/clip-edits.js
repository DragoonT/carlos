/**
 * The edits the inspector makes to one clip: a field write, an animation,
 * filter or effect added from its registry, the list operations over those,
 * and the keyframe channels. Each finds the clip, asks `lib/clip-edits.js`
 * for the patch and applies it through `updateClip`, so it snapshots for undo
 * and schedules the save like every other mutation.
 */
import { defineMixin } from "@lightstart/light/controller";
import { presetDefaultParams } from "../../animations/registry.js";
import { filterDefaultParams } from "../../filters/registry.js";
import { effectDefaultParams } from "../../render/gl.js";
import {
  addKeyframe, addKeyframeChannel, fieldPatch, listAppend, listPatch, listPatchParams, listRemove,
  patchKeyframe, removeKeyframe, removeKeyframeChannel,
} from "../../lib/clip-edits.js";
import { findClipObj } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Layer, KeyframePoint } from "../../types.ts" */
/** @import { ClipListProp } from "../../lib/clip-edits.js" */

export const docClipEdits = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  /** @param {string} id @param {(clip: Layer) => Record<string, unknown>} edit */
  editClip(id, edit) {
    const clip = findClipObj(this.activeTimeline, id);
    if (clip) return this.updateClip(id, edit(clip));
  },

  /** @param {string} id @param {string} key @param {unknown} value */
  setClipField(id, key, value) {
    return this.editClip(id, (clip) => fieldPatch(clip, key, value));
  },

  /** @param {string} id @param {string} presetId @param {string} range */
  addAnimation(id, presetId, range) {
    return this.editClip(id, (clip) => listAppend(clip, "animations", { presetId, range, params: presetDefaultParams(presetId) }));
  },

  /** @param {string} id @param {string} filterId */
  addFilter(id, filterId) {
    return this.editClip(id, (clip) => listAppend(clip, "filters", { id: filterId, params: filterDefaultParams(filterId) }));
  },

  /** @param {string} id @param {string} effectId */
  addEffect(id, effectId) {
    return this.editClip(id, (clip) => listAppend(clip, "effects", { id: effectId, params: effectDefaultParams(effectId) }));
  },

  /** @param {string} id @param {ClipListProp} prop @param {number} index */
  removeFromClipList(id, prop, index) {
    return this.editClip(id, (clip) => listRemove(clip, prop, index));
  },

  /** @param {string} id @param {ClipListProp} prop @param {number} index @param {Record<string, unknown>} patch */
  patchClipListItem(id, prop, index, patch) {
    return this.editClip(id, (clip) => listPatch(clip, prop, index, patch));
  },

  /** @param {string} id @param {ClipListProp} prop @param {number} index @param {Record<string, unknown>} patch */
  patchClipListParams(id, prop, index, patch) {
    return this.editClip(id, (clip) => listPatchParams(clip, prop, index, patch));
  },

  /** @param {string} id @param {string} prop */
  addKeyframeChannel(id, prop) {
    return this.editClip(id, (clip) => addKeyframeChannel(clip, prop));
  },

  /** @param {string} id @param {number} ci */
  removeKeyframeChannel(id, ci) {
    return this.editClip(id, (clip) => removeKeyframeChannel(clip, ci));
  },

  /** @param {string} id @param {number} ci */
  addKeyframe(id, ci) {
    return this.editClip(id, (clip) => addKeyframe(clip, ci));
  },

  /** @param {string} id @param {number} ci @param {number} ki */
  removeKeyframe(id, ci, ki) {
    return this.editClip(id, (clip) => removeKeyframe(clip, ci, ki));
  },

  /** @param {string} id @param {number} ci @param {number} ki @param {Partial<KeyframePoint>} patch */
  patchKeyframe(id, ci, ki, patch) {
    return this.editClip(id, (clip) => patchKeyframe(clip, ci, ki, patch));
  },
}));
