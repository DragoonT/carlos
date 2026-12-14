/**
 * Pure geometry helpers for the timeline UI. No DOM, no host, no state,
 * just math. Time runs at 60 px per second at zoom 1 and the zoom scales it;
 * the constants are shared so views, controllers, and drop-math agree.
 */

export const PX_PER_SEC = 60;
export const MS_PER_PX = 1000 / PX_PER_SEC;
export const ZOOM_MIN = 0.25;
export const ZOOM_MAX = 8;

export const ROW_HEIGHT = 36;
export const ROW_GAP = 4;
export const ROW_SPAN = ROW_HEIGHT + ROW_GAP;

export const HEADER_HEIGHT = 24;
export const LABEL_WIDTH = 200;
export const RESIZE_HANDLE_PX = 8;
export const AXIS_LOCK_THRESHOLD_PX = 6;
export const CHILD_INDENT_PX = 18;

/** @param {number} zoom */
export const clampZoom = (zoom) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number(zoom) || 1));

/** @param {number} zoom */
export const msPerPxAt = (zoom) => MS_PER_PX / clampZoom(zoom);

/**
 * The zoom at which `durationMs` fills `widthPx`, within the zoom bounds.
 * @param {number} durationMs @param {number} widthPx
 */
export const zoomToFit = (durationMs, widthPx) => {
  const px = Math.max(1, Number(widthPx) || 0);
  const ms = Math.max(1, Number(durationMs) || 0);
  return clampZoom(px / (ms / MS_PER_PX));
};

/** @param {number} ms @param {number} [msPerPx] */
export const msToPx = (ms, msPerPx = MS_PER_PX) => (Number(ms) || 0) / Math.max(msPerPx, 0.001);

/**
 * Snap a millisecond value to the nearest 100ms grid. Signed; callers
 * that need a non-negative position should clamp at the use site.
 * @param {number} ms
 */
export const snapMs = (ms) => Math.round((Number(ms) || 0) / 100) * 100;

/**
 * Which visible clips a marquee rectangle touches. Row `i` occupies one span
 * down the panel and its block runs from its start time to its end, past the
 * label column. A hidden row and a group head are not selectable, and an audio
 * row is as long as the part of its source it plays.
 * @param {{ startX: number, startY: number, endX: number, endY: number }} marquee
 * @param {Array<{ layer: { id: string, hidden?: boolean, type?: string, start?: number, duration?: number, in?: number, out?: number } }>} rows
 * @param {number} [msPerPx]
 * @returns {string[]} the ids the marquee covers, in row order
 */
export const clipsIntersecting = (marquee, rows, msPerPx = MS_PER_PX) => {
  const minX = Math.min(marquee.startX, marquee.endX);
  const maxX = Math.max(marquee.startX, marquee.endX);
  const minY = Math.min(marquee.startY, marquee.endY);
  const maxY = Math.max(marquee.startY, marquee.endY);
  /** @type {string[]} */
  const hits = [];
  for (let i = 0; i < rows.length; i++) {
    const layer = rows[i].layer;
    if (layer.hidden || layer.type === "group") continue;
    const duration = layer.type === "audio" ? (layer.out ?? 0) - (layer.in ?? 0) : layer.duration;
    const left = LABEL_WIDTH + msToPx(layer.start ?? 0, msPerPx);
    const right = left + Math.max(4, msToPx(duration ?? 0, msPerPx));
    const top = i * ROW_SPAN;
    if (left < maxX && right > minX && top < maxY && top + ROW_HEIGHT > minY) hits.push(layer.id);
  }
  return hits;
};
