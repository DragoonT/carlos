const BODY = "token:font.body|Manrope";
const SERIF = "token:font.accent|Playfair Display";
const ACCENT = "token:color.accent|#e0a526";

/**
 * @param {string} id
 * @param {string} value
 * @param {{ x: number, y: number, w: number, [key: string]: unknown }} props
 */
const text = (id, value, { x, y, w, ...props }) => ({ id, type: "text", start: 0, duration: 1000, text: value, color: "#ffffff", align: "center", box: { x, y, w, anchor: "center" }, ...props });

export default {
  manifest: { id: "quote-card-image", kind: "quote-card", name: "Quote card", description: "A typography quote card.", tags: ["type", "square"] },
  files: {
    "card/project.json": { name: "Quote card", kind: "image" },
    "card/timeline.json": {
      format: "studio/0.1",
      meta: { width: 1080, height: 1080, fps: 1, duration: 1000, background: "#0f172a" },
      layers: [
        { id: "bg", type: "color-bg", start: 0, duration: 1000, color: "token:color.secondary|#0f172a" },
        { id: "mark", type: "shape", shape: "icon", icon: "quote", fill: "true", start: 0, duration: 1000, color: ACCENT, box: { x: 0.5, y: 0.22, w: 0.085, h: 0.085, anchor: "center" } },
        text("quote", "{quote}", { x: 0.5, y: 0.5, w: 0.82, fontFamily: SERIF, fontWeight: 600, fontSize: 64, italic: true }),
        text("author", "{author}", { x: 0.5, y: 0.82, w: 0.7, fontFamily: BODY, fontWeight: 500, fontSize: 30, color: ACCENT }),
      ],
    },
  },
};
