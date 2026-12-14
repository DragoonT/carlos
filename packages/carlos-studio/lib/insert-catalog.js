/**
 * What the insert browser offers, tab by tab: the clip types, shapes and
 * snippets that make sense for a project kind, and the filters, effects and
 * animation presets that apply to a selected clip. Pure over the registries
 * it is handed, so the browser stays a renderer and a test can hand it a
 * small snippet list.
 */

/** @import { InsertItem, InsertTab, Snippet } from "../types.ts" */

/** @type {InsertTab[]} */
export const INSERT_TABS = [
  { id: "media", label: "Media", icon: "image" },
  { id: "text", label: "Text", icon: "type" },
  { id: "shapes", label: "Shapes", icon: "shapes" },
  { id: "effects", label: "Effects", icon: "sparkles" },
  { id: "audio", label: "Audio", icon: "audio-lines" },
];

const SHAPES = [
  { shape: "rect", label: "Rectangle", icon: "square" },
  { shape: "ellipse", label: "Ellipse", icon: "circle" },
  { shape: "polygon", label: "Polygon", icon: "pentagon" },
  { shape: "icon", label: "Icon", icon: "star" },
  { shape: "svg-path", label: "SVG path", icon: "spline" },
];

/** Which snippet categories each tab lists, and the chip label for each. */
export const TAB_CATEGORIES = /** @type {Record<string, Array<{ id: string, label: string, videoOnly?: boolean }>>} */ ({
  media: [{ id: "all", label: "All" }, { id: "image", label: "Images" }, { id: "video", label: "Video", videoOnly: true }, { id: "renders", label: "Renders" }],
  text: [{ id: "all", label: "All" }, { id: "headline", label: "Headlines" }, { id: "lower-third", label: "Lower thirds" }, { id: "review", label: "Reviews" }, { id: "user", label: "Saved" }],
  shapes: [{ id: "all", label: "All" }, { id: "shape", label: "Shapes" }, { id: "background", label: "Backgrounds" }, { id: "logo", label: "Logo" }],
  effects: [{ id: "filters", label: "Filters" }, { id: "effects", label: "Effects" }, { id: "animations", label: "Animations" }, { id: "transition", label: "Transitions", videoOnly: true }],
  audio: [{ id: "all", label: "All" }],
});

/** @param {string} tab @param {string} kind */
export const categoriesFor = (tab, kind) => (TAB_CATEGORIES[tab] || []).filter((c) => !c.videoOnly || kind === "video");

/** @param {string} tab @param {string} category @param {string} kind */
export const defaultCategory = (tab, category, kind) => {
  const list = categoriesFor(tab, kind);
  return list.some((c) => c.id === category) ? category : (list[0]?.id || "all");
};

/**
 * @param {Snippet} snip @param {string} category
 */
const snippetItem = (snip, category) => /** @type {InsertItem} */ ({
  id: `snippet:${snip.id}`,
  kind: "snippet",
  snippetId: snip.id,
  label: snip.name,
  icon: snip.icon || "sparkles",
  category,
  description: snip.description || "",
  configurable: Array.isArray(snip.inputs) && snip.inputs.length > 0,
  userDefined: !!snip.isUserDefined,
});

/**
 * The static items of a tab for a project kind: clips, shapes and snippets.
 * Media and audio assets, and the selection-bound filters, effects and
 * presets, come from the browser at render time.
 * @param {string} tab @param {{ kind: string, snippets: Snippet[] }} args
 * @returns {InsertItem[]}
 */
export const catalogFor = (tab, { kind, snippets }) => {
  const byCategory = (/** @type {string} */ category) => snippets.filter((s) => s.category === category).map((s) => snippetItem(s, category));
  const saved = snippets.filter((s) => s.isUserDefined).map((s) => snippetItem(s, "user"));
  if (tab === "text")
    return [
      { id: "clip:text", kind: "clip", clipType: "text", label: "Plain text", icon: "type", category: "headline" },
      ...byCategory("headline"),
      ...byCategory("lower-third"),
      ...byCategory("review"),
      ...saved,
    ];
  if (tab === "shapes")
    return [
      ...SHAPES.map((s) => /** @type {InsertItem} */ ({ id: `shape:${s.shape}`, kind: "shape", shape: s.shape, label: s.label, icon: s.icon, category: "shape" })),
      { id: "clip:color-bg", kind: "clip", clipType: "color-bg", label: "Color background", icon: "paintbrush", category: "background" },
      ...byCategory("background"),
      ...byCategory("logo"),
    ];
  if (tab === "effects") return kind === "video" ? byCategory("transition") : [];
  if (tab === "media") return kind === "video" ? byCategory("capture") : [];
  return [];
};

/**
 * The items of a tab that a category chip keeps: "all" keeps everything.
 * @param {InsertItem[]} items @param {string} category
 */
export const filterCategory = (items, category) => category === "all" ? items : items.filter((item) => item.category === category);

/**
 * The items whose label or description matches `query`, case-insensitively.
 * @param {InsertItem[]} items @param {string} query
 */
export const searchItems = (items, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) => item.label.toLowerCase().includes(q) || (item.description || "").toLowerCase().includes(q));
};

/**
 * The recent list with `id` moved to the front, capped.
 * @param {string[]} recent @param {string} id @param {number} [max]
 */
export const rememberInsert = (recent, id, max = 12) => [id, ...recent.filter((r) => r !== id)].slice(0, max);
