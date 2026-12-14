import { defineMixin } from "@lightstart/light";
import T from "@lightstart/light/types";
import { renderSceneToBlob } from "../render/scene.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { ScenePreviewJob } from "../types.ts" */

/**
 * Draw a set of scenes to object URLs in `previews`, a beat after whatever
 * they depend on changes. The host's `this[build]()` answers the job, a key
 * and the scenes; a job with the key already drawn is skipped, a newer job
 * wins over one still drawing, and every URL is revoked when it is replaced
 * or the host leaves.
 * @param {{ build: string, delay?: number }} opts
 */
export const withScenePreviews = ({ build, delay = 200 }) => defineMixin({
  props: {
    previews: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    previewsPending: false,
    _previewTimer: T.number({ reactive: false, defaultValue: 0 }),
    _previewKey: T.string({ reactive: false, defaultValue: "" }),
    _previewSeq: T.number({ reactive: false, defaultValue: 0 }),
  },

  disconnected() {
    clearTimeout(this._previewTimer);
    this._previewSeq += 1;
    this.revokePreviews();
  },

  schedulePreviews() {
    clearTimeout(this._previewTimer);
    this._previewTimer = window.setTimeout(() => this.drawPreviews(), delay);
  },

  async drawPreviews() {
    const job = /** @type {ScenePreviewJob | null} */ (await /** @type {Record<string, () => Promise<ScenePreviewJob | null>>} */ (this)[build]());
    if (!job || job.key === this._previewKey) return;
    const seq = ++this._previewSeq;
    this._previewKey = job.key;
    this.previewsPending = true;
    /** @type {Record<string, string>} */
    const next = {};
    for (const item of job.items)
      try {
        const blob = await renderSceneToBlob(item.scene, item.options);
        if (blob) next[item.id] = URL.createObjectURL(blob);
      } catch {}
    if (seq !== this._previewSeq) {
      for (const url of Object.values(next)) URL.revokeObjectURL(url);
      return;
    }
    this.revokePreviews();
    this.previews = next;
    this.previewsPending = false;
  },

  revokePreviews() {
    for (const url of Object.values(this.previews || {})) try { URL.revokeObjectURL(url); } catch {}
    this.previews = {};
  },

  resetPreviews() {
    this._previewKey = "";
    this._previewSeq += 1;
    this.revokePreviews();
  },
});
