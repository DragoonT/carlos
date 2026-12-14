import { colorBg, icon, slideTemplate, text } from "./parts/slide.js";

const TOP = 0.26;

export default slideTemplate({
  id: "item/checklist",
  role: "item",
  name: "Checklist section",
  description: "Heading plus up to five check rows, each with text and an accent proof line.",
  tags: ["dark", "list"],
  defaults: { title: "Section" },
  layers: [
    colorBg("bg", { color: "#1f2937" }),
    text("heading", "{title}", { y: 0.12, fontSize: 76, strokeWidth: 4 }),
    { id: "row", type: "group", name: "Row", repeat: { over: "items", max: 5, place: { spread: { axis: "y", from: TOP, to: 0.88, at: 0.4 } } } },
    icon("row-check", "square-check", { x: 0.1, y: TOP, w: 46 / 1080, h: 46 / 1440, anchor: "center" }, { parentId: "row", color: "#FABD2F", bind: { color: "accent" } }),
    text("row-text", "{text}", { parentId: "row", x: 0.18, y: TOP - 0.018, w: 0.74, align: "left", fontWeight: 700, fontSize: 40 }),
    text("row-proof", "{proof}", { parentId: "row", showIf: "proof", x: 0.18, y: TOP + 0.05, w: 0.74, align: "left", fontWeight: 800, fontSize: 34, color: "#FABD2F", bind: { color: "accent" } }),
  ],
});
