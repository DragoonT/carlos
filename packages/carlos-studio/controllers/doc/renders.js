/**
 * The document's render queue: the finished renders and their cover
 * thumbnails, the progress of the one underway, and the settings the next
 * request carries. It follows the render occurrences the studio controller emits,
 * filtered to the open document, for as long as the document lives, so
 * progress stays current while the inspector is hidden.
 *
 * Two progress values, for the reason `playback.js` keeps two playheads:
 * `renderProgress` fires per encoded frame, `_rawRenderProgress`
 * takes every one, and `renderProgress`, the one templates bind, publishes at
 * most once per `PUBLISH_MS` and flushes on the terminal stages.
 */
import { defineMixin } from "@lightstart/light/controller";
import studio from "../studio.js";
import { onRevision, renderCancelled, renderFailed, renderFinished, renderProgress, renderStarted, rendersRevision } from "../../signals.js";
import { listRenders, projectRenderUri } from "../../timeline/ops.js";
import { exportFpsOptions, exportScaleOptions } from "../../lib/formats.js";
import { assetUrls } from "../../host/assets.js";
import { getFs } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { RenderEntry, RenderProgress } from "../../types.ts" */

const PUBLISH_MS = 100;
const TERMINAL = new Set(["done", "error", "cancelled"]);

export const docRenders = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    renderProgress: /** @type {RenderProgress | null} */ (null),
    renders: /** @type {RenderEntry[]} */ ([]),
    renderThumbs: /** @type {Record<string, string>} */ ({}),
    renderScaleId: "project",
    renderFps: "project",
    renderSpeed: "quality",
    renderNoAudio: false,
  },
  _rawRenderProgress: /** @type {RenderProgress | null} */ (null),
  _renderPublishTimer: /** @type {number | ReturnType<typeof setTimeout>} */ (0),

  connected() {
    const mine = (/** @type {{ slug?: string }} */ p) => !!p && p.slug === this.activeSlug;
    this.$own([
      renderStarted.on((p) => {
        if (mine(p)) this._publishRenderProgress({ stage: "init" });
      }),
      renderProgress.on((p) => {
        if (mine(p)) this._publishRenderProgress(/** @type {RenderProgress} */ (p));
      }),
      renderFinished.on((p) => {
        if (!mine(p)) return;
        this._publishRenderProgress({ stage: "done" });
        return this.loadRenders();
      }),
      renderFailed.on((p) => {
        if (mine(p)) this._publishRenderProgress({ stage: "error", error: p.error });
      }),
      renderCancelled.on((p) => {
        if (mine(p)) this._publishRenderProgress({ stage: "cancelled" });
      }),
      onRevision(rendersRevision, () => this.loadRenders()),
    ]);
  },

  /** @param {RenderProgress | null} p */
  _publishRenderProgress(p) {
    this._rawRenderProgress = p;
    if (!p || TERMINAL.has(p.stage)) return this._flushRenderProgress();
    if (!this._renderPublishTimer)
      this._renderPublishTimer = setTimeout(() => this._flushRenderProgress(), PUBLISH_MS);
  },

  _flushRenderProgress() {
    clearTimeout(this._renderPublishTimer);
    this._renderPublishTimer = 0;
    this.renderProgress = this._rawRenderProgress;
  },

  async loadRenders() {
    const slug = this.activeSlug;
    const fs = getFs();
    if (!slug || !fs) {
      this.renders = [];
      this.renderThumbs = {};
      return;
    }
    const renders = await listRenders({ slug, fs });
    if (slug !== this.activeSlug) return;
    this.renders = renders;
    const withCover = renders.filter((r) => r.hasCover);
    const uris = withCover.map((r) => projectRenderUri(slug, r.id, "cover.jpg"));
    const resolved = uris.length ? await assetUrls(uris) : {};
    if (slug !== this.activeSlug) return;
    /** @type {Record<string, string>} */
    const thumbs = {};
    withCover.forEach((r, i) => {
      if (resolved[uris[i]]) thumbs[r.id] = resolved[uris[i]];
    });
    this.renderThumbs = thumbs;
  },

  clearRenders() {
    this.renders = [];
    this.renderThumbs = {};
    this._publishRenderProgress(null);
  },

  requestRender() {
    if (!this.activeSlug) return;
    const meta = this.activeTimeline?.meta;
    const scaleOptions = exportScaleOptions(meta);
    const scaleOption = scaleOptions.find((o) => o.id === this.renderScaleId) || scaleOptions[0];
    const fpsOption = exportFpsOptions(meta).find((o) => o.id === this.renderFps);
    return this.startRender({
      slug: this.activeSlug,
      scale: scaleOption?.scale ?? 1,
      fps: fpsOption?.fps ?? null,
      speed: this.renderSpeed,
      noAudio: this.renderNoAudio,
    });
  },

  cancelRender() {
    if (this.activeSlug) studio.cancelRender(this.activeSlug);
  },

  /** @param {RenderEntry} r */
  downloadRender(r) {
    const ext = r.kind === "png" || /** @type {string | undefined} */ (r.mimeType)?.includes("png") ? "png" : "mp4";
    const file = ext === "png" ? "poster.png" : "output.mp4";
    return this.downloadUri(projectRenderUri(this.activeSlug, r.id, file), `${this.activeSlug}-${r.id}.${ext}`);
  },
}));
