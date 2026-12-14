/**
 * Template layout after the fill: a group's `stack` lays its `flow`
 * children out top to bottom, and a layer's `attach` puts it at an edge of
 * another. A text's height is estimated as the renderer draws it: wrapped at
 * its width, stepped down its `autoFit` sizes until it fits, at its line
 * height, with an average-glyph width, so a layout comes out the same in node
 * and in a browser.
 */
import { applyCase, fitText, lineHeightOf } from "../../lib/text-fit.js";
import { estMeasure } from "../measure.js";

/** @import { Layer, Timeline } from "../../types.ts" */

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/** @param {number} n */
const round = (n) => Math.round(n * 1e6) / 1e6;

/** @param {Layer} layer */
const textOf = (layer) => {
  const spans = Array.isArray(layer.spans) ? layer.spans : null;
  return spans ? spans.map((s) => String(s.text ?? "")).join("") : String(layer.text ?? "");
};

/**
 * The height a layer takes, in canvas pixels: `flow.height` when set, else a
 * text's estimated lines at the size its `autoFit` settles on, times that
 * size and its leading (`flow.leading`, else its line height), else its box
 * height.
 * @param {Layer} layer
 * @param {Timeline["meta"]} meta
 */
export const layerHeight = (layer, meta) => {
  const flow = isRecord(layer.flow) ? layer.flow : {};
  if (flow.height !== undefined && Number.isFinite(Number(flow.height))) return Number(flow.height);
  if (layer.type === "text") {
    const charWidth = Number(flow.charWidth ?? 0.55);
    const { size, lines } = fitText({
      text: applyCase(textOf(layer), layer.textTransform),
      size: Number(layer.fontSize) || 64,
      maxWidth: Number(flow.wrap ?? layer.box?.w ?? 0) * meta.width,
      fit: layer.autoFit,
      measureAt: (px) => estMeasure(px, charWidth),
    });
    return lines.length * size * Number(flow.leading ?? lineHeightOf(layer));
  }
  return Number(layer.box?.h ?? 0) * meta.height;
};

/**
 * Where a box's `y` sits within its height: 0 for a top anchor, 1 for a
 * bottom one, half for the rest.
 * @param {Layer} layer
 */
const anchorFrac = (layer) => {
  const anchor = String(layer.box?.anchor ?? "center");
  return anchor.startsWith("top") ? 0 : anchor.startsWith("bottom") ? 1 : 0.5;
};

/**
 * @param {Layer} layer
 * @param {number} top canvas pixels
 * @param {number} height canvas pixels
 * @param {number} canvasHeight
 */
const placeAt = (layer, top, height, canvasHeight) => {
  if (!layer.box) return;
  layer.box = { ...layer.box, y: round((top + height * anchorFrac(layer)) / canvasHeight) };
};

/**
 * @param {Layer} layer
 * @param {Timeline["meta"]} meta
 * @returns {{ top: number, bottom: number, center: number }}
 */
const edgesOf = (layer, meta) => {
  const h = layerHeight(layer, meta);
  const top = Number(layer.box?.y ?? 0) * meta.height - h * anchorFrac(layer);
  return { top, bottom: top + h, center: top + h / 2 };
};

/**
 * Lay out every stack in place: its flow children one after another, the gap
 * between two neighbours their `after` plus `before`, the whole run placed
 * from `stack.y` by its anchor (the top, the center, the bottom, or the
 * center of one named child).
 * @param {Layer[]} layers
 * @param {Timeline["meta"]} meta
 */
const layoutStacks = (layers, meta) => {
  for (const group of layers) {
    const stack = isRecord(group.stack) ? group.stack : null;
    if (group.type !== "group" || !stack) continue;
    const members = layers.filter((l) => l.parentId === group.id && isRecord(l.flow) && !l.hidden);
    if (!members.length) continue;
    const heights = members.map((m) => layerHeight(m, meta));
    /** @type {number[]} */
    const tops = [];
    let cursor = 0;
    members.forEach((member, i) => {
      if (i > 0) {
        const prev = /** @type {Record<string, unknown>} */ (members[i - 1].flow);
        const flow = /** @type {Record<string, unknown>} */ (member.flow);
        cursor += Number(prev.after ?? 0) + Number(flow.before ?? 0);
      }
      tops.push(cursor);
      cursor += heights[i];
    });
    const total = cursor;
    const y = Number(stack.y ?? 0.5) * meta.height;
    const anchor = String(stack.anchor ?? "top");
    const named = members.findIndex((m) => m.id === anchor || String(m.id).split("~")[0] === anchor);
    const origin = anchor === "top" ? y
      : anchor === "bottom" ? y - total
        : anchor === "center" || named < 0 ? y - total / 2
          : y - tops[named] - heights[named] / 2;
    members.forEach((member, i) => placeAt(member, origin + tops[i], heights[i], meta.height));
  }
};

/**
 * Put every attached layer at an edge of its target: its own `from` edge
 * (center by default) at the target's `edge` plus `offset`, a fraction of the
 * canvas height. A target that is attached itself is placed first.
 * @param {Layer[]} layers
 * @param {Timeline["meta"]} meta
 */
const layoutAttached = (layers, meta) => {
  const byId = new Map(layers.map((l) => [l.id, l]));
  /** @type {Set<string>} */
  const done = new Set();
  /** @type {Set<string>} */
  const busy = new Set();
  /** @param {Layer} layer */
  const place = (layer) => {
    const attach = isRecord(layer.attach) ? layer.attach : null;
    if (!attach || done.has(layer.id) || busy.has(layer.id)) return;
    busy.add(layer.id);
    const target = byId.get(String(attach.to ?? ""));
    if (target && layer.box) {
      place(target);
      const edge = /** @type {"top" | "bottom" | "center"} */ (["top", "bottom"].includes(String(attach.edge)) ? String(attach.edge) : "center");
      const at = edgesOf(target, meta)[edge] + Number(attach.offset ?? 0) * meta.height;
      const h = layerHeight(layer, meta);
      const from = String(attach.from ?? "center");
      const top = from === "top" ? at : from === "bottom" ? at - h : at - h / 2;
      placeAt(layer, top, h, meta.height);
    }
    busy.delete(layer.id);
    done.add(layer.id);
  };
  for (const layer of layers) place(layer);
};

/**
 * A filled page's layout: stacks, then attachments.
 * @param {Layer[]} layers
 * @param {Timeline["meta"]} meta
 */
export const layoutLayers = (layers, meta) => {
  layoutStacks(layers, meta);
  layoutAttached(layers, meta);
};
