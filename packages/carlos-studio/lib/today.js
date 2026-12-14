/**
 * The Today page's numbers and lists, as pure functions of the records: the
 * Setup rows, the follower, views, engagement and cadence stats, the Next up
 * rows, the post that worked this week and the inbox counts. No DOM, no
 * host; the snapshot readers come in as arguments so the module stays
 * node-testable.
 */

/** @import { Post, SocialProfile, SocialExperiment, PostMetricsSnapshot } from "../social/types.ts" */
/** @import { BrandKit, Positioning, SetupRow } from "../types.ts" */

const DAY_MS = 86400000;
const WEEK_MS = 7 * DAY_MS;

/** @param {unknown} iso */
const timeOf = (iso) => {
  const ms = Date.parse(String(iso || ""));
  return Number.isNaN(ms) ? null : ms;
};

/** @param {number} ms @param {string} [tz] */
const zonedParts = (ms, tz) => {
  /** @type {Record<string, string>} */
  const out = {};
  try {
    const dtf = new Intl.DateTimeFormat("en-US", { timeZone: tz || undefined, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", weekday: "short" });
    for (const part of dtf.formatToParts(new Date(ms))) out[part.type] = part.value;
  } catch {
    return zonedParts(ms);
  }
  return out;
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * The hour (0-23) of an instant in `tz`.
 * @param {number} ms @param {string} [tz]
 */
export const hourIn = (ms, tz) => Number(zonedParts(ms, tz).hour) % 24;

/**
 * The "YYYY-MM-DD" key of the Monday that starts the instant's week in `tz`.
 * @param {number} ms @param {string} [tz]
 */
export const weekKey = (ms, tz) => {
  const parts = zonedParts(ms, tz);
  const offset = Math.max(0, WEEKDAYS.indexOf(parts.weekday));
  const monday = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) - offset));
  return monday.toISOString().slice(0, 10);
};

/** @param {number[]} nums */
const mean = (nums) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0);

/** @param {Post} post @param {number} from @param {number} to */
const postedBetween = (post, from, to) => {
  if (post.status !== "posted") return false;
  const at = timeOf(post.postedAt);
  return at != null && at > from && at <= to;
};

/**
 * Followers across the profiles: the sum of each one's latest count, and the
 * change against the latest reading at or before a week ago (null when no
 * profile has a reading that old).
 * @param {SocialProfile[]} profiles
 * @param {number} now
 * @returns {{ value: number, delta: number | null }}
 */
export const followerStats = (profiles, now) => {
  const cutoff = now - WEEK_MS;
  let value = 0;
  let delta = 0;
  let compared = false;
  for (const profile of profiles || []) {
    const readings = (profile.followerSnapshots || [])
      .map((snap) => ({ at: timeOf(snap.at), count: Number(snap.count) || 0 }))
      .filter((snap) => snap.at != null && snap.at <= now)
      .sort((a, b) => Number(a.at) - Number(b.at));
    if (!readings.length) continue;
    const latest = readings[readings.length - 1];
    value += latest.count;
    const base = readings.filter((snap) => Number(snap.at) <= cutoff).pop();
    if (!base) continue;
    compared = true;
    delta += latest.count - base.count;
  }
  return { value, delta: compared ? delta : null };
};

/**
 * Views and engagement over the posts posted in the last seven days, each
 * against the seven before: views as a percent change, engagement (a rate
 * from 0 to 1) as the difference of the two rates.
 * @param {Post[]} posts
 * @param {(post: Post) => PostMetricsSnapshot | null} latestSnapshot
 * @param {(snap: PostMetricsSnapshot | null) => number} engagementRate
 * @param {number} now
 * @returns {{ views: { value: number, deltaPct: number | null }, engagement: { value: number, delta: number | null } }}
 */
export const windowStats = (posts, latestSnapshot, engagementRate, now) => {
  /** @param {number} from @param {number} to */
  const windowOf = (from, to) => {
    const snaps = (posts || []).filter((post) => postedBetween(post, from, to)).map((post) => latestSnapshot(post)).filter((snap) => !!snap);
    return {
      measured: snaps.length,
      views: snaps.reduce((sum, snap) => sum + (Number(snap?.views) || 0), 0),
      er: mean(snaps.map((snap) => engagementRate(snap))),
    };
  };
  const current = windowOf(now - WEEK_MS, now);
  const previous = windowOf(now - 2 * WEEK_MS, now - WEEK_MS);
  return {
    views: {
      value: current.views,
      deltaPct: previous.views ? Math.round(((current.views - previous.views) / previous.views) * 100) : null,
    },
    engagement: {
      value: current.er,
      delta: current.measured && previous.measured ? current.er - previous.er : null,
    },
  };
};

/**
 * Posts published in the current week (Monday first, in `tz`) against the
 * positioning's weekly target.
 * @param {Post[]} posts
 * @param {{ postsPerWeek?: number } | null | undefined} cadence
 * @param {number} now
 * @param {string} [tz]
 * @returns {{ posted: number, target: number }}
 */
export const cadenceStats = (posts, cadence, now, tz) => {
  const week = weekKey(now, tz);
  const posted = (posts || []).filter((post) => {
    const at = post.status === "posted" ? timeOf(post.postedAt) : null;
    return at != null && at <= now && weekKey(at, tz) === week;
  }).length;
  return { posted, target: Math.max(0, Number(cadence?.postsPerWeek) || 0) };
};

/** @param {Post} post */
const hasCaption = (post) =>
  !!String(post.body || "").trim() || Object.values(post.captions || {}).some((text) => !!String(text || "").trim());

/**
 * What needs the creator this week, soonest first: scheduled posts and dated
 * drafts within seven days (a missing caption, then the first publish
 * blocker, as the note), series editions ("Auto" or "Review first"; a
 * rendered one stands in for its draft post and asks for approval), deals
 * whose reply is due, and scripted ideas that have no project yet. Rows
 * without a time sort last.
 * @param {{
 *   posts?: Post[],
 *   blockers?: Record<string, string[]>,
 *   editions?: Array<{ seriesId: string, title: string, at: string, status?: string, mode?: string, label?: string, postId?: string | null, accountId?: string | null }>,
 *   deals?: Array<{ id: string, brand?: string, title?: string, nextAt?: string, nextAction?: string, accountId?: string | null }>,
 *   ideas?: Array<{ id: string, title?: string, accountId?: string | null, at?: string | null, editionAt?: string | null, project?: unknown, projectSlug?: unknown }>,
 *   now: number,
 * }} input
 * @returns {Array<{ kind: "post" | "edition" | "deal" | "idea", id: string, title: string, accountId: string | null, when: string | null, detail: string, note: string, tone: string, action: { label: string, uri: string } }>}
 */
export const nextUp = ({ posts = [], blockers = {}, editions = [], deals = [], ideas = [], now }) => {
  /** @type {ReturnType<typeof nextUp>} */
  const rows = [];
  const horizon = now + WEEK_MS;
  const listed = new Set();
  const reviewing = new Set(editions.filter((edition) => edition.status === "rendered" && edition.postId).map((edition) => edition.postId));
  for (const post of posts) {
    if (post.status !== "scheduled" && post.status !== "draft") continue;
    if (reviewing.has(post.id)) continue;
    const at = timeOf(post.scheduledAt);
    if (at == null || at < now - DAY_MS || at > horizon) continue;
    const issues = [...(hasCaption(post) ? [] : ["Caption missing"]), ...(blockers[post.id] || [])];
    const scheduled = post.status === "scheduled";
    listed.add(post.id);
    rows.push({
      kind: "post",
      id: post.id,
      title: post.title || "Untitled post",
      accountId: post.profileIds?.[0] || null,
      when: post.scheduledAt,
      detail: scheduled ? "Scheduled" : "Draft",
      note: issues[0] || (scheduled ? "Ready" : "Draft"),
      tone: issues.length ? "danger" : scheduled ? "success" : "warning",
      action: { label: issues.length ? "Finish" : "Open", uri: `social://post/${post.id}` },
    });
  }
  for (const edition of editions) {
    const at = timeOf(edition.at);
    if (at == null || at < now || at > horizon || (edition.postId && listed.has(edition.postId))) continue;
    const auto = edition.mode === "auto";
    const toReview = edition.status === "rendered";
    rows.push({
      kind: "edition",
      id: `${edition.seriesId}:${edition.at}`,
      title: edition.title,
      accountId: edition.accountId || null,
      when: edition.at,
      detail: edition.label || "",
      note: toReview ? "To review" : auto ? "Auto" : "Review first",
      tone: toReview || !auto ? "warning" : "info",
      action: toReview
        ? { label: "Approve", uri: `series://${edition.seriesId}` }
        : edition.postId
          ? { label: "Preview", uri: `social://post/${edition.postId}` }
          : { label: "Preview", uri: `series://${edition.seriesId}` },
    });
  }
  for (const deal of deals) {
    const brand = deal.brand || deal.title || "a brand";
    rows.push({
      kind: "deal",
      id: `deal:${deal.id}`,
      title: `Reply due: ${brand}`,
      accountId: deal.accountId || null,
      when: deal.nextAt || null,
      detail: deal.nextAction || "Deal",
      note: "Reply due",
      tone: "warning",
      action: { label: "Reply", uri: `crm://deal/${deal.id}` },
    });
  }
  for (const idea of ideas) {
    if (idea.project || idea.projectSlug) continue;
    rows.push({
      kind: "idea",
      id: idea.id,
      title: idea.title || "Untitled idea",
      accountId: idea.accountId || null,
      when: idea.at || idea.editionAt || null,
      detail: "Idea",
      note: "Scripted",
      tone: "info",
      action: { label: "Make", uri: `planning://idea/${idea.id}` },
    });
  }
  return rows.sort((a, b) => (timeOf(a.when) ?? Infinity) - (timeOf(b.when) ?? Infinity));
};

/**
 * The post that did best this week, by reach (views when a snapshot has no
 * reach), its reach against the 90-day average of the others, and the hour
 * bucket that reaches furthest: a sentence for it and the upcoming scheduled
 * posts that sit outside it.
 * @param {{
 *   posts?: Post[],
 *   latestSnapshot: (post: Post) => PostMetricsSnapshot | null,
 *   cuts?: { byHour?: Array<{ key: unknown, n: number, avgViews: number }> } | null,
 *   now: number,
 *   tz?: string,
 * }} input
 * @returns {{ post: Post, ratio: number | null, reach: number, views: number, sentence: string, bestHour: number | null, moveable: string[] } | null}
 */
export const whatWorked = ({ posts = [], latestSnapshot, cuts, now, tz }) => {
  /** @param {Post} post */
  const reachOf = (post) => {
    const snap = latestSnapshot(post);
    return Number(snap?.reach) || Number(snap?.views) || 0;
  };
  const week = posts.filter((post) => postedBetween(post, now - WEEK_MS, now) && latestSnapshot(post));
  if (!week.length) return null;
  const best = week.reduce((a, b) => (reachOf(b) > reachOf(a) ? b : a));
  const others = posts.filter((post) => post.id !== best.id && postedBetween(post, now - 90 * DAY_MS, now) && latestSnapshot(post));
  const average = mean(others.map(reachOf));
  const snap = latestSnapshot(best);
  const buckets = (cuts?.byHour || []).filter((bucket) => bucket.n > 0);
  const top = buckets.length ? buckets.reduce((a, b) => (b.avgViews > a.avgViews ? b : a)) : null;
  const rest = buckets.filter((bucket) => bucket !== top);
  const restN = rest.reduce((sum, bucket) => sum + bucket.n, 0);
  const restAvg = restN ? rest.reduce((sum, bucket) => sum + bucket.avgViews * bucket.n, 0) / restN : 0;
  const lift = top && restAvg ? top.avgViews / restAvg : 0;
  const start = top && lift > 1 ? Number(top.key) : null;
  const pad = (/** @type {number} */ h) => `${String(h % 24).padStart(2, "0")}:00`;
  const inBucket = (/** @type {number} */ ms) => start != null && hourIn(ms, tz) >= start && hourIn(ms, tz) < start + 3;
  const moveable = start == null ? [] : posts
    .filter((post) => {
      const at = post.status === "scheduled" ? timeOf(post.scheduledAt) : null;
      return at != null && at > now && !inBucket(at);
    })
    .map((post) => post.id);
  return {
    post: best,
    ratio: average ? Math.round((reachOf(best) / average) * 10) / 10 : null,
    reach: Number(snap?.reach) || 0,
    views: Number(snap?.views) || 0,
    sentence: start == null ? "" : `Posts between ${pad(start)} and ${pad(start + 3)} reach ${lift.toFixed(1)}x your others.`,
    bestHour: start,
    moveable,
  };
};

/**
 * The inbox counts: new comments and how many posts they sit on, messages and
 * the soonest reply window to close, the running experiments ready for a
 * verdict (no decision yet, every variant with at least two measured posts),
 * and the tasks due today.
 * @param {{
 *   comments?: Array<{ postId?: string | null }>,
 *   messages?: Array<{ windowClosesAt?: string | null }>,
 *   experiments?: SocialExperiment[],
 *   summaries?: Record<string, { variants: Array<{ posts: Post[] }> }>,
 *   tasks?: number,
 *   now?: number,
 * }} input
 * @returns {{ comments: number, commentPosts: number, messages: number, windowClosesAt: string | null, verdicts: number, tasks: number }}
 */
export const inboxCounts = ({ comments = [], messages = [], experiments = [], summaries = {}, tasks = 0, now = 0 }) => {
  const closing = messages
    .map((message) => message.windowClosesAt || null)
    .filter((at) => (timeOf(at) ?? -Infinity) > now)
    .sort((a, b) => Number(timeOf(a)) - Number(timeOf(b)));
  const measured = (/** @type {Post} */ post) => Array.isArray(post.metrics) && post.metrics.length > 0;
  const verdicts = experiments.filter((experiment) => {
    if (experiment.status !== "running" || experiment.decision) return false;
    const variants = summaries[experiment.id]?.variants || [];
    return variants.length > 0 && variants.every((variant) => variant.posts.filter(measured).length >= 2);
  }).length;
  return {
    comments: comments.length,
    commentPosts: new Set(comments.map((comment) => comment.postId).filter(Boolean)).size,
    messages: messages.length,
    windowClosesAt: closing[0] || null,
    verdicts,
    tasks: Math.max(0, Number(tasks) || 0),
  };
};

const IDEAS_GOAL = 3;

/** @param {number} n @param {string} one @param {string} many */
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** @param {string | null | undefined} handle */
const atHandle = (handle) => {
  const bare = String(handle || "").trim().replace(/^@/, "");
  return bare ? `@${bare}` : "";
};

/**
 * The Setup card's rows, one per thing the app runs on: the account (when the
 * social unit is installed), the brand kit, the topics, the posting schedule,
 * three ideas (planning) and a series (series). Each row says whether its
 * record holds it, one line of what it holds or asks for, and the page that
 * edits it.
 * @param {{
 *   profiles?: SocialProfile[],
 *   posts?: Post[],
 *   kit?: BrandKit | null,
 *   positioning?: Positioning | null,
 *   ideasCount?: number,
 *   seriesCount?: number,
 *   units: { social: boolean, planning: boolean, series: boolean },
 * }} input
 * @returns {SetupRow[]}
 */
export const setupRows = ({ profiles = [], posts = [], kit = null, positioning = null, ideasCount = 0, seriesCount = 0, units }) => {
  /** @type {SetupRow[]} */
  const rows = [];
  if (units.social) {
    const profile = profiles[0];
    if (profile) {
      const synced = posts.filter((post) => (post.profileIds || []).includes(profile.id)).length;
      const name = atHandle(profile.handle) || profile.displayName || "The account";
      const state = profile.instagramAccountId ? "connected" : "added";
      const count = synced ? `, ${plural(synced, "post", "posts")}${profile.instagramAccountId ? " synced" : ""}` : "";
      rows.push({ id: "account", label: "Account", line: `${name} ${state}${count}.`, done: true, uri: `social://account/${profile.id}`, action: "Open" });
    } else rows.push({ id: "account", label: "Account", line: "An Instagram professional account.", done: false, uri: "social://account/new", action: "Connect" });
  }
  const colors = kit?.colors || [];
  const brandName = String(kit?.identity?.name || "").trim();
  if (brandName && colors.length) {
    const fonts = kit?.fonts || [];
    const heading = (fonts.find((font) => font.role === "heading") || fonts[0])?.family;
    const parts = [brandName, atHandle(kit?.identity?.handle), plural(colors.length, "color", "colors"), heading].filter(Boolean);
    rows.push({ id: "brand", label: "Brand kit", line: `${parts.join(", ")}.`, done: true, uri: "studio://brand", action: "Open" });
  } else rows.push({ id: "brand", label: "Brand kit", line: "Name, handle, a palette, fonts.", done: false, uri: "studio://brand", action: "Set up" });
  const niches = (positioning?.niches || []).map((niche) => String(niche).trim()).filter(Boolean);
  rows.push(niches.length
    ? { id: "topics", label: "Topics", line: `${niches.join(", ")}.`, done: true, uri: "studio://positioning", action: "Open" }
    : { id: "topics", label: "Topics", line: "What you post about, up to three.", done: false, uri: "studio://positioning", action: "Set up" });
  const cadence = positioning?.cadence;
  const perWeek = Number(cadence?.postsPerWeek) || 0;
  const days = cadence?.days || [];
  if (perWeek > 0 && days.length) {
    const time = cadence?.times?.[0];
    const line = `${perWeek} a week, ${days.map((day) => String(day).slice(0, 3)).join(", ")}${time ? ` at ${time}` : ""}.`;
    rows.push({ id: "schedule", label: "Posting schedule", line, done: true, uri: "studio://positioning", action: "Open" });
  } else rows.push({ id: "schedule", label: "Posting schedule", line: "Posts a week, the days, the hour.", done: false, uri: "studio://positioning", action: "Set up" });
  if (units.planning) {
    const done = ideasCount >= IDEAS_GOAL;
    rows.push({ id: "ideas", label: "Ideas", line: `${Math.min(ideasCount, IDEAS_GOAL)} of ${IDEAS_GOAL} captured.`, done, uri: "planning://ideas", action: done ? "Open" : "Capture" });
  }
  if (units.series)
    rows.push(seriesCount > 0
      ? { id: "series", label: "Series", line: seriesCount === 1 ? "One series running." : `${seriesCount} series running.`, done: true, uri: "series://list", action: "Open" }
      : { id: "series", label: "Series", line: "A recurring post, filled from a source.", done: false, uri: "series://new", action: "Start" });
  return rows;
};
