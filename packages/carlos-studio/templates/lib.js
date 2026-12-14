/**
 * What the studio still builds in code: a free slug and a slug from a name,
 * a project from an uploaded image, a post caption with the profile folded
 * in, and the fading and numbered captions the travel snippets draw.
 */
import { FORMAT } from "../format/validate-core.js";
import { projectFile } from "../timeline/ops.js";
import { interpolate } from "./doc/markup.js";

/** @import { PositioningMarket } from "../types.ts" */

/**
 * The media library an uploaded image is imported into. The admin phase wires
 * `importToLibrary` to its files store; nothing runs until a caller sets it.
 * @typedef {{ importToLibrary: (args: { blob: Blob, name?: string }) => Promise<{ uri: string }> }} TemplateLibrary
 */
/** @type {TemplateLibrary | null} */
let library = null;

/**
 * Give `scaffoldFromImage` the library that stores an uploaded image.
 * @param {TemplateLibrary} next
 */
export const configureTemplateLibrary = (next) => { library = next; };

/**
 * Fold the active profile into a post caption: interpolates `{handle}` and
 * the positioning market's `{currency}`, `{locale}` and `{audienceRegion}`,
 * and appends the profile's default hashtags that the caption doesn't already
 * include. No profile (or no hashtags) leaves the caption untouched.
 *
 * @param {{ caption?: string, profile?: { handle?: string, defaultHashtags?: string[] } | null, market?: Partial<PositioningMarket> | null }} args
 */
export const composeCaption = ({ caption = "", profile = null, market = null }) => {
  let out = interpolate(caption, {
    handle: profile?.handle ? `@${profile.handle.replace(/^@/, "")}` : "",
    currency: market?.currency || "",
    locale: market?.locale || "",
    audienceRegion: market?.audienceRegion || "",
  });
  const tags = (profile?.defaultHashtags || [])
    .map((t) => `#${String(t).replace(/^#/, "").trim()}`)
    .filter((t) => t.length > 1 && !out.toLowerCase().includes(t.toLowerCase()));
  if (tags.length) out = `${out.trimEnd()}\n${tags.join(" ")}`;
  return out;
};

/** @param {Blob} blob */
const decodeImageDims = async (blob) => {
  if (typeof createImageBitmap === "function") {
    const bmp = await createImageBitmap(blob);
    const out = { width: bmp.width, height: bmp.height };
    bmp.close?.();
    return out;
  }
  return await new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = (e) => { URL.revokeObjectURL(url); reject(e); };
    img.src = url;
  });
};

/**
 * @param {string | undefined} name
 * @param {string} [fallback]
 */
export const slugifyName = (name, fallback = "image") => (name || fallback)
  .replace(/\.[^.]+$/, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 48) || fallback;

/**
 * @param {{ exists: (uri: string) => Promise<boolean> }} fs
 * @param {string} base
 */
export const findFreeSlug = async (fs, base) => {
  if (!(await fs.exists(projectFile(base, "project.json")))) return base;
  for (let i = 2; i < 1000; i++) {
    const candidate = `${base}-${i}`;
    if (!(await fs.exists(projectFile(candidate, "project.json")))) return candidate;
  }
  return `${base}-${Date.now()}`;
};

/**
 * Create a new image project from a Blob (uploaded file). Reads the natural
 * dimensions, imports the file into the shared library, and writes a project
 * sized to match with a single full-frame image layer.
 *
 * @param {{ fs: any, blob: Blob, name?: string }} args
 * @returns {Promise<{ slug: string, width: number, height: number }>}
 */
export const scaffoldFromImage = async ({ fs, blob, name }) => {
  const { width, height } = await decodeImageDims(blob);
  if (!library) throw new Error("scaffoldFromImage needs a library; call configureTemplateLibrary first");
  const asset = await library.importToLibrary({ blob, name });
  const baseSlug = slugifyName(name);
  const slug = await findFreeSlug(fs, baseSlug);
  const displayName = (name || "image").replace(/\.[^.]+$/, "");

  await fs.writeFile(projectFile(slug, "project.json"), JSON.stringify({
    slug, name: displayName, kind: "image",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }, null, 2));

  const timeline = {
    format: FORMAT,
    meta: { width, height, fps: 1, duration: 1000, background: "#000" },
    layers: [
      {
        id: "l1",
        type: "image",
        start: 0,
        duration: 1000,
        src: asset.uri,
        box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" },
        panFrom: { scale: 1, x: 0, y: 0 },
        panTo: { scale: 1, x: 0, y: 0 },
      },
    ],
  };
  await fs.writeFile(projectFile(slug, "timeline.json"), JSON.stringify(timeline, null, 2));

  return { slug, width, height };
};

/**
 * Big bold white text with a stroke that fades in and out: the hook overlay
 * the `travel-hook` snippet draws. A text layer without an id.
 * @param {{ start?: number, duration: number, text: string, fontFamily?: string, fontWeight?: number,
 *   fontSize?: number, color?: string, strokeColor?: string, strokeWidth?: number, x?: number, y?: number,
 *   align?: string, maxWidth?: number, inMs?: number, outMs?: number, [k: string]: unknown }} args
 */
export const fadeText = ({
  start = 0, duration, text,
  fontFamily = "Manrope", fontWeight = 800, fontSize = 78,
  color = "#ffffff", strokeColor = "#000000", strokeWidth = 14,
  x = 0.5, y = 0.36, align = "center", maxWidth = 0.82,
  inMs = 400, outMs = 400,
  ...extra
}) => ({
  type: "text",
  start, duration, text,
  fontFamily, fontWeight, fontSize, color, strokeColor, strokeWidth,
  align, rotation: 0, opacity: 1,
  box: maxWidth ? { x, y, w: maxWidth, anchor: "center" } : { x, y, anchor: "center" },
  animations: [
    ...(inMs > 0 ? [{ presetId: "fade-in", range: "in", params: { duration: inMs } }] : []),
    ...(outMs > 0 ? [{ presetId: "fade-out", range: "out", params: { duration: outMs } }] : []),
  ],
  ...extra,
});

/**
 * A numbered caption, "N. Iceland" with an optional second line, that
 * slides up in and fades out, as the travel snippets draw it.
 * @param {{ start?: number, duration: number, n: number, name: string, country?: string,
 *   fontSize?: number, x?: number, y?: number, inMs?: number, outMs?: number, [k: string]: unknown }} args
 */
export const numberedCaption = ({
  start = 0, duration, n, name, country,
  fontSize = 56, x = 0.5, y = 0.82,
  inMs = 350, outMs = 300,
  ...rest
}) => ({
  type: "text",
  start, duration,
  text: country ? `${n}. ${name}\n${country}` : `${n}. ${name}`,
  fontFamily: "token:font.body|Manrope", fontWeight: 800, fontSize,
  color: "#ffffff", strokeColor: "#000000", strokeWidth: 10,
  align: "center", rotation: 0, opacity: 1,
  box: { x, y, w: 0.85, anchor: "center" },
  animations: [
    { presetId: "slide-in-up", range: "in", params: { duration: inMs, distance: 60 } },
    { presetId: "fade-out", range: "out", params: { duration: outMs } },
  ],
  ...rest,
});
