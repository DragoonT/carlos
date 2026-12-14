import { backdropPhoto, colorBg, FULL, photoScrim, rect } from "./parts/slide.js";

const HEADING = "token:font.heading|Manrope";
const BODY = "token:font.body|Manrope";
const META = { width: 1080, height: 1920, fps: 1, duration: 1000, background: "#0f172a" };

/**
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 */
const text = (id, value, { x, y, w, ...props }) => ({ id, type: "text", start: 0, duration: 1000, text: value, color: "#ffffff", align: "center", box: { x, y, w, anchor: "center" }, ...props });

export default {
  manifest: { id: "instagram-story", kind: "story-card", name: "Story card", description: "A 9:16 card with a hook and a detail line.", tags: ["photo", "vertical"] },
  files: {
    "story/project.json": { name: "Story card", kind: "image" },
    "story/timeline.json": {
      format: "studio/0.1",
      meta: META,
      layers: [
        backdropPhoto("bg-photo", { showIf: "photo", bind: { src: "photo" } }),
        rect("dim", FULL, { showIf: "photo", opacity: 0.18, color: "#000000", cornerRadius: 0 }),
        photoScrim("scrim", 0.5, { showIf: "photo" }),
        colorBg("bg", { showIf: "!photo", gradient: { angle: 180, from: "token:color.primary|#0ea5e9", to: "token:color.secondary|#1e3a8a" } }),
        text("hook", "{hook}", { x: 0.5, y: 0.78, w: 0.84, fontFamily: HEADING, fontWeight: 900, fontSize: 104 }),
        text("detail", "{detail}", { x: 0.5, y: 0.88, w: 0.8, fontFamily: BODY, fontWeight: 500, fontSize: 40, color: "#e2e8f0" }),
      ],
    },
  },
};
