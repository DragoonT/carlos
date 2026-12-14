import { colorBg, rect, slideTemplate, text } from "./parts/slide.js";
import { ACCENT, CREAM, FLAT, TIP_DEFAULTS } from "./parts/tips.js";

const W = 1080;
const H = 1440;
const LEFT = 0.09;
const TOP = 0.265;
const MONO = "token:font.body|Space Mono";

export default slideTemplate({
  id: "item/tip-solo",
  role: "item",
  name: "Tip solo (editorial)",
  description: "One tip, full treatment: faded number, display headline, serif italic lead, sans body, accent shapes.",
  tags: ["dark", "numbered", "text"],
  defaults: TIP_DEFAULTS,
  layers: [
    colorBg("bg-gradient", {
      showIf: "gradient", gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 },
      bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to", "gradient.angle": "gradient.angle" }, rotation: 0, opacity: 1,
    }),
    colorBg("bg", { showIf: "!gradient", gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 }, bind: { "gradient.from": "accent|darken:0.72" }, rotation: 0, opacity: 1 }),
    text("n", "{n}", { x: 0.84, y: 0.44, w: 0, align: "center", fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 560, opacity: 0.08, ...ACCENT, ...FLAT }),
    text("kicker", "TIP {n|pad:2}", { x: LEFT, y: 0.155, w: 0, align: "left", fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, ...ACCENT, ...FLAT }),
    rect("bar", { x: (W * LEFT + 64) / W, y: 0.205, w: 110 / W, h: 8 / H, anchor: "center" }, { cornerRadius: 4, ...ACCENT }),
    { id: "copy", type: "group", name: "Copy", stack: { y: TOP, anchor: "top" } },
    text("title", "{title|upper}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.84, align: "left", fontFamily: "token:font.heading|Bebas Neue", fontWeight: 400, fontSize: 94, ...CREAM,
      shadowColor: "rgba(0,0,0,0.4)", shadowBlur: 8, shadowOffsetX: 4, shadowOffsetY: 5, flow: { charWidth: 0.42, leading: 1.02, after: 28 },
    }),
    text("lead", "{lead}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.8, align: "left", fontFamily: "token:font.heading|Fraunces", italic: true, fontWeight: 500, fontSize: 40, ...ACCENT, ...FLAT,
      flow: { charWidth: 0.5, leading: 1.2, after: 24 },
    }),
    text("body", "{body}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.84, align: "left", fontFamily: "token:font.body|Manrope", fontWeight: 500, fontSize: 33,
      color: "#d5c4a1", bind: { color: "bodyColor" }, ...FLAT, flow: { charWidth: 0.5, leading: 1.34 },
    }),
    text("page", "{n} / {pageCount}", { showIf: "pageCount", x: LEFT, y: 0.88, w: 0, align: "left", fontFamily: MONO, fontWeight: 700, fontSize: 22, ...ACCENT, ...FLAT }),
  ],
});
