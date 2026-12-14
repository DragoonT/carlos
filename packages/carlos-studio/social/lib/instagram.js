/**
 * The guarded bridge to Instagram. Instagram is not part of this package, so
 * the `instagram` controller comes from the host: the app supplies it through
 * `configureHost({ social: { providers: { instagram } } })`. A missing provider
 * (or one that throws) answers null, and a test supplies its fake through
 * `setInstagramLoader`.
 */

import { getSocial } from "../../host/index.js";

/** @import { InstagramApi } from "../types.ts" */

/** @typedef {() => Promise<{ instagram: InstagramApi }>} InstagramLoader */
/** @typedef {{ providers?: { instagram?: InstagramApi } } | null} SocialHost */

/** @type {InstagramLoader | null} */
let override = null;

/**
 * Replace the module loader, for a test's fake controller.
 * @param {InstagramLoader | null} loader
 * @returns {void}
 */
export const setInstagramLoader = (loader) => {
  override = loader;
};

/**
 * The provider's controller, or null when the host supplied none.
 * @returns {InstagramApi | null}
 */
export const instagramProvider = () => {
  const host = /** @type {SocialHost} */ (/** @type {unknown} */ (getSocial()));
  return host?.providers?.instagram ?? null;
};

/**
 * The `instagram` controller, or null when the host supplied no provider (a
 * test, or an app without the extension).
 * @returns {Promise<InstagramApi | null>}
 */
export const loadInstagram = async () => {
  if (!override) {
    try {
      return instagramProvider();
    } catch {
      return null;
    }
  }
  try {
    const module = await override();
    return /** @type {InstagramApi} */ (/** @type {unknown} */ (module.instagram));
  } catch {
    return null;
  }
};
