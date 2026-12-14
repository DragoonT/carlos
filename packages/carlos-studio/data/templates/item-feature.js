import { ANIMATED_WITH_VIDEO, darkBackdrop, rect, slideTemplate, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;
const LEFT = 0.09;
const TOP = 0.4;
const MONTSERRAT = "token:font.heading|Montserrat";

export default slideTemplate({
  id: "item/feature",
  role: "item",
  name: "Feature (video, long body)",
  description: "Faded number + kicker + highlighted headline + emphasized paragraph over a darkened video. For text-rich listicles.",
  tags: ["dark", "video", "numbered"],
  defaults: { accent: "#fabd2f" },
  when: ANIMATED_WITH_VIDEO,
  layers: [
    ...darkBackdrop({ dim: 0.5, scrim: 0.28, customGradient: true }),
    text("n", "{n}", {
      showIf: "n", x: 0.94, y: 0.235, w: 0, align: "right", fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 300, opacity: 0.16,
      shadowColor: "rgba(0,0,0,0.4)", shadowBlur: 14, shadowOffsetY: 4,
    }),
    { id: "copy", type: "group", name: "Copy", stack: { y: TOP, anchor: "top" } },
    rect("eyebrow-square", { x: (LEFT * W + 8) / W, y: TOP, w: 16 / W, h: 16 / H, anchor: "center" }, {
      parentId: "copy", showIf: "eyebrow", color: "#fabd2f", cornerRadius: 3, bind: { color: "accent" }, attach: { to: "eyebrow" },
    }),
    text("eyebrow", "{eyebrow|upper}", {
      parentId: "copy", showIf: "eyebrow", x: LEFT + 36 / W, y: TOP, w: 0.8, align: "left", fontFamily: "token:font.body|Space Mono", fontWeight: 700, fontSize: 24,
      letterSpacing: 2, color: "#fabd2f", shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 6, shadowOffsetY: 2,
      bind: { color: "accent" }, flow: { height: 24 * 1.15, after: 30 },
    }),
    text("title", "{title}", {
      parentId: "copy", x: LEFT, y: TOP, w: 0.86, align: "left", fontFamily: MONTSERRAT, fontWeight: 800, fontSize: 60,
      shadowColor: "rgba(0,0,0,0.7)", shadowBlur: 12, shadowOffsetY: 4,
      highlight: [{ match: "highlight", style: { color: "{accent}" } }],
      flow: { charWidth: 0.55, leading: 1.12, after: 14 },
    }),
    rect("rule", { x: (W * LEFT + 55) / W, y: TOP, w: 110 / W, h: 8 / H, anchor: "center" }, {
      parentId: "copy", color: "#fabd2f", cornerRadius: 4, bind: { color: "accent" }, flow: { height: 12, after: 28 },
    }),
    text("body", "{text}", {
      parentId: "copy", repeat: { over: "bodyParts", as: "part" },
      x: LEFT, y: TOP, w: 0.86, align: "left", fontFamily: MONTSERRAT, fontWeight: 500, fontSize: 33,
      shadowColor: "rgba(0,0,0,0.65)", shadowBlur: 8, shadowOffsetY: 2,
      bind: { spans: "spans" }, flow: { charWidth: 0.5, leading: 1.3, after: 24 },
    }),
    text("handle", "{handle|at}", {
      showIf: "handle", x: LEFT, y: 0.875, w: 0, align: "left", fontFamily: MONTSERRAT, fontWeight: 700, fontSize: 22, color: "#fabd2f",
      shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 6, shadowOffsetY: 2, bind: { color: "accent" },
    }),
  ],
});
