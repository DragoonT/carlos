// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import {
  accountReach,
  deltaOf,
  followerTotalAt,
  formatRatio,
  monthlyFollowers,
  periodDays,
  periodStats,
  rankedPosts,
  whatWorks,
} from "../units/insights/lib/results.js";

import type { Post, SocialProfile } from "../social/types.ts";

const NOW = Date.parse("2026-09-26T12:00:00Z");
const DAY = 86400000;
const iso = (ms: number): string => new Date(ms).toISOString();
const json = (value: unknown): string => JSON.stringify(value);

const post = (init: Record<string, unknown>): Post =>
  ({ id: "p", title: "", status: "posted", format: "", profileIds: [], assets: [], tags: [], metrics: [], series: null, templateId: null, postedAt: null, remoteMedia: null, ...init }) as unknown as Post;

const profile = (snaps: Array<[number, number]>): SocialProfile =>
  ({ id: "a", followerSnapshots: snaps.map(([at, count]) => ({ at: iso(at), count })) }) as unknown as SocialProfile;

const main = (): void => {
  eq("periodDays: 7", periodDays("7"), 7);
  eq("periodDays: 90", periodDays(90), 90);
  eq("periodDays: else 30", periodDays("12"), 30);

  const a = profile([[NOW - 40 * DAY, 100], [NOW - 10 * DAY, 130], [NOW - DAY, 150]]);
  const b = profile([[NOW - 5 * DAY, 20]]);
  eq("followerTotalAt: now", followerTotalAt([a], NOW), 150);
  eq("followerTotalAt: before", followerTotalAt([a], NOW - 20 * DAY), 100);
  eq("followerTotalAt: counts b first", followerTotalAt([a, b], NOW - 30 * DAY), 120);

  eq("deltaOf: counts", json(deltaOf(4306, 4182, "count")), json({ delta: "+124", trend: "up" }));
  eq("deltaOf: percent", json(deltaOf(118, 100, "percent")), json({ delta: "+18%", trend: "up" }));
  eq("deltaOf: no percent over nothing", String(deltaOf(5, 0, "percent")), "null");
  eq("deltaOf: points", json(deltaOf(0.032, 0.034, "points")), json({ delta: "-0.2", trend: "down" }));
  eq("deltaOf: flat", json(deltaOf(3, 3, "count")), json({ delta: "0", trend: "flat" }));

  const profiles = [profile([[NOW - 40 * DAY, 4182], [NOW - DAY, 4306]])];
  const day = (ago: number): string => iso(NOW - ago * DAY).slice(0, 10);
  const accounts = [{ [day(1)]: { reach: 60, views: 90, accountsEngaged: 4 }, [day(2)]: { reach: 58, views: 80, accountsEngaged: 3 }, [day(8)]: { reach: 100, views: 100, accountsEngaged: 1 } }];
  const posts = [
    post({ id: "now", postedAt: iso(NOW - 2 * DAY), metrics: [{ at: iso(NOW), views: 100, likes: 5, saves: 3 }] }),
    post({ id: "before", postedAt: iso(NOW - 9 * DAY), metrics: [{ at: iso(NOW), views: 100, likes: 2, saves: 1 }] }),
  ];
  const stats = periodStats({ posts, profiles, accounts, days: 7, now: NOW });
  eq("periodStats: followers", stats.followers.value, 4306);
  eq("periodStats: follower change", stats.followers.change?.delta, "+124");
  eq("periodStats: follower series", stats.followers.series.length, 7);
  eq("periodStats: reach", stats.reach.value, 118);
  eq("periodStats: views", stats.reach.views, 170);
  eq("periodStats: reach change", json(stats.reach.change), json({ delta: "+18%", trend: "up" }));
  eq("periodStats: saves", stats.saves.value, 3);
  eq("periodStats: saves change", stats.saves.change?.delta, "+2");
  eq("periodStats: engagement", stats.engagement.value, 0.08);
  eq("periodStats: engagement change", stats.engagement.change?.delta, "+5.0");

  const postOnly = periodStats({ posts: [post({ postedAt: iso(NOW - DAY), metrics: [{ at: iso(NOW), views: 40, reach: 30 }] })], profiles: [], accounts: [], days: 30, now: NOW });
  eq("periodStats: reach without days", postOnly.reach.value, 30);
  eq("periodStats: followers unknown", String(postOnly.followers.known), "false");

  eq("accountReach: sums", accountReach([{ "2026-09-01": { reach: 5, views: 0, accountsEngaged: 0 } }, { "2026-09-01": { reach: 7, views: 0, accountsEngaged: 0 } }], ["2026-09-01", "2026-09-02"]), 12);

  const months = monthlyFollowers([profile([[Date.parse("2026-04-10T00:00:00Z"), 3000], [Date.parse("2026-08-20T00:00:00Z"), 4182], [NOW - DAY, 4306]])], NOW);
  eq("monthlyFollowers: labels", json(months.map((m) => m.label)), json(["Apr", "May", "Jun", "Jul", "Aug", "Sep"]));
  eq("monthlyFollowers: values", json(months.map((m) => m.value)), json([3000, 3000, 3000, 3000, 4182, 4306]));
  eq("monthlyFollowers: empty", json(monthlyFollowers([], NOW)), "[]");

  const at = (hour: number): string => `2026-09-${String(10 + hour % 10).padStart(2, "0")}T${String(hour).padStart(2, "0")}:00:00Z`;
  const works = whatWorks([
    post({ id: "1", postedAt: at(18), assets: ["a.mp4"], series: "s", tags: ["beaches"], metrics: [{ at: iso(NOW), views: 300 }] }),
    post({ id: "2", postedAt: at(19), assets: ["b.mp4"], tags: ["beaches"], metrics: [{ at: iso(NOW), views: 300 }] }),
    post({ id: "3", postedAt: at(9), format: "carousel", metrics: [{ at: iso(NOW), views: 60 }] }),
    post({ id: "4", postedAt: at(10), format: "carousel", metrics: [{ at: iso(NOW), views: 140 }] }),
  ]);
  ok("whatWorks: rows", works.length > 0);
  eq("whatWorks: sorted by ratio", json(works.map((row) => row.ratio)), json([...works.map((row) => row.ratio)].sort((x, y) => y - x)));
  ok("whatWorks: best hour", works.some((row) => /^After \d{2}:00$/.test(row.label)));
  eq("whatWorks: reels", works.find((row) => row.label === "Reels")?.ratio, 1.5);
  eq("whatWorks: carousels", works.find((row) => row.label === "Carousels")?.ratio, 0.5);
  eq("whatWorks: series", works.find((row) => row.label === "Series")?.ratio, 1.5);
  eq("whatWorks: topics", works.find((row) => row.label === "Beaches")?.ratio, 1.5);
  eq("whatWorks: empty", json(whatWorks([])), "[]");

  const ranked = rankedPosts([
    post({ id: "low", postedAt: iso(NOW - DAY), metrics: [{ at: iso(NOW), views: 50, reach: 100 }] }),
    post({ id: "high", postedAt: iso(NOW - DAY), metrics: [{ at: iso(NOW), views: 90, reach: 300, likes: 4, saves: 2 }] }),
    post({ id: "old", postedAt: iso(NOW - 60 * DAY), metrics: [{ at: iso(NOW), views: 900 }] }),
    post({ id: "none", postedAt: iso(NOW - DAY) }),
  ], NOW - 30 * DAY, NOW + 1);
  eq("rankedPosts: ids", json(ranked.map((row) => row.post.id)), json(["high", "low"]));
  eq("rankedPosts: vs average", ranked[0].vsAvg, 1.5);
  eq("rankedPosts: saves", ranked[0].saves, 2);
  eq("formatRatio", formatRatio(ranked[0].vsAvg), "1.5x");
};

main();
done();
