/**
 * What the carousel kinds share: the handle a carousel signs with, the
 * design selects that list a slide kind's templates, and the project
 * fields a carousel's `prepare` hands the writer.
 */
import { isBlank } from "../../templates/doc/markup.js";

/** @import { TemplatePrepareCtx, VariableSpec } from "../../types.ts" */

/**
 * The handle a carousel signs with: the call to action's own, else the active profile's.
 * @param {TemplatePrepareCtx} ctx
 */
export const handleOf = (ctx) => {
  const cta = /** @type {{ handle?: string } | undefined} */ (ctx.social?.cta);
  return String(cta?.handle || ctx.profile?.handle || "");
};

/**
 * A select over the templates of a slide kind.
 * @param {string} key
 * @param {string} label
 * @param {string} kind
 * @param {string} fallback
 * @param {Record<string, unknown>} [extra]
 * @returns {VariableSpec}
 */
export const designSelect = (key, label, kind, fallback, extra = {}) => ({
  key, label, type: "select", default: fallback, optionsFrom: kind, options: [], ...extra,
});

/**
 * A value when the data has one, else the fallback: what `x != null ? x : y`
 * meant before blank inputs came in as empty text.
 * @param {unknown} value
 * @param {unknown} fallback
 */
export const given = (value, fallback) => (isBlank(value) ? fallback : value);

/**
 * A closing page's inputs in every call-to-action design's words: the
 * text as the text and as the title, the body and the save note, the
 * handle, and a follow footer from the handle unless one is given.
 * @param {{ text: string, handle: string, accent?: string, photoUri?: string, body?: string, saveNote?: string, footer?: string, brand?: string, eyebrow?: string }} cta
 */
export const ctaInputs = ({ text, handle, accent, photoUri = "", body = "", saveNote = "", footer = "", brand = "", eyebrow = "" }) => ({
  text,
  title: text,
  body: body || saveNote,
  saveNote: saveNote || body,
  handle,
  footer: footer || (handle ? `FOLLOW @${handle.replace(/^@/, "").toUpperCase()}` : ""),
  ...(accent ? { accent } : {}),
  photoUri,
  brand,
  eyebrow,
});

/**
 * The project fields a carousel writes beside its pages: the caption and,
 * when any page has its own, the per-page captions.
 * @param {string} caption
 * @param {string[]} slideCaptions
 */
export const carouselProject = (caption, slideCaptions) => ({
  caption,
  ...(slideCaptions.some(Boolean) ? { perSlideCaptions: true, slideCaptions } : {}),
});
