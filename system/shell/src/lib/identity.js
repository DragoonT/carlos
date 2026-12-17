/**
 * @file Which Chrome identity a site gets: the machine's own form by default (mobile on a phone,
 * desktop on a desktop), a built-in desktop default for such a site as WhatsApp Web, or the
 * person's per-host choice kept in the setting row's `siteAgents`.
 */

/** Sites that only work with the desktop identity even on a phone. */
export const DEFAULT_SITE_AGENTS = Object.freeze({
  "web.whatsapp.com": "desktop",
});
/** @type {Readonly<Record<string, string>>} */
const BUILT_IN = DEFAULT_SITE_AGENTS;

/**
 * The agent a host gets: the person's choice for the host or a parent domain, else a built-in
 * default for it or a parent, else the machine's default.
 * @param {string} host
 * @param {Readonly<Record<string, unknown>>} siteAgents
 * @param {"mobile" | "desktop"} fallback
 * @returns {"mobile" | "desktop"}
 */
export const siteAgentFor = (host, siteAgents, fallback) => {
  const name = host.toLowerCase();
  const parts = name.split(".");
  for (let at = 0; at < parts.length; at += 1) {
    const candidate = parts.slice(at).join(".");
    const stored = siteAgents[candidate];
    if (stored === "mobile" || stored === "desktop") return stored;
    if (Object.prototype.hasOwnProperty.call(BUILT_IN, candidate)) return BUILT_IN[candidate] === "mobile" ? "mobile" : "desktop";
  }
  return fallback === "desktop" ? "desktop" : "mobile";
};
