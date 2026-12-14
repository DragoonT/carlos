/**
 * Strategy documents as markdown records under `strategy/`, the folder the old
 * workspace keeps beside its ideas. The hook library is one of them; this
 * module lists and reads them and writes one as a single undo step.
 */
import { history } from "../../../host/index.js";
import { absolute, listRecords, readRecord, text, writeRecord } from "./records.js";

/** @import { StrategyDoc } from "../types.ts" */

export const STRATEGY_DIR = "strategy";
export const STRATEGY_TYPE = "strategy";
export const HOOKS_LIBRARY_PATH = `${STRATEGY_DIR}/hooks-library`;

/** @type {Map<string, Record<string, unknown>>} */
const cache = new Map();

/** @param {Record<string, unknown>} raw @param {string} slug @returns {StrategyDoc} */
const normalizeStrategy = (raw, slug) => {
  const metadata = raw.metadata && typeof raw.metadata === "object" ? /** @type {Record<string, unknown>} */ (raw.metadata) : {};
  return {
    id: text(raw.id) || slug.split("/").pop() || "strategy",
    slug,
    type: text(raw.type) || STRATEGY_TYPE,
    title: text(raw.title) || "Untitled strategy",
    tags: Array.isArray(raw.tags) ? raw.tags.map(text).filter(Boolean) : [],
    template: text(metadata.template),
    body: text(raw.body),
  };
};

/** Read every `strategy/` record again for the synchronous list readers. */
export const refreshIndex = async () => {
  cache.clear();
  for (const { slug, frontmatter } of await listRecords(STRATEGY_DIR, STRATEGY_TYPE)) cache.set(slug, frontmatter);
};

/** @returns {StrategyDoc[]} */
export const listStrategyDocs = () =>
  [...cache.entries()]
    .map(([slug, frontmatter]) => normalizeStrategy(frontmatter, slug))
    .sort((a, b) => a.title.localeCompare(b.title));

/** @param {string} slug @returns {Promise<StrategyDoc | null>} */
export const getStrategyDoc = async (slug) => {
  const path = slug.startsWith(`${STRATEGY_DIR}/`) ? slug : `${STRATEGY_DIR}/${slug}`;
  const record = await readRecord(path);
  return record ? normalizeStrategy(record, path) : null;
};

/**
 * Write a strategy document whole, as one undo step when it exists.
 * @param {StrategyDoc} doc
 * @returns {Promise<StrategyDoc>}
 */
export const saveStrategyDoc = async (doc) => {
  const path = doc.slug.startsWith(`${STRATEGY_DIR}/`) ? doc.slug : `${STRATEGY_DIR}/${doc.slug}`;
  const record = {
    id: doc.id || path.split("/").pop() || "strategy",
    slug: path.split("/").pop() || "strategy",
    type: STRATEGY_TYPE,
    title: doc.title,
    tags: doc.tags,
    metadata: { template: doc.template || path.split("/").pop() || "strategy" },
    body: doc.body,
  };
  await history.snapshot([absolute(path)], `Edit ${doc.title}`, () => writeRecord(path, record));
  cache.set(path, record);
  return normalizeStrategy(record, path);
};

/**
 * Read, change and write one document as one undo step; the mutator answers
 * the record to write.
 * @param {string} path
 * @param {string} label
 * @param {(record: Record<string, unknown>) => unknown} mutate
 * @returns {Promise<Record<string, unknown>>}
 */
export const mutateStrategyRecord = async (path, label, mutate) => {
  const absolutePath = path.startsWith(`${STRATEGY_DIR}/`) ? path : `${STRATEGY_DIR}/${path}`;
  return history.snapshot([absolute(absolutePath)], label, async () => {
    const current = (await readRecord(absolutePath)) || { type: STRATEGY_TYPE, tags: [STRATEGY_TYPE] };
    const record = /** @type {Record<string, unknown>} */ (current);
    mutate(record);
    await writeRecord(absolutePath, record);
    cache.set(absolutePath, record);
    return record;
  });
};
