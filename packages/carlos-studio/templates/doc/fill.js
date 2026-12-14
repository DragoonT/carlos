/**
 * The fill: a template document's outputs, filled from data, become plain
 * studio/0.1 scenes (SPEC §12). Pure, synchronous and deterministic: a layer
 * keeps its template id and a clone becomes `<id>~<i>`, so a refill of the
 * same project diffs layer by layer.
 */
import { FORMAT } from "../../format/validate-core.js";
import { applyBinds, applyWhen, bindValue, coerceLike, cond, evalExpr, fillText, getPath, isBlank, resolvePath, setPath, stripMarkup } from "./markup.js";
import { applyHighlight } from "./highlight.js";
import { layoutLayers } from "./layout.js";

/** @import { Layer, StudioKind, TemplateDoc, TemplateFillOutput, TemplateFillResult, TemplateKind, TemplateOutputDoc, TemplateOutputSpec, TemplatePage, TemplatePageEntry as PageEntry, TemplatePageRef, TemplatePageRepeat, TemplateRefCtx, TemplateRepeat, TemplateResolver, Timeline } from "../../types.ts" */

/** How deep page references may nest. */
export const MAX_REF_DEPTH = 4;

/** What joins a repeated layer's id to its clone index. */
export const CLONE_SEP = "~";

const MEDIA_TYPES = new Set(["image", "gif", "video", "lottie", "audio"]);
const MARKUP_PROPS = ["bind", "showIf", "when", "repeat", "cycle", "at", "highlight", "stack", "flow", "attach"];

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/** @param {number} n */
const round = (n) => Math.round(n * 1e6) / 1e6;

/**
 * A value as a list: a list stays, a blank is empty, anything else is a list of one.
 * @param {unknown} v
 * @returns {unknown[]}
 */
export const asList = (v) => (Array.isArray(v) ? v : isBlank(v) ? [] : [v]);

/**
 * A list cut into pages of at most `per`. Balanced pages differ by one item
 * at most, the longer ones first. An empty list is one empty page.
 * @param {unknown[]} list
 * @param {number} per
 * @param {boolean} [balance]
 * @returns {Array<{ items: unknown[], offset: number }>}
 */
export const chunkList = (list, per, balance = true) => {
  const size = Math.max(1, Math.floor(per) || 1);
  if (!list.length) return [{ items: [], offset: 0 }];
  const count = Math.ceil(list.length / size);
  const chunks = [];
  let offset = 0;
  for (let i = 0; i < count; i++) {
    const length = balance ? Math.floor(list.length / count) + (i < list.length % count ? 1 : 0) : Math.min(size, list.length - offset);
    chunks.push({ items: list.slice(offset, offset + length), offset });
    offset += length;
  }
  return chunks;
};

/** @param {unknown} v @returns {v is TemplateRepeat} */
const isRepeat = (v) => isRecord(v) && typeof v.over === "string";

/** @param {Layer} layer @returns {TemplateRepeat | null} */
export const repeatOf = (layer) => (isRepeat(layer.repeat) ? layer.repeat : null);

/** @param {Layer} layer */
const hasMarkup = (layer) => MARKUP_PROPS.some((key) => layer[key] !== undefined);

/**
 * Where clone `i` of `count` goes, as an offset from where it is authored,
 * and the rotation a slot gives it:
 * - `step` moves each clone one step on, in rows of `columns` when set;
 * - `slots` gives clone i the offset (and rotation) of slot i;
 * - `spread` splits the band from `from` to `to` on an axis into `count`
 *   equal parts and puts clone i at `at` (0 to 1) of part i, so a row is
 *   authored at `from`.
 * @param {TemplateRepeat["place"]} place
 * @param {number} i
 * @param {number} [count]
 * @returns {{ dx: number, dy: number, rotation?: number }}
 */
export const placeOffset = (place, i, count = 1) => {
  if (Array.isArray(place?.slots)) {
    const slot = isRecord(place.slots[i]) ? place.slots[i] : {};
    return { dx: Number(slot.dx) || 0, dy: Number(slot.dy) || 0, ...(Number.isFinite(Number(slot.rotation)) && slot.rotation !== undefined ? { rotation: Number(slot.rotation) } : {}) };
  }
  if (isRecord(place?.spread)) {
    const { axis = "y", from = 0, to = 0, at = 0.5 } = place.spread;
    const d = ((Number(to) - Number(from)) * (i + Number(at))) / Math.max(1, count);
    return axis === "x" ? { dx: d, dy: 0 } : { dx: 0, dy: d };
  }
  const sx = Number(place?.step?.x) || 0;
  const sy = Number(place?.step?.y) || 0;
  const columns = Math.floor(Number(place?.columns)) || 0;
  if (columns > 0) return { dx: (i % columns) * sx, dy: Math.floor(i / columns) * sy };
  return { dx: i * sx, dy: i * sy };
};

/** @param {unknown} v normalized when within the canvas, pixels beyond it */
const isNormalized = (v) => typeof v === "number" && Math.abs(v) <= 1.5;

/**
 * Move a layer by an offset: its box, a normalized rotation pivot, x and y
 * keyframes, and a stack's start.
 * @param {Layer} layer
 * @param {number} dx
 * @param {number} dy
 */
export const shiftLayer = (layer, dx, dy) => {
  if (!dx && !dy) return;
  if (layer.box) layer.box = { ...layer.box, x: round((layer.box.x ?? 0) + dx), y: round((layer.box.y ?? 0) + dy) };
  if (isNormalized(layer.pivotX)) layer.pivotX = round(Number(layer.pivotX) + dx);
  if (isNormalized(layer.pivotY)) layer.pivotY = round(Number(layer.pivotY) + dy);
  if (isRecord(layer.stack) && layer.stack.y !== undefined) layer.stack = { ...layer.stack, y: round(Number(layer.stack.y) + dy) };
  if (Array.isArray(layer.keyframes))
    layer.keyframes = layer.keyframes.map((kf) => {
      const delta = kf.prop === "x" ? dx : kf.prop === "y" ? dy : 0;
      return delta ? { ...kf, channel: kf.channel.map((k) => ({ ...k, value: round(k.value + delta) })) } : kf;
    });
};

/** @param {number} a @param {number} b */
const sameMs = (a, b) => Math.abs(a - b) < 0.5;

/** @param {Layer} layer */
const playsSpan = (layer) => layer.type === "video" && layer.out !== undefined && sameMs(Number(layer.out) - Number(layer.in ?? 0), Number(layer.duration) || 0);

/**
 * A layer's time for a scene whose duration moved from `from` to `to`: a
 * layer that spans the whole scene stretches with it, one that ends at the
 * end keeps its distance from it, and a video or audio clip that played its
 * whole span plays the new one.
 * @param {Layer} layer
 * @param {number} from
 * @param {number} to
 * @returns {Layer}
 */
export const pinTime = (layer, from, to) => {
  if (sameMs(from, to) || layer.type === "group" || !(from > 0) || !(to > 0)) return layer;
  const start = Number(layer.start) || 0;
  if (layer.type === "audio") {
    const span = Number(layer.out ?? 0) - Number(layer.in ?? 0);
    if (!sameMs(start + span, from)) return layer;
    return start === 0 ? { ...layer, out: Number(layer.in ?? 0) + to } : { ...layer, start: to - span };
  }
  const duration = Number(layer.duration) || 0;
  if (!sameMs(start + duration, from)) return layer;
  if (start !== 0) return { ...layer, start: to - duration };
  return { ...layer, duration: to, ...(playsSpan(layer) ? { out: Number(layer.in ?? 0) + to } : {}) };
};

/**
 * A layer moved to a new start and duration; a video that played its whole
 * span plays the new one.
 * @param {Layer} layer
 * @param {number} start
 * @param {number} duration
 */
const retime = (layer, start, duration) => {
  if (playsSpan(layer)) layer.out = Number(layer.in ?? 0) + duration;
  layer.start = start;
  layer.duration = duration;
};

/** @param {Layer} layer the crossfade that ends a layer, in ms */
const overlapOf = (layer) => {
  const t = isRecord(layer.transitionOut) ? layer.transitionOut : null;
  return t?.type === "crossfade" ? Math.max(0, Number(t.duration) || 0) : 0;
};

/** @param {Layer} layer @returns {[number, number] | null} */
const timeOf = (layer) => {
  if (layer.type === "group") return null;
  const start = Number(layer.start) || 0;
  const length = layer.type === "audio" ? Number(layer.out ?? 0) - Number(layer.in ?? 0) : Number(layer.duration) || 0;
  return [start, start + length];
};

/**
 * A time repeat's clones placed in time, in place. `split` cuts the first
 * clone's span into one equal part per clone, each but the last lengthened
 * by the crossfade that ends it; `sequence` starts each block where the one
 * before ends, less that crossfade. The first clone drops its
 * `transitionIn`, the last its `transitionOut`.
 * @param {Layer[][]} blocks each clone's layers, its root first
 * @param {TemplateRepeat} repeat
 */
export const placeInTime = (blocks, repeat) => {
  if ((repeat.time !== "sequence" && repeat.time !== "split") || !blocks.length) return;
  const n = blocks.length;
  if (repeat.time === "split" && blocks.every((block) => block.length === 1 && block[0].type !== "group")) {
    const [start, end] = /** @type {[number, number]} */ (timeOf(blocks[0][0]));
    const part = (end - start) / n;
    blocks.forEach(([layer], i) => {
      const from = Math.round(start + i * part);
      const to = i === n - 1 ? end : Math.round(start + (i + 1) * part + overlapOf(layer));
      retime(layer, from, to - from);
    });
  } else if (repeat.time === "sequence") {
    let cursor = 0;
    blocks.forEach((block, i) => {
      const spans = block.map(timeOf).filter((t) => t !== null);
      if (!spans.length) return;
      const from = Math.min(...spans.map((t) => t[0]));
      const to = Math.max(...spans.map((t) => t[1]));
      const delta = i === 0 ? 0 : cursor - from;
      if (delta) for (const layer of block) if (layer.type !== "group") layer.start = (Number(layer.start) || 0) + delta;
      cursor = to + delta - Math.max(0, ...block.map(overlapOf));
    });
  }
  for (const layer of blocks[0]) delete layer.transitionIn;
  for (const layer of blocks[n - 1]) delete layer.transitionOut;
};

/**
 * A repeat's `cycle` and `at` applied for clone `index` of `count`.
 * @param {Record<string, unknown>} layer
 * @param {Layer} source
 * @param {number} index
 * @param {number} count
 */
const applyCycleAt = (layer, source, index, count) => {
  if (isRecord(source.cycle))
    for (const [prop, values] of Object.entries(source.cycle))
      if (Array.isArray(values) && values.length) setPath(layer, prop, coerceLike(getPath(layer, prop), values[index % values.length]));
  if (isRecord(source.at))
    for (const [key, props] of Object.entries(source.at)) {
      const at = Number(key);
      if (!Number.isInteger(at) || !isRecord(props) || (at < 0 ? count + at : at) !== index) continue;
      for (const [prop, value] of Object.entries(props)) setPath(layer, prop, coerceLike(getPath(layer, prop), value));
    }
};

/**
 * One layer filled in a scope: binds, `cycle`/`at`, then placeholders. Its
 * condition is the caller's to check.
 * @param {Layer} source
 * @param {Record<string, unknown>} scope
 * @param {number} count clones in the repeat the layer belongs to, 1 outside one
 * @returns {Layer}
 */
export const fillLayer = (source, scope, count = 1) => {
  const layer = /** @type {Layer} */ (structuredClone(source));
  applyWhen(layer, source.when, scope);
  applyBinds(layer, source.bind, scope);
  applyCycleAt(layer, source, Number(scope.$i) || 0, count);
  if (layer.type === "text") {
    layer.text = fillText(layer.text, scope);
    if (Array.isArray(layer.spans)) layer.spans = layer.spans.map((span) => ({ ...span, text: fillText(span.text, scope) }));
    applyHighlight(layer, source.highlight, scope);
  }
  const out = stripMarkup(layer);
  if (source.keep === true && source.type !== "group") out.keep = true;
  return out;
};

/**
 * The list a repeat runs over, and where it sits in the whole list: a repeat
 * over the list its page is repeated over continues that page's numbering.
 * @param {Record<string, unknown>} scope
 * @param {TemplateRepeat} repeat
 * @param {{ over: string, offset: number, total: number } | null} pageList
 */
export const listInfo = (scope, repeat, pageList) => {
  const list = asList(resolvePath(scope, repeat.over));
  const slots = Array.isArray(repeat.place?.slots) ? repeat.place.slots.length : Infinity;
  const cap = Math.min(slots, repeat.max != null && Number.isFinite(Number(repeat.max)) ? Math.max(0, Math.floor(Number(repeat.max))) : Infinity);
  const min = Math.min(cap, Math.max(0, Math.floor(Number(repeat.min) || 0)));
  /** @type {unknown[]} */
  const shown = list.slice(0, cap);
  const filled = shown.length;
  while (shown.length < min) shown.push(null);
  const continues = pageList?.over === repeat.over;
  const offset = continues ? pageList.offset : 0;
  const total = continues ? pageList.total : list.length;
  return { shown, filled, offset, total, rest: Math.max(0, total - offset - filled) };
};

/**
 * The scope clone `i` fills in. A clone past the list's end, there because of
 * `min`, is empty: its item is null and `$empty` is true.
 * @param {Record<string, unknown>} scope
 * @param {unknown} item
 * @param {string} as
 * @param {number} i
 * @param {{ filled: number, offset: number, total: number, rest: number }} info
 */
export const rowScope = (scope, item, as, i, info) => {
  const empty = i >= info.filled;
  return {
    ...scope,
    ...(!empty && isRecord(item) ? item : {}),
    [as]: empty ? null : item,
    $i: i,
    $n: info.offset + i + 1,
    $total: info.total,
    $rest: info.rest,
    $empty: empty,
  };
};

/**
 * Every clone of a repeated layer or group, in item order.
 * @param {Layer} root
 * @param {Layer[]} children
 * @param {Record<string, unknown>} scope
 * @param {{ over: string, offset: number, total: number } | null} pageList
 * @param {Set<string>} dissolve
 * @returns {Layer[]}
 */
const cloneBlock = (root, children, scope, pageList, dissolve) => {
  const repeat = /** @type {TemplateRepeat} */ (repeatOf(root));
  const info = listInfo(scope, repeat, pageList);
  const as = repeat.as || "item";
  const members = new Set([root.id, ...children.map((c) => c.id)]);
  const count = info.shown.length;
  /** @type {Layer[][]} */
  const blocks = [];
  info.shown.forEach((item, i) => {
    const row = rowScope(scope, item, as, i, info);
    const { dx, dy, rotation } = placeOffset(repeat.place, i, count);
    /** @param {Layer} source */
    const cloneOf = (source) => {
      const layer = fillLayer(source, row, count);
      layer.id = `${source.id}${CLONE_SEP}${i}`;
      if (source.parentId && members.has(source.parentId)) layer.parentId = `${source.parentId}${CLONE_SEP}${i}`;
      if (layer.mask?.source && members.has(layer.mask.source)) layer.mask = { ...layer.mask, source: `${layer.mask.source}${CLONE_SEP}${i}` };
      if (isRecord(layer.attach) && members.has(String(layer.attach.to))) layer.attach = { ...layer.attach, to: `${layer.attach.to}${CLONE_SEP}${i}` };
      shiftLayer(layer, dx, dy);
      if (rotation !== undefined && layer.type !== "group") layer.rotation = rotation;
      return layer;
    };
    const head = cloneOf(root);
    if (root.type === "group")
      if (!root.keep) dissolve.add(head.id);
      else if (root.name) head.name = String(root.name).includes("{") ? fillText(String(root.name), row) : `${root.name} ${info.offset + i + 1}`;

    blocks.push([head, ...children.filter((child) => cond(child.showIf, row)).map(cloneOf)]);
  });
  placeInTime(blocks, repeat);
  return blocks.flat();
};

/**
 * @param {Layer} layer
 * @returns {boolean}
 */
const isEmpty = (layer) => {
  if (layer.type === "text") return isBlank(layer.text) && !(layer.spans ?? []).some((span) => !isBlank(span.text));
  if (MEDIA_TYPES.has(layer.type)) return isBlank(layer.src) && isBlank(layer.slot) && !layer.placeholder;
  return false;
};

/**
 * Drop what filled empty and settle spans: a media layer with no source is
 * dropped unless it carries a placeholder to draw in its place, and a layer
 * marked `keep` stays whatever it filled to.
 * @param {Layer[]} layers
 * @returns {Layer[]}
 */
const dropEmpties = (layers) => layers.filter((layer) => layer.keep === true || !isEmpty(layer)).map((layer) => {
  if (layer.type !== "text" || !Array.isArray(layer.spans)) return layer;
  const spans = layer.spans.filter((span) => typeof span.text === "string" && span.text.length > 0);
  if (!spans.length) {
    const { spans: _spans, ...rest } = layer;
    return /** @type {Layer} */ (rest);
  }
  return { ...layer, spans, text: isBlank(layer.text) ? spans.map((span) => span.text).join("") : layer.text };
});

/**
 * Dissolve or drop groups, and strip what layout read: a group that carried
 * markup dissolves unless it is kept, and a group left with no children goes.
 * @param {Layer[]} layers
 * @param {Set<string>} dissolve
 * @returns {Layer[]}
 */
const settleGroups = (layers, dissolve) => {
  const parents = new Set(layers.map((layer) => layer.parentId).filter(Boolean));
  return layers
    .filter((layer) => layer.type !== "group" || (parents.has(layer.id) && !dissolve.has(layer.id)))
    .map((layer) => {
      const out = stripMarkup(layer, { layout: true });
      if (!out.parentId || !dissolve.has(out.parentId)) return out;
      const { parentId: _parentId, ...rest } = out;
      return /** @type {Layer} */ (rest);
    });
};

/**
 * One page filled in a scope: `meta.when` and `meta.bind` (layers pinned to
 * a moved duration follow it), then every layer's condition, repeat, binds
 * and placeholders, with empties dropped, layout run and markup gone.
 * @param {TemplatePage} page
 * @param {Record<string, unknown>} scope
 * @param {{ pageList?: { over: string, offset: number, total: number } | null }} [opts]
 * @returns {Timeline}
 */
export const fillPage = (page, scope, { pageList = null } = {}) => {
  const meta = stripMarkup({ ...page.meta });
  applyWhen(meta, page.meta?.when, scope);
  applyBinds(meta, page.meta?.bind, scope);
  const layers = (page.layers ?? []).map((layer) => pinTime(layer, Number(page.meta?.duration), Number(meta.duration)));
  /** @type {Map<string, Layer[]>} */
  const children = new Map();
  for (const layer of layers)
    if (layer.parentId) children.set(layer.parentId, [...(children.get(layer.parentId) ?? []), layer]);
  const byId = new Map(layers.map((layer) => [layer.id, layer]));
  const repeated = new Map(layers
    .filter((layer) => repeatOf(layer) && !(layer.parentId && byId.get(layer.parentId)?.repeat))
    .map((layer) => [layer.id, layer]));
  const first = [...repeated.values()].find((layer) => cond(layer.showIf, scope));
  const firstInfo = first ? listInfo(scope, /** @type {TemplateRepeat} */ (repeatOf(first)), pageList) : null;
  const pageScope = firstInfo ? { ...scope, $total: firstInfo.total, $rest: firstInfo.rest } : scope;
  const hidden = new Set(layers.filter((layer) => layer.type === "group" && !repeated.has(layer.id) && !cond(layer.showIf, pageScope)).map((layer) => layer.id));
  /** @type {Set<string>} */
  const dissolve = new Set();
  /** @type {Set<string>} */
  const done = new Set();
  /** @type {Layer[]} */
  const out = [];
  for (const layer of layers) {
    const rootId = repeated.has(layer.id) ? layer.id : layer.parentId && repeated.has(layer.parentId) ? layer.parentId : null;
    if (rootId) {
      if (done.has(rootId)) continue;
      done.add(rootId);
      const root = /** @type {Layer} */ (repeated.get(rootId));
      if (root.parentId && hidden.has(root.parentId)) continue;
      if (cond(root.showIf, pageScope)) out.push(...cloneBlock(root, root.type === "group" ? children.get(rootId) ?? [] : [], pageScope, pageList, dissolve));
      continue;
    }
    if (layer.parentId && hidden.has(layer.parentId)) continue;
    if (hidden.has(layer.id) || !cond(layer.showIf, pageScope)) continue;
    if (layer.type === "group" && hasMarkup(layer) && !layer.keep) dissolve.add(layer.id);
    out.push(fillLayer(layer, pageScope));
  }
  const filled = dropEmpties(out);
  layoutLayers(filled, /** @type {Timeline["meta"]} */ (meta));
  const { layers: _layers, meta: _meta, ...rest } = stripMarkup(page);
  return /** @type {Timeline} */ ({ ...rest, format: FORMAT, meta: /** @type {Timeline["meta"]} */ (meta), layers: settleGroups(filled, dissolve) });
};

/**
 * @param {TemplateOutputDoc} output
 * @param {TemplateOutputSpec | undefined} spec
 * @returns {StudioKind}
 */
const outputKind = (output, spec) => spec?.kind ?? output.project?.kind ?? (output.pages.length > 1 ? "carousel" : "image");

/**
 * The pages an output shows, each with the scope it fills in: page repeats
 * expanded, page conditions read, `maxPages` applied, and the page counters
 * set. `index` is the authored page an entry came from; `expanded` holds
 * every page before its condition, for a preview of one that does not show.
 * @param {TemplateOutputDoc} output
 * @param {TemplateOutputSpec | undefined} spec
 * @param {Record<string, unknown>} data
 * @param {string} [name]
 * @param {string[]} [warnings]
 * @returns {{ kind: StudioKind, entries: PageEntry[], expanded: PageEntry[] }}
 */
export const outputPages = (output, spec, data, name = "output", warnings = []) => {
  const kind = outputKind(output, spec);
  /** @type {PageEntry[]} */
  const expanded = [];
  output.pages.forEach((page, index) => {
    const repeat = /** @type {TemplatePageRepeat | undefined} */ (isRecord(page.repeat) ? page.repeat : undefined);
    if (!repeat || typeof repeat.over !== "string") {
      expanded.push({ page, index, scope: { ...data, $i: 0, $n: 1, $total: 0, $rest: 0 }, pageList: null });
      return;
    }
    if (kind !== "carousel") warnings.push(`${name}: a page repeat needs a carousel output, so it fills once`);
    const list = asList(resolvePath(data, repeat.over));
    const chunks = kind === "carousel" ? chunkList(list, Number(repeat.per ?? 1), repeat.balance !== false) : [{ items: list, offset: 0 }];
    chunks.forEach((chunk, i) => {
      const scope = { ...data, $i: i, $n: i + 1, $total: list.length, $rest: Math.max(0, list.length - chunk.offset - chunk.items.length) };
      setPath(scope, repeat.over, chunk.items);
      expanded.push({ page, index, scope, pageList: { over: repeat.over, offset: chunk.offset, total: list.length } });
    });
  });
  const body = expanded.filter((entry) => entry.page.showIf === undefined).length;
  const flags = { $single: body === 1, $multi: body > 1 };
  const flagged = expanded.map((entry) => ({ ...entry, scope: { ...entry.scope, ...flags } }));
  let shown = flagged.filter((entry) => cond(entry.page.showIf, entry.scope));
  if (!shown.length) {
    warnings.push(`${name}: every page was hidden, so the first one fills`);
    shown = flagged.slice(0, 1);
  }
  const max = spec?.maxPages;
  if (max && shown.length > max) {
    warnings.push(`${name}: ${shown.length} pages filled, the first ${max} are kept`);
    shown = shown.slice(0, max);
  }
  const entries = shown.map((entry, i) => ({ ...entry, scope: { ...entry.scope, $page: i + 1, $pages: shown.length, $first: i === 0, $last: i === shown.length - 1 } }));
  return { kind, entries, expanded: flagged };
};

/**
 * The template page a page stands for: a page with `template` and no layers
 * of its own. On a page with layers, `template` only records the design it
 * came from.
 * @param {TemplatePage} page
 * @returns {TemplatePageRef | null}
 */
export const pageRef = (page) => (isRecord(page.template) && typeof page.template.id === "string" && !(page.layers ?? []).length ? /** @type {TemplatePageRef} */ (page.template) : null);

/**
 * The inputs a page reference passes in a scope: the object at its path, or
 * one value per input from a map of expressions (a blank one is left out).
 * @param {TemplatePageRef} ref
 * @param {Record<string, unknown>} scope
 * @returns {Record<string, unknown>}
 */
export const refInputs = (ref, scope) => {
  if (typeof ref.inputs === "string") {
    const value = evalExpr(scope, ref.inputs);
    return isRecord(value) ? structuredClone(value) : {};
  }
  /** @type {Record<string, unknown>} */
  const out = {};
  if (isRecord(ref.inputs))
    for (const [key, bind] of Object.entries(ref.inputs)) {
      const value = bindValue(bind, scope);
      if (value !== undefined) out[key] = structuredClone(value);
    }
  return out;
};

/**
 * A page reference filled: the referenced output's first page, filled from
 * the inputs, stamped with where it came from. Null when the template cannot
 * be resolved; its id then counts as missing.
 * @param {TemplatePageRef} ref
 * @param {Record<string, unknown>} scope
 * @param {TemplateRefCtx} ctx
 * @param {(m: string) => void} warn
 * @returns {Timeline | null}
 */
export const fillRef = (ref, scope, ctx, warn) => {
  const id = fillText(ref.id, scope).trim();
  const inputs = refInputs(ref, scope);
  if (ctx.depth >= MAX_REF_DEPTH) {
    warn(`"${id}" is referenced more than ${MAX_REF_DEPTH} deep`);
    return null;
  }
  const target = id ? ctx.resolve?.(id) ?? null : null;
  if (!target) {
    if (id) ctx.missing.add(id);
    warn(`no template "${id}"`);
    return null;
  }
  const output = ref.output ?? Object.keys(target.kind?.outputs ?? target.doc.outputs)[0];
  const data = target.data ? target.data(inputs) : inputs;
  const filled = fillDoc(target.doc, data, { kind: target.kind ?? null, outputs: [output] }, { ...ctx, depth: ctx.depth + 1 });
  for (const w of filled.warnings) warn(`${id}: ${w}`);
  const pages = filled.outputs[output]?.pages ?? [];
  if (pages.length > 1) warn(`${id}: its ${output} output filled ${pages.length} pages, the first stands here`);
  return pages[0] ? { ...pages[0], template: { id, inputs } } : null;
};

/**
 * A page that stands for a template that could not be filled: its own meta,
 * nothing on it.
 * @param {TemplatePage} page
 * @returns {Timeline}
 */
export const blankPage = (page) => ({ format: FORMAT, meta: /** @type {Timeline["meta"]} */ (stripMarkup({ ...page.meta })), layers: [] });

/**
 * One output filled: its pages repeated and conditioned, then each page
 * filled with its counters, or the page it references filled in its place.
 * A carousel that fills to one page is an image.
 * @param {TemplateOutputDoc} output
 * @param {TemplateOutputSpec | undefined} spec
 * @param {Record<string, unknown>} data
 * @param {string} name
 * @param {string[]} warnings
 * @param {TemplateRefCtx} ctx
 * @returns {TemplateFillOutput}
 */
const fillOutput = (output, spec, data, name, warnings, ctx) => {
  const { kind, entries } = outputPages(output, spec, data, name, warnings);
  const pages = entries.map((entry) => {
    const ref = pageRef(entry.page);
    if (!ref) return fillPage(entry.page, entry.scope, { pageList: entry.pageList });
    return fillRef(ref, entry.scope, ctx, (m) => warnings.push(`${name}: ${m}`)) ?? blankPage(entry.page);
  });
  return { kind: kind === "carousel" && pages.length === 1 ? "image" : kind, pages };
};

/**
 * Data with a template's own defaults under it: what its markup reads when
 * the data leaves a value blank, such as a design's own accent.
 * @param {Record<string, unknown>} data
 * @param {unknown} defaults
 * @returns {Record<string, unknown>}
 */
export const withTemplateDefaults = (data, defaults) => {
  if (!isRecord(defaults)) return data;
  const out = { ...data };
  for (const [key, value] of Object.entries(defaults)) if (isBlank(out[key])) out[key] = structuredClone(value);
  return out;
};

/**
 * @param {TemplateDoc} doc
 * @param {Record<string, unknown>} data
 * @param {{ kind?: TemplateKind | null, outputs?: string[] }} opts
 * @param {TemplateRefCtx} ctx
 * @returns {TemplateFillResult}
 */
const fillDoc = (doc, data, { kind = null, outputs }, ctx) => {
  data = withTemplateDefaults(data, doc.manifest.defaults);
  /** @type {string[]} */
  const warnings = [];
  /** @type {Record<string, TemplateFillOutput>} */
  const filled = {};
  for (const name of outputs ?? Object.keys(kind?.outputs ?? doc.outputs)) {
    const output = doc.outputs[name];
    if (!output?.pages?.length) {
      warnings.push(`${name}: the template has no such output`);
      continue;
    }
    filled[name] = fillOutput(output, kind?.outputs?.[name], data, name, warnings, ctx);
  }
  return { outputs: filled, warnings, missing: [...ctx.missing] };
};

/**
 * Every output of a template document filled from data that already carries
 * the kind's defaults and whatever its `prepare` computed. The template's own
 * `defaults` go under it first. A page that references another template
 * fills through `resolve`; what it cannot resolve comes back in `missing`,
 * so a caller can load those and fill again.
 * @param {TemplateDoc} doc
 * @param {Record<string, unknown>} data
 * @param {{ kind?: TemplateKind | null, outputs?: string[], resolve?: TemplateResolver | null }} [opts]
 * @returns {TemplateFillResult}
 */
export const fillTemplate = (doc, data, { kind = null, outputs, resolve = null } = {}) =>
  fillDoc(doc, data, { kind, outputs }, { resolve, missing: new Set(), depth: 0 });
