/**
 * Frame-exact video sampling for EXPORT via mediabunny's reading API
 * (WebCodecs decode under the hood): replaces realtime `<video>` playback
 * sync with a pure sourceMs → frame lookup. Preview keeps `<video>` elements.
 *
 * One decoded source per asset src; per-CLIP cursors (keyed by clip id) so
 * overlapping clips over the same file don't fight. Monotonic forward
 * requests advance a sequential `sink.canvases()` iterator (no keyframe
 * re-seeks); a backward target (boomerang second half, forward-loop wrap)
 * tears the cursor down and restarts the iterator at the target.
 *
 * `createDecodedVideoSource` resolves to null whenever the container/codec
 * can't be read or decoded: callers fall back to `createVideoSource`.
 */

import { Input, BlobSource, ALL_FORMATS, CanvasSink } from "../vendor/mediabunny.js";

const EPSILON_SEC = 0.0005;

/** @param {Blob} blob */
export const createDecodedVideoSource = async (blob) => {
  try {
    const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(blob) });
    const track = await input.getPrimaryVideoTrack();
    if (!track || !(await track.canDecode())) {
      try { input.dispose?.(); } catch {}
      return null;
    }
    const duration = await track.computeDuration();
    const width = await track.getDisplayWidth?.() ?? (/** @type {any} */ (track).displayWidth || 0);
    const height = await track.getDisplayHeight?.() ?? (/** @type {any} */ (track).displayHeight || 0);
    const sink = new CanvasSink(track, { poolSize: 0 });
    const cursors = new Map();
    const maxSec = Math.max(0, duration - EPSILON_SEC);

    /** @param {{ iter?: AsyncIterator<unknown> } | null | undefined} cursor */
    const closeCursor = (cursor) => {
      try { cursor?.iter?.return?.(); } catch {}
    };

    /**
     * @param {string} cursorKey
     * @param {number} sourceMs
     */
    const frameAt = async (cursorKey, sourceMs) => {
      const target = Math.min(Math.max(0, sourceMs / 1000), maxSec);
      let cursor = cursors.get(cursorKey);
      if (cursor && target < cursor.lastTarget - EPSILON_SEC) {
        closeCursor(cursor);
        cursor = null;
      }
      if (!cursor) {
        cursor = { iter: sink.canvases(target)[Symbol.asyncIterator](), current: null, lastTarget: target };
        cursors.set(cursorKey, cursor);
        const first = await cursor.iter.next();
        cursor.current = first.done ? null : first.value;
      }
      cursor.lastTarget = target;
      while (cursor.current && cursor.current.timestamp + cursor.current.duration <= target) {
        const next = await cursor.iter.next();
        if (next.done || !next.value) break;
        cursor.current = next.value;
      }
      return cursor.current?.canvas || null;
    };

    // canDecode() can say yes where decoding then fails (on the phone, and headless): decode the
    // first frame now, so such a clip falls back to the <video> element instead of failing a render.
    try {
      await frameAt("probe", 0);
    } finally {
      closeCursor(cursors.get("probe"));
      cursors.delete("probe");
    }

    return {
      type: "video-decoded",
      width,
      height,
      duration,
      frames: new Map(),
      frameAt,
      dispose: () => {
        for (const cursor of cursors.values()) closeCursor(cursor);
        cursors.clear();
        try { input.dispose?.(); } catch {}
      },
    };
  } catch (e) {
    console.warn("[studio/render] decoded video source unavailable, falling back:", e instanceof Error ? e.message : e);
    return null;
  }
};
