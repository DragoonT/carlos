import { blurredPhoto, colorBg, miniPrint, rect, slideTemplate, text } from "./parts/slide.js";

export default slideTemplate({
  id: "cta/standard",
  role: "cta",
  name: "Follow CTA",
  description: "Closing follow/save driver with optional @handle; photo outro variant when photoUri is set.",
  tags: ["dark", "photo"],
  defaults: { text: "Follow for more 🌍" },
  layers: [
    colorBg("bg", { color: "#111827" }),
    blurredPhoto("bg-photo", { showIf: "photoUri", scale: 1.15, blur: 32, brightness: 0.55, bind: { src: "photoUri" } }),
    ...miniPrint("print", { cx: 0.5, cy: 0.34, w: 340, h: 400, rotation: -4, card: { showIf: "photoUri" }, photo: { showIf: "photoUri", bind: { src: "photoUri" } } }),
    text("text", "{text}", {
      y: 0.48, w: 0.84, fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 96,
      when: [{ if: "handle", set: { "box.y": 0.42 } }, { if: "photoUri", set: { fontSize: 92, "box.y": 0.57 } }],
    }),
    rect("underline", { x: 0.5, y: 0.6, w: 0.22, h: 8 / 1440, anchor: "center" }, {
      color: "#FABD2F", cornerRadius: 4, bind: { color: "accent" },
      when: [{ if: "handle", set: { "box.y": 0.54 } }, { if: "photoUri", set: { "box.y": 0.635, "box.w": 0.2 } }],
    }),
    text("handle", "{handle|at}", {
      showIf: "handle", y: 0.62, fontFamily: "token:font.accent|Caveat", fontWeight: 600, fontSize: 54, color: "#FABD2F", bind: { color: "accent" },
      when: [{ if: "photoUri", set: { fontSize: 64, "box.y": 0.71 } }],
    }),
  ],
});
