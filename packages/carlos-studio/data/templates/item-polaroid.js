import { blurredPhoto, colorBg, image, rect, slideTemplate, STILL, text } from "./parts/slide.js";

const H = 1440;
const CARD = { w: 720, h: 880, cy: 0.46, inset: 48, bottom: 200 };
const TOP = CARD.cy * H - CARD.h / 2;
const PHOTO_H = CARD.h - CARD.inset - CARD.bottom;
const CAPTION = (TOP + CARD.h - CARD.bottom / 2) / H;

export default slideTemplate({
  id: "item/polaroid",
  role: "item",
  name: "Polaroid print",
  description: "White instant-photo card over a blurred copy of the same photo, handwritten caption.",
  tags: ["dark", "photo"],
  layers: [
    colorBg("bg", { color: "#0a0a0a" }),
    blurredPhoto("bg-photo", { scale: 1.12, blur: 28, brightness: 0.7, bind: { src: "photoUri" } }),
    rect("card", { x: 0.5, y: CARD.cy, w: CARD.w / 1080, h: CARD.h / H, anchor: "center" }, {
      cornerRadius: 0, color: "#ffffff", shadowColor: "rgba(0,0,0,0.35)", shadowBlur: 40, shadowOffsetX: -24, shadowOffsetY: 26,
    }),
    image("photo", { x: 0.5, y: (TOP + CARD.inset + PHOTO_H / 2) / H, w: (CARD.w - CARD.inset * 2) / 1080, h: PHOTO_H / H, anchor: "center" }, {
      fit: "cover", ...STILL, placeholder: { color: "#9ca3af", label: "Drop photo" }, bind: { src: "photoUri" },
    }),
    text("title", "{title}", {
      y: CAPTION, w: 0.55, fontFamily: "token:font.accent|Caveat", fontWeight: 700, fontSize: 66, color: "#1f2937",
      when: [{ if: "detail", set: { "box.y": CAPTION - 0.022 } }],
    }),
    text("detail", "{detail}", { showIf: "detail", y: CAPTION + 0.036, w: 0.52, fontFamily: "token:font.body|Space Mono", fontWeight: 400, fontSize: 26, color: "#6b7280" }),
  ],
});
