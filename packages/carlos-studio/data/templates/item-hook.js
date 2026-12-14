import { ANIMATED_WITH_VIDEO, darkBackdrop, icon, slideTemplate, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;
const MONTSERRAT = "token:font.heading|Montserrat";

export default slideTemplate({
  id: "item/hook",
  role: "item",
  name: "Hook (minimal)",
  description: "Short uppercase hook over a full-bleed background with a 'read the caption' pointer. Depth lives in the per-slide caption.",
  tags: ["dark", "video", "bold"],
  defaults: { accent: "#fabd2f" },
  when: ANIMATED_WITH_VIDEO,
  layers: [
    ...darkBackdrop({ dim: 0.42, scrim: 0.45 }),
    text("hook", "{title}", {
      x: 0.08, y: 0.62, w: 0.86, align: "left", fontFamily: MONTSERRAT, fontWeight: 900, fontSize: 86, textTransform: "uppercase",
      shadowColor: "rgba(0,0,0,0.65)", shadowBlur: 18, shadowOffsetY: 5,
      bind: { spans: "titleSpans" },
      when: [{ if: "titleSpans", set: { text: "" } }],
      highlight: [{ match: "highlight", style: { color: "#111111", bgColor: "{accent}", bgRadius: 14 } }],
    }),
    icon("pointer-arrow", "chevron-down", { x: 0.08 + 17 / W, y: 0.85, w: 34 / W, h: 34 / H, anchor: "center" }, {
      showIf: "captionPointer", color: "#fabd2f", fill: false, strokeWidth: 3, opacity: 0.95, bind: { color: "accent" },
    }),
    text("pointer", "READ THE CAPTION", {
      showIf: "captionPointer", x: 0.08 + 46 / W, y: 0.853, w: 0, align: "left", fontFamily: MONTSERRAT, fontSize: 22, color: "#fabd2f", letterSpacing: 2,
      shadowColor: "rgba(0,0,0,0.6)", shadowBlur: 8, shadowOffsetY: 2, bind: { color: "accent" },
    }),
  ],
});
