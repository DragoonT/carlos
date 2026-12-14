/**
 * Walk every clip in a timeline, recursing one level into nested scenes
 * (clips that carry a `.scene`: scene / editor-ui). Depth-1 only:
 * a nested scene's own nested scenes are NOT recursed (matches the groups
 * depth-1 rule). Used by every "scan all clips" site (font/icon preload,
 * video-source collection, export per-frame seek) so nested content is
 * discovered the same as top-level content.
 *
 * The callback receives `(clip, parent)`: `parent` is null for top-level
 * clips, or the nesting clip for nested children (so callers can offset a
 * nested clip's timeline window by its parent's `start`).
 *
 * @param {{ layers?: any[] } | null | undefined} timeline
 * @param {(clip: any, parent: any | null) => void} fn
 */
export const forEachClipDeep = (timeline, fn) => {
  const top = timeline?.layers || [];
  for (const clip of top) {
    fn(clip, null);
    const inner = clip?.scene?.layers;
    if (Array.isArray(inner))
      for (const child of inner) fn(child, clip);
  }
};
