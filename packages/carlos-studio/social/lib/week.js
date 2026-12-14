/**
 * The calendar's week, as pure functions of the social records: the days of
 * a week in the audience timezone, the numbers of the "This week" card, the
 * open slots the cadence leaves, and the event shapes the calendar draws for
 * a post and for a series edition. No DOM, no host.
 */

/** @import { CalendarEntry, CalendarEvent, CalendarKind, Post } from "../types.ts" */
/** @import { PositioningCadence, SeriesForecastEntry } from "../../types.ts" */

const DAY_MS = 86_400_000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
const TIME_KEY = /^([01]?\d|2[0-3]):([0-5]\d)$/;
const BUCKET_HOURS = 3;

const FORMAT_LABEL = /** @type {Record<string, string>} */ ({ reel: "Reel", video: "Reel", carousel: "Carousel", image: "Image", story: "Story" });

const STATUS_TONE = /** @type {Record<string, { tone: string, note: string }>} */ ({
  posted: { tone: "success", note: "Posted" },
  scheduled: { tone: "info", note: "Scheduled" },
  draft: { tone: "warning", note: "Draft" },
});

/** @param {unknown} iso */
const timeOf = (iso) => {
  const ms = Date.parse(String(iso || ""));
  return Number.isNaN(ms) ? null : ms;
};

/** @param {number} ms @param {string} [tz] */
const zonedParts = (ms, tz) => {
  /** @type {Record<string, string>} */
  const out = {};
  const format = (/** @type {string | undefined} */ zone) =>
    new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  let dtf;
  try {
    dtf = format(tz || undefined);
  } catch {
    dtf = format(undefined);
  }
  for (const part of dtf.formatToParts(new Date(ms))) out[part.type] = part.value;
  return out;
};

/**
 * The "YYYY-MM-DD" of an instant in `tz`.
 * @param {number} ms @param {string} [tz]
 */
export const dayKeyOf = (ms, tz) => {
  const p = zonedParts(ms, tz);
  return `${p.year}-${p.month}-${p.day}`;
};

/**
 * The "HH:MM" wall clock of an instant in `tz`.
 * @param {number} ms @param {string} [tz]
 */
export const timeKeyOf = (ms, tz) => {
  const p = zonedParts(ms, tz);
  return `${String(Number(p.hour) % 24).padStart(2, "0")}:${p.minute}`;
};

/**
 * A day key moved by `n` days.
 * @param {string} key @param {number} n
 */
export const addDays = (key, n) => new Date(Date.parse(`${key}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);

/** @param {string} key */
const weekdayOf = (key) => new Date(`${key}T00:00:00Z`).getUTCDay();

/**
 * The UTC instant a wall-clock `time` on `key` reads as in `tz`.
 * @param {string} key @param {string} time @param {string} [tz]
 * @returns {string}
 */
export const zonedInstant = (key, time, tz) => {
  const [y, mo, d] = key.split("-").map(Number);
  const [h, mi] = String(time || "00:00").split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h || 0, mi || 0);
  const p = zonedParts(guess, tz);
  const offset = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - guess;
  return new Date(guess - offset).toISOString();
};

/** @param {string} dateIso @param {string} [tz] @param {number} [now] */
const keyOf = (dateIso, tz, now = Date.now()) => {
  if (DAY_KEY.test(dateIso)) return dateIso;
  const ms = timeOf(dateIso);
  return dayKeyOf(ms ?? now, tz);
};

/**
 * The week holding a day: its first and last day keys, the UTC bounds
 * `[from, to)` of those days in `tz`, and each day with its numeral, its
 * weekday and whether it is today.
 * @param {string} dateIso a "YYYY-MM-DD" day, or an instant read in `tz`
 * @param {string} [tz]
 * @param {number} [weekStart] 0 is Sunday
 * @param {number} [now]
 * @returns {{ start: string, end: string, from: string, to: string, days: Array<{ date: string, label: string, weekday: string, isToday: boolean }> }}
 */
export const weekOf = (dateIso, tz, weekStart = 0, now = Date.now()) => {
  const key = keyOf(dateIso, tz, now);
  const start = addDays(key, -((weekdayOf(key) - weekStart + 7) % 7));
  const today = dayKeyOf(now, tz);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    return { date, label: String(Number(date.slice(8))), weekday: WEEKDAYS[weekdayOf(date)], isToday: date === today };
  });
  return { start, end: days[6].date, from: zonedInstant(start, "00:00", tz), to: zonedInstant(addDays(start, 7), "00:00", tz), days };
};

/** @param {unknown} value */
const dayIndex = (value) => {
  const text = String(value ?? "").trim().toLowerCase();
  if (/^[0-6]$/.test(text)) return Number(text);
  const index = WEEKDAYS.findIndex((name) => name.toLowerCase().startsWith(text.slice(0, 3)) && text.length >= 2);
  return index;
};

/** @param {PositioningCadence | null | undefined} cadence */
const cadenceDays = (cadence) => new Set((cadence?.days || []).map(dayIndex).filter((i) => i >= 0));

/** @param {PositioningCadence | null | undefined} cadence */
const cadenceTimes = (cadence) =>
  (cadence?.times || [])
    .map((time) => TIME_KEY.exec(String(time).trim()))
    .filter((m) => !!m)
    .map((m) => `${String(Number(m?.[1])).padStart(2, "0")}:${m?.[2]}`)
    .sort();

/** @param {PositioningCadence | null | undefined} cadence */
const targetOf = (cadence) => Math.max(0, Math.floor(Number(cadence?.postsPerWeek) || 0));

/** @param {string} time */
const minutesOf = (time) => {
  const [h, m] = time.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** @param {Post} post */
const lastViews = (post) => {
  const metrics = Array.isArray(post.metrics) ? post.metrics : [];
  const snap = /** @type {{ views?: unknown } | undefined} */ (metrics[metrics.length - 1]);
  const views = Number(snap?.views);
  return Number.isFinite(views) && views > 0 ? views : null;
};

/** @param {number} h */
const clock = (h) => `${String(h % 24).padStart(2, "0")}:00`;

/**
 * The three-hour window whose posted posts drew the most views on average,
 * read in `tz`; null before any post has a measured view.
 * @param {Post[]} posts
 * @param {string} [tz]
 * @returns {{ start: number, end: number, label: string } | null}
 */
export const bestHoursOf = (posts, tz) => {
  /** @type {Map<number, number[]>} */
  const buckets = new Map();
  for (const post of posts || []) {
    const at = post.status === "posted" ? timeOf(post.postedAt) : null;
    const views = lastViews(post);
    if (at == null || views == null) continue;
    const start = Math.floor(Number(zonedParts(at, tz).hour) % 24 / BUCKET_HOURS) * BUCKET_HOURS;
    buckets.set(start, [...(buckets.get(start) || []), views]);
  }
  let best = null;
  let bestAvg = 0;
  for (const [start, views] of [...buckets.entries()].sort((a, b) => a[0] - b[0])) {
    const avg = views.reduce((a, b) => a + b, 0) / views.length;
    if (avg > bestAvg) {
      best = start;
      bestAvg = avg;
    }
  }
  if (best == null) return null;
  return { start: best, end: best + BUCKET_HOURS, label: `${clock(best)} to ${clock(best + BUCKET_HOURS)}` };
};

/**
 * The week's numbers against the cadence: posts posted and scheduled in it,
 * the series editions still to go out in it, the slots the weekly target
 * leaves open once those are counted, the best three hours to post, and the
 * streak of weeks up to now that met the target.
 * @param {{
 *   posts?: Post[],
 *   editions?: Array<Pick<SeriesForecastEntry, "at">>,
 *   cadence?: PositioningCadence | null,
 *   now: number,
 *   tz?: string,
 *   day?: string,
 *   weekStart?: number,
 * }} input `day` picks the week (a "YYYY-MM-DD"); the week of `now` otherwise
 * @returns {{ posted: number, scheduled: number, editions: number, target: number, openSlots: number, bestHours: { start: number, end: number, label: string } | null, streak: number }}
 */
export const weekStats = ({ posts = [], editions = [], cadence, now, tz, day, weekStart = 0 }) => {
  const week = weekOf(day || new Date(now).toISOString(), tz, weekStart, now);
  const from = Date.parse(week.from);
  const to = Date.parse(week.to);
  /** @param {unknown} iso */
  const inWeek = (iso) => {
    const at = timeOf(iso);
    return at != null && at >= from && at < to;
  };
  const posted = posts.filter((post) => post.status === "posted" && inWeek(post.postedAt)).length;
  const scheduled = posts.filter((post) => post.status === "scheduled" && inWeek(post.scheduledAt)).length;
  const editionCount = editions.filter((edition) => inWeek(edition.at)).length;
  const target = targetOf(cadence);
  return {
    posted,
    scheduled,
    editions: editionCount,
    target,
    openSlots: Math.max(0, target - posted - scheduled - editionCount),
    bestHours: bestHoursOf(posts, tz),
    streak: streakOf(posts, target, now, tz, weekStart),
  };
};

/**
 * Consecutive weeks, counting back from the current one, whose posted posts
 * reach `target`; the current week counts once it has, and never breaks the
 * streak while it is still under way.
 * @param {Post[]} posts
 * @param {number} target
 * @param {number} now
 * @param {string} [tz]
 * @param {number} [weekStart]
 */
export const streakOf = (posts, target, now, tz, weekStart = 0) => {
  if (!target) return 0;
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const post of posts || []) {
    const at = post.status === "posted" ? timeOf(post.postedAt) : null;
    if (at == null || at > now) continue;
    const key = weekOf(dayKeyOf(at, tz), tz, weekStart, now).start;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  let start = weekOf(dayKeyOf(now, tz), tz, weekStart, now).start;
  let streak = 0;
  if ((counts.get(start) || 0) >= target) streak++;
  for (;;) {
    start = addDays(start, -7);
    if ((counts.get(start) || 0) < target) return streak;
    streak++;
  }
};

/**
 * The times still open on a day under the cadence: the cadence's own times
 * with nothing within the hour, or, when it names none, one time (the start
 * of the best hours, else noon) on a day with nothing on it. A day the
 * cadence does not post on has none.
 * @param {string} day "YYYY-MM-DD"
 * @param {Array<{ date: string, time: string }>} events what the day already holds
 * @param {PositioningCadence | null | undefined} cadence
 * @param {{ bestHours?: { start: number } | null }} [opts]
 * @returns {string[]}
 */
export const openSlotsFor = (day, events, cadence, { bestHours = null } = {}) => {
  const days = cadenceDays(cadence);
  if (days.size && !days.has(weekdayOf(day))) return [];
  const taken = (events || []).filter((event) => event.date === day).map((event) => event.time).filter((time) => TIME_KEY.test(time));
  const times = cadenceTimes(cadence);
  if (!times.length) return (events || []).some((event) => event.date === day) ? [] : [bestHours ? clock(bestHours.start) : "12:00"];
  return times.filter((time) => !taken.some((other) => Math.abs(minutesOf(other) - minutesOf(time)) < 60));
};

/** @param {Post} post */
const captionMissing = (post) =>
  typeof post.body === "string" && !post.body.trim() && !Object.values(post.captions || {}).some((text) => !!String(text || "").trim());

/**
 * A post as the calendar draws it, on the day it went out or is set to; null
 * for a post with no date. A scheduled post whose body is read and empty, with
 * no caption of its own, is flagged; a post listed without its body is not.
 * @param {Post} post
 * @param {string} [tz]
 * @returns {CalendarEvent | null}
 */
export const postEvent = (post, tz) => {
  const at = post.status === "posted" ? post.postedAt || post.scheduledAt : post.scheduledAt;
  const ms = timeOf(at);
  if (ms == null || !at) return null;
  const status = STATUS_TONE[post.status] ?? { tone: "default", note: post.status ? post.status[0].toUpperCase() + post.status.slice(1) : "Draft" };
  const missing = post.status === "scheduled" && captionMissing(post);
  const format = FORMAT_LABEL[post.format] || "";
  return {
    id: `post:${post.id}`,
    date: dayKeyOf(ms, tz),
    time: timeKeyOf(ms, tz),
    at,
    title: post.title || "Untitled post",
    detail: [format, status.note.toLowerCase()].filter(Boolean).join(", "),
    kind: "post",
    accountId: post.profileIds?.[0] || null,
    status: post.status,
    tone: missing ? "danger" : status.tone,
    note: missing ? "Caption missing" : status.note,
    thumb: post.coverUri || post.remoteMedia?.thumbnailUrl || null,
    uri: `social://post/${post.id}`,
    postId: post.id,
    seriesId: typeof post.series === "string" && post.series ? post.series : null,
  };
};

/**
 * A series edition as the calendar draws it: the edition's label as its
 * title, the series under it, and whether it goes out on its own.
 * @param {Pick<SeriesForecastEntry, "seriesId" | "title" | "at" | "status" | "mode" | "label" | "postId" | "accountId">} edition
 * @param {string} [tz]
 * @param {string} [uri] where the edition opens when it has no post yet
 * @returns {CalendarEvent}
 */
export const editionEvent = (edition, tz, uri = "") => {
  const ms = timeOf(edition.at) ?? 0;
  const auto = edition.mode === "auto";
  return {
    id: `edition:${edition.seriesId}:${edition.at}`,
    date: dayKeyOf(ms, tz),
    time: timeKeyOf(ms, tz),
    at: edition.at,
    title: edition.label || edition.title,
    detail: `${edition.title} series, ${auto ? "auto-publish" : "review first"}`,
    kind: "edition",
    accountId: edition.accountId || null,
    status: edition.status,
    tone: auto ? "info" : "warning",
    note: auto ? "Auto" : "Review",
    thumb: null,
    uri: edition.postId ? `social://post/${edition.postId}` : uri,
    postId: edition.postId || null,
    seriesId: edition.seriesId,
  };
};

/**
 * An entry a unit put on the Calendar, as it draws it: its kind's name as
 * the note, its kind's glyph and colour, and the space its chip filters by.
 * @param {CalendarEntry} entry
 * @param {{ source: string, space: string, kind?: CalendarKind, tz?: string }} opts
 * @returns {CalendarEvent}
 */
export const sourceEvent = (entry, { source, space, kind, tz }) => {
  const ms = timeOf(entry.at) ?? 0;
  return {
    id: `${source}:${entry.id}`,
    date: dayKeyOf(ms, tz),
    time: timeKeyOf(ms, tz),
    at: entry.at,
    title: entry.title,
    detail: entry.detail || "",
    kind: "entry",
    accountId: null,
    status: "",
    tone: "default",
    note: kind?.label || entry.kind,
    thumb: entry.thumb || null,
    uri: entry.uri || "",
    postId: null,
    seriesId: null,
    space,
    icon: kind?.icon || "calendar",
    color: kind?.color || "",
  };
};

/**
 * The open slots a week draws, no more than `openSlots`: the first free time
 * of each day from `today` on, then each day's second, and so on. A slot's
 * reason says whether the cadence names the time or the best hours suggest it.
 * @param {{
 *   days: Array<{ date: string }>,
 *   events: Array<{ date: string, time: string }>,
 *   cadence?: PositioningCadence | null,
 *   openSlots: number,
 *   bestHours?: { start: number } | null,
 *   today: string,
 * }} input
 * @returns {Array<{ id: string, date: string, time: string, title: string, kind: "slot", reason: string }>}
 */
export const slotEvents = ({ days, events, cadence = null, openSlots, bestHours = null, today }) => {
  if (!openSlots) return [];
  const listed = cadenceTimes(cadence);
  const perDay = days
    .filter((day) => day.date >= today)
    .map((day) => openSlotsFor(day.date, events, cadence, { bestHours }).map((time) => ({ date: day.date, time })));
  /** @type {Array<{ date: string, time: string }>} */
  const picked = [];
  for (let round = 0; picked.length < openSlots && perDay.some((slots) => slots.length > round); round++)
    for (const slots of perDay) if (slots[round] && picked.length < openSlots) picked.push(slots[round]);
  return picked.map(({ date, time }) => ({
    id: `slot:${date}:${time}`,
    date,
    time,
    title: "Open slot",
    kind: /** @type {const} */ ("slot"),
    reason: listed.includes(time) ? `${time} is free` : bestHours ? `${time} suggested from your best hours` : `${time} is open`,
  }));
};
