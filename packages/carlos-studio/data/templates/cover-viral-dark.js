import { darkBackdrop, rect, slideTemplate, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;
const IX = 42;
const IY = Math.round(0.11 * H);
const L = 56;
const T = 3;

const bracket = (/** @type {string} */ id, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h) =>
  rect(id, { x: x / W, y: y / H, w: w / W, h: h / H, anchor: "center" }, { showIf: "frame", color: "#f4ecd8", cornerRadius: 1, opacity: 0.55, bind: { color: "titleColor" } });

const frame = [[IX, IY, 1, 1], [W - IX, IY, -1, 1], [IX, H - IY, 1, -1], [W - IX, H - IY, -1, -1]].flatMap(([cx, cy, sx, sy], i) => [
  bracket(`frame-${i}-h`, cx + (sx * L) / 2, cy, L, T),
  bracket(`frame-${i}-v`, cx, cy + (sy * L) / 2, T, L),
]);

export default slideTemplate({
  id: "cover/viral-dark",
  role: "cover",
  name: "Viral dark",
  description: "Starter-Story style: dark photo, condensed uppercase hook with the key phrase in accent color, swipe pill, brand chip.",
  tags: ["dark", "photo", "bold"],
  defaults: { title: "Your viral hook here", accent: "#22c55e", serif: "Fraunces", swipeText: "Swipe for the full story →" },
  layers: [
    ...darkBackdrop({ dim: 0.16, scrim: 0.42, video: false, customGradient: true, dimFrom: "overlay" }),
    ...frame,
    text("brand", "{brand}", {
      showIf: "brand", x: 0.9, y: 0.145, w: 0, align: "right", fontSize: 28, color: "#111111", bgColor: "#ffffff", bgPadding: 18, bgRadius: 10,
      when: [{ if: "brandAlign=left", set: { align: "left", "box.x": 0.1 } }],
    }),
    text("eyebrow", "{eyebrow|upper}", {
      showIf: "eyebrow", y: 0.74, w: 0.82, fontSize: 26, letterSpacing: 3, color: "#f4ecd8", bind: { color: "titleColor" },
      attach: { to: "title", edge: "top", offset: -0.06 },
    }),
    rect("eyebrow-rule", { x: 0.5, y: 0.74, w: 56 / W, h: 4 / H, anchor: "center" }, {
      showIf: "eyebrow", color: "#22c55e", cornerRadius: 2, bind: { color: "accent" }, attach: { to: "eyebrow", offset: 0.032 },
    }),
    text("title", "{title|upper}", {
      y: 0.74, w: 0.88, fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 88, highlightColor: "#22c55e",
      shadowColor: "rgba(0,0,0,0.9)", shadowBlur: 24, shadowOffsetX: 5, shadowOffsetY: 7,
      bind: { fontSize: "titleSize", "box.y": "titleY", color: "titleColor", highlightColor: "accent" },
      flow: { charWidth: 0.5, leading: 1.15 },
      highlight: [
        { if: "highlightSerif", match: "highlight|upper", first: true, caseSensitive: true, style: { italic: true, fontFamily: "{serif}" } },
        { if: "!highlightSerif", match: "highlight|upper", style: { color: "{accent}" } },
      ],
    }),
    text("subtitle", "{subtitle}", {
      showIf: "subtitle", y: 0.8, w: 0.82, fontWeight: 700, fontSize: 32, color: "#e5e7eb",
      shadowColor: "rgba(0,0,0,0.85)", shadowBlur: 16, shadowOffsetX: 3, shadowOffsetY: 4,
      bind: { color: "titleColor" }, attach: { to: "title", edge: "bottom", offset: 0.05 },
    }),
    text("swipe", "{swipeText}", { y: 0.86, w: 0.8, fontWeight: 600, fontSize: 30, color: "#e5e7eb", bgColor: "#1f2937", bgPadding: 26, bgRadius: 999 }),
  ],
});
