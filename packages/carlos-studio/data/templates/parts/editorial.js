/**
 * The light editorial slide family: a mono kicker with an accent square, a
 * navy headline whose highlighted words turn italic serif, an accent strip
 * and a body, stacked from the top; a brand badge, and either a framed
 * photo or a floating cutout, with a faded watermark word.
 */
import { colorBg, image, NO_SHADOW, rect } from "./slide.js";

const W = 1080;
const H = 1440;
const LEFT = 0.09;

/**
 * A text of the family: left aligned on its middle, flat, no stroke.
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 */
const text = (id, value, { x, y, w, ...props }) => ({
  id, type: "text", start: 0, duration: 1000, rotation: 0, opacity: 1,
  align: "left", baseline: "middle", ...NO_SHADOW,
  text: value,
  box: w ? { x, y, anchor: "center", w } : { x, y, anchor: "center" },
  ...props,
});

/** What the family falls back to when the data leaves a color blank. */
export const EDITORIAL_DEFAULTS = { title: "Your headline here", accent: "#ef8a2b" };

/**
 * The family's layers for one headline size, stacked from `top`.
 * @param {{ headlineSize: number, top: number }} spec
 * @returns {Array<Record<string, unknown>>}
 */
export const editorialLayers = ({ headlineSize, top }) => [
  colorBg("bg", {
    gradient: { from: "#f4ecdd", to: "#f1e3cf", angle: 135 },
    bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to", "gradient.angle": "gradient.angle" },
    rotation: 0, opacity: 1,
  }),
  text("watermark", "{watermark}", {
    showIf: "watermark", x: LEFT, y: 0.81, w: 0,
    fontFamily: "token:font.heading|Sora", fontWeight: 800, fontSize: 300, color: "#22337f", opacity: 0.1,
    bind: { color: "headingColor" },
  }),
  rect("photo-card", { x: 0.72, y: 0.66, w: 470 / W, h: 580 / H, anchor: "center" }, {
    showIf: "photoUri", color: "#ffffff", cornerRadius: 26,
    shadowColor: "rgba(0,0,0,0.22)", shadowBlur: 40, shadowOffsetX: 0, shadowOffsetY: 18,
  }),
  image("photo", { x: 0.72, y: 0.66, anchor: "center", w: (470 - 28) / W, h: (580 - 28) / H }, {
    showIf: "photoUri", bind: { src: "photoUri" }, fit: "cover",
    panFrom: { scale: 1.04, x: 0, y: 0 }, panTo: { scale: 1.08, x: 0, y: 0 },
    placeholder: { color: "#cdd3da", label: "Drop photo" },
  }),
  image("cutout", { x: 0.72, y: 0.7, anchor: "center", w: 0.46, h: 0.4 }, {
    showIf: ["!photoUri", "cutoutUri"], bind: { src: "cutoutUri" }, fit: "contain",
    panFrom: { scale: 1, x: 0, y: 0 }, panTo: { scale: 1, x: 0, y: 0 },
    placeholder: { color: "#00000010", label: " " },
  }),
  { id: "copy", type: "group", name: "Copy", stack: { y: top, anchor: "top" } },
  rect("eyebrow-square", { x: (LEFT * W + 8) / W, y: top, w: 16 / W, h: 16 / H, anchor: "center" }, {
    parentId: "copy", showIf: "eyebrow", color: "#ef8a2b", cornerRadius: 3, bind: { color: "accent" }, attach: { to: "eyebrow" },
  }),
  text("eyebrow", "{eyebrow|upper}", {
    parentId: "copy", x: LEFT + 36 / W, y: top, w: 0.7,
    fontFamily: "token:font.body|Space Mono", fontWeight: 700, fontSize: 24, letterSpacing: 2, color: "#22337f", opacity: 0.85,
    bind: { color: "headingColor" },
    flow: { height: 24 * 1.15, after: 34 },
  }),
  text("headline", "{title}", {
    parentId: "copy", x: LEFT, y: top, w: 0.84,
    fontFamily: "token:font.heading|Sora", fontWeight: 800, fontSize: headlineSize, color: "#22337f",
    bind: { color: "headingColor" },
    when: [{ if: "photoUri", set: { "box.w": 0.56 } }],
    highlight: [{ match: "highlight", style: { color: "{accent}", italic: true, fontFamily: "token:font.heading|Playfair Display", fontWeight: 600 } }],
    flow: { charWidth: 0.56, leading: 1.1, after: 26 },
  }),
  rect("strip", { x: (LEFT * W + 56) / W, y: top, w: 112 / W, h: 10 / H, anchor: "center" }, {
    parentId: "copy", color: "#ef8a2b", cornerRadius: 5, bind: { color: "accent" },
    flow: { height: 12, after: 30 },
  }),
  text("body", "{body}", {
    parentId: "copy", showIf: "body", x: LEFT, y: top, w: 0.64,
    fontFamily: "token:font.body|Manrope", fontWeight: 500, fontSize: 32, color: "#5b6066",
    bind: { color: "bodyColor" },
    when: [{ if: "photoUri", set: { "box.w": 0.5 } }],
    flow: { charWidth: 0.5, leading: 1.3 },
  }),
  text("brand", "{brand}", {
    showIf: "brand", x: LEFT, y: 0.88, w: 0,
    fontFamily: "token:font.body|Manrope", fontWeight: 700, fontSize: 23, color: "#f4ecdd",
    bgColor: "#22337f", bgPadding: 22, bgRadius: 999,
    bind: { color: "badgeFg", bgColor: "badgeBg" },
  }),
];
