import { REEL_META, POSTER_META } from "../kinds/videos.js";
import { audioBed, clipChain, darkOverlay, fadeText, posterLayers, posterText } from "./parts/reel.js";

const D = 18000;
const CROSSFADE = { type: "crossfade", duration: 700, easing: "easeInOut" };

export default {
  manifest: { id: "places-reel", kind: "places-reel", name: "Travel hook reel", description: "One hook over chained clips.", tags: ["video", "vertical"] },
  files: {
    "video/project.json": { name: "Travel hook reel", kind: "video" },
    "video/timeline.json": {
      format: "studio/0.1",
      meta: {
        ...REEL_META, duration: D,
        bind: { duration: "durationMs" },
      },
      layers: [
        { id: "bg", type: "color-bg", start: 0, duration: D, color: "#0a0a0a" },
        clipChain({ start: 0, duration: D, transition: CROSSFADE }),
        darkOverlay("overlay", D),
        fadeText("hook", "{hookText}", { duration: 3000, inMs: 0 }),
        fadeText("part", "part {partNumber}", { showIf: "partNumber", duration: 3000, x: 0.85, y: 0.08, fontSize: 36, w: 0.2 }),
        fadeText("cta", "{cta}", { showIf: "cta", start: D - 1800, duration: 1800, y: 0.78, fontSize: 52 }),
        audioBed(D),
      ],
    },
    "poster/project.json": { name: "Travel hook reel (Poster)", kind: "image" },
    "poster/timeline.json": {
      format: "studio/0.1",
      meta: POSTER_META,
      layers: posterLayers([posterText("poster-hook", "{hookText}", { x: 0.5, y: 0.48, w: 0.8 })]),
    },
  },
};
