import { colorBg, rect, slideTemplate, text } from "./parts/slide.js";
import { ACCENT, CREAM, FLAT, TIP_DEFAULTS } from "./parts/tips.js";

const H = 1440;
const LEFT = 0.09;
const MONO = "token:font.body|Space Mono";

export default slideTemplate({
  id: "item/tip-combo",
  role: "item",
  name: "Tip combo (two)",
  description: "Two short tips stacked with an accent divider. Number + display headline + one lead line each.",
  tags: ["dark", "numbered", "list"],
  defaults: TIP_DEFAULTS,
  layers: [
    colorBg("bg-gradient", {
      showIf: "gradient", gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 },
      bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to", "gradient.angle": "gradient.angle" }, rotation: 0, opacity: 1,
    }),
    colorBg("bg", { showIf: "!gradient", gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 }, bind: { "gradient.from": "accent|darken:0.72" }, rotation: 0, opacity: 1 }),
    {
      id: "tip", type: "group", name: "Tip", stack: { y: 0.23, anchor: "top" },
      repeat: { over: "tips", as: "tip", min: 1, max: 2, place: { slots: [{ dy: 0 }, { dy: 0.38 }] } },
    },
    text("tip-n", "{n|default:'1'}", { parentId: "tip", showIf: "!$empty", x: LEFT, y: 0.17, w: 0, align: "left", fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 84, ...ACCENT, ...FLAT }),
    text("tip-title", "{title|upper}", {
      parentId: "tip", showIf: "!$empty", x: LEFT, y: 0.23, w: 0.82, align: "left", fontFamily: "token:font.heading|Bebas Neue", fontWeight: 400, fontSize: 54, ...CREAM,
      shadowColor: "rgba(0,0,0,0.35)", shadowBlur: 6, shadowOffsetX: 3, shadowOffsetY: 4, flow: { charWidth: 0.42, leading: 1.04, after: 14 },
    }),
    text("tip-lead", "{lead}", {
      parentId: "tip", showIf: "!$empty", x: LEFT, y: 0.23, w: 0.84, align: "left", fontFamily: "token:font.body|Manrope", fontWeight: 500, fontSize: 30,
      color: "#d5c4a1", bind: { color: "bodyColor" }, ...FLAT, flow: { charWidth: 0.5, leading: 1.3 },
    }),
    rect("divider", { x: 0.5, y: 0.49, w: 0.82, h: 3 / H, anchor: "center" }, { parentId: "tip", showIf: "$i=0", cornerRadius: 2, opacity: 0.5, ...ACCENT }),
    text("pages", "{tips.0.n}–{tips.1.n} / {pageCount}", { showIf: ["pageCount", "tips|len>1"], x: LEFT, y: 0.88, w: 0, align: "left", fontFamily: MONO, fontWeight: 700, fontSize: 22, ...ACCENT, ...FLAT }),
    text("page", "{tips.0.n} / {pageCount}", { showIf: ["pageCount", "tips|len=1"], x: LEFT, y: 0.88, w: 0, align: "left", fontFamily: MONO, fontWeight: 700, fontSize: 22, ...ACCENT, ...FLAT }),
  ],
});
