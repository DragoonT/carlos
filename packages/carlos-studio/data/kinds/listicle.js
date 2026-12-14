/**
 * The listicle: a cover plus one numbered slide per entry and a call to
 * action, each page a slide design chosen by id, all filled from what
 * `prepare` makes of the entries, the theme and the social settings.
 */
import { CAROUSEL_PAGE_META } from "../../lib/formats.js";
import { resolveCta } from "../../lib/social-settings.js";
import { defaultBgFor } from "../../templates/defaults.js";
import { composeCaption } from "../../templates/lib.js";
import { carouselProject, ctaInputs, designSelect, given, handleOf } from "./carousels.js";

/** @import { TemplateKind, TemplatePrepareCtx } from "../../types.ts" */

export const LISTICLE_COVER = "TOP 5 PLACES\nYOU NEED TO VISIT";
export const LISTICLE_CAPTION = "Bucket-list places you can't miss 🌍\nWhich one's first? 👇\n\n#bucketlist #travel #wanderlust";
export const LISTICLE_ENTRIES = [
  { name: "Iceland", detail: "Land of fire & ice" },
  { name: "Bali", detail: "Indonesia" },
  { name: "Bagan", detail: "Myanmar" },
  { name: "Salar de Uyuni", detail: "Bolivia" },
  { name: "Faroe Islands", detail: "Denmark" },
];

/** @type {Record<string, { accent: string, gradient?: { from: string, to: string, angle: number }, titleColor?: string, detailColor?: string }>} */
const THEMES = {
  brand: { accent: "token:color.accent|#FABD2F" },
  warm: { accent: "#FABD2F" },
  cool: { accent: "#3B82F6" },
  mono: { accent: "#F8FAFC" },
  gruvbox: { accent: "#fabd2f", gradient: { from: "#3c3836", to: "#1d2021", angle: 165 }, titleColor: "#fbf1c7", detailColor: "#d5c4a1" },
};

/**
 * @param {Record<string, any>} inputs
 * @param {TemplatePrepareCtx} ctx
 */
const prepare = (inputs, ctx) => {
  const theme = THEMES[inputs.theme] || THEMES.brand;
  const accent = inputs.accent || theme.accent;
  const entries = /** @type {Array<Record<string, any>>} */ (inputs.entries);
  const handle = handleOf(ctx);
  const chrome = {
    ...(theme.gradient ? { gradient: theme.gradient } : {}),
    ...(theme.titleColor ? { titleColor: theme.titleColor } : {}),
    ...(theme.detailColor ? { detailColor: theme.detailColor } : {}),
  };
  const cover = {
    title: inputs.coverTitle,
    eyebrow: inputs.eyebrow || "",
    highlight: inputs.highlight || "",
    accent,
    photoUri: inputs.coverPhotoUri || "",
    videoUri: inputs.coverVideoUri || "",
    photos: entries.map((e) => e.imageUri || "").filter(Boolean),
    handle,
    brand: inputs.brand || "",
    stickers: [],
    ...(Array.isArray(inputs.coverTitleSpans) ? { titleSpans: inputs.coverTitleSpans } : {}),
    ...(inputs.coverNote ? { note: inputs.coverNote } : {}),
    ...(inputs.coverSubtitle ? { subtitle: inputs.coverSubtitle } : {}),
    ...(Number(inputs.coverTitleSize) ? { titleSize: Number(inputs.coverTitleSize) } : {}),
    ...(given(inputs.coverTitleY, null) != null ? { titleY: inputs.coverTitleY } : {}),
    ...(given(inputs.coverOverlay, null) != null ? { overlay: inputs.coverOverlay } : {}),
    ...(inputs.coverBrandAlign ? { brandAlign: inputs.coverBrandAlign } : {}),
    ...(inputs.coverHighlightSerif ? { highlightSerif: true } : {}),
    ...(inputs.coverFrame ? { frame: true } : {}),
    ...chrome,
  };
  const items = entries.map((e, i) => ({
    n: given(e.n, inputs.countdown ? entries.length - i : i + 1),
    title: e.name,
    detail: e.detail || "",
    body: e.body || e.detail || "",
    bodySpans: Array.isArray(e.bodySpans) ? e.bodySpans : null,
    bodyBlocks: Array.isArray(e.bodyBlocks) ? e.bodyBlocks : null,
    eyebrow: e.eyebrow || "",
    highlight: e.highlight || "",
    logoUri: e.logoUri || "",
    photoUri: e.imageUri || "",
    videoUri: e.videoUri || "",
    accent: e.accent || accent,
    pageCount: entries.length,
    handle,
    ...chrome,
  }));
  const ctaText = resolveCta(/** @type {any} */ (ctx.social), inputs.cta);
  const cta = ctaText ? {
    ...ctaInputs({
      text: ctaText, handle, accent, brand: inputs.brand || "", saveNote: inputs.ctaSaveNote || "",
      photoUri: inputs.ctaPhotoUri || inputs.coverPhotoUri || entries.map((e) => e.imageUri).filter(Boolean).pop() || "",
    }),
    ...chrome,
  } : null;
  const slideCaptions = [inputs.coverCaption || "", ...entries.map((e) => e.caption || ""), ...(ctaText ? [inputs.ctaCaption || ""] : [])];
  return {
    cover, items, cta,
    project: carouselProject(composeCaption({ caption: inputs.caption, profile: /** @type {any} */ (ctx.profile), market: ctx.market }), slideCaptions),
  };
};

/** @type {TemplateKind} */
export const LISTICLE = {
  id: "listicle",
  name: "Top-N listicle",
  description: "A cover plus one numbered slide per entry.",
  icon: "list-ordered",
  creates: "carousel",
  variables: [
    { key: "coverTitle", label: "Cover hook", type: "longtext", default: LISTICLE_COVER, required: true },
    designSelect("coverStyle", "Cover design", "slide-cover", "cover/big-title", { help: "The cover slide's visual design. Swappable later from the carousel editor." }),
    { key: "highlight", label: "Cover highlight phrase (optional)", type: "text", help: "Phrase inside the cover hook to render in the accent color (designs that support it)." },
    { key: "eyebrow", label: "Cover eyebrow (optional)", type: "text", help: "Small uppercase text above the cover hook, e.g. \"CAROUSEL · 5 APPS\"." },
    { key: "coverPhotoUri", label: "Cover photo (optional)", type: "text", media: "image", help: "Hero background for the cover slide. Auto-overlay for legibility." },
    { key: "caption", label: "Post caption", type: "longtext", default: LISTICLE_CAPTION },
    {
      key: "theme", label: "Theme palette", type: "select", default: "brand",
      options: [
        { value: "brand", label: "Brand (your brand kit's accent)" },
        { value: "warm", label: "Warm (travel / lifestyle)" },
        { value: "cool", label: "Cool (tech / finance)" },
        { value: "mono", label: "Mono (editorial / minimalist)" },
        { value: "gruvbox", label: "Gruvbox dark (flat dark + cream + yellow)" },
      ],
      help: "Sets the default accent + gradient. Override per entry below if you want app-specific brand colors.",
    },
    { key: "accent", label: "Accent color override (optional)", type: "color", help: "Override the theme's accent at the template level. Leave blank to use the theme's accent." },
    { key: "countdown", label: "Count down (N→1)", type: "boolean" },
    {
      key: "entries", label: "Entries", type: "list", help: "Each entry is one numbered slide.", default: LISTICLE_ENTRIES,
      itemSchema: [
        { key: "name", label: "Name", type: "text", required: true },
        { key: "detail", label: "Detail / subtitle", type: "text" },
        { key: "n", label: "Badge number (optional)", type: "number", min: 1, step: 1, help: "Override the displayed number. Leave blank to use slide position." },
        { key: "imageUri", label: "Background image (optional)", type: "text", media: "image", help: "Magazine-style background photo for THIS slide. Auto-overlay for legibility." },
        { key: "accent", label: "Accent color override (optional)", type: "color", help: "Override the theme accent for this entry only. Useful for brand colors." },
        { key: "logoUri", label: "Logo (library URI / URL, optional)", type: "text", media: "image", help: "App/brand logo shown on the slide. Leave blank for the big-number style." },
        { key: "body", label: "Body", type: "longtext", advanced: true },
        { key: "bodySpans", label: "Body spans", type: "json", advanced: true },
        { key: "bodyBlocks", label: "Body blocks", type: "json", advanced: true },
        { key: "eyebrow", label: "Eyebrow", type: "text", advanced: true },
        { key: "highlight", label: "Highlight phrase", type: "text", advanced: true },
        { key: "videoUri", label: "Video", type: "text", media: "video", advanced: true },
        { key: "caption", label: "Slide caption", type: "longtext", advanced: true },
      ],
    },
    { key: "cta", label: "Outro CTA (optional)", type: "text", help: "Closing call-to-action slide. Blank = your global default (Defaults panel)." },
    designSelect("ctaStyle", "Outro design", "slide-cta", "cta/standard", { help: "The closing slide's visual design. Swappable later from the carousel editor." }),
    designSelect("itemStyle", "Entry design", "slide-item", "item/magazine", { advanced: true }),
    { key: "brand", label: "Brand", type: "text", advanced: true },
    { key: "coverVideoUri", label: "Cover video", type: "text", media: "video", advanced: true },
    { key: "coverTitleSpans", label: "Cover title spans", type: "json", advanced: true },
    { key: "coverNote", label: "Cover note", type: "text", advanced: true },
    { key: "coverSubtitle", label: "Cover subtitle", type: "text", advanced: true },
    { key: "coverTitleSize", label: "Cover title size", type: "number", advanced: true },
    { key: "coverTitleY", label: "Cover title position", type: "number", advanced: true },
    { key: "coverOverlay", label: "Cover photo dim", type: "number", advanced: true },
    { key: "coverBrandAlign", label: "Cover brand alignment", type: "text", advanced: true },
    { key: "coverHighlightSerif", label: "Serif highlight on the cover", type: "boolean", advanced: true },
    { key: "coverFrame", label: "Frame the cover", type: "boolean", advanced: true },
    { key: "ctaPhotoUri", label: "Outro photo", type: "text", media: "image", advanced: true },
    { key: "ctaSaveNote", label: "Outro save note", type: "text", advanced: true },
    { key: "coverCaption", label: "Cover caption", type: "longtext", advanced: true },
    { key: "ctaCaption", label: "Outro caption", type: "longtext", advanced: true },
  ],
  computed: [
    { key: "cover", label: "Cover inputs", type: "json" },
    { key: "items", label: "Entry inputs", type: "list" },
    { key: "cta", label: "Outro inputs", type: "json" },
    { key: "project", label: "Project fields", type: "json" },
  ],
  prepare,
  outputs: { feed: { label: "Feed", kind: "carousel", meta: CAROUSEL_PAGE_META, maxPages: 20 } },
  sample: { coverTitle: LISTICLE_COVER, coverPhotoUri: defaultBgFor("nature"), entries: LISTICLE_ENTRIES },
  defaultTemplate: "listicle",
};
