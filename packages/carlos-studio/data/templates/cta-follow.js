import { darkBackdrop, slideTemplate, text } from "./parts/slide.js";

export default slideTemplate({
  id: "cta/follow",
  role: "cta",
  name: "Follow pitch",
  description: "Value-promise kicker, big FOLLOW @handle with the handle in accent, follow button pill and a save nudge. Photo or gradient background.",
  tags: ["dark", "photo"],
  defaults: { text: "For more ways to travel smarter", handle: "yourhandle", saveNote: "and save this post for your next trip 🔖", accent: "#FABD2F" },
  layers: [
    ...darkBackdrop({ dim: 0.45, scrim: 0.42, video: false, customGradient: true }),
    text("text", "{text}", { y: 0.56, w: 0.8, fontWeight: 700, fontSize: 36, color: "#e5e7eb", bind: { color: "titleColor" } }),
    text("follow", "FOLLOW @{handle|bare|upper}", {
      y: 0.675, w: 0.88, fontFamily: "token:font.heading|Anton", fontWeight: 400, fontSize: 88, highlightColor: "#FABD2F",
      spans: [{ text: "FOLLOW " }, { text: "@{handle|bare|upper}", color: "#FABD2F" }],
      bind: { color: "titleColor", highlightColor: "accent", "spans.1.color": "accent" },
    }),
    text("button", "Follow", { y: 0.8, w: 0, fontSize: 36, color: "#111111", bgColor: "#FABD2F", bgPadding: 34, bgRadius: 999, bind: { bgColor: "accent" } }),
    text("save", "{saveNote}", { y: 0.85, w: 0.8, fontWeight: 500, fontSize: 30, color: "#cbd5e1", bind: { color: "titleColor" } }),
  ],
});
