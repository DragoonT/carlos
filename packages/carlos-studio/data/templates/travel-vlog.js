import { POSTER_META, REEL_META, TRAVEL_VLOG } from "../kinds/videos.js";
import { audioBed, clipChain, darkOverlay, fadeText, posterLayers, posterText } from "./parts/reel.js";

const D = Number(TRAVEL_VLOG.outputs.video.meta.duration);
const TITLE = 3000;
const INTER = "token:font.body|Inter";

/** @param {string} id @param {number} y */
const posterRule = (id, y) => ({ id, type: "shape", shape: "rect", start: 0, duration: 1000, color: "#ffffff", opacity: 0.85, box: { x: 0.5, y, w: 0.16, h: 0.0035, anchor: "center" } });

export default {
  manifest: { id: "travel-vlog", kind: "travel-vlog", name: "Travel vlog", description: "Title card, chained clips, cinematic transitions.", tags: ["video", "vertical"] },
  files: {
    "video/project.json": { name: "Travel vlog", kind: "video" },
    "video/timeline.json": {
      format: "studio/0.1",
      meta: {
        ...REEL_META, duration: D,
        bind: { duration: "totalMs" },
      },
      layers: [
        { id: "bg", type: "color-bg", start: 0, duration: D, color: "#0a0a0a" },
        clipChain({
          start: 0, duration: D, transition: { type: "horizontal-close", duration: 600, easing: "easeInOut" },
          fit: "cover", blurPadRadius: 28,
          at: { 1: { fit: "blur-pad" } },
          bind: { "transitionIn.type": "transitionType", "transitionOut.type": "transitionType" },
        }),
        darkOverlay("overlay", TITLE, 0.4),
        fadeText("title", "{title}", { duration: TITLE, fontFamily: INTER, fontWeight: 600, fontSize: 56, y: 0.42, inMs: 500 }),
        fadeText("subtitle", "{subtitle}", { duration: TITLE, fontFamily: INTER, fontWeight: 900, fontSize: 96, y: 0.5, inMs: 600 }),
        audioBed(D),
      ],
    },
    "poster/project.json": { name: "Travel vlog (Poster)", kind: "image" },
    "poster/timeline.json": {
      format: "studio/0.1",
      meta: POSTER_META,
      layers: posterLayers([
        posterRule("poster-rule-top", 0.38),
        posterText("poster-title", "{title}", { x: 0.5, y: 0.47, w: 0.8, fontFamily: "token:font.accent|Playfair Display", fontWeight: 600, fontSize: 84 }),
        posterText("poster-subtitle", "{subtitle}", { x: 0.5, y: 0.56, w: 0.7, fontFamily: "token:font.body|Manrope", fontWeight: 500, fontSize: 36, color: "#e2e8f0" }),
        posterRule("poster-rule-bottom", 0.63),
      ], { dim: 0.22, playY: 0.72 }),
    },
  },
};
