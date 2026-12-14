/**
 * User-defined snippets: persisted as YAML-frontmatter markdown files at
 * `media/_snippets/<id>.md` through a content store the caller supplies.
 * Mirrors the library / social-post storage pattern.
 *
 * A user snippet is created by selecting a group in the timeline and
 * choosing "Save as snippet…": the group's children are serialized as
 * `partials` with `start` times relative to the group's earliest start.
 * At insert time, the snippet's `build({ playheadMs })` re-offsets each
 * partial by `playheadMs` so the group lands at the new playhead.
 */
import { SNIPPETS_ROOT_NAME, isSnippetUri } from "../lib/paths.js";

/** @import { Layer, UserSnippetRecord } from "../types.ts" */
/** @import { ContentRecord } from "../lib/types.js" */

const USER_SNIPPETS_DIR = SNIPPETS_ROOT_NAME;

/**
 * The content store these snippets live in: what the admin's files/history
 * wires. Empty until a caller configures one, so the registry's built-ins
 * still list without it.
 * @typedef {{
 *   readContent: (slug: string) => unknown,
 *   writeContent: (slug: string, record: ContentRecord) => Promise<unknown>,
 *   deleteContent: (slug: string) => Promise<unknown>,
 *   contentEntries: (query: { type: string }) => Array<{ path: string, frontmatter: Record<string, unknown> }>,
 * }} UserSnippetStore
 */
/** @type {UserSnippetStore} */
let store = {
  readContent: () => null,
  writeContent: async () => {},
  deleteContent: async () => {},
  contentEntries: () => [],
};

/**
 * Point user snippets at a content store.
 * @param {Partial<UserSnippetStore>} next
 */
export const configureUserSnippets = (next) => { store = { ...store, ...next }; };

/**
 * @param {string} slug
 * @param {UserSnippetRecord} record
 */
const writeContent = (slug, record) => store.writeContent(slug, /** @type {ContentRecord} */ (/** @type {unknown} */ (record)));
/** @param {string} slug */
const deleteContent = (slug) => store.deleteContent(slug);

const newId = () => `usnip_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** @param {string} id */
const snippetSlug = (id) => `${USER_SNIPPETS_DIR}/${id}`;

/**
 * @param {Record<string, unknown>} fm
 * @returns {UserSnippetRecord}
 */
const fmToRecord = (fm) => ({
  type: /** @type {string | undefined} */ (fm.type),
  id: /** @type {string} */ (fm.id),
  name: /** @type {string | undefined} */ (fm.name) || "Untitled snippet",
  category: /** @type {string | undefined} */ (fm.category) || "user",
  icon: /** @type {string | undefined} */ (fm.icon) || "bookmark",
  description: /** @type {string | undefined} */ (fm.description) || "",
  source: /** @type {UserSnippetRecord["source"]} */ (fm.source) || null,
  partials: Array.isArray(fm.partials) ? /** @type {UserSnippetRecord["partials"]} */ (fm.partials) : [],
  createdAt: /** @type {string | undefined} */ (fm.createdAt) || null,
  updatedAt: /** @type {string | undefined} */ (fm.updatedAt) || null,
});

/** Synchronous list from the content index (used by the snippets registry). */
export const listUserSnippets = () => {
  const out = store.contentEntries({ type: "user-snippet" }).filter(({ path }) => isSnippetUri(path)).map(({ frontmatter }) => fmToRecord(frontmatter));
  out.sort((a, b) => (b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1);
  return out;
};

/**
 * Capture a group + its children as a new user-defined snippet.
 * Children's `start` times become relative to the earliest start so insertion
 * can re-offset by playheadMs.
 *
 * @param {{ timeline: any, groupId: string, name: string, category?: string,
 *           icon?: string, description?: string, slug?: string }} args
 * @returns {Promise<{ id: string, record: object } | null>}
 */
export const saveGroupAsSnippet = async ({
  timeline, groupId, name, category = "user", icon = "bookmark", description = "", slug,
}) => {
  const layers = /** @type {Layer[]} */ (timeline?.layers || []);
  const group = layers.find((l) => l.id === groupId && l.type === "group");
  if (!group) return null;
  const children = layers.filter((l) => l.parentId === groupId);
  if (!children.length) return null;
  const originStart = children.reduce(
    (m, c) => Math.min(m, Number(c.start) || 0),
    Infinity,
  );
  const partials = children.map((c) => {
    const copy = /** @type {Partial<Layer> & Record<string, unknown>} */ ({ ...c });
    delete copy.id;
    delete copy.parentId;
    copy.start = (Number(c.start) || 0) - originStart;
    return copy;
  });
  const id = newId();
  const now = new Date().toISOString();
  const record = {
    type: "user-snippet",
    id,
    name: (name || group.name || "Untitled snippet").trim(),
    category,
    icon,
    description,
    source: { projectSlug: slug || null, groupId, capturedAt: now },
    partials,
    createdAt: now,
    updatedAt: now,
    body: "",
  };
  await writeContent(snippetSlug(id), record);
  return { id, record };
};

/** @param {string} id */
export const deleteUserSnippet = async (id) => {
  if (!id) return;
  await deleteContent(snippetSlug(id));
};

/**
 * Synthesize a runtime snippet definition from a stored user-snippet record.
 * Used by `snippets/registry.js` to merge user snippets into the global list.
 */
export const userSnippetDef = (/** @type {UserSnippetRecord} */ record) => ({
  id: record.id,
  name: record.name,
  category: record.category || "user",
  icon: record.icon || "bookmark",
  description: record.description || "",
  isUserDefined: true,
  wrapInGroup: true,
  groupName: () => record.name,
  /** @param {{ playheadMs: number }} args */
  build({ playheadMs }) {
    const offset = Number.isFinite(playheadMs) ? playheadMs : 0;
    return (record.partials || []).map((p) => ({
      ...p,
      start: (Number(p.start) || 0) + offset,
    }));
  },
});
