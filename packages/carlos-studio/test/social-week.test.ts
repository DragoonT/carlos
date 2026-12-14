// node-only
import test from "node:test";
import assert from "node:assert/strict";
import { addDays, bestHoursOf, editionEvent, openSlotsFor, postEvent, slotEvents, sourceEvent, streakOf, weekOf, weekStats, zonedInstant } from "../social/lib/week.js";

const TZ = "America/Sao_Paulo";
const NOW = Date.parse("2026-09-26T15:00:00Z");
const DAY = 86400000;
const iso = (/** @type {number} */ ms) => new Date(ms).toISOString();

/** @import { Post } from "../social/types.ts" */
/** @import { SeriesForecastEntry } from "../types.ts" */

const post = (/** @type {Record<string, unknown>} */ init) => /** @type {Post} */ (/** @type {unknown} */ ({ id: "p", title: "", status: "draft", format: "", profileIds: [], captions: {}, body: "", metrics: [], coverUri: null, remoteMedia: null, scheduledAt: null, postedAt: null, series: null, ...init }));

test("weekOf: the Sunday-first week holding a day, its bounds read in the timezone, today marked", () => {
  const week = weekOf("2026-09-26", TZ, 0, NOW);
  assert.equal(week.start, "2026-09-20");
  assert.equal(week.end, "2026-09-26");
  assert.deepEqual(week.days.map((d) => d.label), ["20", "21", "22", "23", "24", "25", "26"]);
  assert.equal(week.days[0].weekday, "Sunday");
  assert.deepEqual(week.days.filter((d) => d.isToday).map((d) => d.date), ["2026-09-26"]);
  assert.equal(week.from, "2026-09-20T03:00:00.000Z", "midnight in Sao Paulo is 03:00 UTC");
  assert.equal(week.to, "2026-09-27T03:00:00.000Z");
  assert.equal(weekOf("2026-09-26", TZ, 1, NOW).start, "2026-09-21", "a Monday-first week");
  assert.equal(weekOf("2026-09-27T02:00:00Z", TZ, 0, NOW).start, "2026-09-20", "an instant is read in the timezone");
});

test("zonedInstant and addDays: wall clock to UTC, day keys across a month end", () => {
  assert.equal(zonedInstant("2026-09-28", "18:00", TZ), "2026-09-28T21:00:00.000Z");
  assert.equal(addDays("2026-09-29", 3), "2026-10-02");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
});

test("postEvent: a dated post in the audience timezone, with its caption checked", () => {
  const event = postEvent(post({ id: "a", title: "Sunset", status: "scheduled", format: "reel", scheduledAt: "2026-09-26T21:00:00Z", profileIds: ["acc"], coverUri: "file:///c.jpg" }), TZ);
  assert.deepEqual(
    [event?.id, event?.date, event?.time, event?.kind, event?.accountId, event?.tone, event?.note, event?.thumb, event?.uri, event?.detail],
    ["post:a", "2026-09-26", "18:00", "post", "acc", "danger", "Caption missing", "file:///c.jpg", "social://post/a", "Reel, scheduled"],
  );
  const ready = postEvent(post({ id: "b", status: "scheduled", scheduledAt: "2026-09-27T12:00:00Z", body: "Caption" }), TZ);
  assert.deepEqual([ready?.tone, ready?.note, ready?.title], ["info", "Scheduled", "Untitled post"]);
  assert.equal(postEvent(post({ id: "c", status: "posted", postedAt: "2026-09-24T12:00:00Z" }), TZ)?.note, "Posted");
  assert.equal(postEvent(post({ id: "f", status: "scheduled", scheduledAt: "2026-09-27T12:00:00Z", body: undefined }), TZ)?.note, "Scheduled", "a post listed without its body is not flagged");
  assert.equal(postEvent(post({ id: "d" }), TZ), null, "an undated draft is not on the calendar");
  assert.equal(postEvent(post({ id: "e", remoteMedia: { thumbnailUrl: "https://x/t.jpg" }, scheduledAt: "2026-09-27T12:00:00Z" }), TZ)?.thumb, "https://x/t.jpg");
});

test("editionEvent: the edition's label, its series, and Auto or Review", () => {
  /** @type {SeriesForecastEntry} */
  const entry = { seriesId: "s1", title: "Top 5", at: "2026-09-28T21:00:00Z", status: "listed", mode: "review", label: "5 bars in Copacabana", postId: null, accountId: "acc" };
  const event = editionEvent(entry, TZ, "series://s1");
  assert.deepEqual(
    [event.id, event.date, event.time, event.kind, event.title, event.note, event.tone, event.uri, event.detail],
    ["edition:s1:2026-09-28T21:00:00Z", "2026-09-28", "18:00", "edition", "5 bars in Copacabana", "Review", "warning", "series://s1", "Top 5 series, review first"],
  );
  const auto = editionEvent({ ...entry, mode: "auto", postId: "p9" }, TZ, "series://s1");
  assert.deepEqual([auto.note, auto.tone, auto.uri], ["Auto", "info", "social://post/p9"]);
});

test("sourceEvent: a unit's entry in the audience timezone, with its kind's name, glyph and colour", () => {
  const kind = { id: "event", label: "Event", color: "var(--color-secondary)", icon: "calendar-days" };
  const event = sourceEvent({ id: "event:samba", at: "2026-09-28T23:00:00Z", title: "Samba", detail: "Pedra do Sal", kind: "event", uri: "agenda://day/2026-09-28" }, { source: "app", space: "App", kind, tz: TZ });
  assert.deepEqual(
    [event.id, event.date, event.time, event.kind, event.note, event.icon, event.color, event.space, event.uri, event.postId],
    ["app:event:samba", "2026-09-28", "20:00", "entry", "Event", "calendar-days", "var(--color-secondary)", "App", "agenda://day/2026-09-28", null],
  );
  assert.equal(sourceEvent({ id: "x", at: "2026-09-28T23:00:00Z", title: "X", kind: "other" }, { source: "app", space: "App" }).note, "other");
});

test("bestHoursOf: the three-hour window with the most average views", () => {
  const posts = [
    post({ status: "posted", postedAt: "2026-09-20T21:30:00Z", metrics: [{ views: 900 }] }),
    post({ status: "posted", postedAt: "2026-09-21T13:00:00Z", metrics: [{ views: 300 }] }),
    post({ status: "posted", postedAt: "2026-09-22T12:00:00Z" }),
  ];
  assert.deepEqual(bestHoursOf(posts, TZ), { start: 18, end: 21, label: "18:00 to 21:00" });
  assert.equal(bestHoursOf([], TZ), null);
});

test("streakOf: weeks in a row at the target, the week under way never breaking it", () => {
  const weekly = (/** @type {number} */ weeksBack, /** @type {number} */ n) =>
    Array.from({ length: n }, (_, i) => post({ status: "posted", postedAt: iso(NOW - weeksBack * 7 * DAY - (i + 1) * 3600e3) }));
  const posts = [...weekly(1, 2), ...weekly(2, 2), ...weekly(3, 1)];
  assert.equal(streakOf(posts, 2, NOW, TZ), 2, "two full weeks, the third one short");
  assert.equal(streakOf([...posts, ...weekly(0, 2)], 2, NOW, TZ), 3, "the current week counts once it reaches the target");
  assert.equal(streakOf(posts, 0, NOW, TZ), 0, "no target, no streak");
});

test("weekStats: counts in the week, open slots after posts and editions", () => {
  const posts = [
    post({ status: "posted", postedAt: "2026-09-21T15:00:00Z", metrics: [{ views: 500 }] }),
    post({ status: "posted", postedAt: "2026-09-12T15:00:00Z" }),
    post({ status: "scheduled", scheduledAt: "2026-09-26T21:00:00Z" }),
    post({ status: "scheduled", scheduledAt: "2026-09-28T21:00:00Z" }),
  ];
  const editions = [{ at: "2026-09-25T20:00:00Z" }, { at: "2026-10-01T20:00:00Z" }];
  const stats = weekStats({ posts, editions, cadence: { postsPerWeek: 5 }, now: NOW, tz: TZ });
  assert.deepEqual(
    { posted: stats.posted, scheduled: stats.scheduled, editions: stats.editions, target: stats.target, openSlots: stats.openSlots },
    { posted: 1, scheduled: 1, editions: 1, target: 5, openSlots: 2 },
  );
  assert.equal(stats.bestHours?.label, "12:00 to 15:00");
  const next = weekStats({ posts, editions, cadence: { postsPerWeek: 5 }, now: NOW, tz: TZ, day: "2026-09-29" });
  assert.deepEqual([next.posted, next.scheduled, next.editions, next.openSlots], [0, 1, 1, 3], "another week by its day");
  assert.equal(weekStats({ posts, now: NOW, tz: TZ }).openSlots, 0, "no cadence, nothing open");
});

test("openSlotsFor: the cadence's free times on its days, or one time on an empty day", () => {
  const cadence = { postsPerWeek: 4, days: ["fri", "Sunday"], times: ["18:00", "12:00"] };
  assert.deepEqual(openSlotsFor("2026-09-25", [{ date: "2026-09-25", time: "18:30" }], cadence), ["12:00"], "18:30 takes the 18:00 slot");
  assert.deepEqual(openSlotsFor("2026-09-27", [], cadence), ["12:00", "18:00"]);
  assert.deepEqual(openSlotsFor("2026-09-28", [], cadence), [], "Monday is not a posting day");
  assert.deepEqual(openSlotsFor("2026-09-28", [], { postsPerWeek: 3 }, { bestHours: { start: 18 } }), ["18:00"], "the best hours when the cadence names no time");
  assert.deepEqual(openSlotsFor("2026-09-28", [{ date: "2026-09-28", time: "09:00" }], { postsPerWeek: 3 }), [], "a day with a post is covered");
  assert.deepEqual(openSlotsFor("2026-09-28", [], { days: ["1"] }), ["12:00"], "a numeric weekday");
});

test("slotEvents: the week's open count, spread over the days from today, each with its reason", () => {
  const days = weekOf("2026-09-26", TZ, 0, NOW).days;
  const cadence = { postsPerWeek: 4, days: ["fri", "sat", "sun"], times: ["12:00", "18:00"] };
  const events = [{ date: "2026-09-26", time: "18:00" }];
  const slots = slotEvents({ days, events, cadence, openSlots: 1, today: "2026-09-26" });
  assert.deepEqual(slots.map((s) => [s.id, s.kind, s.reason]), [["slot:2026-09-26:12:00", "slot", "12:00 is free"]], "Friday is past, Saturday keeps its noon");
  assert.deepEqual(slotEvents({ days, events, cadence, openSlots: 0, today: "2026-09-26" }), []);
  const next = weekOf("2026-09-27", TZ, 0, NOW).days;
  const spread = slotEvents({ days: next, events: [], cadence, openSlots: 3, today: "2026-09-26" });
  assert.deepEqual(spread.map((s) => `${s.date} ${s.time}`), ["2026-09-27 12:00", "2026-10-02 12:00", "2026-10-03 12:00"], "one per day before a second on any");
  const suggested = slotEvents({ days: next, events: [], cadence: { postsPerWeek: 2 }, openSlots: 1, bestHours: { start: 18 }, today: "2026-09-26" });
  assert.equal(suggested[0].reason, "18:00 suggested from your best hours");
});
