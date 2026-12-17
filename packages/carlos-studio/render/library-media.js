/**
 * @file A clip whose source is the person's media library (`/library/<hash>`) is served on the app's
 * origin at `/.carlos/media/<hash>`, not in the project's folder; every reader of a clip's bytes (the
 * editor's preview, the filmstrip, the renderer, the mixdown) asks here first.
 */

/**
 * The app origin's address of a library source, or null for any other source.
 * @param {string} src
 * @returns {string | null}
 */
export const libraryMediaUrl = (src) => {
  const match = /^\/library\/([a-f0-9]+)$/i.exec(String(src || ""));
  return match ? `/.carlos/media/${match[1]}` : null;
};

/**
 * A library source's bytes, or null when the source is not one or cannot be read.
 * @param {string} src
 * @returns {Promise<Blob | null>}
 */
export const fetchLibraryBlob = async (src) => {
  const url = libraryMediaUrl(src);
  if (url === null) return null;
  const res = await fetch(url).catch(() => null);
  return res?.ok ? await res.blob() : null;
};
