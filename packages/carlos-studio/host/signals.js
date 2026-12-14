/**
 * Studio's host signals: the occurrences and state readers Studio's views and
 * controllers used to import from the old IDE, fed from the admin, the app
 * and the timeline instead of an IDE host.
 */

import { computed, event, signal } from "@lightstart/light/signals";
import { adminConfig, canRedo, canUndo, files } from "./index.js";
import { runningExtensions } from "@lightstart/app";

/** @import { Emitter, Signal } from "@lightstart/light/signals" */
/** @import { ContentEntry, MediaItem } from "../types.ts" */

/** A file's content changed: the record path and its file uri, and whether it was deleted. */
export const contentChanged = /** @type {Emitter<{ path?: string | null, uri?: string, deleted?: boolean }>} */ (event());

/** The markdown records in the content index. */
export const contentIndexChanged = signal(/** @type {ContentEntry[]} */ ([]));

/** Every running extension, by name, in start order. */
export const extensionsChanged = computed(() => runningExtensions.value);

/** Undo state moved: a step was pushed, undone, redone or cleared. */
export const undoChanged = signal(0);

/** The open workspace changed: the mode it opened with. */
export const workspaceOpened = /** @type {Emitter<{ newMode?: string | null }>} */ (event());

/** Every asset in the media library, as the library index reads it. */
export const libraryAssets = signal(/** @type {MediaItem[]} */ ([]));

/** The uri of a library asset whose thumbnail must be re-read. */
export const libraryThumbnailInvalidated = /** @type {Emitter<{ uri: string }>} */ (event());

export { resourceReverted } from "../timeline/reverted.js";

/**
 * Follow a signal without the immediate call `subscribe` makes, for a reader
 * that only reacts to a change.
 * @template T
 * @param {Signal<T>} source
 * @param {(value: T) => void} listener
 * @returns {() => void}
 */
export const onChange = (source, listener) => {
  let seen = source.peek();
  return source.subscribe((value) => {
    if (value === seen) return;
    seen = value;
    listener(value);
  });
};

/** Publish the library index a later `library.js` reads from disk. */
export const setLibraryAssets = (/** @type {MediaItem[]} */ assets) => {
  libraryAssets.value = assets;
};

/** Ask a library view to re-read one asset's thumbnail. */
export const invalidateLibraryThumbnail = (/** @type {string} */ uri) => {
  libraryThumbnailInvalidated.emit({ uri });
};

let workspaceWasOpened = false;

adminConfig.subscribe((config) => {
  if (workspaceWasOpened || config === null) return;
  workspaceWasOpened = true;
  workspaceOpened.emit({ newMode: null });
});

onChange(files.changed, () => {
  contentIndexChanged.value = contentIndexChanged.peek().slice();
  contentChanged.emit({});
});

onChange(canUndo, () => {
  undoChanged.value = undoChanged.peek() + 1;
});

onChange(canRedo, () => {
  undoChanged.value = undoChanged.peek() + 1;
});
