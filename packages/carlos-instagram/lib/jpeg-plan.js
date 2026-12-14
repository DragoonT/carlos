/**
 * Which media Instagram takes as they are and which become a JPEG first.
 * Instagram publishes JPEG images and MP4 or MOV video; PNG, WebP, GIF, BMP,
 * AVIF and TIFF images are converted before they are hosted. Pure, so it runs
 * in Node as well as the browser.
 */

/** @import { PublishItem } from "../types.ts" */

/** The one image type Instagram publishes. */
export const JPEG_MIME = "image/jpeg";

const CONVERTIBLE = new Set(["png", "webp", "gif", "bmp", "x-ms-bmp", "avif", "tiff"]);

/** @type {Readonly<Record<string, string>>} */
const EXTENSIONS = Object.freeze({ "image/jpeg": "jpg", "video/mp4": "mp4", "video/quicktime": "mov" });

/** @param {string | null | undefined} mime @returns {string} */
const bare = (mime) => String(mime ?? "").split(";")[0].trim().toLowerCase();

/**
 * Whether an image of this type has to become a JPEG before Instagram takes it.
 * @param {string | null | undefined} mime
 * @returns {boolean}
 */
export const needsJpeg = (mime) => {
  const [type, subtype = ""] = bare(mime).split("/");
  return type === "image" && CONVERTIBLE.has(subtype);
};

/**
 * The file name a converted image goes by: its extension becomes `.jpg`.
 * @param {string | null | undefined} name
 * @returns {string}
 */
export const jpegName = (name) => {
  const base = String(name ?? "").trim().replace(/\.[^./\\]*$/, "");
  return `${base || "image"}.jpg`;
};

/**
 * The file extension Instagram's media host stores a type under: `jpg`, `mp4`
 * or `mov`, and `null` for a type Instagram does not publish.
 * @param {string | null | undefined} mime
 * @returns {string | null}
 */
export const extensionFor = (mime) => EXTENSIONS[bare(mime)] ?? null;

/**
 * The items of a publish, each marked with whether its blob is converted to a
 * JPEG before hosting. An item given as a `url` is never converted.
 * @template {PublishItem} I
 * @param {readonly I[]} items
 * @returns {Array<I & { convert: boolean }>}
 */
export const planItems = (items) =>
  items.map((item) => ({ ...item, convert: Boolean(item.blob) && needsJpeg(item.mime || item.blob?.type) }));
