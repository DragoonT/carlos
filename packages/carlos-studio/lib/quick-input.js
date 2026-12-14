/**
 * What the sidebar's quick box was given: nothing, a link to a social post, a
 * plain link, or words to search the library with.
 */

const SOCIAL_HOSTS = ["youtube.com", "youtu.be", "instagram.com", "tiktok.com", "x.com", "twitter.com", "vimeo.com", "facebook.com", "fb.watch", "reddit.com"];

/**
 * A link to a post on a social or video platform, which needs a page
 * extractor rather than a plain fetch.
 * @param {unknown} url
 * @returns {boolean}
 */
const isSocialUrl = (url) => {
  if (!/^https?:\/\//i.test(String(url || ""))) return false;
  try {
    const host = new URL(String(url)).hostname.toLowerCase();
    return SOCIAL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
};

/** @param {unknown} raw */
export const isImportInput = (raw) => /^https?:\/\//i.test(String(raw || "").trim());

/**
 * @param {unknown} raw
 * @returns {{ kind: "empty" } | { kind: "social-url" | "url", url: string } | { kind: "query", text: string }}
 */
export const classifyInput = (raw) => {
  const value = String(raw || "").trim();
  if (!value) return { kind: "empty" };
  if (isImportInput(value)) return { kind: isSocialUrl(value) ? "social-url" : "url", url: value };
  return { kind: "query", text: value };
};
