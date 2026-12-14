/**
 * @file Carousel's pure UI parts, kept outside the views and the controller so they can be
 * tested under node: the two shapes, the crop frame's maths, the cover rules, reordering and the
 * filenames an export writes. The carousel's `project.json` and `pages.json` live in
 * `@carlos/studio/format/carousel.js`; the names are re-exported here for the app.
 */

import {
  clampCrop,
  defaultCrop,
  isProjectSource,
  shapeRatio,
} from "@carlos/studio/format/carousel.js";

export {
  carouselOf,
  clampCrop,
  defaultCrop,
  isProjectSource,
  isShape,
  pageMeta,
  pagesOf,
  projectOf,
  shapeRatio,
  shapeSize,
  SHAPES,
} from "@carlos/studio/format/carousel.js";

/** @typedef {import("@carlos/studio/format/carousel.js").Shape} Shape */
/** @typedef {import("@carlos/studio/format/carousel.js").Crop} Crop */
/** @typedef {import("@carlos/studio/format/carousel.js").LibrarySource} LibrarySource */
/** @typedef {import("@carlos/studio/format/carousel.js").ProjectSource} ProjectSource */
/** @typedef {import("@carlos/studio/format/carousel.js").SlideSource} SlideSource */
/** @typedef {import("@carlos/studio/format/carousel.js").Slide} Slide */
/** @typedef {import("@carlos/studio/format/carousel.js").Carousel} Carousel */
/** @typedef {{ page: number, title: string, shape: string }} CarouselSummary */

/** A zero-padded number for an export's name. @param {number} value @returns {string} */
export const pad = (value) => String(value).padStart(2, "0");

/** The file an export writes for a slide: a video keeps its own extension, everything else is a JPEG. @param {Slide} slide @returns {string} */
export const slideExt = (slide) => {
  const source = slide.source;
  if (isProjectSource(source)) return "jpg";
  const kind = /** @type {LibrarySource} */ (source).kind;
  if (kind === "video") return (/** @type {LibrarySource} */ (source).ext || "mp4").toLowerCase();
  return "jpg";
};

/** The name of a slide's export, numbered from 1. @param {Slide} slide @param {number} index @returns {string} */
export const exportName = (slide, index) => pad(index + 1) + "." + slideExt(slide);

/** Every export's name, in slide order. @param {Slide[]} slides @returns {string[]} */
export const exportNames = (slides) => slides.map((slide, index) => exportName(slide, index));

/**
 * The largest centred crop of a source that fills the carousel's shape (what object-fit cover
 * does), normalised to the source.
 * @param {number} mediaWidth
 * @param {number} mediaHeight
 * @param {Shape} shape
 * @returns {Crop}
 */
export const coverCrop = (mediaWidth, mediaHeight, shape) => {
  const source = mediaWidth > 0 && mediaHeight > 0 ? mediaWidth / mediaHeight : 1;
  const target = shapeRatio(shape);
  if (source > target) {
    const w = target / source;
    return clampCrop({ x: (1 - w) / 2, y: 0, w, h: 1 });
  }
  const h = source / target;
  return clampCrop({ x: 0, y: (1 - h) / 2, w: 1, h });
};

/**
 * The crop shape a lock keeps, in a source's normalised coordinates: the carousel's shape
 * divided by the source's own width over height, so the frame drawn on screen keeps the shape.
 * @param {Shape} shape
 * @param {number} mediaWidth
 * @param {number} mediaHeight
 * @returns {number}
 */
export const cropAspect = (shape, mediaWidth, mediaHeight) => {
  const source = mediaWidth > 0 && mediaHeight > 0 ? mediaWidth / mediaHeight : 1;
  return shapeRatio(shape) / source;
};

/**
 * Resize a crop by one of its corners, keeping the opposite corner anchored and the crop inside
 * its source. `point` is the dragged corner in the source's normalised coordinates, and `aspect`
 * is the crop's width over height (see `cropAspect`), so the frame keeps the carousel's shape.
 * @param {Crop} crop
 * @param {"nw" | "ne" | "sw" | "se"} corner
 * @param {{ x: number, y: number }} point
 * @param {number} aspect
 * @returns {Crop}
 */
export const resizeCrop = (crop, corner, point, aspect) => {
  const safe = clampCrop(crop);
  const ratio = Number.isFinite(aspect) && aspect > 0 ? aspect : 1;
  const east = corner.endsWith("e");
  const south = corner.startsWith("s");
  const anchorX = east ? safe.x : safe.x + safe.w;
  const anchorY = south ? safe.y : safe.y + safe.h;
  const maxW = east ? 1 - anchorX : anchorX;
  const maxH = south ? 1 - anchorY : anchorY;
  const wantedW = Math.max(Math.abs(point.x - anchorX), Math.abs(point.y - anchorY) * ratio);
  let w = Math.min(Math.max(0.01, wantedW), Math.max(0.01, maxW));
  let h = w / ratio;
  if (h > maxH) {
    h = Math.max(0.01, maxH);
    w = h * ratio;
  }
  h = Math.min(h, 1);
  w = Math.min(w, 1);
  const x = east ? anchorX : anchorX - w;
  const y = south ? anchorY : anchorY - h;
  return clampCrop({ x, y, w, h });
};

/**
 * A media's rectangle inside a stage, centred and scaled to fit it (what `object-fit: contain`
 * does), so the crop frame can be drawn over the whole photo.
 * @param {number} stageWidth
 * @param {number} stageHeight
 * @param {number} mediaWidth
 * @param {number} mediaHeight
 * @returns {{ x: number, y: number, w: number, h: number }}
 */
export const containRect = (stageWidth, stageHeight, mediaWidth, mediaHeight) => {
  if (stageWidth <= 0 || stageHeight <= 0 || mediaWidth <= 0 || mediaHeight <= 0)
    return { x: 0, y: 0, w: 0, h: 0 };
  const scale = Math.min(stageWidth / mediaWidth, stageHeight / mediaHeight);
  const w = mediaWidth * scale;
  const h = mediaHeight * scale;
  return { x: (stageWidth - w) / 2, y: (stageHeight - h) / 2, w, h };
};

/**
 * A crop as the pixels of a source, for a canvas's `drawImage`.
 * @param {Crop} crop
 * @param {number} mediaWidth
 * @param {number} mediaHeight
 * @returns {{ sx: number, sy: number, sw: number, sh: number }}
 */
export const cropRect = (crop, mediaWidth, mediaHeight) => {
  const safe = clampCrop(crop);
  return {
    sx: safe.x * mediaWidth,
    sy: safe.y * mediaHeight,
    sw: safe.w * mediaWidth,
    sh: safe.h * mediaHeight,
  };
};

/**
 * Move a crop's frame by a fraction of the source, keeping it inside.
 * @param {Crop} crop
 * @param {number} dx
 * @param {number} dy
 * @returns {Crop}
 */
export const moveCrop = (crop, dx, dy) => clampCrop({ ...crop, x: crop.x + dx, y: crop.y + dy });

/** The slide marked cover, or the first slide. @param {Slide[]} slides @returns {Slide | null} */
export const coverSlide = (slides) => slides.find((slide) => slide.cover === true) ?? slides[0] ?? null;

/** The index of the cover slide, or -1. @param {Slide[]} slides @returns {number} */
export const coverIndex = (slides) => {
  const index = slides.findIndex((slide) => slide.cover === true);
  return index >= 0 ? index : slides.length > 0 ? 0 : -1;
};

/**
 * Make `id` the only cover; a carousel with slides always has one.
 * @param {Slide[]} slides
 * @param {string} id
 * @returns {Slide[]}
 */
export const setCover = (slides, id) => {
  if (slides.length === 0) return slides;
  const found = slides.some((slide) => slide.id === id);
  const chosen = found ? id : slides[0].id;
  return slides.map((slide) => {
    const cover = slide.id === chosen;
    return slide.cover === cover ? slide : { ...slide, cover };
  });
};

/**
 * Reorder slides; the cover moves with its slide.
 * @param {Slide[]} slides
 * @param {number} from
 * @param {number} to
 * @returns {Slide[]}
 */
export const moveSlide = (slides, from, to) => {
  if (from === to || from < 0 || to < 0 || from >= slides.length || to >= slides.length) return slides;
  const next = [...slides];
  const [moved] = next.splice(from, 1);
  if (moved === undefined) return slides;
  next.splice(to, 0, moved);
  return next;
};

/**
 * Drop a slide, moving the cover to the first one left when it was the cover.
 * @param {Slide[]} slides
 * @param {string} id
 * @returns {Slide[]}
 */
export const removeSlide = (slides, id) => {
  const left = slides.filter((slide) => slide.id !== id);
  if (left.length === 0) return left;
  if (left.some((slide) => slide.cover === true)) return left;
  return setCover(left, left[0].id);
};

/**
 * A slide's source as the UI names it.
 * @param {SlideSource} source
 * @returns {string}
 */
export const sourceName = (source) => {
  if (isProjectSource(source)) return (/** @type {ProjectSource} */ (source)).name || (/** @type {ProjectSource} */ (source)).project;
  return (/** @type {LibrarySource} */ (source)).name || (/** @type {LibrarySource} */ (source)).library;
};

/** The URL a slide draws, when its source has one. @param {SlideSource} source @returns {string} */
export const sourceUrl = (source) => (isProjectSource(source) ? "" : (/** @type {LibrarySource} */ (source)).url || "");

/** A new slide from a library item or a project reference. @param {SlideSource} source @param {boolean} [cover] @returns {Slide} */
export const slideOf = (source, cover = false) => ({
  id: "slide-" + Math.random().toString(36).slice(2, 10),
  source,
  crop: defaultCrop(),
  alt: "",
  ...(cover ? { cover: true } : {}),
});

/** @param {string} value @returns {string} */
export const slugify = (value) => {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return slug.length > 0 ? slug : "carousel";
};

/**
 * A slug not already in `taken`, numbered from 2 when it repeats.
 * @param {string} name
 * @param {Iterable<string>} taken
 * @returns {string}
 */
export const uniqueSlug = (name, taken) => {
  const base = slugify(name);
  const used = new Set(taken);
  if (!used.has(base)) return base;
  let index = 2;
  while (used.has(base + "-" + String(index))) index += 1;
  return base + "-" + String(index);
};

/** @param {string} name @param {Partial<Carousel>} [extra] @returns {Carousel} */
export const newCarousel = (name, extra = {}) => {
  const now = Date.now();
  return {
    slug: slugify(name),
    name: name.trim() || "Carousel",
    shape: "4:5",
    caption: "",
    slides: [],
    created: now,
    updated: now,
    ...extra,
  };
};

/** A carousel's row in the list. @param {Carousel} carousel @returns {CarouselSummary} */
export const summaryOf = (carousel) => ({
  page: carousel.slides.length,
  title: carousel.name,
  shape: carousel.shape,
});

/** The day a render folder is named for. @param {Date} [date] @returns {string} */
export const renderDate = (date = new Date()) =>
  String(date.getFullYear()) + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
