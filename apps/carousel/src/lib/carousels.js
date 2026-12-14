/**
 * @file Carousel's pure parts, kept outside the views and the controller so they can be tested
 * under node: the two shapes, the crop frame's maths, the cover rules, reordering, the filenames
 * an export writes, and the carousel's `project.json` and `pages.json` inside the `studio/0.1`
 * format. A page points at a library asset or at an Image or Video project: what the format has
 * no field for sits in the page's `extensions` under `carlos:carousel`.
 */

/** The carousel's shape, `1:1` or `4:5`, and the canvas each makes. */
export const SHAPES = /** @type {Record<Shape, { width: number, height: number }>} */ ({
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 },
});

/** @typedef {"1:1" | "4:5"} Shape */
/** @typedef {{ x: number, y: number, w: number, h: number }} Crop */
/** @typedef {{ library: string, url?: string, name?: string, kind?: "image" | "video", ext?: string , width?: number, height?: number }} LibrarySource */
/** @typedef {{ project: string, name?: string, kind?: "image" | "video" }} ProjectSource */
/** @typedef {LibrarySource | ProjectSource} SlideSource */
/** @typedef {{ id: string, source: SlideSource, crop: Crop, alt: string, cover?: boolean }} Slide */
/** @typedef {{ slug: string, name: string, shape: Shape, caption: string, slides: Slide[], created: number, updated: number }} Carousel */
/** @typedef {{ page: number, title: string, shape: string }} CarouselSummary */

/** The extension key the format's `extensions` carries the carousel's own fields in. */
export const EXTENSION = "carlos:carousel";

/** @param {unknown} value @returns {value is Shape} */
export const isShape = (value) => value === "1:1" || value === "4:5";

/** @param {Shape} shape @returns {{ width: number, height: number }} */
export const shapeSize = (shape) => SHAPES[isShape(shape) ? shape : "4:5"];

/** @param {Shape} shape @returns {number} */
export const shapeRatio = (shape) => {
  const size = shapeSize(shape);
  return size.width / size.height;
};

/** A zero-padded number for an export's name. @param {number} value @returns {string} */
export const pad = (value) => String(value).padStart(2, "0");

/** @param {SlideSource} source @returns {boolean} */
export const isProjectSource = (source) => typeof (/** @type {ProjectSource} */ (source)).project === "string";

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

/** A full-frame crop, the frame a new slide starts with. @returns {Crop} */
export const defaultCrop = () => ({ x: 0, y: 0, w: 1, h: 1 });

/** @param {unknown} value @returns {value is number} */
const number = (value) => typeof value === "number" && Number.isFinite(value);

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

/** The scene meta a page of this shape carries. @param {Shape} shape */
export const pageMeta = (shape) => {
  const size = shapeSize(shape);
  return { width: size.width, height: size.height, fps: 1, duration: 1000, background: "#0a0a0a" };
};

/** @param {SlideSource} source @param {boolean} [keep] */
const sourceFields = (source, keep = true) => {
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
    ...(library.url === undefined || !keep ? {} : { url: library.url }),
    ...(library.name === undefined ? {} : { name: library.name }),
    ...(library.kind === undefined ? {} : { kind: library.kind }),
    ...(library.ext === undefined ? {} : { ext: library.ext }),
    ...(library.width === undefined ? {} : { width: library.width }),
    ...(library.height === undefined ? {} : { height: library.height }),
  };
};

/**
 * A slide as the format's page: a `studio/0.1` scene whose `extensions` carries the reference,
 * the crop, the alt text and the cover flag.
 * @param {Slide} slide
 * @param {Shape} shape
 */
export const pageOfSlide = (slide, shape) => ({
  format: "studio/0.1",
  meta: pageMeta(shape),
  layers: [{ id: "bg", type: "color-bg", start: 0, duration: 1000, color: "#0a0a0a" }],
  extensions: {
    [EXTENSION]: {
      source: sourceFields(slide.source),
      crop: clampCrop(slide.crop),
      alt: slide.alt,
      ...(slide.cover === true ? { cover: true } : {}),
    },
  },
});

/**
 * The slide a page carries, or null when it has no carousel fields.
 * @param {unknown} page
 * @returns {Slide | null}
 */
export const slideOfPage = (page) => {
  if (page === null || typeof page !== "object") return null;
  const extensions = /** @type {Record<string, unknown>} */ (page)["extensions"];
  if (extensions === null || typeof extensions !== "object") return null;
  const own = /** @type {Record<string, unknown>} */ (extensions)[EXTENSION];
  if (own === null || typeof own !== "object") return null;
  const fields = /** @type {Record<string, unknown>} */ (own);
  const raw = fields["source"];
  if (raw === null || typeof raw !== "object") return null;
  const source = /** @type {Record<string, unknown>} */ (raw);
  const library = typeof source["library"] === "string" ? source["library"] : "";
  const project = typeof source["project"] === "string" ? source["project"] : "";
  if (library === "" && project === "") return null;
  /** @type {SlideSource} */
  const ref = library !== ""
    ? {
      library,
      ...(typeof source["url"] === "string" ? { url: source["url"] } : {}),
      ...(typeof source["name"] === "string" ? { name: source["name"] } : {}),
      ...(source["kind"] === "video" ? { kind: /** @type {"video"} */ ("video") } : {}),
      ...(typeof source["ext"] === "string" ? { ext: source["ext"] } : {}),
      ...(typeof source["width"] === "number" ? { width: source["width"] } : {}),
      ...(typeof source["height"] === "number" ? { height: source["height"] } : {}),
    }
    : {
      project,
      ...(typeof source["name"] === "string" ? { name: source["name"] } : {}),
      ...(source["kind"] === "video" ? { kind: /** @type {"video"} */ ("video") } : {}),
    };
  const cropValue = fields["crop"];
  const crop = cropValue !== null && typeof cropValue === "object"
    ? clampCrop(/** @type {Crop} */ (cropValue))
    : defaultCrop();
  return {
    id: "slide-" + library + project,
    source: ref,
    crop,
    alt: typeof fields["alt"] === "string" ? fields["alt"] : "",
    ...(fields["cover"] === true ? { cover: true } : {}),
  };
};

/** @param {Carousel} carousel */
export const projectOf = (carousel) => ({
  version: "studio/0.1",
  slug: carousel.slug,
  name: carousel.name,
  kind: "carousel",
  caption: carousel.caption,
  createdAt: new Date(carousel.created).toISOString(),
  updatedAt: new Date(carousel.updated).toISOString(),
  extensions: { [EXTENSION]: { shape: carousel.shape } },
});

/** @param {Carousel} carousel @returns {Array<Record<string, unknown>>} */
export const pagesOf = (carousel) => carousel.slides.map((slide) => pageOfSlide(slide, carousel.shape));

/**
 * Read a project's `project.json` and `pages.json` into a carousel. A page the carousel does not
 * know is dropped; an absent cover makes the first slide the cover.
 * @param {string} slug
 * @param {unknown} project
 * @param {unknown} pages
 * @returns {Carousel}
 */
export const carouselOf = (slug, project, pages) => {
  const record = project !== null && typeof project === "object" ? /** @type {Record<string, unknown>} */ (project) : {};
  const extensions = record["extensions"] !== null && typeof record["extensions"] === "object"
    ? /** @type {Record<string, unknown>} */ (record["extensions"])
    : {};
  const own = extensions[EXTENSION] !== null && typeof extensions[EXTENSION] === "object"
    ? /** @type {Record<string, unknown>} */ (extensions[EXTENSION])
    : {};
  const shape = isShape(own["shape"]) ? own["shape"] : "4:5";
  const list = Array.isArray(pages) ? pages : [];
  /** @type {Slide[]} */
  const slides = [];
  for (const page of list) {
    const slide = slideOfPage(page);
    if (slide !== null) slides.push(slide);
  }
  const coverId = slides.length === 0 ? "" : (slides.find((slide) => slide.cover === true)?.id ?? slides[0].id);
  return {
    slug,
    name: typeof record["name"] === "string" && record["name"].length > 0 ? record["name"] : slug,
    shape,
    caption: typeof record["caption"] === "string" ? record["caption"] : "",
    slides: setCover(slides, coverId),
    created: typeof record["createdAt"] === "string" ? Date.parse(record["createdAt"]) || Date.now() : Date.now(),
    updated: typeof record["updatedAt"] === "string" ? Date.parse(record["updatedAt"]) || Date.now() : Date.now(),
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
