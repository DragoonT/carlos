/**
 * The timeline a snippet previews as: its `build()` output at the playhead's
 * start, on the snippet's preview canvas (or a square one), so the preview
 * runs the same `renderFrame` as an insert and looks identical to what the
 * user gets (modulo missing asset thumbnails for image/video clips, which v1
 * doesn't preview). Drawing and caching it is the studio controller's
 * ((`snippetPreview`)).
 */
import { FORMAT } from "../format/validate-core.js";

/** @import { BuildSnippet, Timeline } from "../types.ts" */

const DEFAULT_PREVIEW_META = { width: 1080, height: 1080, background: "#0a0a0a" };

/**
 * @param {BuildSnippet} snippet  A snippet that places layers; an action snippet has nothing to draw.
 * @param {Record<string, unknown>} [inputs] User-edited inputs (or undefined for defaults).
 * @returns {Timeline}
 */
export const snippetPreviewTimeline = (snippet, inputs) => {
  const meta = snippet.preview?.meta || DEFAULT_PREVIEW_META;
  const projectMeta = meta;
  const partials = snippet.build({ inputs, playheadMs: 0, projectMeta, slug: "preview" });
  const layers = (Array.isArray(partials) ? partials : []).map((p, i) => ({
    id: `prev-${i}`,
    ...p,
  }));
  return /** @type {Timeline} */ (/** @type {unknown} */ ({ meta, layers, filters: [], format: FORMAT }));
};
