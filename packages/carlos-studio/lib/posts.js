/**
 * The order posts are shown in wherever a list of them is short: scheduled
 * first, soonest first; then drafts; then the rest, most recently updated
 * first. Pure, shared by the social sidebar and the studio home page.
 */

/** @import { Post } from "../social/types.ts" */

/** @param {Post} p */
const statusRank = (p) => (p.status === "scheduled" ? 0 : p.status === "draft" ? 1 : 2);

/** @param {Post[]} posts @param {number} [limit] */
export const rankPosts = (posts, limit = Infinity) =>
  [...posts].sort((a, b) => {
    const sa = statusRank(a), sb = statusRank(b);
    if (sa !== sb) return sa - sb;
    if (a.status === "scheduled" && b.status === "scheduled") return (a.scheduledAt || "9999") < (b.scheduledAt || "9999") ? -1 : 1;
    return (b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1;
  }).slice(0, limit);
