import { ANIMATED_WITH_VIDEO, darkBackdrop, icon, rect, slideTemplate, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;
const MONTSERRAT = "token:font.heading|Montserrat";

export default slideTemplate({
  id: "cover/bold-highlight",
  role: "cover",
  name: "Bold highlight",
  description: "Uppercase hook with key words in gold highlight-boxes, brand pill, circular arrow, over a video.",
  tags: ["dark", "video", "bold"],
  defaults: { accent: "#fabd2f" },
  when: ANIMATED_WITH_VIDEO,
  layers: [
    ...darkBackdrop({ dim: 0.5, scrim: 0.34 }),
    rect("accent-tab", { x: (W + 60) / W, y: 0.42, w: 200 / W, h: 300 / H, anchor: "center" }, { color: "#fabd2f", cornerRadius: 44, opacity: 0.85, bind: { color: "accent" } }),
    text("brand", "{brand}", {
      showIf: "brand", x: 0.08, y: 0.135, w: 0, align: "left", fontFamily: MONTSERRAT, fontSize: 26,
      color: "#111111", bgColor: "#fabd2f", bgPadding: 20, bgRadius: 999, bind: { bgColor: "accent" },
    }),
    text("eyebrow", "{eyebrow|upper}", {
      showIf: "eyebrow", x: 0.08, y: 0.6, w: 0, align: "left", fontFamily: MONTSERRAT, fontSize: 30, letterSpacing: 3, color: "#fabd2f",
      shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 10, shadowOffsetY: 2,
      bind: { color: "accent" }, attach: { to: "hook", edge: "top", offset: -0.035 },
    }),
    { id: "hook-stack", type: "group", name: "Hook", stack: { y: 0.73, anchor: "bottom" } },
    text("hook", "{title}", {
      parentId: "hook-stack", x: 0.08, y: 0.73, w: 0.92, align: "left", fontFamily: MONTSERRAT, fontWeight: 900, fontSize: 70, textTransform: "uppercase",
      shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 16, shadowOffsetY: 5,
      bind: { spans: "titleSpans" },
      when: [{ if: "titleSpans", set: { text: "" } }],
      highlight: [{ match: "highlight", style: { color: "#111111", bgColor: "{accent}", bgRadius: 14 } }],
      flow: { charWidth: 0.56, leading: 1.18 },
    }),
    text("subtitle", "{subtitle}", {
      showIf: "subtitle", x: 0.08, y: 0.8, w: 0.82, align: "left", fontFamily: MONTSERRAT, fontWeight: 600, fontSize: 38,
      shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 10, shadowOffsetY: 2,
    }),
    { id: "ring", type: "shape", shape: "ellipse", start: 0, duration: 1000, box: { x: 0.88, y: 0.85, w: 88 / W, h: 88 / H, anchor: "center" }, color: "transparent", borderColor: "#ffffff", borderWidth: 3, rotation: 0, opacity: 0.95 },
    icon("arrow", "arrow-right", { x: 0.88, y: 0.85, w: 40 / W, h: 40 / H, anchor: "center" }, { color: "#ffffff", fill: false, strokeWidth: 3, opacity: 0.95 }),
  ],
});
