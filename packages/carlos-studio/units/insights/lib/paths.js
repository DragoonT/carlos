/**
 * The insights unit's record paths. Goals, achievements and the progression
 * override sit under the workspace's `media/_social/`, where the old Studio
 * kept them; the weekly reviews are markdown notes under `reviews/`.
 */

export const SOCIAL_ROOT = "media/_social";
export const REVIEWS_DIR = "reviews";

/** @param {string} name */
export const socialPath = (name) => `${SOCIAL_ROOT}/${name}`;
