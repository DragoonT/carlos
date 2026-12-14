/**
 * Pure growth computations: goal progress, posting streaks, milestone ladders
 * and level/score derivation. No fs, no DOM: fed with posts/profiles arrays.
 */

import { POINTS } from "../progression.js";
import { engagementRate, latestSnapshot } from "../../../lib/social-metrics.js";

/** @import { Post, SocialProfile } from "../../../social/types.ts" */
/** @import { Theme } from "../types.ts" */

/** @param {SocialProfile} profile */
export const latestFollowerCount = (profile) => {
  const snaps = profile?.followerSnapshots || [];
  return snaps.length ? Number(snaps[snaps.length - 1].count) || 0 : 0;
};

/**
 * @param {SocialProfile[]} profiles
 * @param {string|null} [profileId]
 */
export const followerTotal = (profiles, profileId = null) =>
  (profiles || [])
    .filter((p) => !profileId || p.id === profileId)
    .reduce((sum, p) => sum + latestFollowerCount(p), 0);

/**
 * @param {SocialProfile[]} profiles
 * @param {number} [days]
 * @param {number} [now]
 */
export const followerDelta = (profiles, days = 30, now = Date.now()) => {
  const cutoff = now - days * 86400000;
  let delta = 0;
  for (const profile of profiles || []) {
    const snaps = profile?.followerSnapshots || [];
    if (!snaps.length) continue;
    const latest = Number(snaps[snaps.length - 1].count) || 0;
    const past = [...snaps].reverse().find((s) => new Date(s.at).getTime() <= cutoff);
    delta += latest - (past ? Number(past.count) || 0 : Number(snaps[0].count) || 0);
  }
  return delta;
};

/** @param {Date} date */
export const isoWeekKey = (date) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
};

/**
 * @param {Date} date
 * @param {number} n
 */
const addWeeks = (date, n) => new Date(date.getTime() + n * 7 * 86400000);

/**
 * @param {string} period
 * @param {number} now
 */
const periodStart = (period, now) => {
  const date = new Date(now);
  if (period === "week") {
    const day = date.getDay() || 7;
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - (day - 1));
    return start.getTime();
  }
  if (period === "month") return new Date(date.getFullYear(), date.getMonth(), 1).getTime();
  return 0;
};

/**
 * @param {Post[]} posts
 * @param {string} period
 * @param {number} now
 */
const postedInWindow = (posts, period, now) => {
  const start = periodStart(period, now);
  return (posts || []).filter((p) => {
    if (!p.postedAt) return false;
    const at = new Date(p.postedAt).getTime();
    return Number.isFinite(at) && at >= start && at <= now;
  });
};

/** @param {Post[]} posts */
const sumLatestViews = (posts) =>
  posts.reduce((sum, p) => sum + (Number(latestSnapshot(p)?.views) || 0), 0);

/**
 * @param {{ metric: string, target: number, period: string, profileId?: string|null }} goal
 * @param {{ posts: any[], profiles: any[], now?: number }} data
 * @returns {{ current: number, target: number, pct: number }}
 */
export const goalProgress = (goal, { posts, profiles, now = Date.now() }) => {
  const scoped = goal.profileId
    ? (posts || []).filter((p) => (p.profileIds || []).includes(goal.profileId))
    : posts || [];
  let current = 0;
  if (goal.metric === "followers") current = followerTotal(profiles, goal.profileId);
  else if (goal.metric === "posts") current = postedInWindow(scoped, goal.period, now).length;
  else if (goal.metric === "views") current = sumLatestViews(postedInWindow(scoped, goal.period, now));
  else if (goal.metric === "er") {
    const windowPosts = postedInWindow(scoped, goal.period, now).filter((p) => latestSnapshot(p));
    const total = windowPosts.reduce((sum, p) => sum + engagementRate(latestSnapshot(p)), 0);
    current = windowPosts.length ? (total / windowPosts.length) * 100 : 0;
  }
  const target = Number(goal.target) || 0;
  return { current, target, pct: target > 0 ? Math.min(1, current / target) : 0 };
};

/**
 * Posting streak in consecutive ISO weeks with at least one published post.
 * The streak stays alive through the current (possibly still empty) week.
 *
 * @param {any[]} posts
 * @param {number} [now]
 * @returns {{ current: number, best: number, postedThisWeek: boolean }}
 */
export const postingStreak = (posts, now = Date.now()) => {
  const weeks = new Set(
    (posts || [])
      .filter((p) => p.postedAt)
      .map((p) => isoWeekKey(new Date(p.postedAt))),
  );
  const today = new Date(now);
  const thisWeek = isoWeekKey(today);
  const postedThisWeek = weeks.has(thisWeek);

  let current = 0;
  let cursor = postedThisWeek ? today : addWeeks(today, -1);
  while (weeks.has(isoWeekKey(cursor))) {
    current += 1;
    cursor = addWeeks(cursor, -1);
  }

  let best = 0;
  const sorted = [...weeks].sort();
  let run = 0;
  let prev = null;
  for (const key of sorted) {
    if (prev) {
      const [py, pw] = prev.split("-W").map(Number);
      const probe = addWeeks(new Date(Date.UTC(py, 0, 4 + (pw - 1) * 7)), 1);
      run = isoWeekKey(probe) === key ? run + 1 : 1;
    } else run = 1;
    best = Math.max(best, run);
    prev = key;
  }
  return { current, best, postedThisWeek };
};

/**
 * Compute every ladder rung's achieved state from real data.
 *
 * @param {Theme} theme
 * @param {{ posts: Post[], profiles: SocialProfile[], now?: number }} data
 * @returns {{ values: Record<string, number>, ladders: Array<{ category: string, label: string, icon: string, description: string, rungs: Array<{ id: string, value: number, achieved: boolean }>, current: number, next: number|null }>, streak: { current: number, best: number, postedThisWeek: boolean } }}
 */
export const milestoneState = (theme, { posts, profiles, now = Date.now() }) => {
  const published = (posts || []).filter((p) => p.postedAt);
  const streak = postingStreak(posts, now);
  /** @type {Record<string, number>} */
  const values = {
    followers: followerTotal(profiles),
    posts: published.length,
    bestViews: published.reduce((max, p) => Math.max(max, Number(latestSnapshot(p)?.views) || 0), 0),
    totalViews: sumLatestViews(published),
    streakWeeks: streak.best,
  };
  const ladders = Object.entries(theme.ladders).map(([category, rungValues]) => {
    const meta = theme.categories[category] || { label: category, icon: "circle", description: "" };
    const current = values[category] || 0;
    const rungs = rungValues.map((/** @type {number} */ value) => ({
      id: `${category}-${value}`,
      value,
      achieved: current >= value,
    }));
    const next = rungValues.find((/** @type {number} */ value) => current < value) ?? null;
    return { category, ...meta, rungs, current, next };
  });
  return { values, ladders, streak };
};

/**
 * Badges newly achieved but not yet persisted in achievements.json.
 *
 * @param {ReturnType<typeof milestoneState>} state
 * @param {{ unlocked: Record<string, string> }} achievements
 */
export const detectUnlocks = (state, achievements) => {
  const unlocked = achievements?.unlocked || {};
  const fresh = [];
  for (const ladder of state.ladders)
    for (const rung of ladder.rungs)
      if (rung.achieved && !unlocked[rung.id])
        fresh.push({ id: rung.id, category: ladder.category, label: `${ladder.label} · ${rung.value.toLocaleString()}`, icon: ladder.icon });
  return fresh;
};

/**
 * Score = points per unlocked badge; level = highest tier reached.
 *
 * @param {Theme} theme
 * @param {{ unlocked: Record<string, string> }} achievements
 */
export const scoreAndLevel = (theme, achievements) => {
  const points = Object.keys(achievements?.unlocked || {}).length * POINTS;
  const levels = theme.levels || [];
  let level = levels[0] || { name: "Level 1", icon: "sprout", points: 0 };
  for (const tier of levels) if (points >= tier.points) level = tier;
  const next = levels.find((/** @type {{ points: number }} */ tier) => tier.points > points) || null;
  const span = next ? next.points - level.points : 1;
  return {
    points,
    level,
    next,
    pctToNext: next ? Math.min(1, (points - level.points) / span) : 1,
  };
};
