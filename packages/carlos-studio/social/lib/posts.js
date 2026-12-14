/**
 * What a list of posts says about itself: counts, groupings and the small
 * derivations more than one view needs. Pure; the posts arrive as an argument
 * and the social controller is where they come from.
 */

/** @import { Post } from "../types.ts" */

/**
 * How many posts name each profile, keyed by profile id. A post counted once
 * per profile it targets, and a post targeting none counts nowhere.
 * @param {Post[]} posts
 * @returns {Record<string, number>}
 */
export const postCountsByProfile = (posts) => {
  /** @type {Record<string, number>} */
  const counts = {};
  for (const post of posts || [])
    for (const id of post.profileIds || []) counts[id] = (counts[id] || 0) + 1;
  return counts;
};

/**
 * Every series a post belongs to, in the order first seen, so the editor can
 * offer the ones already in use.
 * @param {Post[]} posts
 * @returns {string[]}
 */
export const seriesNames = (posts) => {
  /** @type {string[]} */
  const names = [];
  for (const post of posts || [])
    if (typeof post.series === "string" && post.series && !names.includes(post.series)) names.push(post.series);
  return names;
};
