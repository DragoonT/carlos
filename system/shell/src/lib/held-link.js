/**
 * @file The held link: what a frame's console line says about a touch long press on a link, and
 * which rows the link sheet shows in a normal and a private tab. Nothing here touches the page or
 * the backend.
 */

/** The longest link the shell takes from a page, in characters. */
export const MAX_LINK_LENGTH = 8192;

/** @typedef {"new-tab" | "background" | "private" | "read-later" | "copy" | "share"} LinkRow */

/**
 * A frame's held-link report, when the line is this token's and carries an http(s) address; null
 * otherwise.
 * @param {string} token
 * @param {unknown} message
 * @returns {{ url: string, title: string } | null}
 */
export const heldLink = (token, message) => {
  if (typeof message !== "string" || token.length === 0 || !message.startsWith(token)) return null;
  let value;
  try {
    value = JSON.parse(message.slice(token.length));
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = /** @type {Record<string, unknown>} */ (value);
  if (typeof record.hold !== "string" || record.hold.length === 0 || record.hold.length > MAX_LINK_LENGTH) return null;
  let url;
  try {
    url = new URL(record.hold);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  const title = typeof record.text === "string" ? record.text.trim().slice(0, 200) : "";
  return { url: record.hold, title };
};

/**
 * The link sheet's rows in order: a private tab drops the private and read later rows.
 * @param {{ isPrivate?: boolean }} [options]
 * @returns {LinkRow[]}
 */
export const linkRows = (options = {}) => {
  const isPrivate = options !== null && typeof options === "object" && options.isPrivate === true;
  return isPrivate
    ? ["new-tab", "background", "copy", "share"]
    : ["new-tab", "background", "private", "read-later", "copy", "share"];
};
