/**
 * Studio's files: the admin folder its records live under and the `StudioFs`
 * the core reads and writes through.
 */
import { loadAdminSession, toolConfig } from "../host/index.js";
import { studioFs } from "../seams.js";

/** @import { StudioFs } from "../types.ts" */

/** @type {Promise<void> | null} */
let session = null;

/** Load the admin session once, so `toolConfig` names Studio's root. */
export const ensureSession = () => (session ??= loadAdminSession());

/** Studio's root folder, the admin folder its files live under. */
export const root = () => {
  const value = toolConfig("studio").root;
  return typeof value === "string" ? value : "";
};

/** The Studio core's files over the admin's files backend. */
export const currentFs = () => studioFs(root());

/** @type {StudioFs | null} */
let cached = null;
let cachedRoot = "";

/** The Studio fs, rebuilt when the root changes. */
export const getFs = () => {
  const value = root();
  if (cached === null || cachedRoot !== value) {
    cached = studioFs(value);
    cachedRoot = value;
  }
  return cached;
};
