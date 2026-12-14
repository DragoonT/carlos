/** @import { FilterParam } from "../types.ts" */

/**
 * @param {string} key
 * @param {string} label
 * @param {number} min
 * @param {number} max
 * @param {number} step
 * @param {number} defaultValue
 * @param {string} [suffix]
 * @returns {FilterParam}
 */
const range = (key, label, min, max, step, defaultValue, suffix = "") => ({
  key,
  label,
  type: "range",
  min,
  max,
  step,
  default: defaultValue,
  suffix,
});

/**
 * @param {number} a
 * @param {number} b
 * @param {number} t
 */
const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t ?? 0));

/** @type {Array<{ id: string, name: string, icon: string, category: string, appliesTo: string, params: FilterParam[], apply: (p: Record<string, number>) => string }>} */
const FILTERS = [
  {
    id: "adjust",
    name: "Adjust",
    icon: "sliders-horizontal",
    category: "adjust",
    appliesTo: "any",
    params: [
      range("brightness", "Brightness", 0, 2, 0.01, 1),
      range("contrast", "Contrast", 0, 2, 0.01, 1),
      range("saturation", "Saturation", 0, 3, 0.01, 1),
      range("warmth", "Warmth", 0, 1, 0.01, 0),
    ],
    apply: (p) => `brightness(${p.brightness ?? 1}) contrast(${p.contrast ?? 1}) saturate(${p.saturation ?? 1}) sepia(${(p.warmth ?? 0) * 0.5})`,
  },
  {
    id: "grayscale",
    name: "Grayscale",
    icon: "circle-dashed",
    category: "color",
    appliesTo: "any",
    params: [range("amount", "Amount", 0, 1, 0.01, 1)],
    apply: (p) => `grayscale(${p.amount ?? 1})`,
  },
  {
    id: "sepia",
    name: "Sepia",
    icon: "scroll",
    category: "color",
    appliesTo: "any",
    params: [range("amount", "Amount", 0, 1, 0.01, 1)],
    apply: (p) => `sepia(${p.amount ?? 1})`,
  },
  {
    id: "invert",
    name: "Invert",
    icon: "contrast",
    category: "color",
    appliesTo: "any",
    params: [range("amount", "Amount", 0, 1, 0.01, 1)],
    apply: (p) => `invert(${p.amount ?? 1})`,
  },
  {
    id: "hue-rotate",
    name: "Hue rotate",
    icon: "palette",
    category: "color",
    appliesTo: "any",
    params: [range("deg", "Degrees", 0, 360, 1, 90, "°")],
    apply: (p) => `hue-rotate(${p.deg ?? 90}deg)`,
  },
  {
    id: "brightness",
    name: "Brightness",
    icon: "sun",
    category: "color",
    appliesTo: "any",
    params: [range("factor", "Factor", 0, 2, 0.01, 1.2)],
    apply: (p) => `brightness(${p.factor ?? 1})`,
  },
  {
    id: "contrast",
    name: "Contrast",
    icon: "contrast",
    category: "color",
    appliesTo: "any",
    params: [range("factor", "Factor", 0, 2, 0.01, 1.2)],
    apply: (p) => `contrast(${p.factor ?? 1})`,
  },
  {
    id: "saturate",
    name: "Saturate",
    icon: "droplets",
    category: "color",
    appliesTo: "any",
    params: [range("factor", "Factor", 0, 3, 0.01, 1.4)],
    apply: (p) => `saturate(${p.factor ?? 1})`,
  },
  {
    id: "blur",
    name: "Blur",
    icon: "circle",
    category: "effect",
    appliesTo: "any",
    params: [range("px", "Radius (px)", 0, 40, 0.5, 4)],
    apply: (p) => `blur(${p.px ?? 0}px)`,
  },

  {
    id: "vintage",
    name: "Vintage",
    icon: "film",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 0.8)],
    apply: (p) => {
      const t = p.intensity ?? 0.8;
      return [
        `sepia(${lerp(0, 0.5, t)})`,
        `contrast(${lerp(1, 1.15, t)})`,
        `saturate(${lerp(1, 0.75, t)})`,
        `brightness(${lerp(1, 0.95, t)})`,
      ].join(" ");
    },
  },
  {
    id: "polaroid",
    name: "Polaroid",
    icon: "camera",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 0.8)],
    apply: (p) => {
      const t = p.intensity ?? 0.8;
      return [
        `sepia(${lerp(0, 0.25, t)})`,
        `saturate(${lerp(1, 0.7, t)})`,
        `contrast(${lerp(1, 0.95, t)})`,
        `brightness(${lerp(1, 1.05, t)})`,
      ].join(" ");
    },
  },
  {
    id: "bw",
    name: "B&W",
    icon: "circle-dashed",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 1)],
    apply: (p) => {
      const t = p.intensity ?? 1;
      return `grayscale(${t}) contrast(${lerp(1, 1.2, t)})`;
    },
  },
  {
    id: "faded",
    name: "Faded",
    icon: "cloud",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 0.7)],
    apply: (p) => {
      const t = p.intensity ?? 0.7;
      return `saturate(${lerp(1, 0.45, t)}) contrast(${lerp(1, 0.82, t)}) brightness(${lerp(1, 1.05, t)})`;
    },
  },
  {
    id: "punchy",
    name: "Punchy",
    icon: "zap",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 0.8)],
    apply: (p) => {
      const t = p.intensity ?? 0.8;
      return `saturate(${lerp(1, 1.5, t)}) contrast(${lerp(1, 1.2, t)})`;
    },
  },
  {
    id: "cool",
    name: "Cool",
    icon: "snowflake",
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, 0.7)],
    apply: (p) => {
      const t = p.intensity ?? 0.7;
      return `hue-rotate(${lerp(0, 15, t)}deg) saturate(${lerp(1, 0.9, t)}) brightness(${lerp(1, 0.97, t)})`;
    },
  },

  .../** @type {Array<{ id: string, name: string, icon: string, def: number, css: (t: number) => string }>} */ ([
    { id: "cinematic", name: "Cinematic", icon: "clapperboard", def: 0.8, css: (t) => `contrast(${lerp(1, 1.3, t)}) saturate(${lerp(1, 0.85, t)}) brightness(${lerp(1, 0.92, t)}) hue-rotate(${lerp(0, -8, t)}deg)` },
    { id: "noir", name: "Noir", icon: "moon", def: 1, css: (t) => `grayscale(${t}) contrast(${lerp(1, 1.4, t)}) brightness(${lerp(1, 0.85, t)})` },
    { id: "teal-orange", name: "Teal & Orange", icon: "contrast", def: 0.8, css: (t) => `contrast(${lerp(1, 1.2, t)}) saturate(${lerp(1, 1.3, t)}) sepia(${lerp(0, 0.1, t)}) hue-rotate(${lerp(0, -10, t)}deg)` },
    { id: "golden-hour", name: "Golden Hour", icon: "sun", def: 0.8, css: (t) => `sepia(${lerp(0, 0.35, t)}) saturate(${lerp(1, 1.3, t)}) brightness(${lerp(1, 1.05, t)}) contrast(${lerp(1, 1.05, t)}) hue-rotate(${lerp(0, -6, t)}deg)` },
    { id: "sunset", name: "Sunset", icon: "sunset", def: 0.8, css: (t) => `sepia(${lerp(0, 0.45, t)}) saturate(${lerp(1, 1.6, t)}) brightness(${lerp(1, 0.95, t)}) hue-rotate(${lerp(0, -12, t)}deg)` },
    { id: "dusk", name: "Dusk", icon: "cloud-moon", def: 0.8, css: (t) => `brightness(${lerp(1, 0.85, t)}) contrast(${lerp(1, 1.15, t)}) saturate(${lerp(1, 1.1, t)}) sepia(${lerp(0, 0.1, t)}) hue-rotate(${lerp(0, -15, t)}deg)` },
    { id: "moody", name: "Moody", icon: "cloud", def: 0.8, css: (t) => `contrast(${lerp(1, 1.25, t)}) saturate(${lerp(1, 0.7, t)}) brightness(${lerp(1, 0.85, t)})` },
    { id: "matte", name: "Matte", icon: "square", def: 0.8, css: (t) => `contrast(${lerp(1, 0.85, t)}) brightness(${lerp(1, 1.08, t)}) saturate(${lerp(1, 0.9, t)}) sepia(${lerp(0, 0.08, t)})` },
    { id: "vivid", name: "Vivid", icon: "flame", def: 0.8, css: (t) => `saturate(${lerp(1, 1.7, t)}) contrast(${lerp(1, 1.15, t)}) brightness(${lerp(1, 1.02, t)})` },
    { id: "neon", name: "Neon", icon: "lightbulb", def: 0.8, css: (t) => `saturate(${lerp(1, 2.6, t)}) contrast(${lerp(1, 1.4, t)}) brightness(${lerp(1, 1.08, t)})` },
    { id: "cyberpunk", name: "Cyberpunk", icon: "zap", def: 0.8, css: (t) => `saturate(${lerp(1, 2.2, t)}) contrast(${lerp(1, 1.25, t)}) brightness(${lerp(1, 0.95, t)}) hue-rotate(${lerp(0, 30, t)}deg)` },
    { id: "tropical", name: "Tropical", icon: "leaf", def: 0.8, css: (t) => `saturate(${lerp(1, 1.6, t)}) contrast(${lerp(1, 1.1, t)}) brightness(${lerp(1, 1.03, t)}) hue-rotate(${lerp(0, -5, t)}deg)` },
    { id: "aqua", name: "Aqua", icon: "droplets", def: 0.7, css: (t) => `hue-rotate(${lerp(0, 12, t)}deg) saturate(${lerp(1, 1.3, t)}) brightness(${lerp(1, 1.03, t)})` },
    { id: "frost", name: "Frost", icon: "snowflake", def: 0.7, css: (t) => `saturate(${lerp(1, 0.7, t)}) brightness(${lerp(1, 1.12, t)}) contrast(${lerp(1, 0.92, t)}) hue-rotate(${lerp(0, 12, t)}deg)` },
    { id: "desert", name: "Desert", icon: "sun-dim", def: 0.8, css: (t) => `sepia(${lerp(0, 0.5, t)}) saturate(${lerp(1, 1.4, t)}) contrast(${lerp(1, 1.1, t)}) hue-rotate(${lerp(0, -15, t)}deg)` },
    { id: "film", name: "Film", icon: "film", def: 0.8, css: (t) => `sepia(${lerp(0, 0.2, t)}) contrast(${lerp(1, 1.1, t)}) saturate(${lerp(1, 0.95, t)}) brightness(${lerp(1, 0.98, t)})` },
    { id: "faded-film", name: "Faded Film", icon: "cloud-fog", def: 0.7, css: (t) => `contrast(${lerp(1, 0.8, t)}) saturate(${lerp(1, 0.6, t)}) brightness(${lerp(1, 1.08, t)}) sepia(${lerp(0, 0.15, t)})` },
    { id: "lomo", name: "Lomo", icon: "aperture", def: 0.8, css: (t) => `saturate(${lerp(1, 1.8, t)}) contrast(${lerp(1, 1.3, t)}) sepia(${lerp(0, 0.2, t)}) hue-rotate(${lerp(0, -8, t)}deg)` },
    { id: "dreamy", name: "Dreamy", icon: "sparkles", def: 0.7, css: (t) => `brightness(${lerp(1, 1.12, t)}) contrast(${lerp(1, 0.85, t)}) saturate(${lerp(1, 1.2, t)}) sepia(${lerp(0, 0.12, t)})` },
    { id: "mono-warm", name: "Mono Warm", icon: "circle-dashed", def: 1, css: (t) => `grayscale(${t}) sepia(${lerp(0, 0.3, t)}) contrast(${lerp(1, 1.1, t)}) brightness(${lerp(1, 0.95, t)})` },
  ]).map((l) => ({
    id: l.id,
    name: l.name,
    icon: l.icon,
    category: "look",
    appliesTo: "any",
    params: [range("intensity", "Intensity", 0, 1, 0.01, l.def)],
    apply: (/** @type {Record<string, number>} */ p) => l.css(p.intensity ?? l.def),
  })),
];

const REGISTRY = new Map(FILTERS.map((f) => [f.id, f]));

export const allFilters = () => FILTERS;
/** @param {string} id */
export const getFilter = (id) => REGISTRY.get(id);

/**
 * @param {string} clipType
 * @param {string} [category]
 */
export const filtersFor = (clipType, category) => {
  const out = [];
  for (const f of FILTERS) {
    if (category && f.category !== category) continue;
    if (f.appliesTo !== "any" && !f.appliesTo.includes(clipType)) continue;
    out.push(f);
  }
  return out;
};

/** @param {string} id */
export const filterDefaultParams = (id) => {
  const def = REGISTRY.get(id);
  if (!def) return {};
  const out = /** @type {Record<string, number>} */ ({});
  for (const p of def.params || []) out[p.key] = /** @type {number} */ (p.default);
  return out;
};

export const FILTER_CATEGORIES = [
  { id: "adjust", label: "Adjust", icon: "sliders-horizontal" },
  { id: "color", label: "Color", icon: "palette" },
  { id: "look", label: "Look", icon: "sparkles" },
  { id: "effect", label: "Effect", icon: "wand" },
];
