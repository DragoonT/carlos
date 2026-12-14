/**
 * The Results page's numbers as pure functions of the social records: the
 * period's four headline stats against the period before, the monthly
 * follower counts, what works against the account's average, and the posts
 * ranked by reach. No DOM, no `the app`.
 */
import { buildCuts, engagementRate, latestSnapshot } from "../../../lib/social-metrics.js";

/** @import { AccountInsightsDay, Post, PostMetricsSnapshot, SocialProfile } from "../../../social/types.ts" */

const DAY_MS = 86_400_000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const KIND_LABEL = /** @type {Record<string, string>} */ ({ video: "Reels", carousel: "Carousels", image: "Images" });
const HIDDEN_TAGS = new Set(["instagram-sync"]);

export const PERIODS = ["7", "30", "90"];

/** @param {unknown} period */
export const periodDays = (period) => (PERIODS.includes(String(period)) ? Number(period) : 30);

/** @param {number} ms */
const dayKey = (ms) => new Date(ms).toISOString().slice(0, 10);

/** @param {unknown} iso */
const timeOf = (iso) => {
  const ms = Date.parse(String(iso || ""));
  return Number.isNaN(ms) ? null : ms;
};

/** @param {number[]} values */
const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0);

/** @param {number[]} values */
const sum = (values) => values.reduce((a, b) => a + b, 0);

/**
 * A post's reach from its latest snapshot, its views when the snapshot has no reach.
 * @param {PostMetricsSnapshot | null | undefined} snap
 */
export const reachOf = (snap) => Number(snap?.reach) || Number(snap?.views) || 0;

/** @param {Post} post */
const isPosted = (post) => post.status === "posted" && timeOf(post.postedAt) != null;

/**
 * @param {SocialProfile} profile
 * @returns {{ at: number, count: number }[]}
 */
const snapshotsOf = (profile) =>
  (profile.followerSnapshots || [])
    .map((snap) => ({ at: timeOf(snap.at), count: Number(snap.count) || 0 }))
    .filter((/** @type {{ at: number | null, count: number }} */ snap) => snap.at != null)
    .map((snap) => ({ at: /** @type {number} */ (snap.at), count: snap.count }))
    .sort((a, b) => a.at - b.at);

/**
 * The profiles' follower total at an instant: each profile's last reading
 * before it, or its first reading when it was logged later.
 * @param {SocialProfile[]} profiles
 * @param {number} at
 */
export const followerTotalAt = (profiles, at) =>
  sum(profiles.map((profile) => {
    const snaps = snapshotsOf(profile);
    if (!snaps.length) return 0;
    const before = snaps.filter((snap) => snap.at <= at);
    return (before.at(-1) ?? snaps[0]).count;
  }));

/** @param {SocialProfile[]} profiles */
const hasFollowers = (profiles) => profiles.some((profile) => snapshotsOf(profile).length > 0);

/**
 * @param {number} end ms of the window's last day
 * @param {number} days
 */
const dayKeys = (end, days) => Array.from({ length: days }, (_, i) => dayKey(end - (days - 1 - i) * DAY_MS));

/**
 * @param {Record<string, AccountInsightsDay>[]} accounts
 * @param {string} key
 * @param {"reach" | "views" | "accountsEngaged"} field
 */
const dayValue = (accounts, key, field) => sum(accounts.map((days) => Number(days[key]?.[field]) || 0));

/**
 * The accounts' reach summed over the given days.
 * @param {Record<string, AccountInsightsDay>[]} accounts
 * @param {string[]} keys
 */
export const accountReach = (accounts, keys) => sum(keys.map((key) => dayValue(accounts, key, "reach")));

/**
 * @param {Post[]} posts
 * @param {number} from
 * @param {number} to
 */
const postedBetween = (posts, from, to) =>
  posts.filter((post) => {
    const at = timeOf(post.postedAt);
    return isPosted(post) && at != null && at >= from && at < to;
  });

/**
 * @param {number} current
 * @param {number} previous
 * @param {"count" | "percent" | "points"} mode
 * @returns {{ delta: string, trend: "up" | "down" | "flat" } | null}
 */
export const deltaOf = (current, previous, mode) => {
  const diff = current - previous;
  const trend = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
  const sign = diff > 0 ? "+" : diff < 0 ? "-" : "";
  if (mode === "percent") {
    if (!previous) return null;
    return { delta: `${sign}${Math.round(Math.abs(diff / previous) * 100)}%`, trend };
  }
  if (mode === "points") return { delta: `${sign}${Math.abs(diff * 100).toFixed(1)}`, trend };
  return { delta: `${sign}${Math.abs(Math.round(diff)).toLocaleString("en-US")}`, trend };
};

/**
 * @param {Post[]} posts
 * @param {string[]} keys
 * @param {(group: Post[]) => number} fn
 */
const perDay = (posts, keys, fn) => {
  /** @type {Map<string, Post[]>} */
  const byDay = new Map();
  for (const post of posts) {
    const key = dayKey(/** @type {number} */ (timeOf(post.postedAt)));
    byDay.set(key, [...(byDay.get(key) || []), post]);
  }
  return keys.map((key) => fn(byDay.get(key) || []));
};

/** @param {Post[]} posts */
const measured = (posts) => posts.filter((post) => latestSnapshot(post));

/** @param {Post[]} posts */
const avgER = (posts) => mean(measured(posts).map((post) => engagementRate(latestSnapshot(post))));

/** @param {Post[]} posts */
const savesOf = (posts) => sum(posts.map((post) => Number(latestSnapshot(post)?.saves) || 0));

/** @param {Post[]} posts */
const postReach = (posts) => sum(posts.map((post) => reachOf(latestSnapshot(post))));

/**
 * The four headline stats of a period against the period before it, each
 * with the day by day series its sparkline draws. Reach and views come from
 * the accounts' insight days; without any day they come from the posts.
 * @param {{
 *   posts: Post[],
 *   profiles: SocialProfile[],
 *   accounts: Record<string, AccountInsightsDay>[],
 *   days: number,
 *   now: number,
 * }} input
 */
export const periodStats = ({ posts, profiles, accounts, days, now }) => {
  const span = days * DAY_MS;
  const current = dayKeys(now, days);
  const previous = dayKeys(now - span, days);
  const recent = postedBetween(posts, now - span, now + 1);
  const before = postedBetween(posts, now - 2 * span, now - span);
  const fromDays = accounts.some((account) => Object.keys(account).length > 0);

  const followers = followerTotalAt(profiles, now);
  const followersBefore = followerTotalAt(profiles, now - span);
  const reachSeries = fromDays
    ? current.map((key) => dayValue(accounts, key, "reach"))
    : perDay(recent, current, postReach);
  const reach = sum(reachSeries);
  const reachBefore = fromDays
    ? sum(previous.map((key) => dayValue(accounts, key, "reach")))
    : postReach(before);
  const views = fromDays
    ? sum(current.map((key) => dayValue(accounts, key, "views")))
    : sum(recent.map((post) => Number(latestSnapshot(post)?.views) || 0));
  const er = avgER(recent);
  const saves = savesOf(recent);

  return {
    days,
    followers: {
      value: followers,
      known: hasFollowers(profiles),
      change: deltaOf(followers, followersBefore, "count"),
      series: current.map((key) => followerTotalAt(profiles, Date.parse(`${key}T23:59:59Z`))),
    },
    reach: {
      value: reach,
      views,
      change: deltaOf(reach, reachBefore, "percent"),
      series: reachSeries,
    },
    engagement: {
      value: er,
      change: measured(recent).length && measured(before).length ? deltaOf(er, avgER(before), "points") : null,
      series: perDay(recent, current, avgER),
    },
    saves: {
      value: saves,
      change: measured(before).length ? deltaOf(saves, savesOf(before), "count") : null,
      series: perDay(recent, current, savesOf),
    },
  };
};

/**
 * The follower total at the end of each of the last `months` months, the
 * current month read at `now`.
 * @param {SocialProfile[]} profiles
 * @param {number} now
 * @param {number} [months]
 * @returns {{ label: string, value: number }[]}
 */
export const monthlyFollowers = (profiles, now, months = 6) => {
  if (!hasFollowers(profiles)) return [];
  const today = new Date(now);
  return Array.from({ length: months }, (_, i) => {
    const offset = months - 1 - i;
    const year = today.getUTCFullYear();
    const month = today.getUTCMonth() - offset;
    const end = offset === 0 ? now : Date.UTC(year, month + 1, 1) - 1;
    return { label: MONTHS[((month % 12) + 12) % 12], value: followerTotalAt(profiles, end) };
  });
};

/** @param {string} id */
const prettify = (id) => {
  const text = String(id).replace(/[-_]+/g, " ").trim();
  return text ? text[0].toUpperCase() + text.slice(1) : "";
};

/**
 * @param {{ n: number, avgViews: number }[]} rows
 * @returns {{ n: number, avgViews: number } | null}
 */
const merged = (rows) => {
  const n = sum(rows.map((row) => row.n));
  return n ? { n, avgViews: sum(rows.map((row) => row.avgViews * row.n)) / n } : null;
};

/**
 * @template {{ avgViews: number }} R
 * @param {R[]} rows
 * @returns {R | null}
 */
const best = (rows) => (rows.length ? rows.reduce((a, b) => (b.avgViews > a.avgViews ? b : a)) : null);

/**
 * What works: the average views of the best posting hour, each format, the
 * series, the best template and each topic against the account's average,
 * as ratios, strongest first.
 * @param {Post[]} posts
 * @param {{ limit?: number, templateLabel?: (id: string) => string, tz?: string }} [options] `tz`: the zone the best hour reads posting times in, the runtime's own when none is given
 * @returns {{ label: string, ratio: number, n: number }[]}
 */
export const whatWorks = (posts, { limit = 6, templateLabel = prettify, tz } = {}) => {
  const cuts = buildCuts(posts, tz);
  const pool = posts.filter((post) => isPosted(post) && latestSnapshot(post));
  const average = mean(pool.map((post) => Number(latestSnapshot(post)?.views) || 0));
  if (!average) return [];
  /** @type {{ label: string, n: number, avgViews: number }[]} */
  const rows = [];
  const hour = best(cuts.byHour);
  if (hour) rows.push({ label: `After ${String(hour.key).padStart(2, "0")}:00`, n: hour.n, avgViews: hour.avgViews });
  for (const kind of cuts.byKind) rows.push({ label: KIND_LABEL[String(kind.key)] || prettify(String(kind.key)), n: kind.n, avgViews: kind.avgViews });
  const series = merged(cuts.bySeries);
  if (series) rows.push({ label: "Series", ...series });
  const template = best(cuts.byTemplate);
  if (template) rows.push({ label: templateLabel(String(template.key)), n: template.n, avgViews: template.avgViews });
  /** @type {Map<string, number[]>} */
  const topics = new Map();
  for (const post of pool) {
    const views = Number(latestSnapshot(post)?.views) || 0;
    const topic = /** @type {{ topic?: unknown }} */ (post).topic;
    const names = new Set([...(post.tags || []), ...(typeof topic === "string" && topic ? [topic] : [])].map((tag) => String(tag).toLowerCase()));
    for (const name of names) if (!HIDDEN_TAGS.has(name)) topics.set(name, [...(topics.get(name) || []), views]);
  }
  for (const [name, views] of topics) if (views.length >= 2) rows.push({ label: prettify(name), n: views.length, avgViews: mean(views) });
  return rows
    .filter((row) => row.n > 0)
    .map((row) => ({ label: row.label, n: row.n, ratio: Math.round((row.avgViews / average) * 10) / 10 }))
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, limit);
};

/**
 * The posts of a period with a snapshot, by reach, each with its numbers and
 * its reach against the average of the lot.
 * @param {Post[]} posts
 * @param {number} from
 * @param {number} to
 */
export const rankedPosts = (posts, from, to) => {
  const rows = postedBetween(posts, from, to)
    .filter((post) => latestSnapshot(post))
    .map((post) => {
      const snap = latestSnapshot(post);
      return {
        post,
        reach: reachOf(snap),
        views: Number(snap?.views) || 0,
        likes: Number(snap?.likes) || 0,
        saves: Number(snap?.saves) || 0,
      };
    });
  const average = mean(rows.map((row) => row.reach));
  return rows
    .map((row) => ({ ...row, vsAvg: average ? row.reach / average : 0 }))
    .sort((a, b) => b.reach - a.reach);
};

/** @param {number} ratio */
export const formatRatio = (ratio) => `${(Math.round(ratio * 10) / 10).toFixed(1)}x`;
