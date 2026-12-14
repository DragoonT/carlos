/**
 * Series records as markdown with frontmatter at `series/<slug>.md` under
 * Studio's root, type `series`: the cadence, the account, the template and
 * every edition. Reads walk the folder through the admin's `files`; each write
 * of an existing record is one undoable mutation. The on-disk layout is the
 * old workspace's, so an existing `series/` folder opens as it is.
 */
import { history } from "../../../host/index.js";
import { parseMarkdown, serializeMarkdown } from "../../../lib/markdown.js";
import { listDir, projectPath, readText, remove, writeText } from "../../../social/lib/storage.js";
import { STATUSES, newEdition } from "./editions.js";

/** @import { Series, SeriesCadence, SeriesEdition } from "../../../types.ts" */

export const SERIES_DIR = "series";
export const SERIES_TYPE = "series";

const EVERY = ["week", "2-weeks", "month", "after-event"];

/** @type {Map<string, Record<string, unknown>>} */
const cache = new Map();

/** @param {string} id */
export const seriesUri = (id) => `series://${id}`;

const newId = () => `ser_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** @param {unknown} text */
export const slugify = (text) => String(text || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 48);

/** @param {unknown} v */
const isPlainObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/** @param {unknown} v @param {number} fallback */
const numberOr = (v, fallback) => (v === "" || v == null || !Number.isFinite(Number(v)) ? fallback : Number(v));

/** @param {unknown} raw @returns {SeriesCadence} */
export const normalizeCadence = (raw) => {
  const c = /** @type {Record<string, unknown>} */ (isPlainObject(raw) ? raw : {});
  const every = /** @type {SeriesCadence["every"]} */ (EVERY.includes(String(c.every)) ? c.every : "week");
  return {
    every,
    weekday: Math.min(6, Math.max(0, Math.trunc(numberOr(c.weekday, 5)))),
    day: c.day === "last" ? "last" : Math.min(31, Math.max(1, Math.trunc(numberOr(c.day, 1)))),
    time: /^\d{1,2}:\d{2}$/.test(String(c.time || "")) ? String(c.time) : "16:00",
    tz: String(c.tz || "") || Intl.DateTimeFormat().resolvedOptions().timeZone,
    anchor: /^\d{4}-\d{2}-\d{2}$/.test(String(c.anchor || "")) ? String(c.anchor) : "",
  };
};

/** @param {unknown} v @returns {string | null} */
const text = (v) => (typeof v === "string" && v ? v : null);

/** @param {unknown} v @returns {Record<string, unknown>} */
const objectOr = (v) => (isPlainObject(v) ? /** @type {Record<string, unknown>} */ (v) : {});

/** @param {unknown} v @returns {v is SeriesEdition["status"]} */
const isStatus = (v) => STATUSES.includes(/** @type {SeriesEdition["status"]} */ (v));

/** @param {unknown} raw @returns {SeriesEdition} */
export const normalizeEdition = (raw) => {
  const e = objectOr(raw);
  const base = newEdition(new Date(String(e.at)).toISOString(), { updatedAt: text(e.updatedAt) || undefined });
  const projects = Array.isArray(e.projects) ? e.projects.map(objectOr).filter((p) => text(p.slug)) : [];
  return {
    ...base,
    ideaId: text(e.ideaId),
    inputs: objectOr(e.inputs),
    projects: projects.map((p) => ({ output: String(p.output || ""), slug: String(p.slug) })),
    renders: /** @type {Record<string, string>} */ (objectOr(e.renders)),
    postId: text(e.postId),
    status: isStatus(e.status) ? e.status : "listed",
    startedAt: text(e.startedAt),
    notifiedAt: text(e.notifiedAt),
    error: text(e.error),
  };
};

/** @param {SeriesEdition[]} editions */
const byAt = (editions) => [...editions].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));

/**
 * @param {Record<string, unknown>} fm
 * @param {string} [slug]
 * @returns {Series}
 */
export const normalizeSeries = (fm, slug) => ({
  id: String(fm.id || ""),
  type: SERIES_TYPE,
  title: text(fm.title) || "Untitled series",
  accountId: text(fm.accountId),
  templateId: text(fm.templateId),
  kind: text(fm.kind),
  sourceId: text(fm.sourceId) || "list",
  sourceOptions: objectOr(fm.sourceOptions),
  cadence: normalizeCadence(fm.cadence),
  mode: fm.mode === "auto" ? "auto" : "review",
  leadTimeHours: numberOr(fm.leadTimeHours, 20),
  enabled: fm.enabled !== false,
  minItems: Math.max(0, Math.trunc(numberOr(fm.minItems, 0))),
  nextAt: text(fm.nextAt),
  lastAt: text(fm.lastAt),
  editions: byAt(Array.isArray(fm.editions) ? fm.editions.filter((e) => isPlainObject(e) && !Number.isNaN(Date.parse(String(e.at)))).map(normalizeEdition) : []),
  createdAt: text(fm.createdAt),
  updatedAt: text(fm.updatedAt),
  body: String(fm.body || ""),
  slug: slug || text(fm.slug) || "",
});

/** @param {Series} series */
const toRecord = (series) => {
  const { slug, ...rest } = normalizeSeries(/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (series)));
  return /** @type {Record<string, unknown>} */ (rest);
};

/**
 * Read every `series/` record again and keep the parsed frontmatter for the
 * synchronous list readers.
 * @returns {Promise<void>}
 */
export const refreshIndex = async () => {
  cache.clear();
  for (const entry of await listDir(SERIES_DIR)) {
    if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
    const source = await readText(`${SERIES_DIR}/${entry.name}`);
    if (source === null) continue;
    const record = parseMarkdown(source);
    if (record.type !== SERIES_TYPE) continue;
    cache.set(`${SERIES_DIR}/${entry.name.replace(/\.md$/, "")}`, record);
  }
};

/** @returns {Series[]} */
export const listSeries = () => {
  const out = [...cache.entries()].map(([slug, record]) => normalizeSeries(record, slug));
  out.sort((a, b) => a.title.localeCompare(b.title));
  return out;
};

/** @param {string} id @returns {string | null} */
export const seriesSlugForId = (id) =>
  [...cache.entries()].find(([, record]) => record.id === id)?.[0] ?? null;

/** @param {string} id @returns {Promise<Series | null>} */
export const getSeries = async (id) => {
  const slug = seriesSlugForId(id);
  if (!slug) return null;
  const source = await readText(`${slug}.md`);
  return source === null ? null : normalizeSeries(parseMarkdown(source), slug);
};

/** @param {string} title @param {string} id */
const freeSlug = async (title, id) => {
  const base = `${SERIES_DIR}/${slugify(title) || id.replace(/_/g, "-")}`;
  let slug = base;
  let n = 2;
  while (await readText(`${slug}.md`)) slug = `${base}-${n++}`;
  return slug;
};

/**
 * @param {Partial<Series>} [init]
 * @returns {Series}
 */
export const newSeries = (init = {}) => normalizeSeries({ minItems: 3, ...init, id: init.id || newId() });

/** @param {string} slug @param {Record<string, unknown>} record */
const remember = (slug, record) => cache.set(slug, record);

/** @param {string} slug */
const forget = (slug) => cache.delete(slug);

/**
 * Writes a series whole: a new one at a free slug, an existing one as one undo step.
 * @param {Series} series
 * @returns {Promise<Series>}
 */
export const saveSeries = async (series) => {
  if (!series?.id) throw new Error("series id required");
  const existing = seriesSlugForId(series.id);
  const now = new Date().toISOString();
  if (existing) {
    const path = projectPath(`${existing}.md`);
    const record = await history.snapshot([path], `Edit ${series.title}`, async () => {
      const next = toRecord(series);
      await writeText(`${existing}.md`, serializeMarkdown(next));
      return next;
    });
    remember(existing, record);
    return normalizeSeries(record, existing);
  }
  const slug = await freeSlug(series.title, series.id);
  const record = { ...toRecord(series), createdAt: series.createdAt || now, updatedAt: now };
  await writeText(`${slug}.md`, serializeMarkdown(record));
  remember(slug, record);
  return normalizeSeries(record, slug);
};

/**
 * Reads, changes and writes one series as one undo step; the mutator answers the next series.
 * @param {string} id
 * @param {string} label
 * @param {(series: Series) => Series | Promise<Series>} mutator
 * @returns {Promise<Series>}
 */
export const mutateSeries = async (id, label, mutator) => {
  const slug = seriesSlugForId(id);
  if (!slug) throw new Error(`unknown series "${id}"`);
  const path = projectPath(`${slug}.md`);
  const record = await history.snapshot([path], label, async () => {
    const source = await readText(`${slug}.md`);
    const current = normalizeSeries(source === null ? {} : parseMarkdown(source), slug);
    const next = toRecord(await mutator(current));
    await writeText(`${slug}.md`, serializeMarkdown(next));
    return next;
  });
  remember(slug, record);
  return normalizeSeries(record, slug);
};

/** @param {string} id @returns {Promise<void>} */
export const deleteSeries = async (id) => {
  const slug = seriesSlugForId(id);
  if (!slug) return;
  await history.snapshot([projectPath(`${slug}.md`)], "Delete series", () => remove(`${slug}.md`));
  forget(slug);
};
