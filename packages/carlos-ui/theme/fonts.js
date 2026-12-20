/**
 * @file The typefaces carlOS ships, text and monospace, with the files and weights each is made
 * of. The shell draws its pickers and its `--font-family-base` and `--font-mono` stacks from here,
 * and mirrors the chosen faces to apps as `system.theme`'s `fonts`, so the shell and every app
 * share one list.
 */

/** @typedef {{ file: string, weight: string }} FontFace */
/** @typedef {{ id: string, name: string, family: string, faces: ReadonlyArray<FontFace> }} Typeface */
/** @typedef {{ family: string, faces: Array<FontFace> }} FontSpec */

export const DEFAULT_FONT = "selawik";
export const DEFAULT_MONO_FONT = "cascadia-code";

export const FONTS = Object.freeze([
  {
    id: "selawik",
    name: "Selawik",
    family: "Selawik",
    faces: [
      { file: "selawkl.ttf", weight: "300" },
      { file: "selawksl.ttf", weight: "350" },
      { file: "selawk.ttf", weight: "400" },
      { file: "selawksb.ttf", weight: "600" },
      { file: "selawkb.ttf", weight: "700" },
    ],
  },
  { id: "geist", name: "Geist", family: "Geist", faces: [{ file: "geist.ttf", weight: "100 900" }] },
  { id: "sora", name: "Sora", family: "Sora", faces: [{ file: "sora.ttf", weight: "100 900" }] },
  { id: "bricolage", name: "Bricolage Grotesque", family: "Bricolage Grotesque", faces: [{ file: "bricolagegrotesque.ttf", weight: "200 800" }] },
  { id: "outfit", name: "Outfit", family: "Outfit", faces: [{ file: "outfit.ttf", weight: "100 900" }] },
  { id: "ubuntu-sans", name: "Ubuntu Sans", family: "Ubuntu Sans", faces: [{ file: "ubuntusans.ttf", weight: "100 800" }] },
]);

export const MONO_FONTS = Object.freeze([
  { id: "cascadia-code", name: "Cascadia Code", family: "Cascadia Code", faces: [{ file: "cascadiacode.woff2", weight: "200 700" }] },
  { id: "annotation-mono", name: "Annotation Mono", family: "Annotation Mono", faces: [{ file: "annotationmono.ttf", weight: "100 1000" }] },
  {
    id: "dm-mono",
    name: "DM Mono",
    family: "DM Mono",
    faces: [
      { file: "dmmono-regular.ttf", weight: "400" },
      { file: "dmmono-medium.ttf", weight: "500" },
    ],
  },
  { id: "syne-mono", name: "Syne Mono", family: "Syne Mono", faces: [{ file: "synemono.ttf", weight: "400" }] },
  { id: "ubuntu-sans-mono", name: "Ubuntu Sans Mono", family: "Ubuntu Sans Mono", faces: [{ file: "ubuntusansmono.ttf", weight: "400 700" }] },
]);

const FALLBACK_FONT = '"Segoe UI", "Noto Sans", "DejaVu Sans", sans-serif';
const FALLBACK_MONO_FONT = '"DejaVu Sans Mono", "Noto Sans Mono", monospace';

/**
 * The `--font-family-base` stack for a family.
 * @param {string} family
 * @returns {string}
 */
export const textFontStack = (family) => '"' + family + '", ' + FALLBACK_FONT;

/**
 * The `--font-mono` stack for a family.
 * @param {string} family
 * @returns {string}
 */
export const monoFontStack = (family) => '"' + family + '", ' + FALLBACK_MONO_FONT;

/**
 * The family and the font files each typeface id is made of, under the shell's fonts folder.
 * @type {Readonly<Record<string, Readonly<{ family: string, faces: ReadonlyArray<FontFace> }>>>}
 */
export const FONT_FACES = Object.freeze(Object.fromEntries(
  [...FONTS, ...MONO_FONTS].map((entry) => [
    entry.id,
    Object.freeze({ family: entry.family, faces: Object.freeze(entry.faces.map((face) => Object.freeze({ ...face }))) }),
  ]),
));
