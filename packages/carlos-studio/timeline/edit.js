/**
 * Every edit a studio document can take, as one pure function over a plain
 * state object. The doc controller, the MCP tools and the tests all drive the
 * same list: `applyOps` is the only implementation, `OP_SPECS` is the list an
 * agent reads to know what it may ask for.
 *
 * Pure and node-safe: no host, no filesystem, no DOM. The snippet registry
 * arrives through `EditCtx` because it reads the workspace's saved snippets;
 * everything else (clip types, slide designs, grouping) is imported, with the
 * per-function option left open so a test can hand in its own.
 */

/** @import { BuildSnippet, Timeline, Layer, EditState, EditCtx, EditOp, EditTouched, CarouselState } from "../types.ts" */

import { FORMAT } from "../format/validate-core.js";
import {
  addClip,
  addClips,
  childrenOfGroup,
  duplicateLayer,
  duplicatePage,
  emptyScene,
  findClip,
  fitTimelineToContent,
  groupLayers,
  moveLayerDown,
  moveLayersTo,
  moveLayerTo,
  moveLayerToBack,
  moveLayerToFront,
  moveLayerUp,
  movePage,
  patchClip,
  patchClips,
  removeClipsCascade,
  removeFromGroup,
  removePage,
  serializePages,
  serializeTimeline,
  ungroupLayers,
  splitLayer,
  addMarker,
  removeMarker,
} from "./ops.js";
import { groupedClips as defaultGroupedClips } from "./groups.js";
import { CLIP_TYPES } from "../clips/index.js";
import { fillTemplate } from "../templates/doc/fill.js";
import { validateScene, validateProject, makeResult } from "../format/validate.js";

/** The document ops, as an agent reads them. Times are ms; z-order is the array index, 0 = back. */
export const OP_SPECS = [
  { op: "add_layer", scope: "scene", args: "{ layer: { type, ...fields }, index? }",
    note: "New layer of `type` on top, over that type's defaults; any other field on `layer` lands on it. `index` places it in z-order (0 = back). start/duration/in/out are ms." },
  { op: "patch_layer", scope: "scene", args: "{ id, patch }",
    note: "Merges `patch` into that one layer." },
  { op: "patch_layers", scope: "scene", args: "{ ids, patch }",
    note: "Merges the same `patch` into every listed layer." },
  { op: "remove_layer", scope: "scene", args: "{ id }",
    note: "Deletes the layer; a group takes its children with it." },
  { op: "remove_layers", scope: "scene", args: "{ ids }",
    note: "Deletes every listed layer in one step; groups take their children with them." },
  { op: "move_layer", scope: "scene", args: "{ id, to: number | \"front\" | \"back\" | \"up\" | \"down\" }",
    note: "Z-order is the array index, 0 = back. A group moves with its children." },
  { op: "move_layers", scope: "scene", args: "{ ids, to: number }",
    note: "Moves the listed layers as one block so the first lands at index `to`." },
  { op: "duplicate_layer", scope: "scene", args: "{ id }",
    note: "Copies the layer directly above the original." },
  { op: "split_layer", scope: "scene", args: "{ id, at? }",
    note: "Cuts the layer in two at `at` (ms, default the playhead); the right half is a new layer directly above the left. A group cannot be split." },
  { op: "add_marker", scope: "scene", args: "{ ms?, label? }",
    note: "A flag on the ruler at `ms` (default the playhead)." },
  { op: "remove_marker", scope: "scene", args: "{ id }",
    note: "Drops that marker." },
  { op: "group_layers", scope: "scene", args: "{ ids, name? }",
    note: "Wraps loose layers in one group. Ids already in a group, or groups themselves, are skipped." },
  { op: "ungroup", scope: "scene", args: "{ id }",
    note: "Dissolves the group; its children keep their z-order." },
  { op: "remove_from_group", scope: "scene", args: "{ id }",
    note: "Takes one layer out of the group it sits in." },
  { op: "apply_snippet", scope: "scene", args: "{ snippetId, atMs?, inputs? }",
    note: "Places a snippet's layers at `atMs` (ms, default the playhead), grouped when it builds more than one. A snippet that starts an interactive flow is rejected." },
  { op: "patch_meta", scope: "scene", args: "{ patch }",
    note: "Merges into scene.meta: width, height, fps, duration (ms), background." },
  { op: "fit_duration", scope: "scene", args: "{}",
    note: "Trims meta.duration to the end of the last media layer and clamps whatever overhangs it." },
  { op: "replace_scene", scope: "scene", args: "{ timeline }",
    note: "Swaps the whole scene for the one given." },
  { op: "replace_pages", scope: "pages", args: "{ pages }",
    note: "Carousel only: swaps the whole page list." },
  { op: "add_page", scope: "pages", args: "{ templateId?, inputs?, at? }",
    note: "Carousel only: a page from a slide design (a template of a slide kind, studio_describe designs) filled from `inputs`, or blank. `at` is the insert index (default last); the new page becomes active." },
  { op: "duplicate_page", scope: "pages", args: "{ idx }",
    note: "Carousel only: copies page `idx` right after it." },
  { op: "remove_page", scope: "pages", args: "{ idx }",
    note: "Carousel only: drops page `idx`. A one-page carousel keeps its page." },
  { op: "move_page", scope: "pages", args: "{ from, to }",
    note: "Carousel only: reorders the pages." },
  { op: "apply_design", scope: "pages", args: "{ idx, templateId, inputs? }",
    note: "Carousel only: re-skins page `idx` with a slide design filled from `inputs`, keeping the page's size and template markup; a design that animates makes the page a clip." },
  { op: "patch_page", scope: "pages", args: "{ idx?, patch: { repeat?, showIf? } }",
    note: "Carousel only: sets a template page's markup (format SPEC §12) on page `idx`, default the active page: repeat { over, per, balance } and showIf. null removes a key." },
  { op: "patch_project", scope: "project", args: "{ patch }",
    note: "Merges into project.json. Allowed keys: name, caption, objective, coverMs, perSlideCaptions, slideCaptions, activePage, elementToggles, experimentId, variant." },
];

const SPEC_BY_OP = new Map(OP_SPECS.map((s) => [s.op, s]));
const OP_NAMES = OP_SPECS.map((s) => s.op).join(", ");

/** The project.json keys an edit may write. */
/** The page keys `patch_page` may set: template markup. */
export const PAGE_PATCH_KEYS = ["repeat", "showIf"];

/** @param {Timeline} page */
const pageMarkup = (page) => {
  const source = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (page));
  return Object.fromEntries(PAGE_PATCH_KEYS.filter((key) => source[key] !== undefined).map((key) => [key, source[key]]));
};

export const PROJECT_PATCH_KEYS = [
  "name", "caption", "objective", "coverMs", "perSlideCaptions", "slideCaptions",
  "activePage", "elementToggles", "experimentId", "variant",
];

const CLIP_PAYLOAD_KEYS = new Set(["type", "shape", "src", "duration", "in", "out", "clip"]);

/** @param {EditState} state */
const isCarousel = (state) => state.project?.kind === "carousel";

/** The scene an edit lands on: the active page of a carousel, the timeline otherwise. @param {EditState} state @returns {Timeline | null} */
export const sceneOf = (state) =>
  isCarousel(state) ? (state.pages || [])[state.page] || null : state.timeline || null;

/** @param {EditState} state @param {Timeline} scene */
const setScene = (state, scene) => {
  if (isCarousel(state)) /** @type {Timeline[]} */ (state.pages)[state.page] = scene;
  else state.timeline = scene;
};

/** Clamp the active page and mirror it into the project. @param {EditState} state @returns {boolean} whether the project changed */
const syncPage = (state) => {
  const last = Math.max(0, (state.pages || []).length - 1);
  state.page = Math.max(0, Math.min(last, state.page || 0));
  if (state.project.activePage === state.page) return false;
  state.project.activePage = state.page;
  return true;
};

/**
 * The layer a new clip starts from: the type's defaults, the playhead (or 0 on
 * a still), a placeholder label for empty media, then the payload's own fields.
 *
 * @param {string} type
 * @param {Record<string, unknown>} [payload]
 * @param {{ kind?: string, playheadMs?: number, timeline?: Timeline | null, clipTypes?: Record<string, { defaults: () => object, label?: string }> }} [opts]
 * @returns {Partial<Layer> | null} null when `type` is not a clip type
 */
export const buildClipDefaults = (type, payload = {}, { kind, playheadMs = 0, timeline, clipTypes = CLIP_TYPES } = {}) => {
  const def = clipTypes[type];
  if (!def) return null;
  const defaults = /** @type {Record<string, unknown>} */ (def.defaults());
  defaults.start = playheadMs;
  if (kind === "image" || kind === "carousel") {
    defaults.start = 0;
    defaults.fadeIn = 0;
    defaults.fadeOut = 0;
  }
  if (type === "shape" && payload.shape) defaults.shape = payload.shape;
  if ((type === "video" || type === "image") && !payload.src) {
    const n = (timeline?.layers || []).filter((l) => l.type === "video" || l.type === "image").length + 1;
    defaults.placeholder = { label: `Clip ${n}` };
  }
  if (payload.src) defaults.src = payload.src;
  if (payload.duration != null) defaults.duration = payload.duration;
  if (payload.in != null) defaults.in = payload.in;
  if (payload.out != null) defaults.out = payload.out;
  if (payload.clip && typeof payload.clip === "object") Object.assign(defaults, payload.clip);
  for (const [k, v] of Object.entries(payload))
    if (!CLIP_PAYLOAD_KEYS.has(k)) defaults[k] = v;
  return /** @type {Partial<Layer>} */ (defaults);
};

/**
 * Run a snippet's build and place what it returns, wrapped in a group when it
 * makes more than one layer (or when the snippet asks for one).
 *
 * @param {Timeline} timeline
 * @param {BuildSnippet} snip
 * @param {{ inputs?: Record<string, unknown>, playheadMs?: number, slug?: string, groupedClips?: typeof defaultGroupedClips }} [opts]
 * @returns {{ timeline: Timeline, clipIds: string[], audio: boolean }}
 */
export const applySnippetLayers = (timeline, snip, { inputs, playheadMs = 0, slug, groupedClips = defaultGroupedClips } = {}) => {
  const partials = snip.build({ inputs, playheadMs, projectMeta: timeline.meta, slug });
  if (!partials?.length) return { timeline, clipIds: [], audio: false };
  const shouldWrap = snip.wrapInGroup === true || (snip.wrapInGroup !== false && partials.length > 1);
  const groupName = shouldWrap
    ? (typeof snip.groupName === "function" ? snip.groupName(inputs) || snip.name : snip.name)
    : null;
  const finalPartials = shouldWrap ? groupedClips(groupName, partials, { collapsed: true }) : partials;
  const { timeline: next, clipIds } = addClips(timeline, finalPartials);
  return { timeline: next, clipIds, audio: partials.some((p) => p.type === "audio") };
};

const MOVE_FNS = { front: moveLayerToFront, back: moveLayerToBack, up: moveLayerUp, down: moveLayerDown };
const MOVE_LABELS = { front: "Bring to front", back: "Send to back", up: "Bring forward", down: "Send backward" };

/** @param {unknown[]} ids */
const quoted = (ids) => ids.map((id) => `"${id}"`).join(", ");

/** @param {unknown} v */
const isPatch = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * @type {Record<string, (scene: Timeline, op: any, ctx: EditCtx & { kind?: string }, out: { newIds: string[] }) =>
 *   { scene: Timeline, label: string } | { error: string }>}
 */
const SCENE_HANDLERS = {
  add_layer: (scene, op, ctx, out) => {
    if (!isPatch(op.layer)) return { error: "layer must be an object" };
    const type = String(op.layer.type || "");
    const partial = buildClipDefaults(type, op.layer, { kind: ctx.kind, playheadMs: ctx.playheadMs, timeline: scene });
    if (!partial) return { error: `unknown layer type "${type}"; try ${Object.keys(CLIP_TYPES).join(", ")}` };
    const { timeline, clipId } = addClip(scene, partial);
    out.newIds.push(clipId);
    const placed = Number.isFinite(op.index) ? moveLayerTo(timeline, clipId, Number(op.index)) : timeline;
    return { scene: placed, label: `Add ${CLIP_TYPES[type].label || type}` };
  },

  patch_layer: (scene, op) => {
    if (!findClip(scene, String(op.id))) return { error: `no layer "${op.id}"` };
    if (!isPatch(op.patch)) return { error: "patch must be an object" };
    return { scene: patchClip(scene, String(op.id), op.patch), label: "Edit clip" };
  },

  patch_layers: (scene, op) => {
    const ids = /** @type {string[]} */ (Array.isArray(op.ids) ? op.ids.map(String) : []);
    if (!ids.length) return { error: "ids must be a non-empty array" };
    const missing = ids.filter((id) => !findClip(scene, id));
    if (missing.length) return { error: `no layer ${quoted(missing)}` };
    if (!isPatch(op.patch)) return { error: "patch must be an object" };
    return { scene: patchClips(scene, ids, op.patch), label: "Edit clips" };
  },

  remove_layer: (scene, op) => {
    if (!findClip(scene, String(op.id))) return { error: `no layer "${op.id}"` };
    return { scene: removeClipsCascade(scene, [String(op.id)]), label: "Delete layer" };
  },

  remove_layers: (scene, op) => {
    const ids = /** @type {string[]} */ (Array.isArray(op.ids) ? op.ids.map(String) : []);
    if (!ids.length) return { error: "ids must be a non-empty array" };
    const missing = ids.filter((id) => !findClip(scene, id));
    if (missing.length) return { error: `no layer ${quoted(missing)}` };
    return { scene: removeClipsCascade(scene, ids), label: `Delete ${ids.length} layers` };
  },

  move_layers: (scene, op) => {
    const ids = /** @type {string[]} */ (Array.isArray(op.ids) ? op.ids.map(String) : []);
    if (!ids.length) return { error: "ids must be a non-empty array" };
    const missing = ids.filter((id) => !findClip(scene, id));
    if (missing.length) return { error: `no layer ${quoted(missing)}` };
    if (!Number.isFinite(op.to)) return { error: "to must be a number" };
    return { scene: moveLayersTo(scene, ids, Number(op.to)), label: `Reorder ${ids.length} layers` };
  },

  move_layer: (scene, op) => {
    const id = String(op.id);
    const layer = findClip(scene, id);
    if (!layer) return { error: `no layer "${op.id}"` };
    if (Number.isFinite(op.to)) {
      const to = Number(op.to);
      if (layer.type !== "group") return { scene: moveLayerTo(scene, id, to), label: "Reorder layer" };
      const childIds = childrenOfGroup(scene, id).map((c) => c.id);
      return { scene: moveLayersTo(scene, [id, ...childIds], to), label: "Reorder group" };
    }
    const fn = MOVE_FNS[/** @type {keyof typeof MOVE_FNS} */ (String(op.to))];
    if (!fn) return { error: `to must be a number or one of front, back, up, down` };
    return { scene: fn(scene, id), label: MOVE_LABELS[/** @type {keyof typeof MOVE_LABELS} */ (String(op.to))] };
  },

  duplicate_layer: (scene, op, _ctx, out) => {
    if (!findClip(scene, String(op.id))) return { error: `no layer "${op.id}"` };
    const r = duplicateLayer(scene, String(op.id));
    if (r.newId) out.newIds.push(r.newId);
    return { scene: r.timeline, label: "Duplicate layer" };
  },

  split_layer: (scene, op, ctx, out) => {
    const layer = findClip(scene, String(op.id));
    if (!layer) return { error: `no layer "${op.id}"` };
    if (layer.type === "group") return { error: "a group cannot be split" };
    const at = op.at === undefined ? ctx.playheadMs : Number(op.at);
    const r = splitLayer(scene, String(op.id), at);
    if (!r.newId) return { error: `at (${at}) must fall inside the layer` };
    out.newIds.push(r.newId);
    return { scene: r.timeline, label: "Split layer" };
  },

  add_marker: (scene, op, ctx, out) => {
    const ms = op.ms === undefined ? ctx.playheadMs : Number(op.ms);
    if (!Number.isFinite(ms) || ms < 0) return { error: "ms must be a non-negative number" };
    const r = addMarker(scene, { ms, label: op.label === undefined ? undefined : String(op.label) });
    out.newIds.push(r.newId);
    return { scene: r.timeline, label: "Add marker" };
  },

  remove_marker: (scene, op) => {
    if (!(scene.markers || []).some((m) => m.id === String(op.id))) return { error: `no marker "${op.id}"` };
    return { scene: removeMarker(scene, String(op.id)), label: "Remove marker" };
  },

  group_layers: (scene, op, _ctx, out) => {
    const ids = /** @type {string[]} */ (Array.isArray(op.ids) ? op.ids.map(String) : []);
    if (!ids.length) return { error: "ids must be a non-empty array" };
    const r = groupLayers(scene, ids, op.name ? String(op.name) : undefined);
    if (!r.groupId) return { error: `nothing groupable in ${quoted(ids)}: already grouped, a group, or no such layer` };
    out.newIds.push(r.groupId);
    return { scene: r.timeline, label: "Group layers" };
  },

  ungroup: (scene, op) => {
    if (findClip(scene, String(op.id))?.type !== "group") return { error: `no group "${op.id}"` };
    return { scene: ungroupLayers(scene, String(op.id)), label: "Ungroup" };
  },

  remove_from_group: (scene, op) => {
    if (!findClip(scene, String(op.id))) return { error: `no layer "${op.id}"` };
    return { scene: removeFromGroup(scene, [String(op.id)]), label: "Remove from group" };
  },

  apply_snippet: (scene, op, ctx, out) => {
    const id = String(op.snippetId || "");
    const snip = ctx.getSnippet(id);
    if (!snip) return { error: `unknown snippet "${id}"` };
    if (typeof snip.action === "function")
      return { error: `snippet "${id}" starts an interactive flow and cannot be applied by a tool` };
    const playheadMs = Number.isFinite(op.atMs) ? Number(op.atMs) : ctx.playheadMs;
    const r = applySnippetLayers(scene, /** @type {BuildSnippet} */ (snip), { inputs: op.inputs, playheadMs, slug: ctx.slug });
    out.newIds.push(...r.clipIds);
    return { scene: r.timeline, label: `Add ${snip.name}` };
  },

  patch_meta: (scene, op) => {
    if (!isPatch(op.patch)) return { error: "patch must be an object" };
    return { scene: { ...scene, meta: { ...scene.meta, ...op.patch } }, label: "Edit scene" };
  },

  fit_duration: (scene) => {
    const patch = fitTimelineToContent(scene);
    return { scene: patch ? /** @type {Timeline} */ ({ ...scene, ...patch }) : scene, label: "Fit duration to content" };
  },

  replace_scene: (_scene, op) => {
    if (!isPatch(op.timeline) || !Array.isArray(op.timeline.layers))
      return { error: "timeline must be an object with a layers array" };
    return { scene: /** @type {Timeline} */ (op.timeline), label: "Replace scene" };
  },
};

/** @param {CarouselState} state @param {unknown} raw */
const pageIndex = (state, raw) => {
  const idx = Number(raw);
  if (!Number.isInteger(idx) || idx < 0 || idx >= state.pages.length) return null;
  return idx;
};

/**
 * A carousel page from a slide design: its first page filled from the
 * inputs and stamped with where it came from, at the carousel's size, with
 * the frame rate, length and animation the design gives it.
 * @param {EditCtx} ctx
 * @param {string} templateId
 * @param {unknown} inputs
 * @param {Timeline["meta"] | undefined} base
 * @returns {{ page: Timeline } | { error: string }}
 */
const templatePage = (ctx, templateId, inputs, base) => {
  const target = templateId ? ctx.getTemplate?.(templateId) ?? null : null;
  if (!target) return { error: `unknown slide design "${templateId}"; see studio_describe { topic: "designs" }` };
  const given = /** @type {Record<string, unknown>} */ (inputs && typeof inputs === "object" ? inputs : {});
  const outputs = target.kind?.outputs ?? {};
  const output = Object.keys(outputs).find((name) => !outputs[name].preview) ?? Object.keys(target.doc.outputs)[0];
  const filled = fillTemplate(target.doc, target.data ? target.data(given) : given, { kind: target.kind ?? null, outputs: [output], resolve: ctx.getTemplate ?? null });
  const page = filled.outputs[output]?.pages[0];
  if (!page) return { error: `"${templateId}" filled no page` };
  const { animated: _animated, ...size } = base ?? page.meta;
  const meta = /** @type {Timeline["meta"]} */ ({ ...size, fps: page.meta.fps, duration: page.meta.duration, ...(page.meta.animated ? { animated: true } : {}) });
  return { page: { ...page, meta, template: { id: templateId, inputs: given } } };
};

/**
 * The templates a batch of ops names, for the caller to load before running it.
 * @param {unknown} ops
 * @returns {string[]}
 */
export const opTemplateIds = (ops) => (Array.isArray(ops)
  ? ops.map((op) => (op && typeof op === "object" ? /** @type {Record<string, unknown>} */ (op).templateId : null)).filter((id) => typeof id === "string" && !!id).map(String)
  : []);

/** @type {Record<string, (state: CarouselState, op: any, ctx: EditCtx) => { label: string } | { error: string }>} */
const PAGE_HANDLERS = {
  replace_pages: (state, op) => {
    if (!Array.isArray(op.pages) || !op.pages.length) return { error: "pages must be a non-empty array" };
    state.pages = op.pages;
    return { label: "Replace pages" };
  },

  add_page: (state, op, ctx) => {
    let scene;
    if (op.templateId) {
      const made = templatePage(ctx, String(op.templateId), op.inputs, state.pages[0]?.meta);
      if ("error" in made) return made;
      scene = made.page;
    } else scene = emptyScene(state.pages[0]?.meta);
    const at = Number.isFinite(op.at)
      ? Math.max(0, Math.min(state.pages.length, Number(op.at)))
      : state.pages.length;
    const next = [...state.pages];
    next.splice(at, 0, /** @type {Timeline} */ (scene));
    state.pages = next;
    state.page = at;
    return { label: "Add page" };
  },

  duplicate_page: (state, op) => {
    const idx = pageIndex(state, op.idx);
    if (idx === null) return { error: `idx must be 0..${state.pages.length - 1}` };
    state.pages = duplicatePage(state.pages, idx);
    state.page = idx + 1;
    return { label: "Duplicate page" };
  },

  remove_page: (state, op) => {
    const idx = pageIndex(state, op.idx);
    if (idx === null) return { error: `idx must be 0..${state.pages.length - 1}` };
    state.pages = removePage(state.pages, idx);
    state.page = Math.min(state.page, state.pages.length - 1);
    return { label: "Remove page" };
  },

  move_page: (state, op) => {
    const from = pageIndex(state, op.from);
    const to = pageIndex(state, op.to);
    if (from === null || to === null) return { error: `from and to must be 0..${state.pages.length - 1}` };
    state.pages = movePage(state.pages, from, to);
    state.page = to;
    return { label: "Move page" };
  },

  apply_design: (state, op, ctx) => {
    const idx = pageIndex(state, op.idx);
    if (idx === null) return { error: `idx must be 0..${state.pages.length - 1}` };
    const made = templatePage(ctx, String(op.templateId || ""), op.inputs, state.pages[idx].meta);
    if ("error" in made) return made;
    state.pages = state.pages.map((p, i) => i === idx ? /** @type {Timeline} */ ({ ...made.page, ...pageMarkup(p) }) : p);
    return { label: "Apply design" };
  },

  patch_page: (state, op) => {
    const idx = op.idx === undefined ? pageIndex(state, state.page) : pageIndex(state, op.idx);
    if (idx === null) return { error: `idx must be 0..${state.pages.length - 1}` };
    if (!isPatch(op.patch)) return { error: "patch must be an object" };
    const bad = Object.keys(op.patch).filter((k) => !PAGE_PATCH_KEYS.includes(k));
    if (bad.length) return { error: `${quoted(bad)} not settable; allowed keys: ${PAGE_PATCH_KEYS.join(", ")}` };
    state.pages = state.pages.map((p, i) => {
      if (i !== idx) return p;
      const next = /** @type {Record<string, unknown>} */ ({ ...p });
      for (const [key, value] of Object.entries(op.patch))
        if (value === null) delete next[key];
        else next[key] = value;
      return /** @type {Timeline} */ (/** @type {unknown} */ (next));
    });
    return { label: "Edit page template" };
  },
};

/** @type {Record<string, (state: EditState, op: any) => { label: string } | { error: string }>} */
const PROJECT_HANDLERS = {
  patch_project: (state, op) => {
    if (!isPatch(op.patch)) return { error: "patch must be an object" };
    const bad = Object.keys(op.patch).filter((k) => !PROJECT_PATCH_KEYS.includes(k));
    if (bad.length) return { error: `${quoted(bad)} not editable; allowed keys: ${PROJECT_PATCH_KEYS.join(", ")}` };
    state.project = { ...state.project, ...op.patch };
    return { label: "Edit project" };
  },
};

/** @type {EditTouched[]} */
const TOUCH_ORDER = ["project", "timeline", "pages"];

/**
 * Apply a list of ops to a cloned state, all or nothing: the first failure
 * returns the state untouched with that one error.
 *
 * @param {EditState} state
 * @param {EditOp[]} ops
 * @param {EditCtx} ctx
 * @returns {{ state: EditState, touched: EditTouched[], labels: string[], errors: string[], newIds: string[] }}
 */
export const applyOps = (state, ops, ctx) => {
  const next = /** @type {EditState} */ (structuredClone(state));
  /** @type {Set<EditTouched>} */
  const touched = new Set();
  const labels = [];
  const out = { newIds: /** @type {string[]} */ ([]) };
  const sceneCtx = { ...ctx, kind: next.project?.kind };

  for (const [i, raw] of (Array.isArray(ops) ? ops : []).entries()) {
    const op = /** @type {any} */ (raw && typeof raw === "object" ? raw : {});
    const name = String(op.op || "");
    /** @param {string} detail */
    const fail = (detail) => ({ state, touched: [], labels: [], errors: [`ops[${i}] ${name}: ${detail}`], newIds: [] });
    const spec = SPEC_BY_OP.get(name);
    if (!spec) return fail(`unknown op; valid ops: ${OP_NAMES}`);

    if (spec.scope === "scene") {
      const scene = sceneOf(next);
      if (!scene) return fail("no scene open on this project");
      const r = SCENE_HANDLERS[name](scene, op, sceneCtx, out);
      if ("error" in r) return fail(r.error);
      setScene(next, r.scene);
      touched.add(isCarousel(next) ? "pages" : "timeline");
      labels.push(r.label);
      continue;
    }

    if (spec.scope === "pages") {
      if (!isCarousel(next) || !Array.isArray(next.pages)) return fail("this project is not a carousel");
      const r = PAGE_HANDLERS[name](/** @type {CarouselState} */ (next), op, ctx);
      if ("error" in r) return fail(r.error);
      touched.add("pages");
      if (syncPage(next)) touched.add("project");
      labels.push(r.label);
      continue;
    }

    const r = PROJECT_HANDLERS[name](next, op);
    if ("error" in r) return fail(r.error);
    touched.add("project");
    labels.push(r.label);
  }

  return { state: next, touched: TOUCH_ORDER.filter((t) => touched.has(t)), labels, errors: [], newIds: out.newIds };
};

/**
 * Validate what an edit changed, against the studio/0.1 format.
 * @param {EditState} state
 * @param {EditTouched[]} [touched]
 * @returns {{ errors: string[], warnings: string[] }}
 */
export const validateEditState = (state, touched = []) => {
  const out = makeResult();
  const set = new Set(touched);
  if (set.has("timeline") && state.timeline)
    validateScene({ ...state.timeline, format: FORMAT }, "timeline.json", out);
  if (set.has("pages"))
    (state.pages || []).forEach((page, i) =>
      validateScene({ ...page, format: FORMAT }, `pages.json[${i}]`, out));
  if (set.has("project")) validateProject(state.project, out);
  return out;
};

/**
 * The files an edit has to write, as text, for the touched parts only.
 * @param {EditState} state
 * @param {EditTouched[]} [touched]
 * @returns {{ "project.json"?: string, "timeline.json"?: string, "pages.json"?: string }}
 */
export const stateFiles = (state, touched = []) => {
  const set = new Set(touched);
  /** @type {Record<string, string>} */
  const files = {};
  if (set.has("project")) files["project.json"] = JSON.stringify(state.project, null, 2);
  if (set.has("timeline") && state.timeline) files["timeline.json"] = serializeTimeline(state.timeline);
  if (set.has("pages") && state.pages) files["pages.json"] = serializePages(state.pages);
  return files;
};
