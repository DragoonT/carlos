/**
 * Polaroid places: a cover plus one polaroid print per place and a call to
 * action. `prepare` brings remote photos into the library when a project
 * is made, and hands each page its design inputs.
 */
import { CAROUSEL_PAGE_META } from "../../lib/formats.js";
import { resolveCta } from "../../lib/social-settings.js";
import { defaultBgFor } from "../../templates/defaults.js";
import { composeCaption } from "../../templates/lib.js";
import { carouselProject, ctaInputs, designSelect, handleOf } from "./carousels.js";

/** @import { TemplateKind, TemplatePrepareCtx } from "../../types.ts" */

export const POLAROID_COVER = "UNPOPULAR OPINION:\nTHESE BEAT EVERY\nCITY IN EUROPE";
export const POLAROID_CAPTION =
  "ranked these myself, fight me in the comments 🌎\n\n" +
  "📍 Medellín: spring weather all year and the valley lights up at night. could've stayed a month\n" +
  "📍 Cusco: the altitude is no joke, take it slow. cobblestones, markets, and Machu Picchu next door\n" +
  "📍 Buenos Aires: dinner at 10pm, dancing till sunrise. like Europe, but warmer in every sense\n" +
  "📍 Montevideo: calm, safe, zero rush. mate on the rambla at sunset and you'll get it\n" +
  "📍 Rio: my favorite, hands down. beach, mountains and music in one frame 🇧🇷\n\n" +
  "which one's calling you? 👇\n\n#southamerica #travel #wanderlust #traveltips";

export const POLAROID_ENTRIES = [
  {
    name: "Medellín, Colombia",
    detail: "spring all year, valley lights at night",
    photoUri:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Valley_of_Medell%C3%ADn-_skyline.jpg/1280px-Valley_of_Medell%C3%ADn-_skyline.jpg",
  },
  {
    name: "Cusco, Peru",
    detail: "take the altitude slow, Machu Picchu next door",
    photoUri:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG/1280px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG",
  },
  {
    name: "Buenos Aires, Argentina",
    detail: "dinner at 10pm, dancing till sunrise",
    photoUri:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Buenos_Aires_-_La_Boca_-_Caminito_-_200807k.jpg/1280px-Buenos_Aires_-_La_Boca_-_Caminito_-_200807k.jpg",
  },
  {
    name: "Montevideo, Uruguay",
    detail: "calm, safe, zero rush. mate on the rambla",
    photoUri:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/Pocitos%2C_2017.jpg",
  },
  {
    name: "Rio de Janeiro, Brazil",
    detail: "my favorite, hands down 🇧🇷",
    photoUri:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Rio-panorama-Botafogo-Sugarloaf.jpg/1280px-Rio-panorama-Botafogo-Sugarloaf.jpg",
  },
];

/**
 * A photo as the page will use it: a remote one brought into the library
 * when the studio can, else kept as it is.
 * @param {TemplatePrepareCtx} ctx
 * @param {unknown} uri
 * @param {unknown} name
 */
const importPhoto = async (ctx, uri, name) => {
  const src = String(uri || "");
  if (!src || !/^https?:\/\//.test(src) || !ctx.importMedia) return src;
  return ctx.importMedia(src, String(name || "photo")).catch(() => src);
};

/**
 * @param {Record<string, any>} inputs
 * @param {TemplatePrepareCtx} ctx
 */
const prepare = async (inputs, ctx) => {
  const accent = inputs.accent || "#FABD2F";
  /** @type {Array<Record<string, any>>} */
  const entries = await Promise.all((/** @type {Array<Record<string, any>>} */ (inputs.entries)).map(async (e) => ({ ...e, photoUri: await importPhoto(ctx, e.photoUri, e.name) })));
  const handle = handleOf(ctx);
  const photos = entries.map((e) => e.photoUri || "");
  const cover = {
    title: inputs.coverTitle, accent, photos, photoUri: photos[0] || "", handle, brand: inputs.brand || "", stickers: [],
    eyebrow: inputs.coverEyebrow || "",
    subtitle: inputs.coverNote || "",
    places: entries.map((e) => ({ photoUri: e.photoUri || "", name: e.name || "", detail: e.detail || "" })),
  };
  const items = entries.map((e) => ({ title: e.name, detail: e.detail || "", photoUri: e.photoUri || "", accent }));
  const ctaText = resolveCta(/** @type {any} */ (ctx.social), inputs.cta);
  const cta = ctaText ? ctaInputs({ text: ctaText, handle, accent, brand: inputs.brand || "", photoUri: photos[photos.length - 1] || photos[0] || "" }) : null;
  return {
    cover, items, cta,
    project: carouselProject(composeCaption({ caption: inputs.caption, profile: /** @type {any} */ (ctx.profile), market: ctx.market }), []),
  };
};

/** @type {TemplateKind} */
export const POLAROID = {
  id: "polaroid",
  name: "Polaroid places",
  description: "One polaroid photo card per place.",
  icon: "images",
  creates: "carousel",
  variables: [
    { key: "coverTitle", label: "Cover hook", type: "longtext", default: POLAROID_COVER, required: true },
    designSelect("coverStyle", "Cover design", "slide-cover", "cover/scrapbook", { help: "The cover slide's visual design. Swappable later from the carousel editor." }),
    { key: "coverEyebrow", label: "Cover kicker", type: "text", help: "Small handwritten line above the title (e.g. \"upcoming\"). Scrapbook cover only." },
    { key: "coverNote", label: "Cover center note", type: "longtext", help: "Short handwritten note in the middle of the scrapbook cover (e.g. \"Let me know if our paths cross\")." },
    { key: "caption", label: "Post caption", type: "longtext", default: POLAROID_CAPTION },
    { key: "accent", label: "Accent color", type: "color", default: "#FABD2F" },
    {
      key: "entries", label: "Places", type: "list", help: "Each place is one polaroid slide.", default: POLAROID_ENTRIES,
      itemSchema: [
        { key: "name", label: "Place name", type: "text", required: true },
        { key: "detail", label: "Caption (a line or two, optional)", type: "longtext", help: "Written under the photo like a handwritten note: a bit about the place." },
        { key: "photoUri", label: "Photo (URL or library URI, optional)", type: "text", media: "image", help: "Used for the framed photo AND the blurred background. Image URLs are downloaded into your library on install. Leave blank to drop a photo on the slide later." },
      ],
    },
    { key: "cta", label: "Outro CTA (optional)", type: "text", help: "Closing call-to-action slide. Blank = your global default (Defaults panel)." },
    designSelect("ctaStyle", "Outro design", "slide-cta", "cta/standard", { help: "The closing slide's visual design. Swappable later from the carousel editor." }),
    designSelect("itemStyle", "Place design", "slide-item", "item/polaroid", { advanced: true }),
    { key: "brand", label: "Brand", type: "text", advanced: true },
  ],
  computed: [
    { key: "cover", label: "Cover inputs", type: "json" },
    { key: "items", label: "Place inputs", type: "list" },
    { key: "cta", label: "Outro inputs", type: "json" },
    { key: "project", label: "Project fields", type: "json" },
  ],
  prepare,
  outputs: { feed: { label: "Feed", kind: "carousel", meta: CAROUSEL_PAGE_META, maxPages: 20 } },
  sample: {
    coverTitle: "Cities worth\nthe flight",
    entries: [
      { name: "Medellín, Colombia", detail: "spring all year", photoUri: defaultBgFor("city") },
      { name: "Cusco, Peru", detail: "take the altitude slow", photoUri: defaultBgFor("nature") },
      { name: "Rio de Janeiro, Brazil", detail: "my favorite 🇧🇷", photoUri: defaultBgFor("beach") },
    ],
  },
  defaultTemplate: "polaroid",
};
