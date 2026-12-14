/**
 * Studio's media library, imported by name: `importToLibrary` takes the
 * `{ blob, name }` shape the controllers pass and answers its address and
 * size beside the library's own readers.
 */
import { importToLibrary as writeToLibrary, libraryHashFromUri, mediaItems, readTranscript } from "../library.js";

/**
 * Bring a file into Studio's library; answers its address and size.
 * @param {{ blob: Blob, name?: string, metadata?: Record<string, unknown> }} args
 * @returns {Promise<{ uri: string, size: number, existed: boolean, name: string }>}
 */
export const importToLibrary = async ({ blob, name }) => {
  const file = name === undefined ? blob : new File([blob], name, { type: blob.type });
  const uri = await writeToLibrary(file);
  return { uri, size: blob.size, existed: false, name: name ?? "" };
};

export const library = { importToLibrary, libraryHashFromUri, mediaItems, readTranscript };
