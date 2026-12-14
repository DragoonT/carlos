/**
 * Studio's view of the media library: a small interface the host supplies
 * through `configureHost({ library })`, with Studio's own stubs when the app
 * has no library. The library's content-addressed store, importers and
 * transcripts live outside this package; this file only forwards.
 */

import { getLibrary } from "./host/index.js";

/** @import { LibraryItem } from "./host/types.ts" */

/**
 * Bring a file into the library and answer its Studio address.
 * @param {Blob & { name?: string }} file
 * @returns {Promise<string>}
 */
export const importToLibrary = async (file) => {
  const library = getLibrary();
  return library === null ? "" : await library.importToLibrary(file);
};

/**
 * Delete one library asset, its companions and its transcript sidecar. Takes
 * a hash or a file:/// address, and answers how many entries it removed.
 * @param {string} hashOrUri
 * @returns {Promise<number>}
 */
export const removeFromLibrary = async (hashOrUri) => {
  const library = getLibrary();
  return library === null ? 0 : await library.removeFromLibrary(hashOrUri);
};

/**
 * Every library asset as a picker row.
 * @returns {Promise<LibraryItem[]>}
 */
export const mediaItems = async () => {
  const library = getLibrary();
  return library === null ? [] : await library.mediaItems();
};

/**
 * The library hash a Studio file address names, or null when it is outside
 * the library or names no binary.
 * @param {string} uri
 * @returns {string | null}
 */
export const libraryHashFromUri = (uri) => {
  const library = getLibrary();
  return library === null ? null : library.libraryHashFromUri(uri);
};

/**
 * The transcript of an asset, or null.
 * @param {string} hashOrUri
 * @returns {Promise<unknown | null>}
 */
export const readTranscript = async (hashOrUri) => {
  const library = getLibrary();
  return library === null ? null : await library.readTranscript(hashOrUri);
};

/**
 * The importer a URL resolves to, or null when the host has no importers.
 * @param {string} url
 * @returns {string | null}
 */
export const importerFor = (url) => {
  const library = getLibrary();
  return library?.importerFor === undefined ? null : library.importerFor(url);
};

/**
 * Run an importer; null when the host has none.
 * @param {string | null} id
 * @param {{ url: string, mode?: string }} options
 */
export const runImporter = async (id, options) => {
  const library = getLibrary();
  return library?.runImporter === undefined ? null : await library.runImporter(id, options);
};

/**
 * The library's generate actions as its own signal holds them (`items.value`),
 * or an empty list when the host has none. The properties editor reads it the
 * same way it read `@lightstart/library`'s `generateActions`.
 */
export const generateActions = {
  get items() {
    const library = getLibrary();
    if (library?.generateActions !== undefined) return library.generateActions.items;
    return { value: [] };
  },
};

/** Importers are not ported into Studio's library helpers. */
export const importerAvailable = () => false;

/** Post stats are not ported into Studio's library helpers. */
export const fetchPostStats = async () => null;
