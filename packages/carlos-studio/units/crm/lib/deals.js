/**
 * Deals as markdown content records, `deals/<slug>.md` (type `deal`): a brand
 * collaboration from the first lead to the payment. The pure parts are the
 * stage order and the headline numbers of the deals page; the reads walk the
 * folder and each write of an existing record is one undo step.
 */
import { history } from "../../../host/index.js";
import { absolute, freeSlug, listRecords, newId, oneOf, readRecord, removeRecord, text, writeRecord } from "./records.js";

/** @import { Deal, DealFormat, DealStage, DealStats, ProposalStatus } from "../types.ts" */

export const DEALS_DIR = "deals";
export const DEAL_TYPE = "deal";

/** @type {DealStage[]} */
export const DEAL_STAGES = ["lead", "contacted", "negotiating", "active", "done"];

/** @type {Record<DealStage, string>} */
export const DEAL_STAGE_LABELS = { lead: "Lead", contacted: "Contacted", negotiating: "Negotiating", active: "Active", done: "Done" };

/** @type {DealFormat[]} */
export const DEAL_FORMATS = ["reel", "carousel", "story", "meetup", "bundle"];

/** @type {Record<DealFormat, string>} */
export const DEAL_FORMAT_LABELS = { reel: "Reel", carousel: "Carousel", story: "Story mention", meetup: "Meetup presence", bundle: "Bundle" };

/** @type {ProposalStatus[]} */
export const PROPOSAL_STATUSES = ["draft", "sent", "replied", "declined"];

/** @type {Map<string, Record<string, unknown>>} */
const cache = new Map();

/** @param {string} id */
export const dealUri = (id) => `crm://deal/${id}`;

/** @param {DealStage} stage */
export const stageRank = (stage) => DEAL_STAGES.indexOf(stage);

/** @param {unknown} value */
const object = (value) => (value && typeof value === "object" && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/**
 * The person a deal is with, from the record's `contact` or the old
 * `contactId`/`contactName` pair beside it.
 * @param {Record<string, unknown>} raw
 */
const contactOf = (raw) => {
  const contact = object(raw.contact);
  return {
    id: text(contact.id) || text(raw.contactId),
    name: text(contact.name) || text(raw.contactName),
    email: text(contact.email) || text(raw.email),
  };
};

/**
 * The deal's next step, from `next` or the old `nextAt`/`nextAction` pair.
 * @param {Record<string, unknown>} raw
 */
const nextOf = (raw) => {
  const next = object(raw.next);
  return {
    date: text(next.date) || text(raw.nextAt),
    text: text(next.text) || text(raw.nextAction),
  };
};

/**
 * A deal with every field present and valid.
 * @param {Record<string, unknown>} [raw]
 * @returns {Deal}
 */
export const normalizeDeal = (raw = {}) => ({
  id: text(raw.id),
  type: DEAL_TYPE,
  ...(raw.slug ? { slug: text(raw.slug) } : {}),
  title: text(raw.title).trim() || text(raw.brand).trim() || "Untitled deal",
  brand: text(raw.brand),
  contact: contactOf(raw),
  stage: oneOf(DEAL_STAGES, raw.stage, "lead"),
  value: Math.max(0, Number(raw.value) || 0),
  currency: text(raw.currency) || "BRL",
  barter: !!raw.barter,
  format: oneOf(DEAL_FORMATS, raw.format, "reel"),
  next: nextOf(raw),
  brief: text(raw.brief),
  accountId: text(raw.accountId),
  proposalStatus: oneOf([...PROPOSAL_STATUSES, ""], raw.proposalStatus, ""),
  closedAt: raw.closedAt ? text(raw.closedAt) : null,
  paidAt: raw.paidAt ? text(raw.paidAt) : null,
  createdAt: raw.createdAt ? text(raw.createdAt) : null,
  updatedAt: raw.updatedAt ? text(raw.updatedAt) : null,
  body: text(raw.body),
});

/** @param {Deal[]} deals */
export const openDeals = (deals) => deals.filter((deal) => deal.stage !== "done");

/**
 * A deal moved to a stage: entering done stamps `closedAt`, leaving it clears it.
 * @param {Deal} deal
 * @param {DealStage} stage
 * @param {string} [now]
 * @returns {Deal}
 */
export const withStage = (deal, stage, now = new Date().toISOString()) => ({
  ...deal,
  stage,
  closedAt: stage === "done" ? deal.closedAt || now : null,
});

/** @param {DealStage} stage @returns {DealStage | null} */
export const nextStage = (stage) => DEAL_STAGES[DEAL_STAGES.indexOf(stage) + 1] ?? null;

/** @param {number} ms */
const quarterStart = (ms) => {
  const date = new Date(ms);
  return Date.UTC(date.getUTCFullYear(), Math.floor(date.getUTCMonth() / 3) * 3, 1);
};

/** @param {number} start */
const nextQuarter = (start) => {
  const date = new Date(start);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 3, 1);
};

/** @param {number} start */
const previousQuarter = (start) => {
  const date = new Date(start);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 3, 1);
};

/** @param {Deal} deal */
const closedMs = (deal) => new Date(deal.closedAt || deal.paidAt || deal.updatedAt || "").getTime();

/** @param {number[]} values */
const sum = (values) => values.reduce((total, value) => total + value, 0);

/**
 * The headline numbers of the deals page: the value of the open deals, what
 * closed this quarter and how that compares with the last one, the average
 * paid reel, and how many open deals have their next step due today or earlier.
 * @param {Deal[]} deals
 * @param {number | string | Date} [now]
 * @returns {DealStats}
 */
export const dealStats = (deals, now = Date.now()) => {
  const nowMs = new Date(now).getTime();
  const open = openDeals(deals);
  const done = deals.filter((deal) => deal.stage === "done");
  const thisStart = quarterStart(nowMs);
  const lastStart = previousQuarter(thisStart);
  /** @param {number} from @param {number} to */
  const closedBetween = (from, to) => sum(done.filter((deal) => closedMs(deal) >= from && closedMs(deal) < to).map((deal) => deal.value));
  const closedQuarter = closedBetween(thisStart, nextQuarter(thisStart));
  const reels = done.filter((deal) => deal.format === "reel" && deal.value > 0);
  const today = new Date(nowMs).toISOString().slice(0, 10);
  return {
    inPlay: sum(open.map((deal) => deal.value)),
    inPlayCount: open.length,
    closedQuarter,
    closedQuarterDelta: closedQuarter - closedBetween(lastStart, thisStart),
    avgPerReel: reels.length ? Math.round(sum(reels.map((deal) => deal.value)) / reels.length) : 0,
    repliesDue: open.filter((deal) => deal.next.date && deal.next.date.slice(0, 10) <= today).length,
  };
};

/** Read every `deals/` record again for the synchronous list readers. */
export const refreshIndex = async () => {
  cache.clear();
  for (const { slug, frontmatter } of await listRecords(DEALS_DIR, DEAL_TYPE)) cache.set(slug, frontmatter);
};

/** @returns {Deal[]} */
export const listDeals = () =>
  [...cache.entries()]
    .map(([slug, frontmatter]) => normalizeDeal({ ...frontmatter, slug }))
    .sort((a, b) => ((b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1));

/** @param {string} id @returns {string | null} */
const slugForId = (id) => [...cache.entries()].find(([, record]) => record.id === id)?.[0] ?? null;

/** @param {string} id @returns {Promise<Deal | null>} */
export const getDeal = async (id) => {
  const slug = slugForId(id);
  if (!slug) return null;
  const record = await readRecord(slug);
  return record ? normalizeDeal({ ...record, slug }) : null;
};

/** @param {Partial<Deal>} [init] @returns {Deal} */
export const newDeal = (init = {}) => normalizeDeal({ ...init, id: newId("deal") });

/** @param {Deal} deal @returns {Promise<Deal>} */
export const saveDeal = async (deal) => {
  if (!deal?.id) throw new Error("Deal id required");
  const now = new Date().toISOString();
  const { slug: givenSlug, ...fields } = normalizeDeal({ ...deal });
  const record = { ...fields, createdAt: fields.createdAt || now, updatedAt: now };
  const existing = givenSlug || slugForId(deal.id);
  if (existing) {
    await history.snapshot([absolute(existing)], `Edit ${record.title}`, () => writeRecord(existing, record));
    cache.set(existing, record);
    return { ...record, slug: existing };
  }
  const slug = await freeSlug(DEALS_DIR, record.title, deal.id);
  await writeRecord(slug, record);
  cache.set(slug, record);
  return { ...record, slug };
};

/** @param {string} id */
export const deleteDeal = async (id) => {
  const slug = slugForId(id);
  if (!slug) return;
  await history.snapshot([absolute(slug)], "Delete deal", () => removeRecord(slug));
  cache.delete(slug);
};
