/**
 * Social's defaults, a single JSON file at `<root>/media/_social/settings.json`.
 * A missing or unreadable file always reads as the merged defaults.
 */

import { DEFAULT_SETTINGS, DEFAULT_ELEMENT_TOGGLES, resolveCta as resolveDefaultCta } from "../../lib/social-settings.js";
import { SETTINGS_FILE, readText, writeText } from "./storage.js";

/** @import { SocialSettings } from "../types.ts" */

export const SETTINGS_PATH = SETTINGS_FILE;

/** @param {Partial<SocialSettings> | null} raw @returns {SocialSettings} */
const merge = (raw) => /** @type {SocialSettings} */ ({
  defaultProfileId: raw?.defaultProfileId || "",
  cta: { ...DEFAULT_SETTINGS.cta, ...(raw?.cta || {}) },
  elementDefaults: { ...DEFAULT_ELEMENT_TOGGLES, ...(raw?.elementDefaults || {}) },
  seoKeywords: Array.isArray(raw?.seoKeywords) ? raw.seoKeywords : [],
  savedReplies: Array.isArray(raw?.savedReplies) ? raw.savedReplies : [],
});

/** Read settings, merged over defaults. */
export const getSettings = async () => {
  try {
    const source = await readText(SETTINGS_FILE);
    if (source === null) return merge(null);
    return merge(/** @type {Partial<SocialSettings>} */ (JSON.parse(source)));
  } catch {
    return merge(null);
  }
};

/** Persist settings, merged over defaults first. @param {Partial<SocialSettings>} next */
export const saveSettings = async (next) => {
  await writeText(SETTINGS_FILE, JSON.stringify(merge(next), null, 2));
};

/** Resolve the CTA text: explicit input wins, else the enabled default. */
export const resolveCta = resolveDefaultCta;
