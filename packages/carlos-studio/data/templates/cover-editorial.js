import { backdropPhoto, colorBg, FULL, photoScrim, rect, slideTemplate, text } from "./parts/slide.js";

const MONO = "token:font.body|Space Mono";

/** @param {string} id @param {number} y */
const rule = (id, y) => rect(id, { x: 0.5, y, w: 0.84, h: 2 / 1440, anchor: "center" }, { color: "#ffffff", cornerRadius: 0, opacity: 0.5 });

export default slideTemplate({
  id: "cover/editorial",
  role: "cover",
  name: "Editorial",
  description: "Magazine front page: full-bleed photo, small-caps eyebrow, serif headline, brand bars top and bottom.",
  tags: ["dark", "photo", "editorial"],
  defaults: { title: "Your headline here" },
  layers: [
    backdropPhoto("bg-photo", { showIf: "photoUri" }),
    rect("dim", FULL, { showIf: "photoUri", opacity: 0.5, color: "#000000", cornerRadius: 0 }),
    photoScrim("scrim", 0.42, { showIf: "photoUri" }),
    colorBg("bg", { showIf: "!photoUri", gradient: { from: "#46350d", to: "#0a0a0a", angle: 165 }, bind: { "gradient.from": "accent|darken:0.72" }, rotation: 0, opacity: 1 }),
    text("brand", "{brand|upper}", { showIf: "brand", x: 0.08, y: 0.05, w: 0.5, align: "left", fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 4 }),
    text("handle", "{handle|at}", { showIf: "handle", x: 0.92, y: 0.05, w: 0.5, align: "right", fontFamily: MONO, fontWeight: 400, fontSize: 24, letterSpacing: 2 }),
    rule("rule-top", 0.085),
    text("eyebrow", "{eyebrow|upper}", { showIf: "eyebrow", y: 0.3, fontWeight: 700, fontSize: 26, color: "#FABD2F", letterSpacing: 6, bind: { color: "accent" } }),
    text("title", "{title}", { y: 0.44, w: 0.84, fontFamily: "token:font.heading|Playfair Display", fontWeight: 700, fontSize: 112 }),
    text("subtitle", "{subtitle|upper}", { showIf: "subtitle", y: 0.62, w: 0.74, fontWeight: 500, fontSize: 26, color: "#e5e7eb", letterSpacing: 2 }),
    rule("rule-bottom", 0.915),
    text("footer", "{brand||handle|upper|default:' '}", { keep: true, x: 0.08, y: 0.945, w: 0.6, align: "left", fontFamily: MONO, fontWeight: 400, fontSize: 22, letterSpacing: 2 }),
    text("page", "SLIDE 01", { x: 0.92, y: 0.945, w: 0.4, align: "right", fontFamily: MONO, fontWeight: 400, fontSize: 22, letterSpacing: 2 }),
  ],
});
