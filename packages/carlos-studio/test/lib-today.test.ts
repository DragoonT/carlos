// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { cadenceStats, followerStats, hourIn, inboxCounts, nextUp, setupRows, weekKey, whatWorked, windowStats } from "../lib/today.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


/** @import { BrandKit, Positioning, SetupRow } from "../types.ts" */
/** @import { SocialProfile } from "../social/types.ts" */

const NOW = Date.parse("2026-09-26T12:00:00Z");
const DAY = 86400000;
const iso = (/** @type {number} */ ms) => new Date(ms).toISOString();
const latestSnapshot = (/** @type {any} */ post) => (post?.metrics?.length ? post.metrics[post.metrics.length - 1] : null);
const engagementRate = (/** @type {any} */ snap) => (snap?.views ? (Number(snap.likes) || 0) / snap.views : 0);

const post = (/** @type {Record<string, unknown>} */ init) => /** @type {any} */ ({ status: "draft", profileIds: [], captions: {}, body: "", metrics: [], ...init });

{
  const __t = "followerStats: the latest counts summed, the delta against the reading a week back";

  const profiles = /** @type {any[]} */ ([
    { followerSnapshots: [{ at: iso(NOW - 10 * DAY), count: 4000 }, { at: iso(NOW - DAY), count: 4306 }] },
    { followerSnapshots: [{ at: iso(NOW - 2 * DAY), count: 100 }] },
  ]);
  eq(__t + " #1", __json(followerStats(profiles, NOW)), __json({ value: 4406, delta: 306 }));
  eq(__t + " #2" + ": " + String("no reading a week old answers no delta"), __json(followerStats([profiles[1]], NOW)), __json({ value: 100, delta: null }));
  eq(__t + " #3", __json(followerStats([], NOW)), __json({ value: 0, delta: null }));

}

{
  const __t = "windowStats: views and engagement this week against the week before";

  const posts = [
    post({ id: "a", status: "posted", postedAt: iso(NOW - 2 * DAY), metrics: [{ at: iso(NOW), views: 1200, likes: 60 }] }),
    post({ id: "b", status: "posted", postedAt: iso(NOW - 9 * DAY), metrics: [{ at: iso(NOW), views: 1000, likes: 100 }] }),
    post({ id: "c", status: "draft", postedAt: iso(NOW - DAY), metrics: [{ at: iso(NOW), views: 999 }] }),
  ];
  const stats = windowStats(posts, latestSnapshot, engagementRate, NOW);
  eq(__t + " #1", __json(stats.views), __json({ value: 1200, deltaPct: 20 }));
  eq(__t + " #2", String(stats.engagement.value), String(0.05));
  ok(__t + " #3", Math.abs(Number(stats.engagement.delta) - -0.05) < 1e-9);
  eq(__t + " #4", __json(windowStats([], latestSnapshot, engagementRate, NOW)), __json({ views: { value: 0, deltaPct: null }, engagement: { value: 0, delta: null } }));

}

{
  const __t = "cadenceStats: posts this Monday-first week against the target";

  eq(__t + " #1", String(weekKey(NOW, "UTC")), String("2026-09-21"));
  const posts = [
    post({ status: "posted", postedAt: "2026-09-21T08:00:00Z" }),
    post({ status: "posted", postedAt: "2026-09-20T08:00:00Z" }),
    post({ status: "scheduled", postedAt: null, scheduledAt: "2026-09-25T08:00:00Z" }),
  ];
  eq(__t + " #2", __json(cadenceStats(posts, { postsPerWeek: 4 }, NOW, "UTC")), __json({ posted: 1, target: 4 }));
  eq(__t + " #3", __json(cadenceStats([], null, NOW, "UTC")), __json({ posted: 0, target: 0 }));

}

{
  const __t = "nextUp: scheduled posts with their blocker, editions and ideas, soonest first";

  const rows = nextUp({
    posts: [
      post({ id: "late", status: "scheduled", title: "Sunset", scheduledAt: iso(NOW + 2 * DAY), profileIds: ["p1"] }),
      post({ id: "soon", status: "scheduled", title: "Beach", body: "A caption", scheduledAt: iso(NOW + DAY) }),
      post({ id: "far", status: "scheduled", scheduledAt: iso(NOW + 20 * DAY) }),
      post({ id: "undated", status: "draft" }),
      post({ id: "done", status: "posted", scheduledAt: iso(NOW + DAY) }),
    ],
    blockers: { soon: ["Connect the Instagram account first."] },
    editions: [
      { seriesId: "agenda", title: "Sat in Rio", at: iso(NOW + 3 * DAY), mode: "auto", label: "Weekend agenda" },
      { seriesId: "top5", title: "5 bars", at: iso(NOW + 4 * DAY), mode: "review", postId: "p9" },
    ],
    ideas: [{ id: "i1", title: "3 beaches" }, { id: "i2", title: "Made", projectSlug: "x" }],
    now: NOW,
  });
  eq(__t + " #1", __json(rows.map((row) => row.id)), __json(["soon", "late", "agenda:" + iso(NOW + 3 * DAY), "top5:" + iso(NOW + 4 * DAY), "i1"]));
  eq(__t + " #2", String(rows[0].note), String("Connect the Instagram account first."));
  eq(__t + " #3", String(rows[0].tone), String("danger"));
  eq(__t + " #4", String(rows[1].note), String("Caption missing"));
  eq(__t + " #5", String(rows[1].accountId), String("p1"));
  eq(__t + " #6", __json(rows[1].action), __json({ label: "Finish", uri: "social://post/late" }));
  eq(__t + " #7", String(rows[2].note), String("Auto"));
  eq(__t + " #8", String(rows[2].action.uri), String("series://agenda"));
  eq(__t + " #9", String(rows[3].note), String("Review first"));
  eq(__t + " #10", String(rows[3].action.uri), String("social://post/p9"));
  eq(__t + " #11", __json(rows[4].action), __json({ label: "Make", uri: "planning://idea/i1" }));
  eq(__t + " #12", __json(nextUp({ now: NOW })), __json([]));

}

{
  const __t = "nextUp: a rendered edition asks for approval in place of its draft, and a due deal asks for a reply";

  const rows = nextUp({
    posts: [post({ id: "draft9", status: "draft", title: "Top 5", body: "Caption", scheduledAt: iso(NOW + 2 * DAY) })],
    editions: [{ seriesId: "top5", title: "Top 5", at: iso(NOW + 2 * DAY), mode: "review", status: "rendered", postId: "draft9", label: "5 bars" }],
    deals: [{ id: "d1", brand: "Havaianas", nextAt: "2026-09-25", nextAction: "Send the rate card" }],
    now: NOW,
  });
  eq(__t + " #1", __json(rows.map((row) => row.kind)), __json(["deal", "edition"]));
  eq(__t + " #2", String(rows[0].title), String("Reply due: Havaianas"));
  eq(__t + " #3", __json(rows[0].action), __json({ label: "Reply", uri: "crm://deal/d1" }));
  eq(__t + " #4", String(rows[1].note), String("To review"));
  eq(__t + " #5", __json(rows[1].action), __json({ label: "Approve", uri: "series://top5" }));

}

{
  const __t = "whatWorked: the week's best post by reach, its lift and the best hour";

  const measured = (/** @type {string} */ id, /** @type {number} */ daysAgo, /** @type {number} */ hour, /** @type {number} */ reach) =>
    post({ id, status: "posted", postedAt: new Date(Date.UTC(2026, 8, 26 - daysAgo, hour)).toISOString(), metrics: [{ at: iso(NOW), reach, views: reach / 2 }] });
  const posts = [
    measured("best", 2, 18, 2400),
    measured("mid", 3, 12, 800),
    measured("old", 30, 12, 1200),
    post({ id: "noon", status: "scheduled", scheduledAt: "2026-09-28T12:00:00Z" }),
    post({ id: "evening", status: "scheduled", scheduledAt: "2026-09-29T19:00:00Z" }),
  ];
  const cuts = { byHour: [{ key: 12, n: 2, avgViews: 500 }, { key: 18, n: 1, avgViews: 1200 }] };
  const worked = whatWorked({ posts, latestSnapshot, cuts, now: NOW, tz: "UTC" });
  eq(__t + " #1", String(worked?.post.id), String("best"));
  eq(__t + " #2", String(worked?.ratio), String(2.4));
  eq(__t + " #3", String(worked?.reach), String(2400));
  eq(__t + " #4", String(worked?.views), String(1200));
  eq(__t + " #5", String(worked?.sentence), String("Posts between 18:00 and 21:00 reach 2.4x your others."));
  eq(__t + " #6", String(worked?.bestHour), String(18));
  eq(__t + " #7", __json(worked?.moveable), __json(["noon"]));
  eq(__t + " #8", String(hourIn(Date.parse("2026-09-29T19:00:00Z"), "UTC")), String(19));
  eq(__t + " #9", String(whatWorked({ posts: [], latestSnapshot, cuts: null, now: NOW })), String(null));
  const alone = whatWorked({ posts: [posts[0]], latestSnapshot, cuts: { byHour: [] }, now: NOW });
  eq(__t + " #10", String(alone?.ratio), String(null));
  eq(__t + " #11", String(alone?.sentence), String(""));
  eq(__t + " #12", __json(alone?.moveable), __json([]));

}

{
  const __t = "inboxCounts: comments on posts, the soonest window, experiments ready for a verdict, tasks due today";

  const m = [{ at: iso(NOW) }];
  const ready = /** @type {any} */ ({ id: "e1", status: "running", decision: null });
  const thin = /** @type {any} */ ({ id: "e2", status: "running", decision: null });
  const decided = /** @type {any} */ ({ id: "e3", status: "running", decision: { verdict: "keep" } });
  const counts = inboxCounts({
    comments: [{ postId: "a" }, { postId: "a" }, { postId: "b" }],
    messages: [{ windowClosesAt: iso(NOW + 5 * 3600e3) }, { windowClosesAt: iso(NOW + 3 * 3600e3) }, { windowClosesAt: iso(NOW - 3600e3) }],
    experiments: [ready, thin, decided],
    summaries: {
      e1: { variants: [{ posts: [post({ metrics: m }), post({ metrics: m })] }, { posts: [post({ metrics: m }), post({ metrics: m })] }] },
      e2: { variants: [{ posts: [post({ metrics: m }), post({ metrics: m })] }, { posts: [post({ metrics: m }), post({})] }] },
      e3: { variants: [{ posts: [post({ metrics: m }), post({ metrics: m })] }] },
    },
    tasks: 3,
    now: NOW,
  });
  eq(__t + " #1", __json(counts), __json({ comments: 3, commentPosts: 2, messages: 3, windowClosesAt: iso(NOW + 3 * 3600e3), verdicts: 1, tasks: 3 }));
  eq(__t + " #2", __json(inboxCounts({})), __json({ comments: 0, commentPosts: 0, messages: 0, windowClosesAt: null, verdicts: 0, tasks: 0 }));

}

const ALL_UNITS = { social: true, planning: true, series: true };
/** @type {BrandKit} */
const KIT = {
  identity: { name: "MEETUP.RIO", handle: "meetup.rio" },
  voice: { tone: [], do: [], dont: [] },
  colors: [{ value: "#fabd2f" }, { value: "#1c1a17" }, { value: "#f7f6f3" }, { value: "#1f9d8a" }],
  fonts: [{ role: "body", family: "Inter" }, { role: "heading", family: "Inter Tight" }],
  logos: [],
  body: "",
};
/** @type {Positioning} */
const POSITIONING = {
  market: {},
  timezone: "UTC",
  cadence: { postsPerWeek: 4, days: ["Tuesday", "Thursday", "Friday", "Sunday"], times: ["18:00"] },
  niches: ["Beaches", "Nightlife", "Expats"],
  guidance: [],
  audience: { bands: [], note: "" },
  body: "",
};
/** @param {Partial<SocialProfile> & { id: string }} init @returns {SocialProfile} */
const profile = (init) => ({ type: "profile", platform: "instagram", handle: "", displayName: "", avatar: null, defaultHashtags: [], followerSnapshots: [], instagramAccountId: null, connectedAt: null, insightsPulledAt: null, createdAt: null, updatedAt: null, ...init });
/** @param {SetupRow[]} rows @returns {Record<string, SetupRow>} */
const byId = (rows) => Object.fromEntries(rows.map((row) => [row.id, row]));

{
  const __t = "setupRows: an empty workspace asks for every row";

  const rows = setupRows({ units: ALL_UNITS });
  eq(__t + " #1", __json(rows.map((row) => row.id)), __json(["account", "brand", "topics", "schedule", "ideas", "series"]));
  ok(__t + " #2", rows.every((row) => !row.done));
  eq(__t + " #3", __json(byId(rows).account), __json({ id: "account", label: "Account", line: "An Instagram professional account.", done: false, uri: "social://account/new", action: "Connect" }));
  eq(__t + " #4", __json(byId(rows).brand), __json({ id: "brand", label: "Brand kit", line: "Name, handle, a palette, fonts.", done: false, uri: "studio://brand", action: "Set up" }));
  eq(__t + " #5", __json(byId(rows).topics), __json({ id: "topics", label: "Topics", line: "What you post about, up to three.", done: false, uri: "studio://positioning", action: "Set up" }));
  eq(__t + " #6", __json(byId(rows).schedule), __json({ id: "schedule", label: "Posting schedule", line: "Posts a week, the days, the hour.", done: false, uri: "studio://positioning", action: "Set up" }));
  eq(__t + " #7", __json(byId(rows).ideas), __json({ id: "ideas", label: "Ideas", line: "0 of 3 captured.", done: false, uri: "planning://ideas", action: "Capture" }));
  eq(__t + " #8", __json(byId(rows).series), __json({ id: "series", label: "Series", line: "A recurring post, filled from a source.", done: false, uri: "series://new", action: "Start" }));

}

{
  const __t = "setupRows: the account row counts the first profile's posts, synced when Instagram is connected";

  const profiles = [profile({ id: "p1", handle: "@meetup.rio", instagramAccountId: "ig1" }), profile({ id: "p2", handle: "other" })];
  const posts = [post({ profileIds: ["p1"] }), post({ profileIds: ["p1", "p2"] }), post({ profileIds: ["p2"] })];
  const account = byId(setupRows({ profiles, posts, units: ALL_UNITS })).account;
  eq(__t + " #1", __json(account), __json({ id: "account", label: "Account", line: "@meetup.rio connected, 2 posts synced.", done: true, uri: "social://account/p1", action: "Open" }));
  eq(__t + " #2", String(byId(setupRows({ profiles, posts: [posts[0]], units: ALL_UNITS })).account.line), String("@meetup.rio connected, 1 post synced."));
  eq(__t + " #3", String(byId(setupRows({ profiles, posts: [], units: ALL_UNITS })).account.line), String("@meetup.rio connected."));
  const manual = [profile({ id: "p3", handle: "@byhand" })];
  eq(__t + " #4", String(byId(setupRows({ profiles: manual, posts: [post({ profileIds: ["p3"] })], units: ALL_UNITS })).account.line), String("@byhand added, 1 post."));
  eq(__t + " #5", String(byId(setupRows({ profiles: manual, posts: [], units: ALL_UNITS })).account.line), String("@byhand added."));

}

{
  const __t = "setupRows: the brand kit is done with a name and a color, and lists what it holds";

  const brand = byId(setupRows({ kit: KIT, units: ALL_UNITS })).brand;
  eq(__t + " #1", __json(brand), __json({ id: "brand", label: "Brand kit", line: "MEETUP.RIO, @meetup.rio, 4 colors, Inter Tight.", done: true, uri: "studio://brand", action: "Open" }));
  const bare = byId(setupRows({ kit: { ...KIT, identity: { name: "Ana" }, colors: [{ value: "#000" }], fonts: [] }, units: ALL_UNITS })).brand;
  eq(__t + " #2", String(bare.line), String("Ana, 1 color."));
  eq(__t + " #3" + ": " + String("no palette yet"), String(byId(setupRows({ kit: { ...KIT, colors: [] }, units: ALL_UNITS })).brand.done), String(false));
  eq(__t + " #4" + ": " + String("no name yet"), String(byId(setupRows({ kit: { ...KIT, identity: { name: " " } }, units: ALL_UNITS })).brand.done), String(false));

}

{
  const __t = "setupRows: topics and the posting schedule read the positioning";

  const rows = byId(setupRows({ positioning: POSITIONING, units: ALL_UNITS }));
  eq(__t + " #1", __json(rows.topics), __json({ id: "topics", label: "Topics", line: "Beaches, Nightlife, Expats.", done: true, uri: "studio://positioning", action: "Open" }));
  eq(__t + " #2", __json(rows.schedule), __json({ id: "schedule", label: "Posting schedule", line: "4 a week, Tue, Thu, Fri, Sun at 18:00.", done: true, uri: "studio://positioning", action: "Open" }));
  const untimed = byId(setupRows({ positioning: { ...POSITIONING, cadence: { postsPerWeek: 2, days: ["Monday"], times: [] } }, units: ALL_UNITS }));
  eq(__t + " #3", String(untimed.schedule.line), String("2 a week, Mon."));
  const dayless = byId(setupRows({ positioning: { ...POSITIONING, niches: [], cadence: { postsPerWeek: 4, days: [], times: ["18:00"] } }, units: ALL_UNITS }));
  eq(__t + " #4" + ": " + String("a count without days is not a schedule"), String(dayless.schedule.done), String(false));
  eq(__t + " #5", String(dayless.topics.done), String(false));

}

{
  const __t = "setupRows: three ideas and one series finish their rows";

  const partial = byId(setupRows({ ideasCount: 2, units: ALL_UNITS }));
  eq(__t + " #1", String(partial.ideas.line), String("2 of 3 captured."));
  eq(__t + " #2", String(partial.ideas.done), String(false));
  const full = byId(setupRows({ ideasCount: 14, seriesCount: 1, units: ALL_UNITS }));
  eq(__t + " #3", __json(full.ideas), __json({ id: "ideas", label: "Ideas", line: "3 of 3 captured.", done: true, uri: "planning://ideas", action: "Open" }));
  eq(__t + " #4", __json(full.series), __json({ id: "series", label: "Series", line: "One series running.", done: true, uri: "series://list", action: "Open" }));
  eq(__t + " #5", String(byId(setupRows({ seriesCount: 3, units: ALL_UNITS })).series.line), String("3 series running."));

}

{
  const __t = "setupRows: a row belongs to its unit";

  const ids = (/** @type {{ social: boolean, planning: boolean, series: boolean }} */ units) => setupRows({ units }).map((row) => row.id);
  eq(__t + " #1", __json(ids({ social: false, planning: false, series: false })), __json(["brand", "topics", "schedule"]));
  eq(__t + " #2", __json(ids({ social: true, planning: false, series: false })), __json(["account", "brand", "topics", "schedule"]));
  eq(__t + " #3", __json(ids({ social: false, planning: true, series: false })), __json(["brand", "topics", "schedule", "ideas"]));
  eq(__t + " #4", __json(ids({ social: false, planning: false, series: true })), __json(["brand", "topics", "schedule", "series"]));

}

}
await main();
done();
