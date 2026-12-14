/**
 * The studio transport bar under the preview. A video shows play, loop, the
 * timecode with its editable duration and the cover-frame toggle; every kind
 * ends with the zoom controls and the safe-zone guide. Scrubbing lives on
 * the timeline's ruler.
 *
 * `playheadMs` is the document's published playhead, which advances about ten
 * times a second rather than every frame; the canvas draws from the exact clock
 * separately. See `controllers/doc/playback.js`.
 *
 * Shape of `ctx`:
 *  { meta, project, playing, loop, playheadMs, editingDuration, zoomLabel, safeGuide,
 *    on: { zoomIn(), zoomOut(), zoomFit() } }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/doc.js";
import { formatTime } from "../../controllers/doc/shared.js";

/** @import { StudioProject } from "../../types.ts" */

/**
 * @param {{ meta: any, project: StudioProject | null, playing: boolean, loop: boolean,
 *   playheadMs: number, editingDuration: boolean, zoomLabel: string, safeGuide: boolean,
 *   on: { zoomIn: () => void, zoomOut: () => void, zoomFit: () => void } }} ctx
 */
export const renderProjectTransport = ({ meta, project, playing, loop, playheadMs, editingDuration, zoomLabel, safeGuide, on }) => {
  const doc = studioDoc;
  const isVideo = (project?.kind || "video") === "video";
  return html`
    <div class="transport">
      ${isVideo ? html`
        <button class="play-button ${playing ? "is-playing" : ""}"
          title=${playing ? "Pause (Space)" : "Play (Space)"}
          @click=${() => doc.togglePlay()}>
          <lc-icon name=${playing ? "pause" : "play"} size="16"></lc-icon>
        </button>
        <button class="loop-button ${loop ? "is-on" : ""}"
          title=${loop ? "Loop on" : "Loop off"}
          @click=${() => doc.loop = !loop}>
          <lc-icon name="repeat" size="14"></lc-icon>
        </button>
        <span class="timecode">
          <span class="text-primary">${formatTime(playheadMs)}</span><span class="text-muted"> / </span>${editingDuration ? html`
            <input type="number" min="1" step="0.1"
              class="w-[64px] bg-surface-darker border border-dim rounded px-1 py-0.5 text-xs text-default"
              .value=${(meta.duration / 1000).toFixed(1)}
              @keydown=${(e) => {
                if (e.key === "Enter") doc.commitDuration(e.target.value);
                if (e.key === "Escape") doc.editingDuration = false;
              }}
              @blur=${(e) => doc.commitDuration(e.target.value)} />
          ` : html`
            <span class="text-muted cursor-pointer hover:text-default" title="Click to edit project duration"
              @click=${() => doc.editingDuration = true}>${formatTime(meta.duration)}</span>
          `}
        </span>
        <button class="loop-button" title="Fit duration to content (end of last clip)"
          @click=${() => doc.fitToContent()}>
          <lc-icon name="fold-horizontal" size="14"></lc-icon>
        </button>
        <button class="loop-button ${project?.coverMs != null ? "is-on" : ""}"
          title=${project?.coverMs != null
            ? `Cover frame: ${formatTime(/** @type {any} */ (project).coverMs)}. Click to set to current frame.`
            : "Set current frame as the reel cover"}
          @click=${() => doc.setCover()}>
          <lc-icon name="camera" size="14"></lc-icon>
        </button>
      ` : ""}
      <div class="transport-spacer"></div>
      <div class="transport-zoom">
        <button class="loop-button" title="Zoom out" @click=${() => on.zoomOut()}>
          <lc-icon name="minus" size="14"></lc-icon>
        </button>
        <button class="loop-button zoom-fit" title="Fit" @click=${() => on.zoomFit()}>
          <span class="zoom-label">${zoomLabel}</span>
        </button>
        <button class="loop-button" title="Zoom in" @click=${() => on.zoomIn()}>
          <lc-icon name="plus" size="14"></lc-icon>
        </button>
        <button class="loop-button ${safeGuide ? "is-on" : ""}" title="Safe-zone guide"
          @click=${() => { doc.safeGuide = !safeGuide; }}>
          <lc-icon name="scan" size="14"></lc-icon>
        </button>
      </div>
    </div>
  `;
};
