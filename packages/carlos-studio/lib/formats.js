/**
 * Central canvas-format registry and export-scale math.
 *
 * Formats are EDIT-TIME canvas decisions (aspect + base size) shared across
 * video, image and carousel projects. Export resolution is a RENDER-TIME
 * uniform scale derived from the project meta: it never changes the aspect.
 */

export const FORMATS = [
  {
    id: "reel",
    label: "Reel / Story / TikTok",
    w: 1080,
    h: 1920,
    hint: "9:16",
    kinds: ["video", "image", "carousel"],
  },
  {
    id: "square",
    label: "Square post",
    w: 1080,
    h: 1080,
    hint: "1:1",
    kinds: ["video", "image", "carousel"],
  },
  {
    id: "portrait",
    label: "Portrait post",
    w: 1080,
    h: 1440,
    hint: "3:4",
    kinds: ["video", "image", "carousel"],
  },
  {
    id: "portrait-45",
    label: "Portrait post (4:5)",
    w: 1080,
    h: 1350,
    hint: "4:5",
    kinds: ["video", "image", "carousel"],
  },
  {
    id: "youtube",
    label: "YouTube",
    w: 1920,
    h: 1080,
    hint: "16:9",
    kinds: ["video", "image"],
  },
  {
    id: "yt-thumb",
    label: "YouTube thumbnail",
    w: 1280,
    h: 720,
    hint: "16:9",
    kinds: ["image"],
  },
  {
    id: "og",
    label: "OG / link preview",
    w: 1200,
    h: 630,
    hint: "1.91:1",
    kinds: ["image"],
  },
  {
    id: "a4",
    label: "A4 print",
    w: 2480,
    h: 3508,
    hint: "300dpi",
    kinds: ["image"],
  },
];

/** @param {string} [kind] */
export const formatsForKind = (kind) =>
  FORMATS.filter((f) => f.kinds.includes(kind || "video"));

/** @param {number} n */
export const evenDim = (n) => Math.max(2, 2 * Math.round(n / 2));

const SHORT_SIDE_TARGETS = [
  { target: 720, label: "720p" },
  { target: 1080, label: "1080p" },
  { target: 1440, label: "2K" },
  { target: 2160, label: "4K" },
];

/**
 * Aspect-preserving export resolution options for the given scene meta.
 * Always includes the project size first; short-side targets that resolve
 * to the same output are skipped.
 *
 * @param {{ width: number, height: number } | undefined} meta
 * @returns {Array<{ id: string, scale: number, width: number, height: number, label: string }>}
 */
export const exportScaleOptions = (meta) => {
  const w = meta?.width || 1080;
  const h = meta?.height || 1920;
  const projectW = evenDim(w);
  const projectH = evenDim(h);
  const options = [
    {
      id: "project",
      scale: 1,
      width: projectW,
      height: projectH,
      label: `Project size (${projectW}×${projectH})`,
    },
  ];
  const shortSide = Math.min(w, h);
  for (const { target, label } of SHORT_SIDE_TARGETS) {
    const scale = target / shortSide;
    const outW = evenDim(w * scale);
    const outH = evenDim(h * scale);
    if (outW === projectW && outH === projectH) continue;
    options.push({
      id: label.toLowerCase(),
      scale,
      width: outW,
      height: outH,
      label: `${label} (${outW}×${outH})`,
    });
  }
  return options;
};

/**
 * Export fps options: project fps passthrough plus the standard rates.
 *
 * @param {{ fps?: number } | undefined} meta
 * @returns {Array<{ id: string, fps: number | null, label: string }>}
 */
export const exportFpsOptions = (meta) => [
  { id: "project", fps: null, label: `Project FPS (${meta?.fps ?? 30})` },
  ...[24, 30, 60]
    .filter((rate) => rate !== meta?.fps)
    .map((rate) => ({ id: String(rate), fps: rate, label: `${rate} fps` })),
];

/** @param {number} a @param {number} b @returns {number} */
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

/** @param {number} w @param {number} h */
export const aspectLabel = (w, h) => {
  if (!w || !h) return "";
  const g = gcd(w, h);
  return `${w / g}:${h / g}`;
};

/** A carousel page as the studio draws one: 3:4, a still. */
export const CAROUSEL_PAGE_META = { width: 1080, height: 1440, fps: 1, duration: 1000, background: "#0a0a0a" };
