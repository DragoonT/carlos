import { backdropPhoto, colorBg, FULL, image, photoScrim, rect, slideTemplate, STILL, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;

export default slideTemplate({
  id: "item/magazine",
  role: "item",
  name: "Magazine number",
  description: "Big accent rank number top-left, accent strip, left-aligned title over gradient or photo. Logo variant when logoUri is set.",
  tags: ["dark", "photo", "numbered"],
  defaults: { n: 1 },
  layers: [
    backdropPhoto("bg-photo", { showIf: "photoUri" }),
    rect("dim", FULL, { showIf: "photoUri", opacity: 0.16, color: "#000000", cornerRadius: 0 }),
    photoScrim("scrim", 0.4, { showIf: "photoUri" }),
    colorBg("bg-gradient", {
      showIf: ["!photoUri", "gradient"],
      gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 },
      bind: { "gradient.from": "gradient.from", "gradient.to": "gradient.to", "gradient.angle": "gradient.angle" },
      rotation: 0, opacity: 1,
    }),
    colorBg("bg", {
      showIf: ["!photoUri", "!gradient"],
      gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 },
      bind: { "gradient.from": "accent|darken:0.72" },
      rotation: 0, opacity: 1,
    }),
    text("n", "{n}", {
      x: 0.09, y: 0.21, w: 0, align: "left",
      fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 250, color: "#FABD2F",
      shadowColor: "rgba(0,0,0,0.9)", shadowBlur: 14, shadowOffsetY: 6,
      bind: { color: "accent" },
    }),
    rect("logo-card", { x: 0.845, y: 0.21, w: 210 / W, h: 210 / H, anchor: "center" }, {
      showIf: "logoUri", color: "#ffffff", cornerRadius: 44,
      shadowColor: "rgba(0,0,0,0.4)", shadowBlur: 30, shadowOffsetX: 0, shadowOffsetY: 10,
    }),
    image("logo", { x: 0.845, y: 0.21, w: 0.14, h: 0.112, anchor: "center" }, { showIf: "logoUri", bind: { src: "logoUri" }, fit: "contain", ...STILL }),
    rect("strip", { x: 0.09 + 90 / W, y: 0.75 - (100 * 1.15) / 2 / H - 0.022, w: 180 / W, h: 12 / H, anchor: "center" }, {
      color: "#FABD2F", cornerRadius: 6, bind: { color: "accent" },
      attach: { to: "title", edge: "top", offset: -0.022 },
    }),
    text("title", "{title}", {
      x: 0.09, y: 0.75, w: 0.72, align: "left",
      fontFamily: "token:font.heading|Sora", fontWeight: 800, fontSize: 100, color: "#ffffff",
      shadowColor: "rgba(0,0,0,0.95)", shadowBlur: 12, shadowOffsetY: 5,
      bind: { color: "titleColor" },
      flow: { charWidth: 0.56, leading: 1.15 },
      when: [
        { if: "title|len>14", set: { fontSize: 84 } },
        { if: "title|len>13", set: { "box.y": 0.7 } },
        { if: ["title|len>14", "title|len<17"], set: { "box.y": 0.75 } },
      ],
    }),
    text("detail", "{detail}", {
      x: 0.09, y: 0.845, w: 0.72, align: "left", showIf: "detail",
      fontFamily: "token:font.body|Manrope", fontWeight: 600, fontSize: 38, color: "#e8eaed",
      shadowColor: "rgba(0,0,0,0.9)", shadowBlur: 8, shadowOffsetY: 3,
      bind: { color: "detailColor" },
    }),
  ],
});
