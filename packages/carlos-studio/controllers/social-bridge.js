/**
 * The social controller's handle. Social is not part of this package yet, so
 * this reads a controller the host may supply through `configureHost({ social })`
 * and answers null when it does not.
 */

import { getSocial } from "../host/index.js";

/** @import { Post, PostMetricsSnapshot, SocialExperiment, SocialProfile, SocialSettings } from "../social/types.ts" */

/**
 * The social controller members Studio reads.
 * @typedef {{
 *   $state: { subscribe: (key: string, cb: () => void) => () => void },
 *   posts: Post[],
 *   profiles: SocialProfile[],
 *   experiments: SocialExperiment[],
 *   scope: unknown,
 *   getSettings: () => Promise<SocialSettings>,
 *   getActiveProfile: () => Promise<SocialProfile | null>,
 *   listPosts: () => Post[],
 *   listProfiles: () => SocialProfile[],
 *   scopedPosts: () => Post[],
 *   scopedProfiles: () => SocialProfile[],
 *   scopedExperiments: () => SocialExperiment[],
 *   status: (id: string) => { id: string, label: string, variant: string },
 *   platform: (id: string) => { id: string, label: string, icon: string },
 *   findPostByCarousel: (slug: string) => Post | null,
 *   newPost: (args: Record<string, unknown>) => Post,
 *   savePost: (post: Post) => Promise<Post>,
 *   newProfile: (args: Record<string, unknown>) => SocialProfile,
 *   saveProfile: (profile: SocialProfile) => Promise<unknown>,
 *   blockers: (post: Post, profileId: string) => string[],
 *   latestSnapshot: (post: Post) => PostMetricsSnapshot | null,
 *   engagementRate: (snap: PostMetricsSnapshot | null) => number,
 *   experimentSummary: (experiment: SocialExperiment, posts: Post[]) => { variants: Array<{ posts: Post[] }> },
 *   buildCuts: (posts: Post[]) => unknown,
 *   kpis: (posts: Post[]) => { avgViews: number },
 *   contentKind: (post: Post) => string,
 *   getPost: (id: string) => Promise<Post | null>,
 *   commentsInbox?: () => unknown,
 *   messagesInbox?: () => unknown,
 * }} SocialController
 */

/** @returns {SocialController | null} */
export const socialController = () => /** @type {SocialController | null} */ (getSocial());

/** @returns {Promise<SocialController | null>} */
export const loadSocial = async () => socialController();
