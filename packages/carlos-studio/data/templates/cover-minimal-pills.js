import { colorBg, image, rect, slideTemplate, STILL, text } from "./parts/slide.js";

const INK = "#111111";
const SQUARE = { w: 14 / 1080, h: 14 / 1440, anchor: "center" };

export default slideTemplate({
  id: "cover/minimal-pills",
  role: "cover",
  name: "Minimal pills",
  description: "Light canvas, huge serif headline with the key phrase as an inline accent pill, design-tool header and footer rows.",
  tags: ["light", "type"],
  defaults: { title: "Your headline here", accent: "#2563eb", brand: "STUDIO" },
  layers: [
    colorBg("bg", { color: "#fafafa" }),
    text("brand", "{brand|upper}", { x: 0.08, y: 0.06, w: 0.4, align: "left", fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }),
    text("like", "LIKE", { y: 0.06, w: 0.2, fontWeight: 600, fontSize: 24, color: INK, letterSpacing: 3 }),
    text("save", "SAVE", { x: 0.92, y: 0.06, w: 0.2, align: "right", fontWeight: 600, fontSize: 24, color: INK, letterSpacing: 3 }),
    rect("square-1", { x: 0.86, y: 0.13, ...SQUARE }, { color: INK, cornerRadius: 0 }),
    rect("square-2", { x: 0.93, y: 0.13, ...SQUARE }, { color: INK, cornerRadius: 0 }),
    text("title", "{title}", {
      y: 0.45, w: 0.84, fontFamily: "token:font.heading|Playfair Display", fontWeight: 600, fontSize: 96, color: INK,
      highlight: [{ match: "highlight", style: { color: "#ffffff", bgColor: "{accent}", fontWeight: 700 }, set: { highlightColor: "{accent}" } }],
    }),
    text("subtitle", "{subtitle}", { showIf: "subtitle", y: 0.72, w: 0.7, fontWeight: 500, fontSize: 30, color: "#374151" }),
    text("footer-left", "START SMALL.\nSTAY CONSISTENT.", { x: 0.08, y: 0.92, w: 0.4, align: "left", fontWeight: 600, fontSize: 24, color: INK, letterSpacing: 1 }),
    text("footer-right", "START NOW,\nIMPROVE LATER.", { x: 0.92, y: 0.92, w: 0.4, align: "right", fontWeight: 800, fontSize: 24, color: INK, letterSpacing: 1 }),
    image("sticker", { x: 0.84, y: 0.18, w: 0.16, h: 0.12, anchor: "center" }, { showIf: "stickers", bind: { src: "stickers|first" }, fit: "contain", ...STILL, rotation: 6 }),
  ],
});
