/**
 * Pure analytics over social posts, shared by the units that read them:
 * social itself, act and data. snapshot accessors, engagement rate,
 * metrics-due detection, aggregate cuts (day / hour / format / series /
 * template) and experiment variant summaries. No DOM, no host: testable.
 */

import { dayInTz, hourInTz } from "./tz.js";
import { getObjective } from "./objectives.js";

/** @import { Post, SocialExperiment, PostMetricsSnapshot } from "../social/types.ts" */

const DAY_MS = 86400000;
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Last logged snapshot for a post, or null.
 * @param {Post | null | undefined} post
 * @returns {PostMetricsSnapshot | null}
 */
export const latestSnapshot = (post) => {
  const m = post?.metrics;
  return Array.isArray(m) && m.length ? /** @type {PostMetricsSnapshot} */ (m[m.length - 1]) : null;
};

/**
 * (likes+comments+saves+shares) / views, 0 when no views.
 * @param {PostMetricsSnapshot | null | undefined} snap
 */
export const engagementRate = (snap) => {
  if (!snap) return 0;
  const views = Number(snap.views) || 0;
  if (!views) return 0;
  const inter = (Number(snap.likes) || 0) + (Number(snap.comments) || 0)
    + (Number(snap.saves) || 0) + (Number(snap.shares) || 0);
  return inter / views;
};

/**
 * Whether a posted post is due for a metrics snapshot.
 * @param {Post | null | undefined} post
 * @param {number} [now]
 * @returns {"24h" | "7d" | null}
 */
export const metricsDue = (post, now = Date.now()) => {
  if (post?.status !== "posted" || !post.postedAt) return null;
  const postedMs = new Date(post.postedAt).getTime();
  if (!Number.isFinite(postedMs)) return null;
  const age = now - postedMs;
  const snaps = /** @type {PostMetricsSnapshot[]} */ (Array.isArray(post.metrics) ? post.metrics : []);
  if (!snaps.length) return age >= DAY_MS ? "24h" : null;
  const hasLate = snaps.some((s) => {
    const at = new Date(s.at).getTime();
    return Number.isFinite(at) && at - postedMs >= 6 * DAY_MS;
  });
  if (!hasLate && age >= 7 * DAY_MS && age <= 21 * DAY_MS) return "7d";
  return null;
};

/**
 * Content kind for cuts: carousel | video | image. A post with no assets (one
 * synced from Instagram) reads its remote media type.
 * @param {Post | null | undefined} post
 */
export const contentKind = (post) => {
  if (post?.format === "carousel") return "carousel";
  const first = /** @type {string} */ (post?.assets?.[0] || "");
  if (!first && post?.remoteMedia) return post.remoteMedia.mediaType === "VIDEO" ? "video" : "image";
  return /\.(mp4|webm|mov|mkv)$/i.test(first) ? "video" : "image";
};

/** @param {number[]} nums */
const median = (nums) => {
  if (!nums.length) return 0;
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};

/**
 * @param {unknown} key
 * @param {string} label
 * @param {Post[]} posts
 */
const summarize = (key, label, posts) => {
  const views = posts.map((p) => Number(latestSnapshot(p)?.views) || 0);
  const ers = posts.map((p) => engagementRate(latestSnapshot(p)));
  return {
    key, label,
    n: posts.length,
    avgViews: views.length ? Math.round(views.reduce((a, b) => a + b, 0) / views.length) : 0,
    medianViews: Math.round(median(views)),
    avgER: ers.length ? ers.reduce((a, b) => a + b, 0) / ers.length : 0,
  };
};

/**
 * @param {Post[]} posts
 * @param {(post: Post) => unknown} keyFn
 * @param {(key: unknown) => string} [labelFn] - key varies per cut: day/hour number, kind/series/template string
 */
const groupBy = (posts, keyFn, labelFn = (k) => String(k)) => {
  /** @type {Map<unknown, Post[]>} */
  const map = new Map();
  for (const p of posts) {
    const k = keyFn(p);
    if (k == null) continue;
    if (!map.has(k)) map.set(k, []);
    /** @type {Post[]} */ (map.get(k)).push(p);
  }
  return [...map.entries()].map(([k, group]) => summarize(k, labelFn(k), group));
};

/** @type {Array<[number, string]>} */
const HOUR_BUCKETS = [
  [0, "00–03"], [3, "03–06"], [6, "06–09"], [9, "09–12"],
  [12, "12–15"], [15, "15–18"], [18, "18–21"], [21, "21–24"],
];

/**
 * Aggregate cuts over posts that have at least one snapshot.
 * Each cut: Array<{ key, label, n, avgViews, medianViews, avgER }>.
 */
/** @param {Post[]} posts @param {string} [tz] the zone the day and hour cuts read posting times in; the runtime's own when none is given */
export const buildCuts = (posts, tz) => {
  const measured = (posts || []).filter((p) => p.status === "posted" && p.postedAt && latestSnapshot(p));
  const dayOf = (/** @type {Post} */ p) => dayInTz(/** @type {string} */ (p.postedAt), tz);
  const hourOf = (/** @type {Post} */ p) => {
    const h = hourInTz(/** @type {string} */ (p.postedAt), tz);
    return HOUR_BUCKETS.reduce((acc, [start]) => (h >= start ? start : acc), 0);
  };
  return {
    byDay: groupBy(measured, dayOf, (k) => DAY_LABELS[/** @type {number} */ (k)] || String(k))
      .sort((a, b) => Number(a.key) - Number(b.key)),
    byHour: groupBy(measured, hourOf, (k) => HOUR_BUCKETS.find(([s]) => s === k)?.[1] || String(k))
      .sort((a, b) => Number(a.key) - Number(b.key)),
    byKind: groupBy(measured, contentKind).sort((a, b) => b.avgViews - a.avgViews),
    bySeries: groupBy(measured, (p) => p.series || null).sort((a, b) => b.avgViews - a.avgViews),
    byTemplate: groupBy(measured, (p) => p.templateId || null).sort((a, b) => b.avgViews - a.avgViews),
  };
};

/**
 * Per-variant comparison for an experiment.
 * @param {SocialExperiment} experiment
 * @param {Post[]} posts
 */
export const experimentSummary = (experiment, posts) => {
  const linked = (posts || []).filter((p) => p.experimentId === experiment.id);
  const variants = (experiment.variants || []).map((v) => {
    const group = linked.filter((p) => p.variant === v);
    return { ...summarize(v, v, group), posts: group };
  });
  const known = new Set(experiment.variants || []);
  const unassigned = linked.filter((p) => !p.variant || !known.has(/** @type {string} */ (p.variant)));
  return { variants, unassigned, total: linked.length };
};

/**
 * Headline KPIs over all posts.
 * @param {Post[]} posts
 * @param {string} [tz] the zone the best day and hour read posting times in; the runtime's own when none is given
 */
export const kpis = (posts, tz) => {
  const published = (posts || []).filter((p) => p.status === "posted");
  const measured = published.filter((p) => latestSnapshot(p));
  const views = measured.map((p) => Number(latestSnapshot(p)?.views) || 0);
  const ers = measured.map((p) => engagementRate(latestSnapshot(p)));
  const cuts = buildCuts(posts, tz);
  const best = (/** @type {ReturnType<typeof summarize>[]} */ rows) => rows.length ? rows.reduce((a, b) => (b.avgViews > a.avgViews ? b : a)) : null;
  return {
    published: published.length,
    withMetrics: measured.length,
    avgViews: views.length ? Math.round(views.reduce((a, b) => a + b, 0) / views.length) : 0,
    avgER: ers.length ? ers.reduce((a, b) => a + b, 0) / ers.length : 0,
    bestDay: best(cuts.byDay),
    bestHour: best(cuts.byHour),
  };
};

/**
 * Compact number formatting: 12400 → "12.4K".
 * @param {unknown} n
 */
export const compactNumber = (n) => {
  const v = Number(n) || 0;
  if (v >= 1e6) return `${(v / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return String(v);
};

/**
 * Percent formatting for ER: 0.0423 → "4.2%".
 * @param {unknown} er
 */
export const formatER = (er) => `${((Number(er) || 0) * 100).toFixed(1)}%`;

/**
 * The post's objective mapped to its primary-metric value from the latest
 * snapshot. Null when the post has no objective or no snapshot yet.
 * @param {Post | null | undefined} post
 * @returns {{ key: string, label: string, icon: string, formatted: string } | null}
 */
export const objectiveMetric = (post) => {
  const objective = getObjective(post?.objective);
  if (!objective) return null;
  const snap = latestSnapshot(post);
  if (!snap) return null;
  const { key, label } = objective.primaryMetric;
  const formatted = key === "engagementRate"
    ? formatER(engagementRate(snap))
    : compactNumber(snap[key]);
  return { key, label, icon: objective.icon, formatted };
};
