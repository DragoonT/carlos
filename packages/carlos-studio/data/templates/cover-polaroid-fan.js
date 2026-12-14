import { blurredPhoto, colorBg, icon, miniPrint, rect, slideTemplate, text } from "./parts/slide.js";

const FAN = [{ x: 0.12, r: -5 }, { x: 0.31, r: 3 }, { x: 0.5, r: -2 }, { x: 0.69, r: 4 }, { x: 0.88, r: -3 }];

export default slideTemplate({
  id: "cover/polaroid-fan",
  role: "cover",
  name: "Polaroid fan",
  description: "Display title over a blurred photo with a fan of tilted polaroid prints and a handwritten swipe hint.",
  tags: ["dark", "photo"],
  defaults: { title: "Your hook here" },
  layers: [
    colorBg("bg", { color: "#0a0a0a" }),
    blurredPhoto("bg-photo", { scale: 1.15, blur: 36, brightness: 0.55, bind: { src: "photos||photoUri|last" } }),
    text("title", "{title}", {
      y: 0.24, fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 116,
      flow: { wrap: 0, leading: 1.15 },
      when: [{ if: "title|lines>2", set: { fontSize: 92 } }],
    }),
    rect("underline", { x: 0.5, y: 0.24, w: 0.2, h: 8 / 1440, anchor: "center" }, {
      color: "#FABD2F", cornerRadius: 4, bind: { color: "accent" },
      attach: { to: "title", edge: "bottom", offset: 36 / 1440 },
    }),
    {
      id: "print", type: "group", name: "Print",
      repeat: { over: "photos||photoUri", as: "photo", min: 5, max: 5, place: { slots: FAN.map((p) => ({ dx: Math.round((p.x - FAN[0].x) * 1e6) / 1e6, rotation: p.r })) } },
    },
    ...miniPrint("print", { cx: FAN[0].x, cy: 0.55, w: 188, h: 224, card: { parentId: "print" }, photo: { parentId: "print", bind: { src: "photo" } } }),
    text("swipe", "swipe", { x: 0.44, y: 0.76, w: 0, fontFamily: "token:font.accent|Caveat", fontWeight: 600, fontSize: 76 }),
    icon("swipe-arrow", "chevrons-right", { x: 0.585, y: 0.76, w: 68 / 1080, h: 68 / 1440, anchor: "center" }, { color: "#FABD2F", fill: false, strokeWidth: 3, bind: { color: "accent" } }),
  ],
});
