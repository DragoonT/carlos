import { darkBackdrop, NO_SHADOW, rect, slideTemplate, text } from "./parts/slide.js";
import { ACCENT, CREAM, TIP_DEFAULTS } from "./parts/tips.js";

const W = 1080;
const H = 1440;
const LEFT = 0.09;
const TOP = 0.36;

export default slideTemplate({
  id: "item/tip",
  role: "item",
  name: "Tip (text)",
  description: "Big accent number + headline + paragraph body on a flat gruvbox panel. For text-heavy advice carousels.",
  tags: ["dark", "numbered", "text"],
  defaults: TIP_DEFAULTS,
  layers: [
    ...darkBackdrop({ dim: 0.62, scrim: 0.42, video: false, customGradient: true }),
    text("n", "{n}", {
      x: LEFT, y: 0.21, w: 0, align: "left", fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 120, ...ACCENT,
      shadowColor: "rgba(0,0,0,0.5)", shadowBlur: 10, shadowOffsetY: 4,
    }),
    rect("rule", { x: (W * LEFT + 90) / W, y: 0.305, w: 150 / W, h: 8 / H, anchor: "center" }, { cornerRadius: 4, ...ACCENT }),
    { id: "copy", type: "group", name: "Copy", stack: { y: TOP, anchor: "top" } },
    text("title", "{title}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.84, align: "left", fontFamily: "token:font.heading|Sora", fontSize: 52, ...CREAM,
      shadowColor: "rgba(0,0,0,0.5)", shadowBlur: 8, shadowOffsetY: 3, flow: { charWidth: 0.55, leading: 1.15, after: 30 },
    }),
    text("detail", "{detail}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.84, align: "left", fontFamily: "token:font.body|Manrope", fontWeight: 500, fontSize: 35,
      color: "#d5c4a1", bind: { color: "detailColor" },
      shadowColor: "rgba(0,0,0,0.5)", shadowBlur: 6, shadowOffsetY: 2, flow: { charWidth: 0.5, leading: 1.32 },
    }),
    text("page", "{n} / {pageCount}", { showIf: "pageCount", x: LEFT, y: 0.87, w: 0, align: "left", fontFamily: "token:font.body|Manrope", fontWeight: 700, fontSize: 22, ...ACCENT, ...NO_SHADOW }),
  ],
});
