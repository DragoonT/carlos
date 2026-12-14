/**
 * The tips carousel: a cover, then the tips one page alone and the next
 * two together, turn about, and a call to action, all on cream paper whose
 * gradient turns page by page. `prepare` groups the tips, numbers the
 * steps and pages, and picks each group's design.
 */
import { CAROUSEL_PAGE_META } from "../../lib/formats.js";
import { resolveCta } from "../../lib/social-settings.js";
import { composeCaption } from "../../templates/lib.js";
import { carouselProject, ctaInputs, designSelect, handleOf } from "./carousels.js";

/** @import { TemplateKind, TemplatePrepareCtx } from "../../types.ts" */

export const TIPS_COVER = "How to start\nas a travel\ncreator";
export const TIPS_CAPTION = "Tips for beginner travel creators 🌍";
export const TIPS_DEFAULT = [
  { headline: "Tip one", body: "A short explanation of the tip." },
  { headline: "Tip two", body: "A short explanation." },
  { headline: "Tip three", body: "A short explanation." },
];

const PALETTE = {
  heading: "#1c1a17",
  accent: "#c0531f",
  body: "#33302b",
  muted: "#cd8b6a",
  serif: "Fraunces",
  sans: "Manrope",
  gradients: [
    { from: "#f3efe6", to: "#efe9dd" },
    { from: "#f1ece1", to: "#f3efe6" },
    { from: "#efe9dd", to: "#f2ede3" },
  ],
};
const ANGLES = [135, 120, 150, 130, 145];

/**
 * The page chrome for page `i`: the palette, in every family's words for
 * its colors, and a gradient that turns.
 * @param {number} i
 * @param {string} brand
 */
const chromeAt = (i, brand) => ({
  gradient: { ...PALETTE.gradients[i % PALETTE.gradients.length], angle: ANGLES[i % ANGLES.length] },
  headingColor: PALETTE.heading, titleColor: PALETTE.heading, accent: PALETTE.accent, bodyColor: PALETTE.body, detailColor: PALETTE.body, muted: PALETTE.muted,
  serif: PALETTE.serif, sans: PALETTE.sans, brand,
});

/**
 * @param {Record<string, any>} inputs
 * @param {TemplatePrepareCtx} ctx
 */
const prepare = (inputs, ctx) => {
  const tips = /** @type {Array<Record<string, any>>} */ (inputs.tips);
  const brand = inputs.brand || "";
  const handle = handleOf(ctx);
  const ctaText = resolveCta(/** @type {any} */ (ctx.social), inputs.cta);
  /** @type {Array<Array<Record<string, any>>>} */
  const runs = [];
  for (let i = 0, gi = 0; i < tips.length; gi++) {
    const size = gi % 2 === 0 ? 1 : 2;
    runs.push(tips.slice(i, i + size));
    i += size;
  }
  const slideCount = 1 + runs.length + (ctaText ? 1 : 0);
  const cover = {
    ...chromeAt(0, brand),
    title: inputs.coverTitle,
    highlight: inputs.highlight || "",
    eyebrow: inputs.eyebrow || "",
    photoUri: inputs.coverPhotoUri || "",
    handle,
    body: inputs.coverSubtitle || "",
    ...(Array.isArray(inputs.coverTitleSizes) ? { titleSizes: inputs.coverTitleSizes } : {}),
    ...(Array.isArray(inputs.coverNoteSizes) ? { noteSizes: inputs.coverNoteSizes } : {}),
    pillText: inputs.coverPill || "",
    pageIndex: 1, pageCount: slideCount,
  };
  let n = 0;
  const groups = runs.map((run, idx) => {
    const chrome = { ...chromeAt(idx + 1, brand), pageIndex: idx + 2, pageCount: slideCount };
    if (run.length === 1) {
      const [t] = run;
      n += 1;
      return { design: inputs.itemStyle, inputs: { ...chrome, eyebrow: `Step ${n}`, title: t.headline || t.name || "", body: t.body || t.lead || "", subhead: t.subhead || "", body2: t.body2 || "" } };
    }
    const items = run.map((t) => {
      n += 1;
      return { eyebrow: `Step ${n}`, title: t.headline || t.name || "", body: t.lead || t.body || "" };
    });
    return { design: inputs.comboStyle, inputs: { ...chrome, tips: items } };
  });
  const cta = ctaText ? {
    ...chromeAt(runs.length + 1, brand),
    ...ctaInputs({ text: ctaText, handle, body: inputs.ctaBody || "", saveNote: inputs.ctaSaveNote || "", footer: inputs.ctaFooter || "", brand, photoUri: inputs.coverPhotoUri || "" }),
    pageIndex: slideCount, pageCount: slideCount,
  } : null;
  return {
    cover, groups, cta,
    project: carouselProject(composeCaption({ caption: inputs.caption, profile: /** @type {any} */ (ctx.profile), market: ctx.market }), []),
  };
};

/** @type {TemplateKind} */
export const TIPS = {
  id: "tips",
  name: "Tips carousel",
  description: "Advice slides with a flat editorial look.",
  icon: "lightbulb",
  creates: "carousel",
  variables: [
    { key: "coverTitle", label: "Cover hook", type: "longtext", default: TIPS_COVER, required: true },
    { key: "highlight", label: "Cover accent word", type: "text", help: "A word in the hook rendered in the accent color." },
    { key: "eyebrow", label: "Cover eyebrow", type: "text", placeholder: "TRAVEL UGC · BEGINNERS" },
    { key: "coverSubtitle", label: "Cover subtext", type: "longtext" },
    { key: "brand", label: "Brand chip", type: "text", placeholder: "@yourhandle" },
    designSelect("coverStyle", "Cover design", "slide-cover", "cover/studio", { help: "The cover slide's visual design. Swappable later from the carousel editor." }),
    { key: "coverPhotoUri", label: "Cover photo", type: "text", media: "image" },
    { key: "caption", label: "Post caption", type: "longtext", default: TIPS_CAPTION },
    {
      key: "tips", label: "Tips", type: "list", default: TIPS_DEFAULT,
      help: "Each tip: a headline, a punchy lead line, and (for solo slides) a supporting paragraph. Slides alternate solo / combo automatically.",
      itemSchema: [
        { key: "headline", label: "Headline", type: "text", required: true },
        { key: "body", label: "Body paragraph", type: "longtext" },
        { key: "subhead", label: "Second small title (solo slides)", type: "text" },
        { key: "body2", label: "Second paragraph (solo slides)", type: "longtext" },
        { key: "lead", label: "Lead line", type: "text", advanced: true },
        { key: "name", label: "Name", type: "text", advanced: true },
      ],
    },
    { key: "cta", label: "Closing headline", type: "text", help: "Blank = your global default (Defaults panel)." },
    { key: "ctaSaveNote", label: "Closing comment pill", type: "text" },
    designSelect("ctaStyle", "Outro design", "slide-cta", "cta/studio"),
    designSelect("itemStyle", "Single tip design", "slide-item", "item/studio", { advanced: true }),
    designSelect("comboStyle", "Two-tip design", "slide-item", "item/studio-combo", { advanced: true }),
    { key: "coverPill", label: "Cover pill", type: "text", advanced: true },
    { key: "coverTitleSizes", label: "Cover title sizes per line", type: "json", advanced: true },
    { key: "coverNoteSizes", label: "Cover note sizes per line", type: "json", advanced: true },
    { key: "ctaBody", label: "Closing body", type: "longtext", advanced: true },
    { key: "ctaFooter", label: "Closing footer", type: "text", advanced: true },
  ],
  computed: [
    { key: "cover", label: "Cover inputs", type: "json" },
    { key: "groups", label: "Tip pages", type: "list", itemSchema: [{ key: "design", type: "text" }, { key: "inputs", type: "json" }] },
    { key: "cta", label: "Outro inputs", type: "json" },
    { key: "project", label: "Project fields", type: "json" },
  ],
  prepare,
  outputs: { feed: { label: "Feed", kind: "carousel", meta: CAROUSEL_PAGE_META, maxPages: 20 } },
  sample: { coverTitle: TIPS_COVER, tips: TIPS_DEFAULT },
  defaultTemplate: "tips",
};
