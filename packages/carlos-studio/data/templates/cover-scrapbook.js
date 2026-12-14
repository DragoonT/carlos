import { colorBg, icon, miniPrint, rect, slideTemplate, text } from "./parts/slide.js";

const W = 1080;
const H = 1440;
const INK = "#3a352b";
const GRID = [
  { cx: 0.265, cy: 0.385, r: -4 },
  { cx: 0.735, cy: 0.375, r: 3 },
  { cx: 0.265, cy: 0.73, r: 4 },
  { cx: 0.735, cy: 0.74, r: -3 },
];
const PRINT = { w: 300, h: 340 };
const [FIRST] = GRID;
const round = (/** @type {number} */ n) => Math.round(n * 1e6) / 1e6;

export default slideTemplate({
  id: "cover/scrapbook",
  role: "cover",
  name: "Scrapbook",
  description: "Warm paper, script title, star divider, a 2×2 grid of taped polaroids with place/date labels, and a center note.",
  tags: ["light", "photo", "handwritten"],
  defaults: { title: "Trip", accent: "#b5793a" },
  layers: [
    colorBg("bg", { gradient: { from: "#f2ece0", to: "#e7dbc5", angle: 165 } }),
    { id: "print", type: "group", name: "Print", repeat: { over: "prints", as: "print", min: 4, max: 4, place: { slots: GRID.map((slot) => ({ dx: round(slot.cx - FIRST.cx), dy: round(slot.cy - FIRST.cy) })) } } },
    ...miniPrint("print", {
      cx: FIRST.cx, cy: FIRST.cy, w: PRINT.w, h: PRINT.h, rotation: FIRST.r,
      card: { parentId: "print", cycle: { rotation: GRID.map((slot) => slot.r) } },
      photo: { parentId: "print", bind: { src: "print.photoUri" }, cycle: { rotation: GRID.map((slot) => slot.r) } },
    }),
    rect("print-tape", { x: FIRST.cx, y: round(FIRST.cy - PRINT.h / 2 / H + 0.006), w: 124 / W, h: 34 / H, anchor: "center" }, {
      parentId: "print", color: "rgba(216,198,160,0.55)", cornerRadius: 3, rotation: FIRST.r + 16, cycle: { rotation: GRID.map((slot) => slot.r + 16) },
    }),
    text("print-label", "📍 {print.name|upper}", {
      parentId: "print", showIf: "print.name", x: FIRST.cx, y: round(FIRST.cy + PRINT.h / 2 / H + 0.045), w: 0.3,
      fontFamily: "token:font.heading|Bebas Neue", fontWeight: 400, fontSize: 32, color: INK, bgColor: "#f4ecdd", bgPadding: 16, bgRadius: 8,
      rotation: FIRST.r * 0.4, cycle: { rotation: GRID.map((slot) => slot.r * 0.4) },
      when: [{ if: "print.detail", set: { text: "📍 {print.name|upper}\n{print.detail}" } }],
    }),
    text("eyebrow", "{eyebrow}", { showIf: "eyebrow", x: 0.34, y: 0.085, w: 0.5, fontFamily: "token:font.accent|Caveat", fontWeight: 700, fontSize: 64, color: "#5a4a37", rotation: -6 }),
    text("title", "{title}", {
      y: 0.135, w: 0.9, fontFamily: "token:font.accent|Dancing Script", fontWeight: 700, fontSize: 200, color: "#b5793a", bind: { color: "accent" },
      when: [{ if: "title|len>6", set: { fontSize: 130 } }, { if: "title|lines>1", set: { fontSize: 110 } }, { if: "eyebrow", set: { "box.y": 0.165 } }],
    }),
    text("stars", "★ ★ ★", { y: 0.235, w: 0, fontFamily: "token:font.heading|Fraunces", fontWeight: 400, fontSize: 34, color: INK, letterSpacing: 10 }),
    text("subtitle", "{subtitle}", { showIf: "subtitle", y: 0.55, w: 0.2, fontFamily: "token:font.heading|Fraunces", fontWeight: 800, fontSize: 40, color: INK }),
    icon("plane", "plane", { x: 0.5, y: 0.4, w: 56 / W, h: 56 / H, anchor: "center" }, { color: "#b5793a", rotation: -18, opacity: 0.9, bind: { color: "accent" } }),
    text("handle", "{handle|at}", { showIf: "handle", y: 0.95, w: 0.6, fontFamily: "token:font.body|Space Mono", fontWeight: 400, fontSize: 24, color: INK, opacity: 0.7 }),
  ],
});
