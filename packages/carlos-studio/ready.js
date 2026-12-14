/**
 * Studio's start gate: the admin session and the core seams load the first
 * time a Studio or Social page is entered, never on the app's public pages.
 * `whenStudioReady()` is idempotent and answers an "unavailable" state instead
 * of rejecting when the admin's dev API is not there (a page without
 * `light serve`).
 */

import { adminConfig, dialogs } from "./host/index.js";
import { ensureSession } from "./controllers/fs.js";
import { connectStudio } from "./seams.js";

/** @typedef {{ ready: boolean, error: string }} StudioReady */

/** @type {Promise<StudioReady> | null} */
let started = null;

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @returns {Promise<StudioReady>} */
const start = async () => {
  try {
    await ensureSession();
    if (adminConfig.value === null)
      return { ready: false, error: "The admin session is unavailable, so Studio cannot read this project." };
    const error = await connectStudio();
    return error === null ? { ready: true, error: "" } : { ready: false, error };
  } catch (error) {
    return { ready: false, error: messageOf(error) };
  }
};

/**
 * The session and seams, loaded once. A missing admin session answers
 * `{ ready: false }` with a line to show; it never rejects.
 * @returns {Promise<StudioReady>}
 */
export const whenStudioReady = () => {
  started ??= start().then((state) => {
    if (!state.ready) dialogs.message(state.error, { kind: "error" });
    return state;
  });
  return started;
};
