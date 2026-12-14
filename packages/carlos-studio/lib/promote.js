/**
 * Promote winners: standardize what worked. v1 appends a winning post's hook
 * to the strategy hooks library under a "## From posts" section. This module
 * is the line and the record edit; the studio controller writes it as one
 * undo step (`saveHookToLibrary`).
 */

export const HOOKS_LIBRARY_PATH = "strategy/hooks-library";
const SECTION = "## From posts";

/**
 * @param {string} body
 * @param {string} line
 */
const appendToSection = (body, line) => {
  const lines = String(body || "").split("\n");
  const start = lines.findIndex((l) => l.trim() === SECTION);
  if (start === -1) {
    const trimmed = String(body || "").trimEnd();
    return `${trimmed ? `${trimmed}\n\n` : ""}${SECTION}\n\n${line}\n`;
  }
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++)
    if (/^##\s/.test(lines[i])) { end = i; break; }
  while (end > start + 1 && !lines[end - 1].trim()) end--;
  lines.splice(end, 0, ...(end === start + 1 ? ["", line] : [line]));
  return lines.join("\n");
};

/**
 * The library line for a post's hook, with its views when given; throws when
 * the post has no hook.
 * @param {{ id?: string, title?: string, hook?: unknown }} post
 * @param {{ views?: string | number }} [opts]
 * @returns {string}
 */
export const hookLibraryLine = (post, { views } = {}) => {
  const hook = String(post.hook || "").trim();
  if (!hook) throw new Error("This post has no hook to save.");
  const stats = views != null ? `, ${views} views` : "";
  return `- "${hook}" (from ${post.title || "Untitled"}${stats})`;
};

/**
 * The hooks library record with `line` under "## From posts", titled and
 * tagged when it was not yet; unchanged when it already holds the line.
 * @param {Record<string, unknown>} record
 * @param {string} line
 */
export const withHookLine = (record, line) => {
  record.title ||= "Hooks Library";
  record.type ||= "strategy";
  record.tags ||= ["strategy"];
  const body = String(record.body || "");
  if (body.includes(line)) return record;
  record.body = appendToSection(body, line);
  return record;
};
