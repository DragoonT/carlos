/**
 * The timeline's own toolbar: the Layers | Tracks mode, delete, and the zoom
 * controls. State arrives in `ctx`; every action writes the document, except
 * Fit, which needs the panel's width and so calls back into the view.
 *
 * Shape of `ctx`:
 *  { timelineStyle, zoom, hasSelection, canSplit, filmstrips, on: { fit() } }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import { ZOOM_MAX, ZOOM_MIN } from "../../timeline/geometry.js";

const MODES = [{ value: "layers", label: "Layers" }, { value: "tracks", label: "Tracks" }];

/** @param {{ timelineStyle: string, zoom: number, hasSelection: boolean, canSplit: boolean, filmstrips: boolean, on: { fit: () => void } }} ctx */
export const renderTimelineToolbar = ({ timelineStyle, zoom, hasSelection, canSplit, filmstrips, on }) => {
  const doc = studioDoc;
  return html`
    <lc-toolbar size="xs" variant="ghost" class="tl-toolbar" data-timeline-toolbar>
      <lc-segmented size="sm" .options=${MODES} value=${timelineStyle} data-timeline-mode
        @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { doc.timelineStyle = e.detail.value; }}></lc-segmented>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="scissors" tooltip="Split at playhead (Ctrl+B)" data-split ?disabled=${!canSplit}
        @click=${() => doc.splitAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="flag" tooltip="Add marker (M)" data-marker-add
        @click=${() => doc.addMarkerAtPlayhead()}></lc-button>
      <lc-button ghost size="sm" iconOnly icon="trash-2" tooltip="Delete selection" ?disabled=${!hasSelection}
        @click=${() => doc.deleteSelection()}></lc-button>
      <div class="tl-toolbar-spacer"></div>
      <lc-button ghost size="sm" iconOnly icon="film" tooltip=${filmstrips ? "Hide filmstrips" : "Show filmstrips"} data-filmstrips
        aria-pressed=${filmstrips ? "true" : "false"} @click=${() => { doc.timelineFilmstrips = !filmstrips; }}></lc-button>
      <lc-divider vertical></lc-divider>
      <lc-button ghost size="sm" iconOnly icon="zoom-out" tooltip="Zoom out" data-zoom-out ?disabled=${zoom <= ZOOM_MIN}
        @click=${() => doc.zoomTimeline(-1)}></lc-button>
      <lc-slider class="tl-zoom" min=${Math.log2(ZOOM_MIN)} max=${Math.log2(ZOOM_MAX)} step="0.05" .value=${Math.log2(zoom)}
        @input=${(/** @type {CustomEvent<{ value: number }>} */ e) => doc.setTimelineZoom(2 ** e.detail.value)}></lc-slider>
      <lc-button ghost size="sm" iconOnly icon="zoom-in" tooltip="Zoom in" data-zoom-in ?disabled=${zoom >= ZOOM_MAX}
        @click=${() => doc.zoomTimeline(1)}></lc-button>
      <lc-button ghost size="sm" tooltip="Fit the whole timeline" data-zoom-fit @click=${() => on.fit()}>Fit</lc-button>
    </lc-toolbar>
  `;
};
