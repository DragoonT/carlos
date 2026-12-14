/**
 * The comments inbox as plain data: whether a profile answered a comment,
 * the comments of several published posts as one list, the counts the tabs
 * and the nav badge show, the list grouped back by post, and a comment's age
 * in the short form the rows draw.
 */

/** @import { CommentGroup, CommentInboxTarget, CommentItem, CommentsInbox, SocialProfile } from "../types.ts" */
/** @import { InstagramComment } from "../types.ts" */

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const WEEK_MS = 7 * DAY_MS;

/** The tabs of the Comments page, in order. */
export const COMMENT_TABS = /** @type {const} */ (["unanswered", "all", "hidden"]);

/** @param {unknown} handle */
const handleKey = (handle) => String(handle || "").trim().replace(/^@+/, "").toLowerCase();

/** @param {string | null | undefined} iso */
const timeOf = (iso) => Date.parse(String(iso || ""));

/**
 * The key a post's comments on one profile are filed under.
 * @param {string} postId
 * @param {string} profileId
 */
export const commentKey = (postId, profileId) => `${postId}:${profileId}`;

/**
 * Whether the profile itself wrote the comment.
 * @param {InstagramComment} comment
 * @param {Pick<SocialProfile, "handle" | "instagramAccountId">} profile
 * @returns {boolean}
 */
export const isFromProfile = (comment, profile) => {
  const from = comment.from;
  if (from?.id && profile.instagramAccountId && from.id === profile.instagramAccountId) return true;
  const name = handleKey(from?.username || comment.username);
  return Boolean(name) && name === handleKey(profile.handle);
};

/**
 * Whether the profile replied to the comment in its thread.
 * @param {InstagramComment} comment
 * @param {Pick<SocialProfile, "handle" | "instagramAccountId">} profile
 * @returns {boolean}
 */
export const isAnswered = (comment, profile) => (comment.replies?.data || []).some((reply) => isFromProfile(reply, profile));

/**
 * Every top-level comment of the targets, newest first, leaving out the ones
 * the profile wrote. `privateReplies` names the comments answered by a
 * private reply, which leaves no trace in the thread.
 * @param {CommentInboxTarget[]} targets
 * @param {Record<string, InstagramComment[] | undefined>} byKey
 * @param {{ privateReplies?: Record<string, unknown> }} [options]
 * @returns {CommentItem[]}
 */
export const flattenComments = (targets, byKey, { privateReplies = {} } = {}) => {
  /** @type {CommentItem[]} */
  const items = [];
  for (const { post, profile } of targets)
    for (const comment of byKey[commentKey(post.id, profile.id)] || []) {
      if (isFromProfile(comment, profile)) continue;
      items.push({
        postId: post.id,
        profileId: profile.id,
        post,
        profile,
        comment,
        answered: isAnswered(comment, profile) || Boolean(comment.id && privateReplies[comment.id]),
        hidden: Boolean(comment.hidden),
      });
    }
  const at = (/** @type {CommentItem} */ item) => timeOf(item.comment.timestamp) || 0;
  return items.sort((a, b) => at(b) - at(a));
};

/**
 * @param {CommentItem} item
 * @returns {boolean}
 */
export const isOpen = (item) => !item.answered && !item.hidden;

/**
 * The inbox the list makes: the items with their counts.
 * @param {CommentItem[]} items
 * @returns {CommentsInbox}
 */
export const summarizeComments = (items) => {
  const open = items.filter(isOpen);
  return {
    items,
    unanswered: open.length,
    hidden: items.filter((item) => item.hidden).length,
    posts: new Set(open.map((item) => item.postId)).size,
  };
};

/**
 * The items one tab lists.
 * @param {CommentItem[]} items
 * @param {string} tab
 * @returns {CommentItem[]}
 */
export const itemsForTab = (items, tab) => {
  if (tab === "hidden") return items.filter((item) => item.hidden);
  if (tab === "all") return items;
  return items.filter(isOpen);
};

/**
 * The items per post, in the order each post first appears.
 * @param {CommentItem[]} items
 * @returns {CommentGroup[]}
 */
export const groupByPost = (items) => {
  /** @type {Map<string, CommentGroup>} */
  const groups = new Map();
  for (const item of items) {
    const group = groups.get(item.postId);
    if (group) group.items.push(item);
    else groups.set(item.postId, { postId: item.postId, post: item.post, items: [item] });
  }
  return [...groups.values()];
};

/**
 * How long ago a comment was written: `5m`, `2h`, `3d`, `2w`. Empty for a
 * time that does not parse.
 * @param {string | null | undefined} iso
 * @param {number} now
 * @returns {string}
 */
export const commentAge = (iso, now) => {
  const at = timeOf(iso);
  if (!Number.isFinite(at)) return "";
  const ms = Math.max(0, now - at);
  if (ms < HOUR_MS) return `${Math.max(1, Math.floor(ms / MINUTE_MS))}m`;
  if (ms < DAY_MS) return `${Math.floor(ms / HOUR_MS)}h`;
  if (ms < WEEK_MS) return `${Math.floor(ms / DAY_MS)}d`;
  return `${Math.floor(ms / WEEK_MS)}w`;
};
