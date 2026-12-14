/**
 * The editor's preview of a template page: the page as authored, with its
 * markup applied in place. Every authored layer keeps its id and its box, so
 * a selection on the canvas maps one to one: placeholders show sample
 * values, a layer whose condition fails is hidden, and each further clone of
 * a repeat is a ghost `<id>~<i>` drawn after its block that nothing selects,
 * since the canvas hit-tests the document, not the preview.
 */
import { FORMAT } from "../../format/validate-core.js";
import { applyBinds, applyWhen, cond, stripMarkup } from "./markup.js";
import { layoutLayers } from "./layout.js";
import { blankPage, CLONE_SEP, fillLayer, fillRef, listInfo, outputPages, pageRef, pinTime, placeInTime, placeOffset, repeatOf, rowScope, shiftLayer } from "./fill.js";

/** @import { Layer, TemplateOutputDoc, TemplateOutputSpec, TemplatePage, TemplateRepeat, TemplateResolver, Timeline } from "../../types.ts" */

/**
 * @param {Layer} source
 * @param {Record<string, unknown>} scope
 * @param {number} count
 * @param {boolean} hidden
 */
const previewLayer = (source, scope, count, hidden) => {
  const layer = fillLayer(source, scope, count);
  if (hidden) layer.hidden = true;
  return layer;
};

/**
 * The scope an authored page previews in: its first expansion that shows,
 * else its first expansion at all, with `shown` saying which.
 * @param {TemplateOutputDoc} output
 * @param {TemplateOutputSpec | undefined} spec
 * @param {Record<string, unknown>} data
 * @param {number} index
 * @returns {{ scope: Record<string, unknown>, pageList: { over: string, offset: number, total: number } | null, shown: boolean } | null}
 */
export const previewScope = (output, spec, data, index) => {
  const { entries, expanded } = outputPages(output, spec, data);
  const shown = entries.find((entry) => entry.index === index);
  if (shown) return { scope: shown.scope, pageList: shown.pageList, shown: cond(shown.page.showIf, shown.scope) };
  const first = expanded.find((entry) => entry.index === index);
  if (!first) return null;
  return { scope: { ...first.scope, $page: 0, $pages: entries.length, $first: false, $last: false }, pageList: first.pageList, shown: false };
};

/**
 * A page previewed in a scope. A page that references a template previews
 * as the page it stands for; the ids `resolve` cannot answer go in `missing`.
 * @param {TemplatePage} page
 * @param {Record<string, unknown>} scope
 * @param {{ pageList?: { over: string, offset: number, total: number } | null, resolve?: TemplateResolver | null, missing?: Set<string> }} [opts]
 * @returns {Timeline}
 */
export const previewPage = (page, scope, { pageList = null, resolve = null, missing = new Set() } = {}) => {
  const ref = pageRef(page);
  if (ref) return fillRef(ref, scope, { resolve, missing, depth: 0 }, () => {}) ?? blankPage(page);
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
  const hiddenGroups = new Set(layers.filter((layer) => layer.type === "group" && !repeated.has(layer.id) && !cond(layer.showIf, pageScope)).map((layer) => layer.id));
  const blocks = new Map([...repeated].map(([id, root]) => {
    const repeat = /** @type {TemplateRepeat} */ (repeatOf(root));
    const info = listInfo(pageScope, repeat, pageList);
    const members = new Set([id, ...(root.type === "group" ? children.get(id) ?? [] : []).map((c) => c.id)]);
    const last = layers.reduce((at, layer, i) => (members.has(layer.id) ? i : at), -1);
    /** @type {Layer[][]} */
    const clones = [[]];
    return [id, { root, repeat, info, members, last, shows: cond(root.showIf, pageScope), clones }];
  }));
  /** @type {Layer[]} */
  const out = [];
  layers.forEach((layer, index) => {
    const rootId = repeated.has(layer.id) ? layer.id : layer.parentId && repeated.has(layer.parentId) ? layer.parentId : null;
    const block = rootId ? blocks.get(rootId) : null;
    if (!block) {
      const shows = !hiddenGroups.has(layer.id) && !(layer.parentId && hiddenGroups.has(layer.parentId)) && cond(layer.showIf, pageScope);
      out.push(previewLayer(layer, pageScope, 1, !shows));
      return;
    }
    const as = block.repeat.as || "item";
    const count = block.info.shown.length;
    const firstRow = count ? rowScope(pageScope, block.info.shown[0], as, 0, block.info) : { ...pageScope, $i: 0 };
    const first = previewLayer(layer, firstRow, Math.max(1, count), !block.shows || (layer !== block.root && !cond(layer.showIf, firstRow)));
    const slot = placeOffset(block.repeat.place, 0, Math.max(1, count));
    shiftLayer(first, slot.dx, slot.dy);
    if (slot.rotation !== undefined && first.type !== "group") first.rotation = slot.rotation;
    out.push(first);
    if (!first.hidden) block.clones[0].push(first);
    if (index !== block.last || !block.shows) return;
    const members = layers.filter((l) => block.members.has(l.id));
    for (let i = 1; i < count; i++) {
      /** @type {Layer[]} */
      const clone = [];
      block.clones.push(clone);
      const row = rowScope(pageScope, block.info.shown[i], as, i, block.info);
      const { dx, dy, rotation } = placeOffset(block.repeat.place, i, count);
      for (const member of members) {
        if (member !== block.root && !cond(member.showIf, row)) continue;
        const ghost = fillLayer(member, row, count);
        ghost.id = `${member.id}${CLONE_SEP}${i}`;
        if (member.parentId && block.members.has(member.parentId)) ghost.parentId = `${member.parentId}${CLONE_SEP}${i}`;
        if (ghost.mask?.source && block.members.has(ghost.mask.source)) ghost.mask = { ...ghost.mask, source: `${ghost.mask.source}${CLONE_SEP}${i}` };
        if (ghost.attach && typeof ghost.attach === "object" && block.members.has(String(/** @type {Record<string, unknown>} */ (ghost.attach).to)))
          ghost.attach = { .../** @type {Record<string, unknown>} */ (ghost.attach), to: `${/** @type {Record<string, unknown>} */ (ghost.attach).to}${CLONE_SEP}${i}` };
        shiftLayer(ghost, dx, dy);
        if (rotation !== undefined && ghost.type !== "group") ghost.rotation = rotation;
        out.push(ghost);
        clone.push(ghost);
      }
    }
    if (block.info.shown.length) placeInTime(block.clones, block.repeat);
  });
  layoutLayers(out, /** @type {Timeline["meta"]} */ (meta));
  const { layers: _layers, meta: _meta, ...rest } = stripMarkup(page);
  return /** @type {Timeline} */ ({ ...rest, format: FORMAT, meta: /** @type {Timeline["meta"]} */ (meta), layers: out.map((layer) => stripMarkup(layer, { layout: true })) });
};
