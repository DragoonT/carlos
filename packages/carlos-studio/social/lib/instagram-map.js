/**
 * The social unit's posts and profiles mapped onto what an Instagram publisher
 * takes and answers: the publish kind and request, the reasons a post cannot
 * publish yet, the stages the editor draws, a synced media node as a post,
 * media and account insights, and the comments new since a visit. Pure: no
 * no host, no DOM.
 */

import { getPlatform } from "./platforms.js";

/** @import { Post, SocialProfile, PostMetricsSnapshot, Placement, Publication, PublishStage, AccountInsightsDay } from "../types.ts" */

const MAX_MENTIONS = 20;
const MIN_CAROUSEL_ITEMS = 2;
const MAX_CAROUSEL_ITEMS = 10;
const VIDEO_RE = /\.(mp4|mov|webm)$/i;
const HASHTAG_RE = /(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+/gu;
const MENTION_RE = /(?<![\p{L}\p{N}_.@])@[A-Za-z0-9._]+/gu;

/** @type {Record<string, string>} */
const ACCOUNT_STATUS_BLOCKERS = {
  expired: "The Instagram connection expired. Reconnect the account.",
  revoked: "Instagram access was removed for this account. Reconnect it.",
};

/** @type {Record<string, PublishStage>} */
const STAGE_BY_STEP = {
  converting: "hosting",
  hosting: "hosting",
  "creating-children": "container",
  "waiting-children": "container",
  "creating-container": "container",
  "waiting-container": "processing",
  publishing: "publishing",
  "fetching-permalink": "publishing",
  releasing: "publishing",
  done: "done",
};

/** @type {Array<{ id: PublishStage, label: string }>} */
export const PUBLISH_STAGES = [
  { id: "hosting", label: "Hosting" },
  { id: "container", label: "Container" },
  { id: "processing", label: "Processing" },
  { id: "publishing", label: "Publishing" },
];

/** @param {string} text */
const hashtagsIn = (text) => text.match(HASHTAG_RE) || [];

/** @param {string} text */
const mentionsIn = (text) => text.match(MENTION_RE) || [];

/** @param {string} tag */
const asHashtag = (tag) => `#${String(tag).replace(/\s+/g, "").replace(/^#+/, "")}`;

/** @param {Post} post @param {number} i */
const slideCaption = (post, i) => (post.perSlideCaptions ? post.slideCaptions[i] || "" : "");

/** @param {string} ts */
const toIso = (ts) => {
  const ms = Date.parse(ts);
  return Number.isFinite(ms) ? new Date(ms).toISOString() : ts;
};

/** @param {unknown} url */
const permalinkKey = (url) => {
  const text = String(url || "").trim();
  const code = /instagram\.com\/(?:[^/?#]+\/)?(?:p|reels?|tv)\/([\w-]+)/i.exec(text)?.[1];
  return code || text.replace(/[?#].*$/, "").replace(/\/+$/, "");
};

/**
 * What the post publishes as on Instagram: more than one asset (or the
 * carousel format) is a carousel; one video is a story, a feed video or a
 * reel by placement; one image is a story or an image.
 * @param {Post} post
 * @returns {"image" | "carousel" | "reel" | "story"}
 */
export const publishKind = (post) => {
  if (post.format === "carousel" || post.assets.length > 1) return "carousel";
  const story = post.placement === "story";
  if (VIDEO_RE.test(post.assets[0] || "")) return story ? "story" : "reel";
  return story ? "story" : "image";
};

/**
 * The Instagram caption: the post's Instagram override or its body, with the
 * profile's default hashtags the caption lacks appended on a new line, as
 * many as keep it within the platform's caption and hashtag limits.
 * @param {Post} post
 * @param {SocialProfile} profile
 * @returns {string}
 */
export const buildCaption = (post, profile) => {
  const { captionLimit, hashtagLimit } = getPlatform("instagram");
  const caption = String(post.captions.instagram || post.body || "").trim();
  const present = new Set(hashtagsIn(caption).map((t) => t.toLowerCase()));
  let tagCount = hashtagsIn(caption).length;
  /** @type {string[]} */
  const extra = [];
  for (const tag of profile.defaultHashtags.map(asHashtag)) {
    const key = tag.toLowerCase();
    if (tag.length < 2 || present.has(key)) continue;
    const next = [caption, [...extra, tag].join(" ")].filter(Boolean).join("\n");
    if (tagCount + 1 > hashtagLimit || next.length > captionLimit) break;
    present.add(key);
    extra.push(tag);
    tagCount++;
  }
  return [caption, extra.join(" ")].filter(Boolean).join("\n").trim();
};

/**
 * What in a caption Instagram rejects: its length, its hashtag count and its
 * mention count against the platform limits.
 * @param {string} caption
 * @returns {string[]}
 */
export const captionIssues = (caption) => {
  const { captionLimit, hashtagLimit } = getPlatform("instagram");
  const text = String(caption || "");
  const hashtags = hashtagsIn(text).length;
  const mentions = mentionsIn(text).length;
  /** @type {string[]} */
  const issues = [];
  if (text.length > captionLimit) issues.push(`The caption has ${text.length} characters. Instagram allows ${captionLimit}.`);
  if (hashtags > hashtagLimit) issues.push(`The caption has ${hashtags} hashtags. Instagram allows ${hashtagLimit}.`);
  if (mentions > MAX_MENTIONS) issues.push(`The caption mentions ${mentions} accounts. Instagram allows ${MAX_MENTIONS}.`);
  return issues;
};

/**
 * Why the post cannot publish to the profile now, as plain sentences; empty
 * when it can.
 * @param {{ post: Post, profile: SocialProfile, account?: { id: string, status: string } | null, quota?: { used: number, total: number } | null }} args
 * @returns {string[]}
 */
export const publishBlockers = ({ post, profile, account, quota }) => {
  /** @type {string[]} */
  const out = [];
  if (profile.platform !== "instagram") out.push("This profile is not an Instagram account.");
  if (!account) out.push("Connect the Instagram account first.");
  else if (account.status !== "active") out.push(ACCOUNT_STATUS_BLOCKERS[account.status] || "The Instagram account is not active. Reconnect it.");
  const count = post.assets.length;
  const kind = publishKind(post);
  if (!count && !post.remoteMedia) out.push("Add an image or a video to the post.");
  if (post.placement === "story" && kind === "carousel") out.push("A story takes one image or one video, not a carousel.");
  else if (kind === "carousel" && count && (count < MIN_CAROUSEL_ITEMS || count > MAX_CAROUSEL_ITEMS))
    out.push(`A carousel takes ${MIN_CAROUSEL_ITEMS} to ${MAX_CAROUSEL_ITEMS} items. This one has ${count}.`);
  if (post.placement !== "story") out.push(...captionIssues(buildCaption(post, profile)));
  if (quota && quota.used >= quota.total)
    out.push(`The account used its ${quota.total} posts for the last 24 hours. Try again later.`);
  return out;
};

/**
 * The publish request for the package's publisher: the kind, the caption
 * (none for a story), the items with each slide's caption as its alt text
 * when per-slide captions are on, the cover, and whether a reel is shared to
 * the feed (every single video is a reel; the Reel placement keeps it out of
 * the feed).
 * @param {{ post: Post, profile: SocialProfile, account: { id: string }, items: Array<{ blob: Blob, mime: string, alt?: string }>, cover?: { blob: Blob, mime: string } | null }} args
 */
export const toPublishRequest = ({ post, profile, account, items, cover }) => {
  const kind = publishKind(post);
  /** @type {{ cover?: { blob: Blob, mime: string }, shareToFeed?: boolean }} */
  const options = {};
  if (cover) options.cover = cover;
  if (kind === "reel") options.shareToFeed = post.placement !== "reel";
  return {
    accountId: account.id,
    kind,
    items: items.map((item, i) => {
      const alt = item.alt || slideCaption(post, i);
      return alt ? { ...item, alt } : item;
    }),
    caption: kind === "story" ? "" : buildCaption(post, profile),
    options,
  };
};

/**
 * The editor's stage for one of the package's publish steps.
 * @param {string} step
 * @returns {PublishStage}
 */
export const stageOf = (step) => STAGE_BY_STEP[step] || "hosting";

/**
 * @param {{ media_type?: string, media_product_type?: string }} node
 * @returns {"image" | "carousel" | "reel" | "story"}
 */
const nodeKind = (node) => {
  if (node.media_product_type === "STORY") return "story";
  if (node.media_product_type === "REELS") return "reel";
  if (node.media_type === "CAROUSEL_ALBUM") return "carousel";
  return node.media_type === "VIDEO" ? "reel" : "image";
};

/**
 * A media node from the account's media list as the fields of a posted post,
 * for `newPost()`: the caption as body and title, the permalink as the
 * profile's posted URL and publication, the remote media in place of assets.
 * @param {{ id: string, caption?: string, media_type?: string, media_product_type?: string, media_url?: string, thumbnail_url?: string, permalink?: string, timestamp?: string, children?: { data: Array<{ media_url?: string, thumbnail_url?: string }> } }} node
 * @param {SocialProfile} profile
 * @param {string} [now]
 * @returns {Partial<Post>}
 */
export const mediaNodeToPost = (node, profile, now = new Date().toISOString()) => {
  const caption = String(node.caption || "");
  const publishedAt = node.timestamp ? toIso(node.timestamp) : now;
  const permalink = node.permalink || "";
  const firstLine = caption.split("\n").map((line) => line.trim()).find(Boolean) || "";
  const firstChild = node.children?.data[0];
  /** @type {Placement} */
  const placement = node.media_product_type === "REELS" ? "reel" : node.media_product_type === "STORY" ? "story" : "feed";
  /** @type {Publication} */
  const publication = { mediaId: node.id, ...(permalink ? { permalink } : {}), publishedAt, kind: nodeKind(node) };
  return {
    title: firstLine.slice(0, 80) || `Instagram ${publishedAt.slice(0, 10)}`,
    body: caption,
    status: "posted",
    postedAt: publishedAt,
    format: node.media_type === "CAROUSEL_ALBUM" ? "carousel" : "single",
    placement,
    profileIds: [profile.id],
    assets: [],
    remoteMedia: {
      id: node.id,
      mediaType: node.media_type || "",
      thumbnailUrl: node.thumbnail_url || node.media_url || firstChild?.thumbnail_url || firstChild?.media_url || "",
      permalink,
      ...(node.media_url ? { mediaUrl: node.media_url } : {}),
      fetchedAt: now,
    },
    postedUrls: permalink ? { [profile.id]: permalink } : {},
    publications: { [profile.id]: publication },
    tags: ["instagram-sync"],
  };
};

/**
 * The post a media node already belongs to: the one whose publication holds
 * its media id, else the one whose posted URLs include its permalink (the
 * same shortcode under `/p/` or `/reel/`, with or without a query), else null.
 * @template {Post} P
 * @param {P[]} posts
 * @param {{ id: string, permalink?: string }} node
 * @returns {P | null}
 */
export const matchPublication = (posts, node) => {
  const byMedia = posts.find((post) => Object.values(post.publications).some((pub) => pub.mediaId === node.id));
  if (byMedia) return byMedia;
  if (!node.permalink) return null;
  const key = permalinkKey(node.permalink);
  return posts.find((post) => Object.values(post.postedUrls).some((url) => url && permalinkKey(url) === key)) || null;
};

/**
 * A media node's insights as a metrics snapshot tagged `instagram`.
 * @param {Record<string, number | undefined>} metrics
 * @param {string} [now]
 * @returns {PostMetricsSnapshot}
 */
export const insightsToSnapshot = (metrics, now = new Date().toISOString()) => ({
  at: now,
  views: metrics.views ?? 0,
  likes: metrics.likes ?? 0,
  comments: metrics.comments ?? 0,
  saves: metrics.saved ?? metrics.saves ?? 0,
  shares: metrics.shares ?? 0,
  follows: metrics.follows ?? 0,
  ...(metrics.reach != null ? { reach: metrics.reach } : {}),
  ...(metrics.total_interactions != null ? { interactions: metrics.total_interactions } : {}),
  source: "instagram",
});

/**
 * The account insight rows keyed by day. Rows for the same day merge, so the
 * follower-count series can arrive as rows of its own.
 * @param {Array<{ day: string, [metric: string]: string | number | undefined }>} rows
 * @returns {Record<string, AccountInsightsDay>}
 */
export const accountInsightsToDays = (rows) => {
  /** @type {Record<string, AccountInsightsDay>} */
  const days = {};
  for (const row of rows) {
    const key = String(row.day).slice(0, 10);
    const day = days[key] || { reach: 0, views: 0, accountsEngaged: 0 };
    if (row.reach != null) day.reach = Number(row.reach);
    if (row.views != null) day.views = Number(row.views);
    if (row.accounts_engaged != null) day.accountsEngaged = Number(row.accounts_engaged);
    if (row.follower_count != null) day.followers = Number(row.follower_count);
    days[key] = day;
  }
  return days;
};

/**
 * @template {{ timestamp?: string }} C
 * @param {C} comment
 * @returns {C[]}
 */
const repliesOf = (comment) =>
  /** @type {{ replies?: { data: C[] } }} */ (/** @type {unknown} */ (comment)).replies?.data || [];

/**
 * The comments and replies posted after `seenAt`, flattened in thread order;
 * every one when `seenAt` is empty.
 * @template {{ timestamp?: string }} C
 * @param {C[]} list
 * @param {string | null | undefined} seenAt
 * @returns {C[]}
 */
export const newComments = (list, seenAt) => {
  const since = Date.parse(seenAt || "");
  /** @type {C[]} */
  const out = [];
  /** @param {C[]} comments */
  const walk = (comments) => {
    for (const comment of comments) {
      if (!Number.isFinite(since) || Date.parse(comment.timestamp || "") > since) out.push(comment);
      walk(repliesOf(comment));
    }
  };
  walk(list);
  return out;
};
