/** @import { Timeline, Layer, StudioProject, TimelineMeta, ProjectTreeNode } from "../types.ts" */
/** @import { StudioFs } from "../types.ts" */
import { FORMAT } from "../format/validate-core.js";
import { normalizeSlotBindings } from "../lib/resolve-media-slot.js";
import { normalizeTransitions } from "../lib/normalize-transitions.js";
import { migrateLayers } from "./migrate.js";
import { MEDIA_ROOT, TEMPLATES_DIR } from "../lib/paths.js";
import { titleReminderLayer, brandingMarkLayer } from "./marks.js";


/** @param {string} slug */
export const projectRoot = (slug) => `${MEDIA_ROOT}${slug}/`;
/** @param {string} slug @param {string} file */
export const projectFile = (slug, file) => `${projectRoot(slug)}${file.replace(/^\/+/, "")}`;
/** @param {string} slug @param {string} [path] */
export const projectUri = (slug, path = "") => `studio://project/${slug}${path ? `/${path}` : ""}`;

/** A project slug: lowercase segments, `/` for a folder nesting. */
export const SLUG_RE = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*$/;

/** @param {string} uri */
export const projectFromUri = (uri) => {
  const m = /^studio:\/\/project\/(.+)$/.exec(uri);
  if (!m) return null;
  return { slug: m[1].replace(/\/+$/, ""), path: "" };
};

/**
 * @template [T=any]
 * @param {{ exists: (uri: string) => Promise<boolean>, readFile: (uri: string) => Promise<string | Blob | null> }} fs
 * @param {string} uri
 * @returns {Promise<T | null>}
 */
const safeReadJson = async (fs, uri) => {
  try {
    if (!(await fs.exists(uri))) return null;
    const text = await fs.readFile(uri);
    if (typeof text !== "string") return null;
    return JSON.parse(text);
  } catch { return null; }
};

const MAX_PROJECT_DEPTH = 6;

/**
 * @param {StudioFs} fs
 * @param {string} folderUri
 * @param {string} slugPrefix
 * @param {number} depth
 * @param {StudioProject[]} out
 */
const walkForProjects = async (fs, folderUri, slugPrefix, depth, out) => {
  if (depth > MAX_PROJECT_DEPTH) return;
  const entries = await fs.list(folderUri).catch(() => []);
  for (const entry of entries) {
    if (entry.type !== "folder") continue;
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    const slug = slugPrefix ? `${slugPrefix}/${entry.name}` : entry.name;
    const project = await safeReadJson(fs, projectFile(slug, "project.json"));
    if (project) {
      const timeline = await safeReadJson(fs, projectFile(slug, "timeline.json"));
      out.push({
        slug,
        name: project.name || entry.name,
        kind: project.kind || "video",
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        width: timeline?.meta?.width,
        height: timeline?.meta?.height,
        durationMs: timeline?.meta?.duration,
        templateId: project.templateId || null,
        experimentId: project.experimentId || null,
        variant: project.variant || null,
      });
      continue;
    }
    await walkForProjects(fs, `${folderUri}${entry.name}/`, slug, depth + 1, out);
  }
};

/**
 * The project folder tree under the media root, keyed by uri, with how many
 * folders carry a project.json. What the sidebar draws; `listProjects` is the
 * flat list everything else reads.
 * @param {{ fs: StudioFs }} args
 * @returns {Promise<{ tree: Record<string, ProjectTreeNode>, projectCount: number }>}
 */
export const projectTree = async ({ fs }) => {
  /** @type {Record<string, ProjectTreeNode>} */
  const tree = {};
  let projectCount = 0;
  /** @param {string} uri @param {number} depth */
  const walk = async (uri, depth) => {
    if (depth > MAX_PROJECT_DEPTH) return;
    const listed = await fs.list(uri).catch(() => []);
    const entries = depth ? listed : listed.filter((e) => e.type !== "folder" || !/^[_.]/.test(e.name));
    const childUri = (/** @type {{ type: string, name: string }} */ e) => (e.type === "folder" ? `${uri}${e.name}/` : `${uri}${e.name}`);
    let project = null;
    for (const e of entries)
      if (e.type === "file" && e.name === "project.json") project = await safeReadJson(fs, childUri(e));
    tree[uri] = { uri, children: entries.map(childUri), project, type: "folder" };
    if (project && uri !== MEDIA_ROOT) projectCount++;
    for (const e of entries)
      if (e.type === "folder") await walk(childUri(e), depth + 1);
      else tree[childUri(e)] = { uri: childUri(e), name: e.name, type: "file" };

  };
  await walk(MEDIA_ROOT, 0);
  return { tree, projectCount };
};

/**
 * Every project under the media root, newest first.
 * `kinds` keeps only projects whose own `project.kind` is one of them; it
 * does not remap an image to a story.
 * @param {{ fs: StudioFs, kinds?: string[] }} args
 * @returns {Promise<StudioProject[]>}
 */
export const listProjects = async ({ fs, kinds }) => {
  const out = /** @type {StudioProject[]} */ ([]);
  await walkForProjects(fs, MEDIA_ROOT, "", 0, out);
  const chosen = Array.isArray(kinds) && kinds.length ? new Set(kinds) : null;
  const filtered = chosen ? out.filter((project) => chosen.has(project.kind || "video")) : out;
  return filtered.sort((a, b) => (a.updatedAt || "") < (b.updatedAt || "") ? 1 : -1);
};

/** @param {unknown} raw */
const normalizeScene = (raw) => normalizeTransitions(normalizeSlotBindings(migrateLayers(raw)));

/**
 * A project as the editor reads it. A template output loads as authored: the
 * load-time normalizers would rewrite markup the fill reads.
 * @param {string} slug
 * @param {{ fs: StudioFs }} args
 */
export const loadProject = async (slug, { fs }) => {
  const normalize = slug.startsWith(`${TEMPLATES_DIR}/`) ? (/** @type {Timeline} */ raw) => raw : normalizeScene;
  const project = await safeReadJson(fs, projectFile(slug, "project.json"));
  const raw = await safeReadJson(fs, projectFile(slug, "timeline.json"));
  const timeline = raw ? normalize(raw) : null;
  let pages = null;
  if (project?.kind === "carousel") {
    const rawPages = await safeReadJson(fs, projectFile(slug, "pages.json"));
    const arr = Array.isArray(rawPages) && rawPages.length ? rawPages : [emptyScene()];
    pages = arr.map((p) => normalize(p));
  }
  return { project, timeline, pages };
};

/**
 * Default empty image scene (one square page).
 * @param {TimelineMeta} [meta]
 * @returns {Timeline}
 */
export const emptyScene = (meta) => ({
  format: FORMAT,
  meta: meta || { width: 1080, height: 1080, fps: 1, duration: 1000, background: "#0a0a0a" },
  layers: [
    { id: "bg", type: "color-bg", start: 0, duration: 1000, color: "#0a0a0a" },
  ],
});

/**
 * `pages.json` as text: the one shaping every carousel writer goes through.
 * @param {Timeline[]} pages
 * @returns {string}
 */
export const serializePages = (pages) => {
  const clean = (pages || []).map((p) => {
    const next = { ...p, format: FORMAT, layers: p.layers || [] };
    delete /** @type {Record<string, unknown>} */ (next).tracks;
    delete /** @type {Record<string, unknown>} */ (next).audio;
    return next;
  });
  return JSON.stringify(clean, null, 2);
};

/** @param {{ slug: string, fs: StudioFs, pages: Timeline[] }} args */
export const writeCarouselPages = async ({ slug, fs, pages }) => {
  await fs.writeFile(projectFile(slug, "pages.json"), serializePages(pages));
};

/**
 * Page-array ops (pure).
 * @param {Timeline[]} pages @param {Timeline} [scene]
 */
export const addPage = (pages, scene) => [...pages, scene || emptyScene(pages[0]?.meta)];
/** @param {Timeline[]} pages @param {number} idx */
export const removePage = (pages, idx) => pages.length <= 1 ? pages : pages.filter((_, i) => i !== idx);
/** @param {Timeline[]} pages @param {number} idx */
export const duplicatePage = (pages, idx) => {
  const copy = JSON.parse(JSON.stringify(pages[idx]));
  return [...pages.slice(0, idx + 1), copy, ...pages.slice(idx + 1)];
};
/** @param {Timeline[]} pages @param {number} from @param {number} to */
export const movePage = (pages, from, to) => {
  if (from === to || from < 0 || to < 0 || from >= pages.length || to >= pages.length) return pages;
  const next = [...pages];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};

/** @param {Timeline} page */
const isContentPage = (page) => {
  const id = page.template?.id || "";
  return !id.startsWith("cover/") && !id.startsWith("cta/");
};

const RECURRING_ROLES = {
  "title-reminder": ({ title = "" } = {}) => titleReminderLayer({ title }),
  "branding": ({ handle = "", accent = "" } = {}) => brandingMarkLayer({ handle, accent }),
};

/**
 * Idempotently add the recurring role-tagged marks (title reminder, branding)
 * to every content page that lacks them. Safe to re-run; backfills existing
 * carousels. Pure: returns a new pages array.
 * @param {Timeline[]} pages
 * @param {{ title?: string, handle?: string, accent?: string }} ctx
 */
export const ensureRecurringMarks = (pages, ctx = {}) =>
  (pages || []).map((page) => {
    if (!isContentPage(page)) return page;
    const layers = [...(page.layers || [])];
    for (const [role, make] of Object.entries(RECURRING_ROLES)) {
      if (layers.some((l) => l.role === role)) continue;
      const layer = /** @type {Layer} */ (make(ctx));
      if (layer) layers.push(layer);
    }
    return { ...page, layers };
  });

/**
 * Drive visibility of role-tagged layers from a toggle map (role -> shown).
 * Sets layer.hidden = !toggles[role]; the renderer already skips hidden layers.
 * Pure: returns a new pages array.
 * @param {Timeline[]} pages
 * @param {Record<string, boolean>} toggles
 */
export const applyElementToggles = (pages, toggles = {}) =>
  (pages || []).map((page) => ({
    ...page,
    layers: (page.layers || []).map((l) =>
      l.role && l.role in toggles ? { ...l, hidden: !toggles[l.role] } : l),
  }));

/** @param {{ slug: string, fs: StudioFs, project: StudioProject }} args */
export const writeProject = async ({ slug, fs, project }) => {
  await fs.writeFile(projectFile(slug, "project.json"), JSON.stringify(project, null, 2));
};

/** @param {{ slug: string, fs: StudioFs, name: string }} args */
export const renameProject = async ({ slug, fs, name }) => {
  const project = await safeReadJson(fs, projectFile(slug, "project.json"));
  if (!project) return null;
  const next = { ...project, name, updatedAt: new Date().toISOString() };
  await writeProject({ slug, fs, project: next });
  return next;
};

/** @param {{ slug: string, fs: StudioFs, objective?: string | null }} args */
export const setProjectObjective = async ({ slug, fs, objective }) => {
  const project = await safeReadJson(fs, projectFile(slug, "project.json"));
  if (!project) return null;
  const next = { ...project, objective: objective || null, updatedAt: new Date().toISOString() };
  await writeProject({ slug, fs, project: next });
  return next;
};

/**
 * @param {StudioFs} fs
 * @param {string} folderUri
 * @returns {Promise<Array<{ name: string, uri: string, type: string }>>}
 */
const walkFolderRecursive = async (fs, folderUri) => {
  const entries = await fs.list(folderUri).catch(() => []);
  const out = /** @type {Array<{ name: string, uri: string, type: string }>} */ ([]);
  for (const e of entries)
    if (e.type === "folder") out.push(...await walkFolderRecursive(fs, e.uri));
    else out.push(e);
  return out;
};

/** @param {{ slug: string, fs: StudioFs }} args */
export const duplicateProject = async ({ slug, fs }) => {
  const project = await safeReadJson(fs, projectFile(slug, "project.json"));
  if (!project) return null;
  let newSlug = `${slug}-copy`;
  let i = 1;
  while (await fs.exists(projectFile(newSlug, "project.json"))) {
    i++;
    newSlug = `${slug}-copy-${i}`;
  }
  const srcRoot = projectRoot(slug);
  const dstRoot = projectRoot(newSlug);
  const files = await walkFolderRecursive(fs, srcRoot);
  for (const f of files) {
    const rel = f.uri.slice(srcRoot.length);
    if (rel.startsWith("renders/")) continue;
    const blob = await fs.readFileAsBlob?.(f.uri);
    if (!blob) continue;
    await fs.writeFile(`${dstRoot}${rel}`, blob);
  }
  const newProject = {
    ...project,
    slug: newSlug,
    name: `${project.name || slug} (copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await writeProject({ slug: newSlug, fs, project: newProject });
  return { slug: newSlug, project: newProject };
};

/**
 * Delete a project folder, then tell the host to close any tab it had open.
 * `closeTabs` is a seam: the controllers phase wires it to the admin.
 * @param {{ slug: string, fs: StudioFs, closeTabs?: (uri: string) => void }} args
 */
export const deleteProject = async ({ slug, fs, closeTabs }) => {
  await fs.deleteFolder(projectRoot(slug));
  closeTabs?.(projectUri(slug));
};

/**
 * `timeline.json` as text: the one shaping every scene writer goes through.
 * @param {Timeline} timeline
 * @returns {string}
 */
export const serializeTimeline = (timeline) => {
  const next = { ...timeline, format: FORMAT, layers: timeline.layers || [] };
  delete /** @type {any} */ (next).tracks;
  delete /** @type {any} */ (next).audio;
  return JSON.stringify(next, null, 2);
};

/** @param {{ slug: string, fs: any, timeline: Timeline }} args */
export const writeTimeline = async ({ slug, fs, timeline }) => {
  await fs.writeFile(projectFile(slug, "timeline.json"), serializeTimeline(timeline));
};

const MEDIA_CLIP_TYPES = new Set(["video", "image", "scene", "audio"]);

/**
 * End (ms) of the last media layer: the natural content length of a timeline.
 * @param {{ layers?: Array<{ type?: string, start?: number, duration?: number, in?: number, out?: number }> } | null | undefined} timeline
 */
export const contentEndMs = (timeline) => {
  let end = 0;
  for (const layer of timeline?.layers || []) {
    if (!MEDIA_CLIP_TYPES.has(layer?.type || "")) continue;
    const span = layer.duration ?? Math.max(0, (layer.out ?? 0) - (layer.in ?? 0));
    end = Math.max(end, (layer.start || 0) + span);
  }
  return end;
};

/**
 * Patch that tightens the project to its media content: duration = last media
 * end, and any layer overhanging the new end is clamped to it. Layers fully
 * beyond the end are left untouched (visible in the panel, never rendered).
 * @param {{ layers?: Array<{ type?: string, start?: number, duration?: number, in?: number, out?: number }>, meta?: Partial<TimelineMeta> } | null | undefined} timeline
 */
export const fitTimelineToContent = (timeline) => {
  if (!timeline) return null;
  const total = contentEndMs(timeline) || timeline?.meta?.duration || 0;
  if (!total) return null;
  const layers = (timeline.layers || []).map((layer) => {
    const start = layer.start || 0;
    if (layer.type === "audio") {
      const span = Math.max(0, (layer.out ?? 0) - (layer.in ?? 0));
      if (span && start < total && start + span > total)
        return { ...layer, out: (layer.in ?? 0) + Math.max(100, total - start) };
      return layer;
    }
    if (layer.type === "group" || layer.duration == null) return layer;
    if (start < total && start + layer.duration > total)
      return { ...layer, duration: Math.max(100, total - start) };
    return layer;
  });
  return { meta: { ...timeline.meta, duration: total }, layers };
};

/** @param {string} slug @param {string} relPath */
export const projectAssetUri = (slug, relPath) => projectFile(slug, `assets/${relPath.replace(/^\/+/, "")}`);
/** A clip's asset reference as a workspace URI: already one, or `assets/<file>` under the project. @param {string} slug @param {string} value */
export const resolveProjectAssetUri = (slug, value) =>
  value.startsWith("file:///") ? value : projectAssetUri(slug, value.replace(/^assets\//, ""));
/** @param {string} slug @param {string} id @param {string} file */
export const projectRenderUri = (slug, id, file) => projectFile(slug, `renders/${id}/${file.replace(/^\/+/, "")}`);
/** @param {string} slug */
export const projectRendersRoot = (slug) => projectFile(slug, "renders/");

/** @param {{ slug: string, fs: StudioFs }} args */
export const listRenders = async ({ slug, fs }) => {
  const entries = await fs.list(projectRendersRoot(slug)).catch(() => []);
  const renders = [];
  for (const entry of entries) {
    if (entry.type !== "folder") continue;
    const meta = await safeReadJson(fs, projectRenderUri(slug, entry.name, "meta.json"));
    if (!meta) continue;
    const hasMp4 = await fs.exists(projectRenderUri(slug, entry.name, "output.mp4")).catch(() => false);
    const hasPng = await fs.exists(projectRenderUri(slug, entry.name, "poster.png")).catch(() => false);
    const hasOutputPng = await fs.exists(projectRenderUri(slug, entry.name, "output.png")).catch(() => false);
    const hasOutputJpg = await fs.exists(projectRenderUri(slug, entry.name, "output.jpg")).catch(() => false);
    const hasOutputWebp = await fs.exists(projectRenderUri(slug, entry.name, "output.webp")).catch(() => false);
    const hasCover = await fs.exists(projectRenderUri(slug, entry.name, "cover.jpg")).catch(() => false);
    renders.push({ id: entry.name, ...meta, hasMp4, hasPng, hasOutputPng, hasOutputJpg, hasOutputWebp, hasCover });
  }
  return renders.sort((a, b) => a.id < b.id ? 1 : -1);
};

/** @param {{ slug: string, id: string, fs: StudioFs }} args */
export const deleteRender = async ({ slug, id, fs }) => {
  await fs.deleteFolder(projectFile(slug, `renders/${id}/`));
};

export const timestampId = (date = new Date()) => {
  /** @param {number} n @param {number} [w] */
  const pad = (n, w = 2) => String(n).padStart(w, "0");
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}-${pad(date.getUTCMinutes())}-${pad(date.getUTCSeconds())}`;
};

const newLayerId = () => `l-${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;

/** @param {Timeline} timeline @param {string} id */
const layerIndex = (timeline, id) => (timeline.layers || []).findIndex((l) => l.id === id);

/** @param {Timeline} timeline @param {string} id */
export const findClip = (timeline, id) => {
  const idx = layerIndex(timeline, id);
  return idx >= 0 ? timeline.layers[idx] : null;
};

/** @param {Timeline} timeline @param {string} id @param {object} patch */
export const patchClip = (timeline, id, patch) => {
  const idx = layerIndex(timeline, id);
  if (idx < 0) return timeline;
  const layers = timeline.layers.map((l, i) => i === idx ? { ...l, ...patch } : l);
  return { ...timeline, layers };
};

/** @param {Timeline} timeline @param {string} id */
export const removeClip = (timeline, id) => {
  const layers = (timeline.layers || []).filter((l) => l.id !== id);
  return { ...timeline, layers };
};

/**
 * @param {Timeline} timeline @param {string[]} ids @param {object} patch
 */
export const patchClips = (timeline, ids, patch) => {
  if (!ids?.length) return timeline;
  const set = new Set(ids);
  const layers = timeline.layers.map((l) => set.has(l.id) ? { ...l, ...patch } : l);
  return { ...timeline, layers };
};

/**
 * Append a new layer at the end (top of z-order).
 * @param {Timeline} timeline @param {Partial<Layer>} clipPartial
 * @returns {{ timeline: Timeline, clipId: string }}
 */
export const addClip = (timeline, clipPartial) => {
  const id = clipPartial.id || newLayerId();
  const layer = /** @type {Layer} */ ({ id, ...clipPartial });
  return { timeline: { ...timeline, layers: [...(timeline.layers || []), layer] }, clipId: id };
};

/**
 * Append many clips. Stripped of any legacy `track:` hint.
 * @param {Timeline} timeline @param {Array<Partial<Layer> & { track?: unknown }>} clipPartials
 * @returns {{ timeline: Timeline, clipIds: string[] }}
 */
export const addClips = (timeline, clipPartials) => {
  let next = timeline;
  const clipIds = [];
  for (const partial of clipPartials) {
    const { track: _ignored, ...rest } = partial;
    const r = addClip(next, rest);
    next = r.timeline;
    clipIds.push(r.clipId);
  }
  return { timeline: next, clipIds };
};

/**
 * Move a layer to a specific index in the layers array.
 * @param {Timeline} timeline @param {string} id @param {number} newIndex
 */
export const moveLayerTo = (timeline, id, newIndex) => {
  const layers = (timeline.layers || []).slice();
  const idx = layers.findIndex((l) => l.id === id);
  if (idx < 0) return timeline;
  const clamped = Math.max(0, Math.min(layers.length - 1, newIndex));
  if (clamped === idx) return timeline;
  const [item] = layers.splice(idx, 1);
  layers.splice(clamped, 0, item);
  return { ...timeline, layers };
};

/** @param {Timeline} timeline @param {string} id */
export const moveLayerUp = (timeline, id) => {
  const idx = layerIndex(timeline, id);
  if (idx < 0 || idx >= timeline.layers.length - 1) return timeline;
  return moveLayerTo(timeline, id, idx + 1);
};

/** @param {Timeline} timeline @param {string} id */
export const moveLayerDown = (timeline, id) => {
  const idx = layerIndex(timeline, id);
  if (idx <= 0) return timeline;
  return moveLayerTo(timeline, id, idx - 1);
};

/** @param {Timeline} timeline @param {string} id */
export const moveLayerToFront = (timeline, id) =>
  moveLayerTo(timeline, id, (timeline.layers?.length || 1) - 1);

/** @param {Timeline} timeline @param {string} id */
export const moveLayerToBack = (timeline, id) => moveLayerTo(timeline, id, 0);

/**
 * Move multiple layers as a contiguous block. Source layers are removed in
 * their existing data order, then re-inserted as a block at `targetDataIdx`
 * (a position in the REMAINING array after sources are removed).
 *
 * @param {Timeline} timeline
 * @param {string[]} ids
 * @param {number} targetDataIdx: index in the remaining array (after removal)
 */
export const moveLayersTo = (timeline, ids, targetDataIdx) => {
  if (!ids?.length) return timeline;
  const layers = timeline.layers || [];
  const idSet = new Set(ids);
  const sources = layers.filter((l) => idSet.has(l.id));
  if (!sources.length) return timeline;
  const remaining = layers.filter((l) => !idSet.has(l.id));
  const target = Math.max(0, Math.min(remaining.length, targetDataIdx));
  remaining.splice(target, 0, ...sources);
  return { ...timeline, layers: remaining };
};

const newGroupId = () => `grp-${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;

/**
 * Copy a layer right after itself. A group is copied with its children: the
 * copies get fresh ids, point at the new group, keep a mask on a copied
 * sibling, and sit after the whole original group.
 * @param {Timeline} timeline @param {string} id
 */
export const duplicateLayer = (timeline, id) => {
  const idx = layerIndex(timeline, id);
  if (idx < 0) return { timeline, newId: null };
  const original = timeline.layers[idx];
  const newId = original.type === "group" ? newGroupId() : newLayerId();
  const copy = { ...original, id: newId, name: original.name ? `${original.name} copy` : undefined };
  const layers = timeline.layers.slice();
  if (original.type !== "group") {
    layers.splice(idx + 1, 0, copy);
    return { timeline: { ...timeline, layers }, newId };
  }
  const children = layers.filter((l) => l.parentId === id);
  /** @type {Map<string, string>} */
  const ids = new Map(children.map((c) => [c.id, newLayerId()]));
  const copies = children.map((c) => {
    const next = { ...c, id: /** @type {string} */ (ids.get(c.id)), parentId: newId };
    const source = /** @type {{ mask?: { source?: string } }} */ (c).mask?.source;
    if (source && ids.has(source)) /** @type {{ mask?: Record<string, unknown> }} */ (next).mask = { .../** @type {{ mask: Record<string, unknown> }} */ (c).mask, source: ids.get(source) };
    return next;
  });
  const last = Math.max(idx, ...children.map((c) => layers.indexOf(c)));
  layers.splice(last + 1, 0, copy, ...copies);
  return { timeline: { ...timeline, layers }, newId };
};

/** Default human-readable label for a layer, derived from its type/content. @param {Layer} layer */
export const layerDisplayName = (layer) => {
  if (layer.name) return layer.name;
  switch (layer.type) {
    case "text": return layer.text ? `"${String(layer.text).split("\n")[0].slice(0, 28)}"` : "Text";
    case "image":    return layer.src?.split("/").pop() || "Image";
    case "video":   return layer.src?.split("/").pop() || "Video";
    case "audio":  return layer.src?.split("/").pop() || "Audio";
    case "color-bg":     return "Background";
    case "shape":        return layer.shape ? `Shape (${layer.shape})` : "Shape";
    case "group":        return layer.name || "Group";
    default:             return layer.type;
  }
};

/**
 * Create a group containing the given layer ids. Filters out ids that are
 * already in a group (parentId set) or that point to group layers.
 *
 * @param {Timeline} timeline @param {string[]} layerIds @param {string} [name]
 * @returns {{ timeline: Timeline, groupId: string | null }}
 */
export const groupLayers = (timeline, layerIds, name) => {
  const layers = timeline.layers || [];
  const wantSet = new Set(layerIds || []);
  const eligibleIds = layers
    .filter((l) => wantSet.has(l.id) && l.type !== "group" && !l.parentId)
    .map((l) => l.id);
  if (eligibleIds.length < 1) return { timeline, groupId: null };

  const groupId = newGroupId();
  /** @type {import("../types.ts").GroupClip} */
  const groupLayer = { id: groupId, type: "group", name: name || "Group", collapsed: false, start: 0, duration: 0 };

  let firstIdx = -1;
  for (let i = 0; i < layers.length; i++)
    if (wantSet.has(layers[i].id)) { firstIdx = i; break; }
  if (firstIdx < 0) firstIdx = layers.length;

  const eligibleSet = new Set(eligibleIds);
  const nextLayers = layers.map((l) => eligibleSet.has(l.id) ? { ...l, parentId: groupId } : l);
  nextLayers.splice(firstIdx, 0, groupLayer);

  return { timeline: { ...timeline, layers: nextLayers }, groupId };
};

/**
 * Dissolve a group: clear parentId on all members + remove the group layer.
 * Children retain their array positions (and thus their z-order).
 *
 * @param {Timeline} timeline @param {string} groupId
 */
export const ungroupLayers = (timeline, groupId) => {
  const layers = (timeline.layers || [])
    .filter((l) => !(l.type === "group" && l.id === groupId))
    .map((l) => l.parentId === groupId ? { ...l, parentId: undefined } : l);
  return { ...timeline, layers };
};

/** @param {Timeline} timeline @param {string[]} layerIds */
export const removeFromGroup = (timeline, layerIds) => {
  if (!layerIds?.length) return timeline;
  const set = new Set(layerIds);
  const layers = (timeline.layers || []).map((l) =>
    set.has(l.id) ? { ...l, parentId: undefined } : l);
  return { ...timeline, layers };
};

/** @param {Timeline} timeline @param {string} groupId */
export const childrenOfGroup = (timeline, groupId) =>
  (timeline.layers || []).filter((l) => l.parentId === groupId);

/** Compute time span of a group from its children. Empty → {start:0,end:0}. @param {Timeline} timeline @param {string} groupId */
export const groupSpan = (timeline, groupId) => {
  const children = childrenOfGroup(timeline, groupId);
  if (!children.length) return { start: 0, end: 0 };
  let start = Infinity, end = 0;
  for (const c of children) {
    const cStart = Number(c.start) || 0;
    const cEnd = c.type === "audio"
      ? cStart + ((c.out ?? 0) - (c.in ?? 0))
      : cStart + (Number(c.duration) || 0);
    if (cStart < start) start = cStart;
    if (cEnd > end) end = cEnd;
  }
  return { start: start === Infinity ? 0 : start, end };
};

/** Delete a group AND all of its children in one go. @param {Timeline} timeline @param {string} groupId */
export const deleteGroupCascade = (timeline, groupId) => {
  const childIds = childrenOfGroup(timeline, groupId).map((c) => c.id);
  const removeSet = new Set([groupId, ...childIds]);
  const layers = (timeline.layers || []).filter((l) => !removeSet.has(l.id));
  return { ...timeline, layers };
};

/** Cascading delete that also walks groups whose ids are passed. @param {Timeline} timeline @param {string[]} ids */
export const removeClipsCascade = (timeline, ids) => {
  if (!ids?.length) return timeline;
  const layers = timeline.layers || [];
  const removeSet = new Set(ids);
  for (const id of ids) {
    const layer = layers.find((l) => l.id === id);
    if (layer?.type === "group")
      for (const c of childrenOfGroup(timeline, id)) removeSet.add(c.id);
  }
  const next = layers.filter((l) => !removeSet.has(l.id));
  return { ...timeline, layers: next };
};

/**
 * Cut a layer in two at `atMs`. The original keeps the left part and a new
 * layer directly above it takes the right; a media layer's `in` advances so
 * both halves keep playing the same source frames. Intro animations stay on
 * the left half, outros move to the right. A group, or a cut outside the
 * layer, changes nothing.
 * @param {Timeline} timeline @param {string} id @param {number} atMs
 * @returns {{ timeline: Timeline, newId: string | null }}
 */
export const splitLayer = (timeline, id, atMs) => {
  const idx = layerIndex(timeline, id);
  if (idx < 0) return { timeline, newId: null };
  const layer = /** @type {any} */ (timeline.layers[idx]);
  if (layer.type === "group") return { timeline, newId: null };
  const start = Number(layer.start) || 0;
  const isAudio = layer.type === "audio";
  const span = isAudio ? Math.max(0, (Number(layer.out) || 0) - (Number(layer.in) || 0)) : (Number(layer.duration) || 0);
  const at = Math.round(Number(atMs));
  if (!Number.isFinite(at) || at <= start || at >= start + span) return { timeline, newId: null };
  const offset = at - start;
  const anims = Array.isArray(layer.animations) ? layer.animations : [];
  const sourceIn = Number(layer.in) || 0;
  const left = /** @type {any} */ ({ ...layer, duration: offset });
  const right = /** @type {any} */ ({ ...layer, id: newLayerId(), start: at, duration: span - offset });
  if (isAudio || layer.in != null || layer.out != null) {
    right.in = sourceIn + offset;
    if (isAudio || layer.out != null) left.out = sourceIn + offset;
  }
  if (anims.length) {
    left.animations = anims.filter((/** @type {{ range?: string }} */ a) => a.range !== "out");
    right.animations = anims.filter((/** @type {{ range?: string }} */ a) => a.range !== "in");
  }
  const layers = timeline.layers.slice();
  layers.splice(idx, 1, left, right);
  return { timeline: { ...timeline, layers }, newId: right.id };
};

const newMarkerId = () => `m-${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;

/**
 * Add a ruler marker, keeping the list in time order.
 * @param {Timeline} timeline @param {{ ms: number, label?: string }} marker
 * @returns {{ timeline: Timeline, newId: string }}
 */
export const addMarker = (timeline, { ms, label }) => {
  const id = newMarkerId();
  /** @type {import("../types.ts").TimelineMarker} */
  const entry = { id, ms: Math.max(0, Math.round(Number(ms) || 0)) };
  if (label) entry.label = String(label);
  const markers = [...(timeline.markers || []), entry].sort((a, b) => a.ms - b.ms);
  return { timeline: { ...timeline, markers }, newId: id };
};

/** @param {Timeline} timeline @param {string} id */
export const removeMarker = (timeline, id) => {
  const markers = (timeline.markers || []).filter((m) => m.id !== id);
  const { markers: _dropped, ...rest } = timeline;
  return markers.length ? { ...rest, markers } : rest;
};
