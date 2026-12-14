/**
 * The hook library, the `strategy/hooks-library` note, read as rows. One line
 * per hook:
 *
 *   - "The 3 beaches locals go to" | posts: 3 | reach: 2x | keep
 *
 * `posts`, `reach` and the verdict are each optional. A line the promote flow
 * appends (`- "hook" (from Post title, 1200 views)`) reads as one post. The
 * same hook on several lines is one row.
 */

/** @import { HookRow, HookStat, HookVerdict } from "../types.ts" */
/** @import { Post, PostMetricsSnapshot } from "../../../social/types.ts" */

const LINE = /^\s*[-*]\s+["“](.+?)["”]\s*(.*)$/;
const VERDICTS = new Set(["keep", "kill", "scale"]);

/**
 * The key two spellings of one hook share: trimmed, lower case.
 * @param {string} hook
 */
export const hookKey = (hook) => hook.trim().toLowerCase();

/** @param {number} n */
const round2 = (n) => Math.round(n * 100) / 100;

/**
 * @param {string} hook
 * @param {string} rest
 * @returns {HookRow}
 */
const parseLine = (hook, rest) => {
  const posts = /posts:\s*(\d+)/i.exec(rest);
  const reach = /reach:\s*(\d+(?:\.\d+)?)\s*x?/i.exec(rest);
  const verdict = rest.split("|").map((part) => part.trim().toLowerCase()).find((part) => VERDICTS.has(part)) ?? "";
  const fromPost = /^\(from\s/i.test(rest.trim());
  return {
    hook: hook.trim(),
    posts: posts ? Number(posts[1]) : fromPost ? 1 : 0,
    reach: reach ? Number(reach[1]) : null,
    verdict: /** @type {HookVerdict} */ (verdict),
  };
};

/**
 * @param {string} markdown
 * @returns {HookRow[]}
 */
export const parseHookLibrary = (markdown) => {
  /** @type {Map<string, HookRow>} */
  const rows = new Map();
  for (const line of String(markdown || "").split("\n")) {
    const match = LINE.exec(line);
    if (!match || !match[1].trim()) continue;
    const row = parseLine(match[1], match[2]);
    const seen = rows.get(hookKey(row.hook));
    if (!seen) {
      rows.set(hookKey(row.hook), row);
      continue;
    }
    seen.posts += row.posts;
    if (row.reach !== null) seen.reach = row.reach;
    if (row.verdict) seen.verdict = row.verdict;
  }
  return [...rows.values()];
};

/**
 * @param {HookRow[]} rows
 * @returns {string}
 */
export const formatHookLibrary = (rows) =>
  rows
    .map((row) => [
      `- "${row.hook}"`,
      `posts: ${row.posts}`,
      row.reach === null ? "" : `reach: ${round2(row.reach)}x`,
      row.verdict,
    ].filter(Boolean).join(" | "))
    .join("\n");

/**
 * The note's body with `row` written over the lines that hold its hook: the
 * first one replaced, the rest dropped, and the row appended when no line
 * holds it.
 * @param {string} body
 * @param {HookRow} row
 * @returns {string}
 */
export const writeHookLine = (body, row) => {
  const line = formatHookLibrary([row]);
  let written = false;
  const lines = String(body || "").split("\n").flatMap((current) => {
    const parsed = parseHookLibrary(current)[0];
    if (!parsed || hookKey(parsed.hook) !== hookKey(row.hook)) return [current];
    if (written) return [];
    written = true;
    return [line];
  });
  if (written) return lines.join("\n");
  const trimmed = String(body || "").trimEnd();
  return `${trimmed ? `${trimmed}\n` : ""}${line}\n`;
};

/**
 * Each row measured against the posts that used its hook: how many there are,
 * and their average reach against the account's (views stand in for reach on a
 * snapshot without it). A row no post used keeps the note's figures.
 * @template {Pick<Post, "hook" | "metrics">} P
 * @param {HookRow[]} rows
 * @param {P[]} posts
 * @param {(post: P) => PostMetricsSnapshot | null} latestSnapshot
 * @returns {HookStat[]}
 */
export const hookStats = (rows, posts, latestSnapshot) => {
  /** @param {P} post */
  const reachOf = (post) => {
    const snap = latestSnapshot(post);
    const value = Number(snap?.reach ?? snap?.views);
    return Number.isFinite(value) && value > 0 ? value : null;
  };
  /** @param {Array<number | null>} values */
  const average = (values) => {
    const known = /** @type {number[]} */ (values.filter((value) => value !== null));
    return known.length ? known.reduce((sum, value) => sum + value, 0) / known.length : null;
  };
  const accountAverage = average(posts.map(reachOf));
  return rows.map((row) => {
    const used = posts.filter((post) => typeof post.hook === "string" && hookKey(post.hook) === hookKey(row.hook));
    const avgReach = average(used.map(reachOf));
    return {
      ...row,
      posts: used.length || row.posts,
      reach: avgReach !== null && accountAverage ? round2(avgReach / accountAverage) : row.reach,
      avgReach: avgReach === null ? null : Math.round(avgReach),
    };
  });
};

/**
 * The strongest pattern: the highest reach among the hooks not killed, more
 * posts breaking a tie. Null when no hook has a reach.
 * @template {HookRow} R
 * @param {R[]} rows
 * @returns {R | null}
 */
export const bestHook = (rows) =>
  rows
    .filter((row) => row.verdict !== "kill" && row.reach !== null)
    .reduce((/** @type {R | null} */ best, row) => {
      if (!best) return row;
      const a = /** @type {number} */ (row.reach);
      const b = /** @type {number} */ (best.reach);
      return a > b || (a === b && row.posts > best.posts) ? row : best;
    }, null);

/** @param {number | null} ratio */
export const formatRatio = (ratio) => (ratio === null ? "" : `${ratio.toFixed(1)}x`);
