import { darkBackdrop, slideTemplate, text } from "./parts/slide.js";

const CREAM = { color: "#f4ecd8", bind: { color: "titleColor" } };
const SORA = "token:font.heading|Sora";

export default slideTemplate({
  id: "cta/collab",
  role: "cta",
  name: "Creator collab",
  description: "Eyebrow + headline + @handle + a comment-to-join pill. For partnership / call-for-creators closes.",
  tags: ["dark", "photo"],
  defaults: { text: "We collab with small travel creators", handle: "yourhandle", saveNote: "Comment ‘creator’ to team up", accent: "#fabd2f" },
  layers: [
    ...darkBackdrop({ dim: 0.5, scrim: 0.42, video: false, customGradient: true }),
    text("kicker", "CREATOR PARTNERSHIPS", { y: 0.3, w: 0.82, fontSize: 24, letterSpacing: 3, ...CREAM }),
    text("text", "{text}", { y: 0.43, w: 0.84, fontFamily: SORA, fontSize: 60, ...CREAM }),
    text("handle", "{handle|at}", { y: 0.56, w: 0.84, fontFamily: SORA, fontWeight: 700, fontSize: 36, color: "#fabd2f", bind: { color: "accent" } }),
    text("pill", "{saveNote}", { y: 0.68, w: 0, fontSize: 34, color: "#111111", bgColor: "#fabd2f", bgPadding: 30, bgRadius: 999, bind: { bgColor: "accent" } }),
    text("reply", "We actually reply 🤙", { y: 0.79, w: 0.8, fontWeight: 500, fontSize: 28, ...CREAM }),
  ],
});
