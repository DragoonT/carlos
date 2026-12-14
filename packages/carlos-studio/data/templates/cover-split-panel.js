import { colorBg, image, rect, slideTemplate, text } from "./parts/slide.js";

const TOP_HALF = { x: 0.5, y: 0.275, w: 1, h: 0.55, anchor: "center" };

export default slideTemplate({
  id: "cover/split-panel",
  role: "cover",
  name: "Split panel",
  description: "Photo on top, warm paper panel below with a serif headline and supporting line.",
  tags: ["light", "photo", "editorial"],
  defaults: { title: "Your headline here", accent: "#b4843c" },
  layers: [
    colorBg("bg", { color: "#f1e9dd" }),
    image("photo", TOP_HALF, { showIf: "photoUri", bind: { src: "photoUri" }, fit: "cover", panFrom: { scale: 1.02, x: 0, y: 0 }, panTo: { scale: 1.06, x: 0, y: 0 } }),
    rect("photo-slot", TOP_HALF, { showIf: "!photoUri", color: "#cbbfa8", cornerRadius: 0 }),
    text("title", "{title}", {
      y: 0.7, w: 0.78, fontFamily: "token:font.heading|Playfair Display", fontWeight: 600, fontSize: 72, color: "#2d2a24",
      highlight: [{ match: "highlight", style: { color: "{accent}" }, set: { highlightColor: "{accent}" } }],
    }),
    text("subtitle", "{subtitle}", { showIf: "subtitle", y: 0.84, w: 0.68, fontWeight: 400, fontSize: 28, color: "#6b7280" }),
    text("handle", "{handle|at}", { showIf: "handle", y: 0.94, w: 0.5, fontFamily: "token:font.body|Space Mono", fontWeight: 400, fontSize: 22, color: "#8a8174" }),
  ],
});
