/**
 * The social unit's defaults and the CTA resolution over them, shared by the
 * units that compose posts: social owns the stored document, studio needs the
 * same shape when social is not installed at all.
 */

export const DEFAULT_ELEMENT_TOGGLES = { "title-reminder": true, "branding": true };

export const DEFAULT_SETTINGS = {
  defaultProfileId: "",
  cta: { enabled: true, text: "Follow for more 🌍", handle: "" },
  elementDefaults: { ...DEFAULT_ELEMENT_TOGGLES },
  seoKeywords: [],
  savedReplies: [],
};

/** @param {{ cta?: { enabled?: boolean, text?: string } } | null | undefined} settings @param {string} [inputCta] */
export const resolveCta = (settings, inputCta) => {
  if (typeof inputCta === "string" && inputCta.trim()) return inputCta.trim();
  return settings?.cta?.enabled ? settings.cta.text : "";
};
