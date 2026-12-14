/**
 * @file Carousel's state: the list of carousels, the one open, its selected slide, its shape and
 * caption, adding and picking slides, reordering, the cover, replacing or removing a slide, and
 * the export of a numbered set into `renders/<date>/`. The carousel only frames what it points at:
 * a library asset or an Image or Video project stays in its own app.
 */

import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { registerTools } from "@lightstart/webmcp";
import listicle from "@carlos/studio/data/templates/listicle.js";
import polaroid from "@carlos/studio/data/templates/polaroid.js";
import { makeProjectsFromTemplate } from "@carlos/studio/templates/make-projects.js";
import {
  coverCrop,
  coverSlide,
  defaultCrop,
  exportName,
  isProjectSource,
  moveSlide,
  newCarousel,
  removeSlide as dropSlide,
  renderDate,
  setCover,
  shapeSize,
  slideOf,
  sourceUrl,
  uniqueSlug,
} from "../lib/carousels.js";
import { connectHost, openImage, pickMedia, templateFiles } from "../lib/host.js";
import { carouselTools } from "../lib/tools.js";

/** @import { Carousel, LibrarySource, Shape, Slide, SlideSource } from "../lib/carousels.js" */
/** @import { Repo } from "../lib/repo.js" */

/** The carousels a new one can start from, as `@carlos/studio/data` names them. */
export const TEMPLATES = [
  { id: "listicle", name: listicle.manifest.name, description: listicle.manifest.description },
  { id: "polaroid", name: polaroid.manifest.name, description: polaroid.manifest.description },
];

class CarouselController extends Controller {
  /** The list's rows: slug, name, its cover and how many slides. @type {import("@lightstart/light/signals").Signal<Array<{ slug: string, name: string, shape: Shape, count: number, cover: string }>>} */
  rows = signal(/** @type {Array<{ slug: string, name: string, shape: Shape, count: number, cover: string }>} */ ([]));
  /** The open carousel, or null on the list. @type {import("@lightstart/light/signals").Signal<Carousel | null>} */
  current = signal(/** @type {Carousel | null} */ (null));
  /** The selected slide's id. @type {import("@lightstart/light/signals").Signal<string>} */
  selected = signal("");
  /** A line under the bar after an action, already translated by the view that asks. @type {import("@lightstart/light/signals").Signal<{ key: string, name?: string } | null>} */
  note = signal(/** @type {{ key: string, name?: string } | null} */ (null));
  /** The names of the files the last export wrote. @type {import("@lightstart/light/signals").Signal<string[]>} */
  exported = signal(/** @type {string[]} */ ([]));
  /** Whether an export is running. @type {import("@lightstart/light/signals").Signal<boolean>} */
  exporting = signal(false);
  /** Whether the first read is done. @type {import("@lightstart/light/signals").Signal<boolean>} */
  ready = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);
  /** The selected slide, when one is. @type {import("@lightstart/light/signals").Computed<Slide | null>} */
  slide = computed(() => this.current.value?.slides.find((entry) => entry.id === this.selected.value) ?? this.current.value?.slides[0] ?? null);

  /** @type {Repo | null} */
  _repo = null;

  constructor() {
    super("carousel");
  }

  connected() {
    this.$own(registerTools(carouselTools(this)));
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    return this.refresh();
  }

  /** @returns {Promise<Repo>} */
  async repo() {
    if (this._repo === null) this._repo = (await connectHost()).repo;
    return this._repo;
  }

  /** Read the list again. @returns {Promise<void>} */
  async refresh() {
    const repo = await this.repo();
    const list = await repo.list();
    this.rows.value = list.map(({ slug, carousel }) => {
      const cover = coverSlide(carousel.slides);
      return {
        slug,
        name: carousel.name,
        shape: carousel.shape,
        count: carousel.slides.length,
        cover: cover === null ? "" : sourceUrl(cover.source),
      };
    });
    this.ready.value = true;
    const current = this.current.value;
    if (current !== null) {
      const found = list.find((entry) => entry.slug === current.slug);
      if (found === undefined) {
        this.current.value = null;
        this.selected.value = "";
      }
    }
  }

  /**
   * Open a carousel by its slug.
   * @param {string} slug
   * @returns {Promise<Carousel | null>}
   */
  async open(slug) {
    const repo = await this.repo();
    const carousel = await repo.load(slug);
    this.current.value = carousel;
    const cover = carousel === null ? null : coverSlide(carousel.slides);
    this.selected.value = cover?.id ?? "";
    this.exported.value = [];
    this.note.value = null;
    return carousel;
  }

  close() {
    this.current.value = null;
    this.selected.value = "";
    this.exported.value = [];
    this.note.value = null;
  }

  /** @param {string} id */
  select(id) {
    this.selected.value = id;
  }

  /**
   * Make a new, empty carousel.
   * @param {string} name
   * @returns {Promise<Carousel>}
   */
  async create(name) {
    const taken = this.rows.value.map((row) => row.slug);
    const carousel = newCarousel(name, { slug: uniqueSlug(name, taken) });
    const repo = await this.repo();
    await repo.save(carousel);
    await this.refresh();
    await this.open(carousel.slug);
    return carousel;
  }

  /**
   * Make a carousel from one of Studio's carousel templates. Its designed cards are Image
   * projects; without Image's maker the slides stand in and the note says so.
   * @param {string} id
   * @returns {Promise<Carousel | null>}
   */
  async createFromTemplate(id) {
    const template = TEMPLATES.find((entry) => entry.id === id);
    if (template === undefined) return null;
    const taken = this.rows.value.map((row) => row.slug);
    const slug = uniqueSlug(template.name, taken);
    const { fs, root, media } = await templateFiles();
    const made = await makeProjectsFromTemplate({ fs, root, media, templateId: id, name: template.name, slug });
    const carousel = /** @type {Carousel} */ (made.carouselObject);
    const repo = await this.repo();
    await repo.save(carousel);
    await this.refresh();
    await this.open(carousel.slug);
    this.note.value = { key: "carousel.note.templateCards", name: template.name };
    return carousel;
  }

  /**
   * Ask the system's picker and add what it answers.
   * @returns {Promise<number>}
   */
  async addSlides() {
    const sources = await pickMedia();
    return this.addSources(sources);
  }

  /**
   * Add sources after the selected slide, the first becoming the cover when there is none.
   * @param {SlideSource[]} sources
   * @returns {Promise<number>}
   */
  async addSources(sources) {
    const current = this.current.value;
    if (current === null || sources.length === 0) return 0;
    const hasCover = current.slides.some((entry) => entry.cover === true);
    const added = sources.map((source, index) => slideOf(source, !hasCover && index === 0));
    const at = current.slides.findIndex((entry) => entry.id === this.selected.value);
    const slides = [...current.slides];
    slides.splice(at >= 0 ? at + 1 : slides.length, 0, ...added);
    const coverId = slides.find((entry) => entry.cover === true)?.id ?? added[0]?.id ?? "";
    current.slides = setCover(slides, coverId);
    return this._commit(current, added[0]?.id);
  }

  /**
   * Open Image for a designed card, or note that it cannot.
   * @returns {Promise<boolean>}
   */
  async addDesignedCard() {
    const opened = await openImage();
    if (!opened) this.note.value = { key: "carousel.note.noImage" };
    return opened;
  }

  /**
   * @param {number} from
   * @param {number} to
   * @returns {Promise<boolean>}
   */
  async move(from, to) {
    const current = this.current.value;
    if (current === null) return false;
    const slides = moveSlide(current.slides, from, to);
    if (slides === current.slides) return false;
    current.slides = slides;
    await this._save(current);
    return true;
  }

  /** @param {string} id @returns {Promise<void>} */
  async makeCover(id) {
    const current = this.current.value;
    if (current === null) return;
    current.slides = setCover(current.slides, id);
    await this._save(current);
  }

  /** @param {string} id @returns {Promise<void>} */
  async remove(id) {
    const current = this.current.value;
    if (current === null) return;
    current.slides = dropSlide(current.slides, id);
    if (this.selected.value === id) this.selected.value = coverSlide(current.slides)?.id ?? "";
    await this._save(current);
  }

  /**
   * Pick a replacement for a slide whose source is gone, keeping its crop, alt and cover.
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  async replace(id) {
    const current = this.current.value;
    if (current === null) return false;
    const sources = await pickMedia();
    const source = sources[0];
    if (source === undefined) return false;
    current.slides = current.slides.map((entry) => (entry.id === id ? { ...entry, source, crop: defaultCrop() } : entry));
    this.selected.value = id;
    await this._save(current);
    return true;
  }

  /**
   * @param {Shape} shape
   * @returns {Promise<void>}
   */
  async setShape(shape) {
    const current = this.current.value;
    if (current === null || current.shape === shape) return;
    current.shape = shape;
    current.slides = current.slides.map((slide) => {
      if (isProjectSource(slide.source)) return slide;
      const source = /** @type {LibrarySource} */ (slide.source);
      if (typeof source.width !== "number" || typeof source.height !== "number") return slide;
      return { ...slide, crop: coverCrop(source.width, source.height, shape) };
    });
    await this._save(current);
  }

  /**
   * @param {string} caption
   * @returns {Promise<void>}
   */
  async setCaption(caption) {
    const current = this.current.value;
    if (current === null || current.caption === caption) return;
    current.caption = caption;
    await this._save(current);
  }

  /**
   * @param {string} id
   * @param {string} alt
   * @returns {Promise<void>}
   */
  async setAlt(id, alt) {
    const current = this.current.value;
    if (current === null) return;
    current.slides = current.slides.map((entry) => (entry.id === id ? { ...entry, alt } : entry));
    await this._save(current);
  }

  /**
   * @param {string} id
   * @param {{ x: number, y: number, w: number, h: number }} crop
   * @returns {Promise<void>}
   */
  async setCrop(id, crop) {
    const current = this.current.value;
    if (current === null) return;
    current.slides = current.slides.map((entry) => (entry.id === id ? { ...entry, crop } : entry));
    await this._save(current);
  }

  /**
   * Fit a slide's crop to its source and the carousel's shape.
   * @param {string} id
   * @param {number} width
   * @param {number} height
   * @returns {Promise<void>}
   */
  async fitCrop(id, width, height) {
    const current = this.current.value;
    if (current === null || width <= 0 || height <= 0) return;
    await this.setCrop(id, coverCrop(width, height, current.shape));
  }

  /**
   * Write a numbered set into `renders/<date>/`: a JPEG per image or designed card, a video's own
   * file for a video slide.
   * @returns {Promise<string[]>}
   */
  async export() {
    const current = this.current.value;
    if (current === null || current.slides.length === 0) return [];
    this.exporting.value = true;
    this.exported.value = [];
    try {
      const repo = await this.repo();
      const date = renderDate();
      /** @type {string[]} */
      const files = [];
      for (const [index, slide] of current.slides.entries()) {
        const name = exportName(slide, index);
        const blob = await this._renderSlide(slide, current);
        if (blob !== null) await repo.writeRender(current.slug, date, name, blob);
        files.push(name);
      }
      this.exported.value = files;
      this.note.value = { key: "carousel.note.exported", name: String(files.length) };
      return files;
    } finally {
      this.exporting.value = false;
    }
  }

  /**
   * @param {Slide} slide
   * @param {Carousel} carousel
   * @returns {Promise<Blob | null>}
   */
  async _renderSlide(slide, carousel) {
    const url = sourceUrl(slide.source);
    if (url !== "" && slide.source.kind === "video") {
      try {
        const response = await fetch(url);
        if (response.ok) return await response.blob();
      } catch {}
      return null;
    }
    const size = shapeSize(carousel.shape);
    const canvas = document.createElement("canvas");
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext("2d");
    if (context === null) return null;
    if (url !== "")
      try {
        const image = await this._image(url);
        const crop = slide.crop;
        const sx = crop.x * image.width;
        const sy = crop.y * image.height;
        const sw = crop.w * image.width;
        const sh = crop.h * image.height;
        context.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
        return await this._blob(canvas);
      } catch {}
    this._drawCard(context, slide, carousel, size);
    return await this._blob(canvas);
  }

  /** @param {string} url @returns {Promise<HTMLImageElement>} */
  _image(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("image did not load"));
      image.src = url;
    });
  }

  /** @param {HTMLCanvasElement} canvas @returns {Promise<Blob | null>} */
  _blob(canvas) {
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.9));
  }

  /**
   * A designed card's place when its project is not here to draw: the shape, a ground, its alt.
   * @param {CanvasRenderingContext2D} context
   * @param {Slide} slide
   * @param {Carousel} carousel
   * @param {{ width: number, height: number }} size
   */
  _drawCard(context, slide, carousel, size) {
    context.fillStyle = "#1b1d24";
    context.fillRect(0, 0, size.width, size.height);
    context.fillStyle = "#f4f1ea";
    context.textAlign = "center";
    context.textBaseline = "middle";
    const title = isProjectSource(slide.source)
      ? (/** @type {{ name?: string }} */ (slide.source).name ?? "Designed card")
      : "Designed card";
    context.font = "600 " + String(Math.round(size.width * 0.055)) + "px sans-serif";
    wrapLines(context, title, size.width * 0.74).forEach((line, index, lines) => {
      const y = size.height / 2 + (index - (lines.length - 1) / 2) * size.width * 0.08;
      context.fillText(line, size.width / 2, y);
    });
    if (slide.alt.trim().length > 0) {
      context.fillStyle = "#b9b5aa";
      context.font = "400 " + String(Math.round(size.width * 0.035)) + "px sans-serif";
      wrapLines(context, slide.alt, size.width * 0.72).slice(0, 3).forEach((line, index, lines) => {
        const y = size.height * 0.72 + (index - (lines.length - 1) / 2) * size.width * 0.05;
        context.fillText(line, size.width / 2, y);
      });
    }
    context.fillStyle = "#8f8b82";
    context.font = "500 " + String(Math.round(size.width * 0.028)) + "px sans-serif";
    context.fillText(carousel.name, size.width / 2, size.height - size.width * 0.08);
  }

  /**
   * @param {Carousel} carousel
   * @param {string} [select]
   * @returns {Promise<number>}
   */
  async _commit(carousel, select) {
    if (select !== undefined) this.selected.value = select;
    await this._save(carousel);
    return carousel.slides.length;
  }

  /** @param {Carousel} carousel @returns {Promise<void>} */
  async _save(carousel) {
    carousel.updated = Date.now();
    const repo = await this.repo();
    await repo.save(carousel);
    this.current.value = { ...carousel };
    await this.refresh();
  }
}

/**
 * @param {CanvasRenderingContext2D} context
 * @param {string} text
 * @param {number} maxWidth
 * @returns {string[]}
 */
const wrapLines = (context, text, maxWidth) => {
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  /** @type {string[]} */
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line.length === 0 ? word : line + " " + word;
    if (context.measureText(next).width > maxWidth && line.length > 0) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line.length > 0) lines.push(line);
  return lines;
};

export default new CarouselController();
