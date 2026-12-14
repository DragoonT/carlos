/**
 * Ideas as markdown content records, `ideas/<slug>.md` (type `idea`): the
 * shape (normalize, the stage an idea has reached, which ideas are ready for
 * the studio, a hook score from the hook library) and the CRUD over the
 * folder's records.
 */
import { history } from "../../../host/index.js";
import { absolute, freeSlug, listRecords, newId, oneOf, readRecord, removeRecord, slugify, text, writeRecord } from "./records.js";

/** @import { Idea, IdeaFormat, IdeaSource, IdeaStage, ShotListItem, HookRow } from "../types.ts" */

export const IDEAS_DIR = "ideas";
export const IDEA_TYPE = "idea";

/** @type {IdeaStage[]} */
export const IDEA_STAGES = ["captured", "scripted", "filming", "studio", "done"];

/** @type {IdeaFormat[]} */
export const IDEA_FORMATS = ["reel", "carousel", "image", "story", ""];

/** @type {IdeaSource[]} */
export const IDEA_SOURCES = ["manual", "inbox", "hook", "series"];

/** @type {Map<string, Record<string, unknown>>} */
const cache = new Map();

/** @param {string} id */
export const ideaUri = (id) => `planning://idea/${id}`;

/** @param {unknown} raw @returns {ShotListItem[]} */
const normalizeShots = (raw) =>
  Array.isArray(raw)
    ? raw
      .map((shot) => (typeof shot === "string" ? { text: shot, done: false } : { text: text(shot?.text), done: !!shot?.done }))
      .filter((shot) => shot.text.trim())
    : [];

/**
 * An idea with every field present and valid.
 * @param {Record<string, unknown>} [raw]
 * @returns {Idea}
 */
export const normalizeIdea = (raw = {}) => {
  const score = Number(raw.score);
  return {
    id: text(raw.id),
    type: IDEA_TYPE,
    ...(raw.slug ? { slug: text(raw.slug) } : {}),
    title: text(raw.title).trim() || "Untitled idea",
    stage: oneOf(IDEA_STAGES, raw.stage, "captured"),
    hook: text(raw.hook),
    topic: text(raw.topic),
    accountId: text(raw.accountId),
    format: oneOf(IDEA_FORMATS, raw.format, ""),
    scriptId: text(raw.scriptId),
    shotList: normalizeShots(raw.shotList),
    projectSlug: text(raw.projectSlug),
    postId: text(raw.postId),
    seriesId: text(raw.seriesId),
    editionAt: text(raw.editionAt),
    source: oneOf(IDEA_SOURCES, raw.source, "manual"),
    thoughtId: text(raw.thoughtId),
    score: raw.score === null || raw.score === undefined || raw.score === "" || !Number.isFinite(score) ? null : score,
    createdAt: raw.createdAt ? text(raw.createdAt) : null,
    updatedAt: raw.updatedAt ? text(raw.updatedAt) : null,
    body: text(raw.body),
  };
};

/** @param {IdeaStage} stage */
const rank = (stage) => IDEA_STAGES.indexOf(stage);

/**
 * The stage an idea has reached: a project made from it puts it at least in
 * the studio, and its post going out makes it done.
 * @param {Idea} idea
 * @param {{ postedAt?: string | null } | null | undefined} [post]
 * @returns {IdeaStage}
 */
export const deriveStage = (idea, post) => {
  if (post?.postedAt) return "done";
  if (idea.projectSlug && rank(idea.stage) < rank("studio")) return "studio";
  return idea.stage;
};

/**
 * The ideas scripted and waiting for a project.
 * @param {Idea[]} ideas
 */
export const ideasReady = (ideas) => ideas.filter((idea) => idea.stage === "scripted" && !idea.projectSlug);

/** @param {string} at */
const dayOf = (at) => text(at).slice(0, 10);

/**
 * The idea filling a series edition on the day of `at`.
 * @param {Idea[]} ideas
 * @param {string} seriesId
 * @param {string} at
 * @returns {Idea | null}
 */
export const findIdeaForSeries = (ideas, seriesId, at) =>
  ideas.find((idea) => idea.seriesId === seriesId && !!idea.editionAt && dayOf(idea.editionAt) === dayOf(at)) ?? null;

/** @param {string} value */
const words = (value) => new Set(text(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter((word) => word.length > 2));

/**
 * How much two hooks share, 0 to 1: the words they have in common over the
 * words of the longer one.
 * @param {string} a
 * @param {string} b
 */
export const hookSimilarity = (a, b) => {
  const left = words(a);
  const right = words(b);
  if (!left.size || !right.size) return 0;
  let shared = 0;
  for (const word of left) if (right.has(word)) shared++;
  return shared / Math.max(left.size, right.size);
};

const MIN_SIMILARITY = 0.3;

/**
 * A 1 to 10 score for an idea's hook from the closest hook in the library: its
 * reach against the account average, scaled by how close the two are, plus one
 * for a hook the library keeps or scales. A killed pattern scores 1. Null when
 * the idea has no hook or nothing in the library is close.
 * @param {Pick<Idea, "hook">} idea
 * @param {HookRow[]} hookRows
 * @returns {number | null}
 */
export const scoreFromHooks = (idea, hookRows) => {
  if (!idea.hook.trim()) return null;
  let best = null;
  let bestSimilarity = 0;
  for (const row of hookRows) {
    const similarity = hookSimilarity(idea.hook, row.hook);
    if (similarity > bestSimilarity) {
      best = row;
      bestSimilarity = similarity;
    }
  }
  if (!best || bestSimilarity < MIN_SIMILARITY) return null;
  if (best.verdict === "kill") return 1;
  const bonus = best.verdict === "keep" || best.verdict === "scale" ? 1 : 0;
  return Math.max(1, Math.min(10, Math.round((best.reach ?? 1) * 5 * bestSimilarity + bonus)));
};

/** Read every `ideas/` record again for the synchronous list readers. */
export const refreshIndex = async () => {
  cache.clear();
  for (const { slug, frontmatter } of await listRecords(IDEAS_DIR, IDEA_TYPE)) cache.set(slug, frontmatter);
};

/** @returns {Idea[]} */
export const listIdeas = () =>
  [...cache.entries()]
    .map(([slug, frontmatter]) => normalizeIdea({ ...frontmatter, slug }))
    .sort((a, b) => ((b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1));

/** @param {string} id @returns {string | null} */
const slugForId = (id) => [...cache.entries()].find(([, record]) => record.id === id)?.[0] ?? null;

/** @param {string} id @returns {Promise<Idea | null>} */
export const getIdea = async (id) => {
  const slug = slugForId(id);
  if (!slug) return null;
  const record = await readRecord(slug);
  return record ? normalizeIdea({ ...record, slug }) : null;
};

/** @param {Partial<Idea>} [init] @returns {Idea} */
export const newIdea = (init = {}) => normalizeIdea({ source: "manual", stage: "captured", ...init, id: newId("idea") });

/** @param {Idea} idea @returns {Promise<Idea>} */
export const saveIdea = async (idea) => {
  if (!idea?.id) throw new Error("Idea id required");
  const now = new Date().toISOString();
  const { slug: givenSlug, ...fields } = normalizeIdea({ ...idea });
  const record = { ...fields, createdAt: fields.createdAt || now, updatedAt: now };
  const existing = givenSlug || slugForId(idea.id);
  if (existing) {
    await history.snapshot([absolute(existing)], `Edit ${record.title}`, () => writeRecord(existing, record));
    cache.set(existing, record);
    return { ...record, slug: existing };
  }
  const slug = await freeSlug(IDEAS_DIR, record.title, idea.id);
  await writeRecord(slug, record);
  cache.set(slug, record);
  return { ...record, slug };
};

/** @param {string} id */
export const deleteIdea = async (id) => {
  const slug = slugForId(id);
  if (!slug) return;
  await history.snapshot([absolute(slug)], "Delete idea", () => removeRecord(slug));
  cache.delete(slug);
};

export { slugify };
