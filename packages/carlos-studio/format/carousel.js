/**
 * The carousel's files in the `studio/0.1` format: a `project.json` with
 * `kind: "carousel"`, its `shape` and `caption`, and a `pages.json` whose
 * pages carry their reference, crop, alt text and cover flag at the top
 * level. A page the earlier Carousel 0.1.0 wrote kept those under
 * `extensions["carlos:carousel"]`; reading accepts both, writing uses the
 * top-level fields, and anything else the files carry is preserved.
 */

import { FORMAT } from "./validate-core.js";


/** @typedef {"1:1" | "4:5"} Shape */
/** @typedef {{ x: number, y: number, w: number, h: number }} Crop */
/** @typedef {{ library: string, url?: string, name?: string, kind?: "image" | "video", ext?: string, width?: number, height?: number }} LibrarySource */
/** @typedef {{ project: string, name?: string, kind?: "image" | "video" }} ProjectSource */
/** @typedef {LibrarySource | ProjectSource} SlideSource */
/** @typedef {{ id: string, source: SlideSource, crop: Crop, alt: string, cover?: boolean, page?: Record<string, unknown> }} Slide */
/** @typedef {{ slug: string, name: string, shape: Shape, caption: string, slides: Slide[], created: number, updated: number, project?: Record<string, unknown> }} Carousel */

/** The old extension key the first Carousel kept its fields under. */
export const CAROUSEL_EXTENSION = "carlos:carousel";

/** The carousel's shape, `1:1` or `4:5`, and the canvas each makes. */
export const SHAPES = /** @type {Record<Shape, { width: number, height: number }>} */ ({
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 },
});

/** @param {unknown} value @returns {value is Shape} */
export const isShape = (value) => value === "1:1" || value === "4:5";

/** @param {Shape} shape @returns {{ width: number, height: number }} */
export const shapeSize = (shape) => SHAPES[isShape(shape) ? shape : "4:5"];

/** @param {Shape} shape @returns {number} */
export const shapeRatio = (shape) => {
  const size = shapeSize(shape);
  return size.width / size.height;
};

/** The scene meta a page of this shape carries. @param {Shape} shape */
export const pageMeta = (shape) => {
  const size = shapeSize(shape);
  return { width: size.width, height: size.height, fps: 1, duration: 1000, background: "#0a0a0a" };
};

/** A full-frame crop, the frame a new slide starts with. @returns {Crop} */
export const defaultCrop = () => ({ x: 0, y: 0, w: 1, h: 1 });

/** @param {unknown} value @returns {value is number} */
const number = (value) => typeof value === "number" && Number.isFinite(value);

/** @param {unknown} value @returns {value is Record<string, unknown>} */
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * A crop kept inside its source: positive size, inside 0 to 1.
 * @param {Crop} crop
 * @returns {Crop}
 */
export const clampCrop = (crop) => {
  const w = Math.min(1, Math.max(0.01, number(crop.w) ? crop.w : 1));
  const h = Math.min(1, Math.max(0.01, number(crop.h) ? crop.h : 1));
  const x = Math.min(1 - w, Math.max(0, number(crop.x) ? crop.x : 0));
  const y = Math.min(1 - h, Math.max(0, number(crop.y) ? crop.y : 0));
  return { x, y, w, h };
};

/** @param {SlideSource} source @returns {boolean} */
export const isProjectSource = (source) => typeof (/** @type {ProjectSource} */ (source)).project === "string";

/** @param {SlideSource} source */
const sourceFields = (source) => {
  if (isProjectSource(source)) {
    const project = /** @type {ProjectSource} */ (source);
    return {
      project: project.project,
      ...(project.name === undefined ? {} : { name: project.name }),
      ...(project.kind === undefined ? {} : { kind: project.kind }),
    };
  }
  const library = /** @type {LibrarySource} */ (source);
  return {
    library: library.library,
    ...(library.url === undefined ? {} : { url: library.url }),
    ...(library.name === undefined ? {} : { name: library.name }),
    ...(library.kind === undefined ? {} : { kind: library.kind }),
    ...(library.ext === undefined ? {} : { ext: library.ext }),
    ...(library.width === undefined ? {} : { width: library.width }),
    ...(library.height === undefined ? {} : { height: library.height }),
  };
};

/** @param {unknown} record */
const sourceOf = (record) => {
  if (!isRecord(record)) return null;
  const library = typeof record["library"] === "string" ? record["library"] : "";
  const project = typeof record["project"] === "string" ? record["project"] : "";
  if (library === "" && project === "") return null;
  if (library !== "")
    return /** @type {LibrarySource} */ ({
      library,
      ...(typeof record["url"] === "string" ? { url: record["url"] } : {}),
      ...(typeof record["name"] === "string" ? { name: record["name"] } : {}),
      ...(record["kind"] === "video" ? { kind: /** @type {"video"} */ ("video") } : {}),
      ...(typeof record["ext"] === "string" ? { ext: record["ext"] } : {}),
      ...(typeof record["width"] === "number" ? { width: record["width"] } : {}),
      ...(typeof record["height"] === "number" ? { height: record["height"] } : {}),
    });
  return /** @type {ProjectSource} */ ({
    project,
    ...(typeof record["name"] === "string" ? { name: record["name"] } : {}),
    ...(record["kind"] === "video" ? { kind: /** @type {"video"} */ ("video") } : {}),
  });
};

/** The page's carousel fields, from the top level or from the old extension. @param {Record<string, unknown>} page */
const fieldsOfPage = (page) => {
  const extensions = isRecord(page["extensions"]) ? page["extensions"] : {};
  const old = isRecord(extensions[CAROUSEL_EXTENSION]) ? /** @type {Record<string, unknown>} */ (extensions[CAROUSEL_EXTENSION]) : {};
  const pick = (/** @type {string} */ key) => (page[key] !== undefined ? page[key] : old[key]);
  return { source: pick("source"), crop: pick("crop"), alt: pick("alt"), cover: pick("cover") };
};

/**
 * The rest of a page, with the carousel's old extension key dropped, so a
 * read-write keeps the page's other fields and extensions.
 * @param {Record<string, unknown>} page
 */
const extrasOfPage = (page) => {
  const extras = { ...page };
  delete extras["source"];
  delete extras["crop"];
  delete extras["alt"];
  delete extras["cover"];
  if (isRecord(extras["extensions"])) {
    const extensions = { ...extras["extensions"] };
    delete extensions[CAROUSEL_EXTENSION];
    if (Object.keys(extensions).length) extras["extensions"] = extensions;
    else delete extras["extensions"];
  }
  return extras;
};

/**
 * A slide as the format's page: the reference, crop, alt text and cover flag
 * at the top level, over whatever else the page already carried.
 * @param {Slide} slide
 * @param {Shape} shape
 * @returns {Record<string, unknown>}
 */
export const pageOfSlide = (slide, shape) => {
  const extras = isRecord(slide.page) ? { ...slide.page } : {};
  const out = {
    format: FORMAT,
    meta: pageMeta(shape),
    layers: [{ id: "bg", type: "color-bg", start: 0, duration: 1000, color: "#0a0a0a" }],
    ...extras,
    source: sourceFields(slide.source),
    crop: clampCrop(slide.crop),
    alt: slide.alt,
    ...(slide.cover === true ? { cover: true } : {}),
  };
  if (!out.layers) out.layers = [];
  return out;
};

/**
 * The slide a page carries, or null when it has no reference.
 * @param {unknown} page
 * @returns {Slide | null}
 */
export const slideOfPage = (page) => {
  if (!isRecord(page)) return null;
  const fields = fieldsOfPage(page);
  const source = sourceOf(fields.source);
  if (source === null) return null;
  const crop = isRecord(fields.crop) ? clampCrop(/** @type {Crop} */ (fields.crop)) : defaultCrop();
  return {
    id: "slide-" + (/** @type {{ library?: string, project?: string }} */ (source).library ?? /** @type {{ project?: string }} */ (source).project),
    source,
    crop,
    alt: typeof fields.alt === "string" ? fields.alt : "",
    ...(fields.cover === true ? { cover: true } : {}),
    page: extrasOfPage(page),
  };
};

/**
 * A carousel as its `project.json`, with any other project fields kept.
 * @param {Carousel} carousel
 * @returns {Record<string, unknown>}
 */
export const projectOf = (carousel) => {
  const extras = isRecord(carousel.project) ? { ...carousel.project } : {};
  delete extras[CAROUSEL_EXTENSION];
  const out = /** @type {Record<string, unknown>} */ ({
    ...extras,
    version: FORMAT,
    slug: carousel.slug,
    name: carousel.name,
    kind: "carousel",
    shape: carousel.shape,
    caption: carousel.caption,
    createdAt: new Date(carousel.created).toISOString(),
    updatedAt: new Date(carousel.updated).toISOString(),
  });
  if (isRecord(out["extensions"])) {
    const extensions = { ...out["extensions"] };
    delete extensions[CAROUSEL_EXTENSION];
    if (Object.keys(extensions).length) out["extensions"] = extensions;
    else delete out["extensions"];
  }
  return out;
};

/** @param {Carousel} carousel @returns {Array<Record<string, unknown>>} */
export const pagesOf = (carousel) => carousel.slides.map((slide) => pageOfSlide(slide, carousel.shape));

/**
 * Read a carousel's `project.json` and `pages.json`. A page without a
 * reference is dropped; an absent cover makes the first slide the cover.
 * @param {string} slug
 * @param {unknown} project
 * @param {unknown} pages
 * @returns {Carousel}
 */
export const carouselOf = (slug, project, pages) => {
  const record = isRecord(project) ? project : {};
  const extensions = isRecord(record["extensions"]) ? record["extensions"] : {};
  const old = isRecord(extensions[CAROUSEL_EXTENSION]) ? /** @type {Record<string, unknown>} */ (extensions[CAROUSEL_EXTENSION]) : {};
  const shape = isShape(record["shape"]) ? record["shape"] : isShape(old["shape"]) ? old["shape"] : "4:5";
  const list = Array.isArray(pages) ? pages : [];
  /** @type {Slide[]} */
  const slides = [];
  for (const page of list) {
    const slide = slideOfPage(page);
    if (slide !== null) slides.push(slide);
  }
  const coverId = slides.length === 0 ? "" : (slides.find((slide) => slide.cover === true)?.id ?? slides[0].id);
  const extras = { ...record };
  for (const key of ["version", "slug", "name", "kind", "shape", "caption", "createdAt", "updatedAt"]) delete extras[key];
  if (isRecord(extras["extensions"])) {
    const rest = { ...extras["extensions"] };
    delete rest[CAROUSEL_EXTENSION];
    if (Object.keys(rest).length) extras["extensions"] = rest;
    else delete extras["extensions"];
  }
  return {
    slug,
    name: typeof record["name"] === "string" && record["name"].length > 0 ? record["name"] : slug,
    shape,
    caption: typeof record["caption"] === "string" ? record["caption"] : "",
    slides: slides.map((slide) => ({ ...slide, cover: slide.id === coverId })),
    created: typeof record["createdAt"] === "string" ? Date.parse(record["createdAt"]) || Date.now() : Date.now(),
    updated: typeof record["updatedAt"] === "string" ? Date.parse(record["updatedAt"]) || Date.now() : Date.now(),
    project: extras,
  };
};
