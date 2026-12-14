import { PLACES_LIST, POSTER_META, REEL_META } from "../kinds/videos.js";
import { audioBed, clipChain, darkOverlay, fadeText, posterLayers, posterText } from "./parts/reel.js";

const HOOK = 2500;
const ITEM = 2400;
const ITEMS = 5 * ITEM;
const D = Number(PLACES_LIST.outputs.video.meta.duration);
const CROSSFADE = { type: "crossfade", duration: 500, easing: "easeInOut" };

export default {
  manifest: { id: "places-list", kind: "places-list", name: "Bucket list countdown", description: "Numbered places, one clip each.", tags: ["video", "vertical", "numbered"] },
  files: {
    "video/project.json": { name: "Bucket list countdown", kind: "video" },
    "video/timeline.json": {
      format: "studio/0.1",
      meta: {
        ...REEL_META, duration: D,
        bind: { duration: "totalMs" },
      },
      layers: [
        { id: "bg", type: "color-bg", start: 0, duration: D, color: "#0a0a0a" },
        clipChain({ start: HOOK, duration: ITEMS, transition: CROSSFADE, bind: { start: "hookDurationMs", duration: "itemsMs", out: "itemsMs" } }),
        darkOverlay("overlay", D),
        fadeText("hook", "{hookText}", { duration: HOOK, bind: { duration: "hookDurationMs" } }),
        { id: "place", type: "group", name: "{row.label}", collapsed: true, keep: true, repeat: { over: "rows", as: "row", time: "sequence" } },
        {
          id: "caption", type: "text", parentId: "place", start: HOOK, duration: ITEM, text: "{row.label}",
          fontFamily: "token:font.body|Manrope", fontWeight: 800, fontSize: 56, color: "#ffffff", strokeColor: "#000000", strokeWidth: 10,
          align: "center", rotation: 0, opacity: 1, box: { x: 0.5, y: 0.82, w: 0.85, anchor: "center" },
          animations: [
            { presetId: "slide-in-up", range: "in", params: { duration: 350, distance: 60 } },
            { presetId: "fade-out", range: "out", params: { duration: 300 } },
          ],
          bind: { start: "hookDurationMs", duration: "itemDurationMs" },
          when: [{ if: "row.country", set: { text: "{row.label}\n{row.country}" } }],
        },
        fadeText("cta", "{cta}", { showIf: "cta", start: D - 1800, duration: 1800, y: 0.78, fontSize: 52 }),
        audioBed(D),
      ],
    },
    "poster/project.json": { name: "Bucket list countdown (Poster)", kind: "image" },
    "poster/timeline.json": {
      format: "studio/0.1",
      meta: POSTER_META,
      layers: posterLayers([
        posterText("poster-count", "01 · 02 · 03", { x: 0.5, y: 0.36, w: 0.6, fontFamily: "token:font.body|Manrope", fontWeight: 700, fontSize: 38, color: "token:color.accent|#e0a526" }),
        posterText("poster-hook", "{hookText}", { x: 0.5, y: 0.5, w: 0.8 }),
      ]),
    },
  },
};
