import { ANIMATED_WITH_VIDEO, backdropPhoto, backdropVideo, colorBg, FULL, photoScrim, rect, slideTemplate, text, videoScrim } from "./parts/slide.js";

const MEDIA = "videoUri||photoUri";
const PHOTO_ONLY = ["!videoUri", "photoUri"];
const MEDIA_SHADOW = (/** @type {string} */ color, /** @type {number} */ blur, /** @type {number} */ offset) => ({ if: MEDIA, set: { shadowColor: color, shadowBlur: blur, shadowOffsetY: offset } });

export default slideTemplate({
  id: "cover/big-title",
  role: "cover",
  name: "Big title",
  description: "Bold centered hook over a gradient or photo, accent underline.",
  tags: ["dark", "photo"],
  defaults: { title: "Your hook here", accent: "#FABD2F" },
  when: ANIMATED_WITH_VIDEO,
  layers: [
    backdropVideo("bg-video", { showIf: "videoUri" }),
    backdropPhoto("bg-photo", { showIf: PHOTO_ONLY }),
    rect("dim", FULL, { showIf: MEDIA, opacity: 0.5, color: "#000000", cornerRadius: 0 }),
    videoScrim("scrim-video", 0.3, { showIf: "videoUri" }),
    photoScrim("scrim-photo", 0.4, { showIf: PHOTO_ONLY }),
    colorBg("bg", {
      showIf: `!${MEDIA}`,
      gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 },
      bind: { "gradient.from": "accent|darken:0.72" },
      rotation: 0, opacity: 1,
    }),
    text("eyebrow", "{eyebrow}", { y: 0.36, fontSize: 28, color: "#FABD2F", showIf: "eyebrow", bind: { color: "accent" }, when: [{ if: "subtitle", set: { "box.y": 0.3 } }] }),
    text("title", "{title}", {
      y: 0.5, fontSize: 104, strokeWidth: 6,
      when: [{ if: "subtitle", set: { "box.y": 0.42 } }, { if: MEDIA, set: { strokeWidth: 0 } }, MEDIA_SHADOW("rgba(0,0,0,0.7)", 16, 5)],
    }),
    rect("underline", { x: 0.5, y: 0.62, w: 0.22, h: 8 / 1440, anchor: "center" }, {
      color: "#FABD2F", cornerRadius: 4, bind: { color: "accent" }, when: [{ if: "subtitle", set: { "box.y": 0.55 } }],
    }),
    text("subtitle", "{subtitle}", {
      y: 0.64, w: 0.8, fontWeight: 600, fontSize: 40, color: "#cbd5e1", showIf: "subtitle",
      when: [{ if: MEDIA, set: { color: "#f2ece0" } }, MEDIA_SHADOW("rgba(0,0,0,0.6)", 10, 2)],
    }),
    text("note", "{note}", {
      y: 0.86, w: 0.8, fontWeight: 500, fontSize: 26, color: "#94a3b8", showIf: "note",
      when: [{ if: MEDIA, set: { color: "#d8d2c6" } }, MEDIA_SHADOW("rgba(0,0,0,0.6)", 8, 2)],
    }),
  ],
});
