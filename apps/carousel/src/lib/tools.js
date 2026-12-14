/**
 * @file Carousel's WebMCP tools: the list, one carousel's slides, making one, adding library
 * slides by hash and exporting the numbered set, over the controller's live rows, open, create,
 * add and export paths.
 */
import T from "@lightstart/light/types";
import { isProjectSource } from "./carousels.js";
import { connectHost } from "./host.js";
import { demoPhotos } from "../demo.js";

/** @import { Carousel, LibrarySource, ProjectSource, Shape, Slide, SlideSource } from "./carousels.js" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ rows: { value: Array<{ slug: string, name: string, shape: Shape, count: number, cover: string }> }, current: { value: Carousel | null }, open: (slug: string) => Promise<Carousel | null>, create: (name: string) => Promise<Carousel>, createFromTemplate: (id: string) => Promise<Carousel | null>, setShape: (shape: Shape) => Promise<void>, addSources: (sources: SlideSource[]) => Promise<number>, export: () => Promise<string[]> }} CarouselSource */
/** @typedef {{ resolve: (hashes: string[]) => Promise<SlideSource[]> }} CarouselLibrary */

const SHAPES = ["1:1", "4:5"];

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @returns {string[]} */
const stringsOf = (value) => (Array.isArray(value) ? value.filter((entry) => typeof entry === "string") : []);

/** @param {unknown} value @returns {Shape} */
const shapeOf = (value) => {
  const shape = stringAt(fieldsOf(value), "shape");
  return SHAPES.includes(shape) ? /** @type {Shape} */ (shape) : "4:5";
};

/** @param {SlideSource} source @returns {Record<string, unknown>} */
const sourceOf = (source) => {
  if (isProjectSource(source)) {
    const project = /** @type {ProjectSource} */ (source);
    return { project: project.project, name: project.name };
  }
  const library = /** @type {LibrarySource} */ (source);
  return { library: library.library, url: library.url ?? "", name: library.name, kind: library.kind, ext: library.ext };
};

/** @param {Slide} slide @returns {{ id: string, cover: boolean, alt: string, source: Record<string, unknown> }} */
const slideOut = (slide) => ({ id: slide.id, cover: slide.cover === true, alt: slide.alt, source: sourceOf(slide.source) });

/** @param {Carousel} carousel @returns {{ slug: string, name: string, shape: Shape, caption: string, count: number, slides: Array<Record<string, unknown>> }} */
const carouselOut = (carousel) => ({
  slug: carousel.slug,
  name: carousel.name,
  shape: carousel.shape,
  caption: carousel.caption,
  count: carousel.slides.length,
  slides: carousel.slides.map(slideOut),
});

/** @param {string[]} hashes @returns {Promise<SlideSource[]>} */
const resolveFromLibrary = async (hashes) => {
  if (hashes.length === 0) return [];
  const connected = await connectHost();
  /** @type {Map<string, SlideSource>} */
  const found = new Map();
  if (connected.carlos !== null) {
    try {
      const raw = await connected.carlos.request("library.list", [{ limit: 500 }]);
      const answer = raw !== null && typeof raw === "object" ? /** @type {Record<string, unknown>} */ (raw) : {};
      const items = Array.isArray(answer["items"]) ? answer["items"] : [];
      for (const value of items) {
        const item = value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {};
        const hash = typeof item["hash"] === "string" ? item["hash"] : "";
        if (hash === "") continue;
        const name = typeof item["name"] === "string" ? item["name"] : typeof item["title"] === "string" ? item["title"] : hash;
        const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "bin";
        found.set(hash, /** @type {LibrarySource} */ ({
          library: hash,
          ...(typeof item["url"] === "string" ? { url: item["url"] } : {}),
          name,
          kind: item["kind"] === "video" ? "video" : "image",
          ext,
          ...(typeof item["width"] === "number" ? { width: item["width"] } : {}),
          ...(typeof item["height"] === "number" ? { height: item["height"] } : {}),
        }));
      }
    } catch {
      // the demo photos below still answer a hash they know
    }
  }
  for (const photo of demoPhotos) if (!found.has(photo.library)) found.set(photo.library, photo);
  return hashes.map((hash) => found.get(hash)).filter((source) => source !== undefined);
};

/**
 * Carousel's tools: list, describe, make, add slides and export.
 * @param {CarouselSource} carousel
 * @param {CarouselLibrary} [library]
 * @returns {Tool[]}
 */
export const carouselTools = (carousel, library = { resolve: resolveFromLibrary }) => [
  {
    name: "list_carousels",
    title: "List carousels",
    description: "List the person's carousels, newest first, with their shape and slide count.",
    input: {},
    annotations: { readOnly: true },
    execute: () => ({ carousels: carousel.rows.value }),
  },
  {
    name: "describe_carousel",
    title: "Describe a carousel",
    description: "Read a carousel's slides, cover, caption and shape by its slug.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: true },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const opened = await carousel.open(slug);
      if (opened === null) throw new Error(`Carousel has no carousel "${slug}".`);
      return carouselOut(opened);
    },
  },
  {
    name: "make_carousel",
    title: "Make a carousel",
    description: "Create a carousel, blank or from a template, at the chosen shape.",
    input: { name: T.string({ required: true }), shape: T.string({ enum: SHAPES, defaultValue: "4:5" }), from_template: T.string() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const template = stringAt(fields, "from_template").trim();
      const made = template.length > 0 ? await carousel.createFromTemplate(template) : await carousel.create(stringAt(fields, "name").trim());
      if (made === null) throw new Error(`Carousel has no template "${template}".`);
      const shape = shapeOf(fields);
      if (made.shape !== shape) await carousel.setShape(shape);
      return carouselOut({ ...made, shape });
    },
  },
  {
    name: "add_slides",
    title: "Add slides",
    description: "Add library images or videos, by their library hashes, after the selected slide.",
    input: { slug: T.string({ required: true }), hashes: T.array({ itemType: T.string(), required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const slug = stringAt(fields, "slug").trim();
      const opened = await carousel.open(slug);
      if (opened === null) throw new Error(`Carousel has no carousel "${slug}".`);
      const sources = await library.resolve(stringsOf(fields["hashes"]));
      const before = opened.slides.length;
      const total = await carousel.addSources(sources);
      return { slug, added: Math.max(0, total - before), count: total };
    },
  },
  {
    name: "export",
    title: "Export a carousel",
    description: "Export a carousel as a numbered set of slide files in its renders folder.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const opened = await carousel.open(slug);
      if (opened === null) throw new Error(`Carousel has no carousel "${slug}".`);
      const files = await carousel.export();
      return { slug, files };
    },
  },
];
