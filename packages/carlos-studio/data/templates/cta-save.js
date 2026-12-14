import { darkBackdrop, icon, slideTemplate, text } from "./parts/slide.js";

export default slideTemplate({
  id: "cta/save",
  role: "cta",
  name: "Save for later",
  description: "Big bookmark icon, SAVE THIS FOR LATER headline, share nudge and @handle. Photo or gradient background.",
  tags: ["dark", "photo"],
  defaults: { text: "and send it to a friend who needs it", accent: "#FABD2F" },
  layers: [
    ...darkBackdrop({ dim: 0.45, scrim: 0.42, video: false }),
    icon("bookmark", "bookmark", { x: 0.5, y: 0.49, w: 120 / 1080, h: 120 / 1440, anchor: "center" }, { color: "#FABD2F", bind: { color: "accent" } }),
    text("headline", "SAVE THIS\nFOR LATER", { y: 0.65, w: 0.84, fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 96 }),
    text("text", "{text}", { y: 0.79, w: 0.8, fontWeight: 500, fontSize: 34, color: "#cbd5e1" }),
    text("handle", "{handle|at}", { showIf: "handle", y: 0.895, w: 0.6, fontSize: 32, color: "#FABD2F", bind: { color: "accent" } }),
  ],
});
