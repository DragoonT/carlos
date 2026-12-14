/**
 * The media kit: one content record at `branding/media-kit` (type `media-kit`)
 * beside the brand kit and positioning, holding what only the creator can say
 * (name, handle, tagline, rates, highlights, numbers). `assembleMediaKit` joins
 * it with Posts' results and the deals into the page the kit is.
 */
import { history } from "../../../host/index.js";
import { absolute, readRecord, text, writeRecord } from "./records.js";
import { dealStats, DEAL_FORMAT_LABELS } from "./deals.js";

/** @import { AssembledMediaKit, Deal, MediaKit, MediaKitCollaboration, MediaKitNumbers, MediaKitRate, PostRecord } from "../types.ts" */

export const MEDIA_KIT_PATH = "branding/media-kit";
export const MEDIA_KIT_URI = "crm://mediakit";
export const MEDIA_KIT_TYPE = "media-kit";

/** The hand-filled numbers when Posts has nothing to read. */
const ZERO_NUMBERS = () => ({ followers: 0, reach: 0, engagement: 0, best: 0 });

const DEFAULTS = () => ({
  title: "Media kit",
  name: "",
  handle: "",
  tagline: "",
  description: "",
  rates: [],
  currency: "BRL",
  highlights: [],
  numbers: ZERO_NUMBERS(),
  collaborations: "auto",
  body: "",
});

/** @param {unknown} raw @returns {MediaKitRate[]} */
const normalizeRates = (raw) =>
  Array.isArray(raw)
    ? raw
      .filter((rate) => rate && typeof rate === "object" && text(rate.label).trim())
      .map((rate, i) => ({ id: text(rate.id) || `rate-${i + 1}`, label: text(rate.label).trim(), price: Math.max(0, Number(rate.price) || 0) }))
    : [];

/** @param {unknown} raw @returns {MediaKitCollaboration[]} */
const normalizeCollaborations = (raw) =>
  Array.isArray(raw)
    ? raw
      .filter((item) => item && typeof item === "object" && text(item.name).trim())
      .map((item) => ({ name: text(item.name).trim(), what: text(item.what), when: text(item.when) }))
    : [];

/** @param {unknown} raw @returns {MediaKitNumbers} */
const normalizeNumbers = (raw) => {
  const numbers = raw && typeof raw === "object" ? /** @type {Record<string, unknown>} */ (raw) : {};
  return {
    followers: Math.max(0, Number(numbers.followers) || 0),
    reach: Math.max(0, Number(numbers.reach) || 0),
    engagement: Math.max(0, Number(numbers.engagement) || 0),
    best: Math.max(0, Number(numbers.best) || 0),
  };
};

/**
 * The media kit record with every field present and valid.
 * @param {Record<string, unknown> | null} [raw]
 * @returns {MediaKit}
 */
export const normalizeMediaKit = (raw) => {
  const record = raw || {};
  const defaults = DEFAULTS();
  return {
    id: text(record.id) || MEDIA_KIT_PATH.split("/").pop() || "media-kit",
    type: MEDIA_KIT_TYPE,
    title: text(record.title) || defaults.title,
    name: text(record.name),
    handle: text(record.handle).replace(/^@+/, ""),
    tagline: text(record.tagline),
    description: text(record.description),
    rates: normalizeRates(record.rates),
    currency: text(record.currency) || defaults.currency,
    highlights: Array.isArray(record.highlights) ? record.highlights.map(text).filter(Boolean) : [],
    numbers: normalizeNumbers(record.numbers),
    collaborations: record.collaborations === "auto" || record.collaborations === undefined ? "auto" : normalizeCollaborations(record.collaborations),
    updatedAt: record.updatedAt ? text(record.updatedAt) : null,
    body: text(record.body),
  };
};

/** @returns {Promise<MediaKit | null>} */
export const getMediaKit = async () => {
  const record = await readRecord(MEDIA_KIT_PATH).catch(() => null);
  return record ? normalizeMediaKit(record) : null;
};

/** @returns {Promise<MediaKit>} */
export const ensureMediaKit = async () => {
  const existing = await getMediaKit();
  if (existing) return existing;
  const id = MEDIA_KIT_PATH.split("/").pop() || "media-kit";
  await writeRecord(MEDIA_KIT_PATH, { id, slug: id, type: MEDIA_KIT_TYPE, ...DEFAULTS() });
  return normalizeMediaKit(await readRecord(MEDIA_KIT_PATH));
};

/**
 * @param {string} label
 * @param {(record: MediaKit) => unknown} mutate
 * @returns {Promise<MediaKit>}
 */
export const mutateMediaKit = async (label, mutate) => {
  await ensureMediaKit();
  const next = await history.snapshot([absolute(MEDIA_KIT_PATH)], label, async () => {
    const current = await readRecord(MEDIA_KIT_PATH);
    const record = /** @type {Record<string, unknown>} */ (current || {});
    mutate(/** @type {MediaKit} */ (/** @type {unknown} */ (record)));
    await writeRecord(MEDIA_KIT_PATH, record);
    return record;
  });
  return normalizeMediaKit(/** @type {Record<string, unknown>} */ (next));
};

/** @param {PostRecord} post */
const latestResult = (post) => {
  const metrics = Array.isArray(post.metrics) ? post.metrics : [];
  return metrics[metrics.length - 1] ?? null;
};

/**
 * The numbers Posts' results show: the reach over the latest snapshots, the
 * engagement they average, and the post that reached furthest.
 * @param {PostRecord[]} posts
 * @returns {{ numbers: MediaKitNumbers, count: number, pulledAt: string | null }}
 */
export const numbersFromPosts = (posts) => {
  /** @type {MediaKitNumbers} */
  const numbers = ZERO_NUMBERS();
  /** @type {number[]} */
  const engagements = [];
  let count = 0;
  let pulledAt = null;
  for (const post of posts) {
    const result = latestResult(post);
    if (result === null) continue;
    count += 1;
    const reach = Math.max(0, Number(result.reach) || 0);
    const views = Math.max(0, Number(result.views) || 0);
    numbers.reach += reach;
    numbers.best = Math.max(numbers.best, views || reach);
    const engaged = (Number(result.likes) || 0) + (Number(result.comments) || 0) + (Number(result.saves) || 0);
    if (reach > 0) engagements.push(engaged / reach);
    if (result.at && typeof result.at === "string" && (pulledAt === null || result.at > pulledAt)) pulledAt = result.at;
  }
  numbers.engagement = engagements.length ? engagements.reduce((total, value) => total + value, 0) / engagements.length : 0;
  return { numbers, count, pulledAt };
};

/** @param {Deal} deal @returns {MediaKitCollaboration} */
const collaborationOf = (deal) => ({
  name: deal.brand || deal.contact.name || deal.title,
  what: DEAL_FORMAT_LABELS[deal.format],
  when: (deal.closedAt || deal.paidAt || deal.updatedAt || "").slice(0, 7),
});

/**
 * The media kit as its page draws it.
 * @param {{
 *   kit?: MediaKit | null,
 *   deals?: Deal[],
 *   posts?: PostRecord[],
 *   now?: number,
 * }} input
 * @returns {AssembledMediaKit}
 */
export const assembleMediaKit = ({ kit, deals = [], posts = [], now = Date.now() }) => {
  const record = kit || normalizeMediaKit(null);
  const fromPosts = numbersFromPosts(posts);
  const source = fromPosts.count > 0 ? "posts" : "kit";
  const done = deals
    .filter((deal) => deal.stage === "done")
    .sort((a, b) => ((b.closedAt || b.updatedAt || "") < (a.closedAt || a.updatedAt || "") ? -1 : 1));
  return {
    name: record.name,
    handle: record.handle,
    tagline: record.tagline,
    description: record.description,
    rates: record.rates,
    currency: record.currency,
    highlights: record.highlights,
    numbers: source === "posts" ? { ...record.numbers, ...fromPosts.numbers } : record.numbers,
    collaborations: record.collaborations === "auto" ? done.map(collaborationOf) : record.collaborations,
    proposals: deals
      .filter((deal) => deal.proposalStatus && deal.proposalStatus !== "draft")
      .map((deal) => ({ dealId: deal.id, brand: deal.brand || deal.title, status: /** @type {Exclude<Deal["proposalStatus"], "">} */ (deal.proposalStatus) })),
    avgPerReel: dealStats(deals, now).avgPerReel,
    postsCount: fromPosts.count,
    source,
    pulledAt: fromPosts.pulledAt,
  };
};
