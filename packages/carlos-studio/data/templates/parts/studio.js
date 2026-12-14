/**
 * The pure-typography "studio" slide family: cream paper, an editorial
 * serif at mixed weights, a rust accent, a small uppercase brand line, an
 * italic serif kicker, and a footer with the page number and NEXT. An item
 * turns left, centered or right by its page number; its copy is a stack
 * centered on a height that follows the alignment.
 */
import { colorBg, NO_SHADOW } from "./slide.js";

/** @import { TemplateWhen } from "../../../types.ts" */

const LEFT = 0.12;
const RIGHT = 0.88;
const LH = 1.15;
const TWO_BLOCK = "body2||subhead";
const ONE_BLOCK = `!${TWO_BLOCK}`;
const PAGE_TURN = "pageIndex|default:'2'|plus:1|mod:3";

/** What the family falls back to when the data leaves a color or font blank. */
export const STUDIO_DEFAULTS = { accent: "#c0531f", serif: "Fraunces", sans: "Manrope", badgeFg: "#faf6ee" };

/**
 * A text of the family: on its middle, flat, no stroke.
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 */
const text = (id, value, { x, y, w, ...props }) => ({
  id, type: "text", start: 0, duration: 1000, rotation: 0, opacity: 1,
  baseline: "middle", ...NO_SHADOW,
  text: value,
  box: w ? { x, y, anchor: "center", w } : { x, y, anchor: "center" },
  ...props,
});

const COLORS = {
  ink: { color: "#1c1a17", bind: { color: "headingColor" } },
  accent: { color: "#c0531f", bind: { color: "accent" } },
  body: { color: "#33302b", bind: { color: "bodyColor" } },
  muted: { color: "#cd8b6a", bind: { color: "muted" } },
};

/** @param {{ color: string, bind: Record<string, string> }} color @param {"serif" | "sans"} font */
const styled = (color, font) => ({ color: color.color, fontFamily: font === "serif" ? "Fraunces" : "Manrope", bind: { ...color.bind, fontFamily: font } });

const SIDES = {
  left: { align: "left", "box.x": LEFT, "box.w": 0.76 },
  center: { align: "center", "box.x": 0.5, "box.w": 0.66 },
  right: { align: "right", "box.x": RIGHT, "box.w": 0.76 },
};

/**
 * Where an item's or a CTA's copy sits: an item turns with its page number
 * unless it has two blocks; `align` in the data wins.
 * @param {"item" | "cta"} role
 * @returns {TemplateWhen[]}
 */
const sideRules = (role) => [
  ...(role === "item" ? [
    { if: ["!align", ONE_BLOCK, `${PAGE_TURN}=1`], set: SIDES.center },
    { if: ["!align", ONE_BLOCK, `${PAGE_TURN}=2`], set: SIDES.right },
  ] : []),
  { if: "align=left", set: SIDES.left },
  { if: "align=center", set: SIDES.center },
  { if: "align=right", set: SIDES.right },
];

/**
 * The height the copy centers on.
 * @param {"item" | "cta"} role
 * @returns {TemplateWhen[]}
 */
const heightRules = (role) => (role === "cta" ? [] : [
  { if: TWO_BLOCK, set: { "stack.y": 0.44 } },
  { if: [ONE_BLOCK, "align=center"], set: { "stack.y": 0.5 } },
  { if: [ONE_BLOCK, "align=right"], set: { "stack.y": 0.58 } },
  { if: ["!align", ONE_BLOCK, `${PAGE_TURN}=1`], set: { "stack.y": 0.5 } },
  { if: ["!align", ONE_BLOCK, `${PAGE_TURN}=2`], set: { "stack.y": 0.58 } },
]);

const background = () => colorBg("bg", {
  gradient: { from: "#f3efe6", to: "#f3efe6", angle: 135 },
  bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to||gradient.from", "gradient.angle": "gradient.angle" },
  rotation: 0, opacity: 1,
});

const brandLine = () => text("brand", "{brand||eyebrow|upper}", {
  showIf: "brand||eyebrow", x: LEFT, y: 0.12, w: 0.76, align: "left",
  fontWeight: 700, fontSize: 24, letterSpacing: 2, ...styled(COLORS.accent, "sans"),
});

const next = () => text("next", "NEXT", { x: RIGHT, y: 0.88, w: 0.3, align: "right", fontWeight: 700, fontSize: 20, letterSpacing: 2, ...styled(COLORS.accent, "sans") });

/** The cover: the headline, whole or line by line, the note lines on the right, and the pill. */
export const studioCoverLayers = () => [
  background(),
  brandLine(),
  text("title", "{title}", {
    showIf: "!titleLines", x: LEFT, y: 0.41, w: 0.76, align: "left", fontWeight: 600, fontSize: 122, ...styled(COLORS.ink, "serif"),
    highlight: [
      { lines: "first", style: { fontWeight: 700 } },
      { lines: "rest", style: { fontWeight: 400 } },
      { match: "highlight", perLine: true, style: { italic: true, fontFamily: "{serif}", color: "{badgeFg}", bgColor: "{accent}" } },
    ],
  }),
  { id: "title-lines", type: "group", name: "Title lines", stack: { y: 0.4, anchor: "center" } },
  text("title-line", "{text}", {
    parentId: "title-lines", repeat: { over: "titleLines", as: "line" },
    x: LEFT, y: 0.4, w: 0.76, align: "left", fontWeight: 700, fontSize: 122, italic: false, ...styled(COLORS.ink, "serif"),
    bind: { color: "headingColor", fontFamily: "serif", fontSize: "size", fontWeight: "weight", italic: "italic" },
    flow: { wrap: 0, leading: 1.05 },
  }),
  { id: "notes", type: "group", name: "Note", stack: { y: 0.75, anchor: "center" } },
  text("note", "{text}", {
    parentId: "notes", repeat: { over: "noteLines", as: "line" },
    x: RIGHT, y: 0.75, w: 0.6, align: "right", fontWeight: 500, fontSize: 36, italic: true, ...styled(COLORS.accent, "serif"),
    bind: { color: "accent", fontFamily: "serif", fontSize: "size" },
    flow: { wrap: 0, leading: 1.2 },
  }),
  text("pill", "{pillText}", {
    x: RIGHT, y: 0.88, w: 0, align: "right", fontWeight: 700, fontSize: 24, letterSpacing: 1,
    color: "#faf6ee", bgColor: "#c0531f", bgPadding: 24, bgRadius: 999, fontFamily: "Manrope",
    bind: { color: "badgeFg", bgColor: "accent", fontFamily: "sans" },
  }),
];

/**
 * An item or a CTA: the copy stacked on its height and turned to its side,
 * then the footer.
 * @param {"item" | "cta"} role
 */
export const studioCopyLayers = (role) => {
  const sides = sideRules(role);
  const side = { x: LEFT, y: 0.46, w: 0.76, align: "left", parentId: "copy" };
  const twoBlock = /** @param {Record<string, unknown>} set */ (set) => (role === "item" ? [{ if: TWO_BLOCK, set }] : []);
  return [
    background(),
    brandLine(),
    { id: "copy", type: "group", name: "Copy", stack: { y: role === "cta" ? 0.5 : 0.46, anchor: "center" }, when: heightRules(role), bind: { "stack.y": "anchorY" } },
    ...(role === "item" ? [text("kicker", "{eyebrow}", {
      ...side, showIf: "eyebrow", fontWeight: 500, fontSize: 33, italic: true, ...styled(COLORS.muted, "serif"),
      when: sides, flow: { height: 33 * LH, after: 20 },
    })] : []),
    text("title", "{title}", {
      ...side, fontWeight: 600, fontSize: role === "cta" ? 74 : 56, ...styled(COLORS.accent, "serif"),
      when: [...twoBlock({ fontSize: 48 }), ...sides], flow: { charWidth: 0.52, leading: LH, after: 26 },
    }),
    text("body", "{body}", {
      ...side, fontWeight: 400, fontSize: 38, ...styled(COLORS.body, "serif"),
      when: [...twoBlock({ fontSize: 31 }), ...sides], flow: { charWidth: 0.5, leading: LH },
    }),
    text("subhead", "{subhead|upper}", {
      ...side, showIf: "subhead", fontWeight: 700, fontSize: 22, letterSpacing: 2, ...styled(COLORS.accent, "sans"),
      when: sides, flow: { height: 22 * LH, before: 22 },
    }),
    text("body2", "{body2}", {
      ...side, fontWeight: 400, fontSize: 38, ...styled(COLORS.body, "serif"),
      when: [...twoBlock({ fontSize: 31 }), ...sides], flow: { charWidth: 0.5, leading: LH, before: 14 },
    }),
    ...(role === "cta"
      ? [text("footer", "{footer|upper}", { x: LEFT, y: 0.88, w: 0.76, align: "left", fontWeight: 600, fontSize: 20, letterSpacing: 1, opacity: 0.8, ...styled(COLORS.body, "sans") })]
      : [
        text("page", "{pageIndex}", { showIf: "pageIndex", x: LEFT, y: 0.88, w: 0, align: "left", fontWeight: 600, fontSize: 22, ...styled(COLORS.accent, "sans") }),
        next(),
      ]),
  ];
};

/** Two tips, each a block stacked from its own top. */
export const studioComboLayers = () => [
  background(),
  brandLine(),
  { id: "tip", type: "group", name: "Tip", stack: { y: 0.17, anchor: "top" }, repeat: { over: "tips", max: 2, place: { slots: [{ dy: 0 }, { dy: 0.35 }] } } },
  text("tip-kicker", "{eyebrow}", {
    parentId: "tip", showIf: "eyebrow", x: LEFT, y: 0.17, w: 0.76, align: "left", fontWeight: 500, fontSize: 33, italic: true, ...styled(COLORS.muted, "serif"),
    flow: { height: 33 * LH, after: 14 },
  }),
  text("tip-title", "{title}", {
    parentId: "tip", x: LEFT, y: 0.17, w: 0.76, align: "left", fontWeight: 600, fontSize: 50, ...styled(COLORS.accent, "serif"),
    flow: { charWidth: 0.52, leading: LH, after: 14 },
  }),
  text("tip-body", "{body}", {
    parentId: "tip", x: LEFT, y: 0.17, w: 0.76, align: "left", fontWeight: 400, fontSize: 32, ...styled(COLORS.body, "serif"),
    flow: { charWidth: 0.5, leading: LH },
  }),
  next(),
];
