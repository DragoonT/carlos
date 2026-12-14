/** @import { AudienceBand, Positioning, PositioningAudience, PositioningCadence, PositioningMarket } from "../types.ts" */

/**
 * The positioning record, sibling to the brand kit: where the brand kit holds
 * identity (handle, voice, colors, fonts), positioning holds the market and
 * audience GUIDANCE: currency, locale, target region, timezone, posting
 * cadence, and free-form rules ("quote prices in USD"). It lives as a content
 * record at branding/positioning (flow-style YAML frontmatter) so it gets undo,
 * type-index discovery and workspace sync for free; its tab is
 * `studio://positioning`. This module is its shape and the pure reads over it;
 * loading and writing it, and the last-loaded copy the AI skill token and the
 * audience timezone read synchronously, are the studio controller's
 * (`getPositioning`, `mutatePositioning`, `positioningCached`).
 */

export const POSITIONING_PATH = "branding/positioning";
export const MAX_TOPICS = 3;
export const TOPIC_SUGGESTIONS = ["Travel", "Food", "Nightlife", "Fitness", "Fashion", "Beauty", "Tech", "Finance", "Family", "Home", "Music", "Art"];
export const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DAY_MS = 86_400_000;
const NOT_SET = "Not set.";
export const POSITIONING_URI = "studio://positioning";
export const positioningUri = (path = POSITIONING_PATH) => (path === POSITIONING_PATH ? POSITIONING_URI : `${POSITIONING_URI}/${path}`);
/** @param {string} uri */
export const positioningPathFromUri = (uri) => uri.replace(/^studio:\/\/positioning\/?/, "") || POSITIONING_PATH;

const DEFAULTS = () => ({
  market: { currency: "USD", locale: "en-US", audienceRegion: "United States", language: "English" },
  timezone: "America/New_York",
  cadence: { postsPerWeek: 4, days: [], times: [] },
  niches: [],
  guidance: [],
  audience: { who: "", bands: [], note: "" },
  body: "",
});

/** @param {unknown} raw @returns {AudienceBand[]} */
const normalizeBands = (raw) =>
  Array.isArray(raw)
    ? raw
      .filter((band) => band && typeof band === "object" && typeof band.label === "string" && band.label.trim())
      .map((band) => ({ label: band.label.trim(), pct: Math.max(0, Math.min(100, Number(band.pct) || 0)) }))
    : [];

/** @param {unknown} raw @returns {PositioningAudience} */
export const normalizeAudience = (raw) => {
  const audience = /** @type {{ who?: unknown, bands?: unknown, note?: unknown }} */ (raw && typeof raw === "object" ? raw : {});
  return {
    who: typeof audience.who === "string" ? audience.who : "",
    bands: normalizeBands(audience.bands),
    note: typeof audience.note === "string" ? audience.note : "",
  };
};

/**
 * A stored positioning record over the defaults, in the shape every reader
 * takes; null when there is no record.
 * @param {Record<string, unknown> | null} record
 */
export const normalizePositioning = (record) => {
  if (!record) return null;
  const d = DEFAULTS();
  return /** @type {Positioning} */ (/** @type {unknown} */ ({
    market: { ...d.market, ...(record.market || {}) },
    timezone: record.timezone || d.timezone,
    cadence: { ...d.cadence, ...(record.cadence || {}) },
    niches: Array.isArray(record.niches) ? record.niches.filter((/** @type {unknown} */ n) => typeof n === "string").slice(0, MAX_TOPICS) : [],
    guidance: Array.isArray(record.guidance) ? record.guidance : [],
    audience: normalizeAudience(record.audience),
    body: record.body || "",
  }));
};

/** The positioning a workspace without the record starts from. */
export const defaultPositioning = () => /** @type {Positioning} */ (normalizePositioning({}));

/**
 * The record a workspace without positioning at `path` starts from.
 * @param {string} path
 */
export const blankPositioning = (path) => ({
  id: path.split("/").pop(),
  slug: path.split("/").pop(),
  type: "positioning",
  title: "Positioning",
  ...DEFAULTS(),
});

/** @param {unknown} value */
const topicKey = (value) => String(value ?? "").replace(/^#/, "").trim().toLowerCase();

/**
 * The niches with `topic` taken out when they hold it (in any case), or
 * added at the end while there is room for it.
 * @param {string[]} niches @param {string} topic @param {number} [max]
 * @returns {string[]}
 */
export const toggleTopic = (niches, topic, max = MAX_TOPICS) => {
  const list = Array.isArray(niches) ? niches : [];
  const name = String(topic ?? "").trim();
  const key = topicKey(name);
  if (!key) return list;
  if (list.some((niche) => topicKey(niche) === key)) return list.filter((niche) => topicKey(niche) !== key);
  return list.length < max ? [...list, name] : list;
};

/**
 * The distinct tags the posts carry, most used first, each in the spelling
 * it first appears with and without a leading `#`.
 * @param {Array<{ tags?: unknown }>} posts
 * @returns {Array<{ name: string, count: number }>}
 */
export const postTags = (posts) => {
  /** @type {Map<string, { name: string, count: number }>} */
  const seen = new Map();
  for (const post of posts || []) {
    const tags = (Array.isArray(post?.tags) ? post.tags : []).filter((tag) => typeof tag === "string" && topicKey(tag));
    for (const [key, tag] of new Map(tags.map((tag) => [topicKey(tag), tag]))) {
      const entry = seen.get(key);
      if (entry) entry.count++;
      else seen.set(key, { name: tag.replace(/^#/, "").trim(), count: 1 });
    }
  }
  return [...seen.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
};

/**
 * Topics to offer beside the chosen ones: the posts' tags, most used first,
 * then `TOPIC_SUGGESTIONS`, without what the niches already hold.
 * @param {Array<{ tags?: unknown }>} posts @param {string[]} niches @param {number} [limit]
 * @returns {string[]}
 */
export const suggestedTopics = (posts, niches, limit = 12) => {
  const seen = new Set((niches || []).map(topicKey));
  /** @type {string[]} */
  const out = [];
  for (const name of [...postTags(posts).map((tag) => tag.name), ...TOPIC_SUGGESTIONS]) {
    const key = topicKey(name);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(name);
    if (out.length >= limit) break;
  }
  return out;
};

/**
 * The index in `WEEK` (Monday first) of a weekday written in full, by its
 * first letters, or as a Sunday-first number; -1 when it names none.
 * @param {unknown} value
 */
export const weekdayIndex = (value) => {
  const text = String(value ?? "").trim().toLowerCase();
  if (/^[0-6]$/.test(text)) return (Number(text) + 6) % 7;
  if (text.length < 2) return -1;
  return WEEK.findIndex((day) => day.toLowerCase().startsWith(text.slice(0, 3)));
};

/**
 * The cadence's days in week order, Monday first, written in full.
 * @param {PositioningCadence | null | undefined} cadence
 * @returns {string[]}
 */
export const cadenceDays = (cadence) =>
  [...new Set((cadence?.days || []).map(weekdayIndex).filter((index) => index >= 0))].sort((a, b) => a - b).map((index) => WEEK[index]);

/**
 * The cadence's days with `day` added or taken out, in week order.
 * @param {PositioningCadence | null | undefined} cadence @param {string} day
 * @returns {string[]}
 */
export const toggleDay = (cadence, day) => {
  const days = cadenceDays(cadence);
  const name = WEEK[weekdayIndex(day)];
  if (!name) return days;
  return days.includes(name) ? days.filter((entry) => entry !== name) : cadenceDays({ days: [...days, name] });
};

/**
 * The posted posts of the last `windowDays`.
 * @template {{ status?: unknown, postedAt?: unknown }} P
 * @param {P[]} posts
 * @param {{ now?: number, windowDays?: number }} [opts]
 * @returns {P[]}
 */
export const postedWithin = (posts, { now = Date.now(), windowDays = 90 } = {}) => {
  const from = now - windowDays * DAY_MS;
  return (posts || []).filter((post) => {
    const at = Date.parse(String(post?.postedAt ?? ""));
    return post?.status === "posted" && Number.isFinite(at) && at >= from && at <= now;
  });
};

/**
 * Posts a week over the last `windowDays`, from the posted posts in it:
 * rounded, at least 1 once one is there, 0 when none is.
 * @param {Array<{ status?: unknown, postedAt?: unknown }>} posts
 * @param {{ now?: number, windowDays?: number }} [opts]
 */
export const postingPace = (posts, { now = Date.now(), windowDays = 90 } = {}) => {
  const count = postedWithin(posts, { now, windowDays }).length;
  return count ? Math.max(1, Math.round(count / (windowDays / 7))) : 0;
};

/** @param {string[]} items */
const joinList = (items) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** @param {unknown} text */
const clause = (text) => String(text ?? "").trim().replace(/[\s.]+$/, "");

/**
 * The band with the largest share, the first of a tie; null when no band
 * has a share.
 * @param {AudienceBand[] | null | undefined} bands
 * @returns {AudienceBand | null}
 */
export const largestBand = (bands) =>
  (bands || []).reduce((/** @type {AudienceBand | null} */ best, band) => (band.pct > (best?.pct ?? 0) ? band : best), null);

/**
 * Who the audience is, in one line: "Travelers and expats in Rio, mostly
 * 25 to 34."
 * @param {{ audience?: Partial<PositioningAudience> | null } | null | undefined} positioning
 */
export const describeAudience = (positioning) => {
  const audience = positioning?.audience;
  const who = clause(audience?.who);
  if (!who) return NOT_SET;
  const band = largestBand(audience?.bands);
  return band ? `${who}, mostly ${band.label}.` : `${who}.`;
};

/**
 * The topics in one line: "Beaches, Nightlife and Expats."
 * @param {string[] | null | undefined} niches
 */
export const describeTopics = (niches) => {
  const list = (niches || []).map(clause).filter(Boolean);
  return list.length ? `${joinList(list)}.` : NOT_SET;
};

/**
 * The cadence in one line: "4 a week, on Tue, Thu, Fri and Sun at 18:00."
 * @param {PositioningCadence | null | undefined} cadence
 */
export const describeSchedule = (cadence) => {
  const perWeek = Math.max(0, Math.floor(Number(cadence?.postsPerWeek) || 0));
  if (!perWeek) return NOT_SET;
  const days = cadenceDays(cadence).map((day) => day.slice(0, 3));
  const times = (cadence?.times || []).map(clause).filter(Boolean);
  return `${perWeek} a week${days.length ? `, on ${joinList(days)}` : ""}${times.length ? ` at ${joinList(times)}` : ""}.`;
};

/**
 * The market in one line: "Prices in BRL. English, for Brazil."
 * @param {PositioningMarket | null | undefined} market
 */
export const describeMarket = (market) => {
  const currency = clause(market?.currency);
  const language = clause(market?.language);
  const region = clause(market?.audienceRegion);
  const reach = language && region ? `${language}, for ${region}.` : language ? `${language}.` : region ? `For ${region}.` : "";
  const line = [currency ? `Prices in ${currency}.` : "", reach].filter(Boolean).join(" ");
  return line || NOT_SET;
};
