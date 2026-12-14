/**
 * @file One carousel: the strip of slides (drag to reorder, the cover marked), the selected slide
 * framed in the carousel's shape with its crop as a draggable frame, its alt text, the shape and
 * caption, and Export. The media itself is not edited here: only the frame over it.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { currentRoute } from "@lightstart/app/web";
import carousel from "../controllers/carousel.js";
import { cropAspect, isProjectSource, moveCrop, resizeCrop, sourceName, sourceUrl } from "../lib/carousels.js";

/** @import { Crop, Slide } from "../lib/carousels.js" */

/** @typedef {"nw" | "ne" | "sw" | "se"} Corner */

class CarouselPage extends View {
  static icons = ["plus", "download"];

  /** @type {import("@lightstart/light/signals").Signal<string | null>} */
  altDraft = signal(/** @type {string | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string | null>} */
  captionDraft = signal(/** @type {string | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<Crop | null>} */
  liveCrop = signal(/** @type {Crop | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  dragFrom = signal(-1);
  /** A slide whose media failed to load, shown as gone. @type {import("@lightstart/light/signals").Signal<string>} */
  broken = signal("");

  /** @type {{ clientX: number, clientY: number, crop: Crop, corner: Corner | null } | null} */
  _drag = null;

  /** The corner handles a crop frame draws, clockwise from the top left. @type {Corner[]} */
  static corners = ["nw", "ne", "se", "sw"];

  firstUpdated() {
    const slug = currentRoute.value?.params?.slug ?? "";
    const open = carousel.current.value?.slug ?? "";
    if (slug.length > 0 && slug !== open) void carousel.open(slug);
  }

  /** @param {string} id */
  async _select(id) {
    this.altDraft.value = null;
    this.broken.value = "";
    carousel.select(id);
  }

  /** @param {PointerEvent} event @param {number} index */
  _thumbDown(event, index) {
    if (event.button !== 0) return;
    event.preventDefault();
    this.dragFrom.value = index;
    const target = event.currentTarget;
    if (target instanceof Element) target.setPointerCapture(event.pointerId);
  }

  /** @param {PointerEvent} event */
  _thumbUp(event) {
    const from = this.dragFrom.value;
    this.dragFrom.value = -1;
    if (from < 0) return;
    const target = this._thumbAt(event.clientX, event.clientY);
    if (target >= 0 && target !== from) void carousel.move(from, target);
  }

  /** @param {number} x @param {number} y @returns {number} */
  _thumbAt(x, y) {
    if (typeof document === "undefined") return -1;
    const element = document.elementFromPoint(x, y)?.closest(".car-thumb");
    if (!(element instanceof HTMLElement)) return -1;
    const index = Number(element.dataset.index ?? "");
    return Number.isInteger(index) ? index : -1;
  }

  /** @param {PointerEvent} event @param {Slide} slide @param {Corner | null} [corner] */
  _frameDown(event, slide, corner = null) {
    if (event.button !== 0) return;
    event.preventDefault();
    if (corner !== null) event.stopPropagation();
    this._drag = { clientX: event.clientX, clientY: event.clientY, crop: this.liveCrop.value ?? slide.crop, corner };
    this.liveCrop.value = this._drag.crop;
    const target = event.currentTarget;
    if (target instanceof Element) {
      try { target.setPointerCapture(event.pointerId); } catch {}
    }
  }

  /** @param {Slide} slide @returns {{ width: number, height: number }} */
  _natural(slide) {
    const element = this.querySelector(".car-shot .car-media");
    if (element instanceof HTMLImageElement) return { width: element.naturalWidth, height: element.naturalHeight };
    if (element instanceof HTMLVideoElement) return { width: element.videoWidth, height: element.videoHeight };
    void slide;
    return { width: 0, height: 0 };
  }

  /** @param {PointerEvent} event @param {Slide} slide */
  _frameMove(event, slide) {
    if (this._drag === null) return;
    const shot = this.querySelector(".car-shot");
    if (!(shot instanceof HTMLElement)) return;
    const rect = shot.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    if (this._drag.corner !== null) {
      const natural = this._natural(slide);
      const shape = carousel.current.value?.shape ?? "4:5";
      const aspect = cropAspect(shape, natural.width, natural.height);
      const point = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
      this.liveCrop.value = resizeCrop(this._drag.crop, this._drag.corner, point, aspect);
      return;
    }
    const dx = (event.clientX - this._drag.clientX) / rect.width;
    const dy = (event.clientY - this._drag.clientY) / rect.height;
    this.liveCrop.value = moveCrop(this._drag.crop, dx, dy);
  }

  /** @param {Slide} slide */
  _frameUp(slide) {
    if (this._drag === null) return;
    const crop = this.liveCrop.value ?? slide.crop;
    this._drag = null;
    this.liveCrop.value = null;
    void carousel.setCrop(slide.id, crop);
  }

  /** @param {Slide} slide */
  _fitIfFull(slide) {
    if (slide.crop.w >= 1 && slide.crop.h >= 1) this._fit(slide);
  }

  /** @param {Slide} slide */
  _fit(slide) {
    const element = this.querySelector(".car-shot img, .car-shot video");
    const width = element instanceof HTMLImageElement ? element.naturalWidth : element instanceof HTMLVideoElement ? element.videoWidth : 0;
    const height = element instanceof HTMLImageElement ? element.naturalHeight : element instanceof HTMLVideoElement ? element.videoHeight : 0;
    if (width > 0 && height > 0) void carousel.fitCrop(slide.id, width, height);
  }

  async _addSlides() {
    const count = await carousel.addSlides();
    if (count > 0) this.altDraft.value = null;
  }

  /** @param {Slide} slide */
  _frameStyle(slide) {
    const crop = this.liveCrop.value ?? slide.crop;
    return "left:" + String(crop.x * 100) + "%;top:" + String(crop.y * 100) + "%;width:" + String(crop.w * 100) + "%;height:" + String(crop.h * 100) + "%";
  }

  /** @param {Slide} slide */
  _missing(slide) {
    return (!isProjectSource(slide.source) && sourceUrl(slide.source) === "") || this.broken.value === slide.id;
  }

  /** @param {Slide} slide @param {number} index */
  _thumb(slide, index) {
    const url = sourceUrl(slide.source);
    const kind = slide.source.kind;
    return key(slide.id, html`
      <button type="button" class="car-thumb ${slide.cover === true ? "cover" : ""} ${carousel.selected.value === slide.id ? "on" : ""}"
        data-index=${index} title=${sourceName(slide.source)}
        @pointerdown=${(/** @type {PointerEvent} */ event) => this._thumbDown(event, index)}
        @pointerup=${(/** @type {PointerEvent} */ event) => this._thumbUp(event)}
        @click=${() => this._select(slide.id)}>
        <span class="car-thumb-media">
          ${url.length > 0 && kind === "video"
            ? html`<video src=${url} muted playsinline preload="metadata"></video>`
            : url.length > 0
              ? html`<img src=${url} alt="" draggable="false" />`
              : html`<span class="car-thumb-card">${isProjectSource(slide.source) ? t("carousel.slide.card") : "?"}</span>`}
        </span>
        <span class="car-thumb-number">${index + 1}</span>
        ${slide.cover === true ? html`<span class="car-thumb-cover">${t("carousel.slide.cover")}</span>` : nothing}
      </button>
    `);
  }

  /** @param {Slide} slide */
  _stage(slide) {
    if (this._missing(slide))
      return html`
        <div class="car-lost">
          <p class="car-lost-title">${t("carousel.slide.missing")}</p>
          <p class="car-lost-text">${t("carousel.slide.missingText")}</p>
          <div class="car-lost-actions">
            <button type="button" class="car-action" @click=${() => { this.broken.value = ""; void carousel.replace(slide.id); }}>${t("carousel.slide.replace")}</button>
            <button type="button" class="car-action danger" @click=${() => void carousel.remove(slide.id)}>${t("carousel.slide.remove")}</button>
          </div>
        </div>`;
    const url = sourceUrl(slide.source);
    if (url === "")
      return html`
        <div class="car-lost card">
          <p class="car-lost-title">${sourceName(slide.source)}</p>
          <p class="car-lost-text">${t("carousel.slide.designedCard")}</p>
        </div>`;
    return html`
      <div class="car-shot" @pointermove=${(/** @type {PointerEvent} */ event) => this._frameMove(event, slide)}
        @pointerup=${() => this._frameUp(slide)} @pointercancel=${() => this._frameUp(slide)}>
        ${slide.source.kind === "video"
          ? html`<video class="car-media" src=${url} muted playsinline preload="metadata" @loadedmetadata=${() => this._fitIfFull(slide)} @error=${() => { this.broken.value = slide.id; }}></video>`
          : html`<img class="car-media" src=${url} alt=${slide.alt} draggable="false" @load=${() => this._fitIfFull(slide)} @error=${() => { this.broken.value = slide.id; }} />`}
        <div class="car-frame" style=${this._frameStyle(slide)}
          @pointerdown=${(/** @type {PointerEvent} */ event) => this._frameDown(event, slide)}>
          ${CarouselPage.corners.map((corner) => html`
            <span class="car-frame-handle ${corner}" data-corner=${corner}
              @pointerdown=${(/** @type {PointerEvent} */ event) => this._frameDown(event, slide, corner)}></span>
          `)}
        </div>
      </div>`;
  }

  render() {
    const current = carousel.current.value;
    if (current === null || current.slides.length === 0)
      return html`<div class="car-place"><p class="car-quiet">${t("carousel.slide.empty")}</p></div>`;
    const slide = carousel.slide.value;
    const note = carousel.note.value;
    const exported = carousel.exported.value;
    return html`
      <div class="car-place detail">
        <div class="car-scroll">
          <section class="car-strip-wrap">
            <div class="car-strip">
              ${current.slides.map((entry, index) => this._thumb(entry, index))}
              <div class="car-strip-actions">
                <button type="button" class="car-add" @click=${() => this._addSlides()}>
                  <span aria-hidden="true">+</span> ${t("carousel.slide.add")}
                </button>
                <button type="button" class="car-add ghost" @click=${() => void carousel.addDesignedCard()}>
                  ${t("carousel.slide.addCard")}
                </button>
              </div>
            </div>
          </section>

          ${slide === null ? nothing : html`
            <div class="car-work">
              <section class="car-stage-wrap">
                <div class=${"car-stage " + (current.shape === "1:1" ? "square" : "portrait")}>
                  ${this._stage(slide)}
                </div>
                <div class="car-stage-actions">
                  <button type="button" class="car-action" @click=${() => this._fit(slide)}>${t("carousel.slide.fit")}</button>
                  <button type="button" class="car-action" @click=${() => void carousel.makeCover(slide.id)}>${t("carousel.slide.makeCover")}</button>
                  <button type="button" class="car-action" @click=${() => { this.broken.value = ""; void carousel.replace(slide.id); }}>${t("carousel.slide.replace")}</button>
                  <button type="button" class="car-action danger" @click=${() => void carousel.remove(slide.id)}>${t("carousel.slide.remove")}</button>
                </div>
              </section>

              <section class="car-fields">
                <div class="car-field-group">
                  <span class="car-label">${t("carousel.slide.shape")}</span>
                  <div class="car-shapes">
                    ${(["1:1", "4:5"]).map((shape) => html`
                      <button type="button" class="car-shape ${current.shape === shape ? "on" : ""}" data-shape=${shape}
                        @click=${() => void carousel.setShape(/** @type {"1:1" | "4:5"} */ (shape))}>${shape}</button>
                    `)}
                  </div>
                </div>
                <div class="car-field-group">
                  <lc-input label=${t("carousel.slide.alt")} .value=${this.altDraft.value ?? slide.alt}
                    placeholder=${t("carousel.slide.altPlaceholder")}
                    @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.altDraft.value = event.detail.value; }}
                    @change=${() => { void carousel.setAlt(slide.id, this.altDraft.value ?? slide.alt); this.altDraft.value = null; }}></lc-input>
                </div>
                <div class="car-field-group">
                  <lc-input label=${t("carousel.slide.caption")} .value=${this.captionDraft.value ?? current.caption}
                    placeholder=${t("carousel.slide.captionPlaceholder")}
                    @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.captionDraft.value = event.detail.value; }}
                    @change=${() => { void carousel.setCaption(this.captionDraft.value ?? current.caption); this.captionDraft.value = null; }}></lc-input>
                </div>
                <div class="car-export">
                  <button type="button" class="car-export-button" ?disabled=${carousel.exporting.value} @click=${() => void carousel.export()}>
                    ${carousel.exporting.value ? t("carousel.export.working") : t("carousel.export.action")}
                  </button>
                  ${exported.length > 0
                    ? html`<p class="car-export-list">${t("carousel.export.files")}: ${exported.join(", ")}</p>`
                    : html`<p class="car-hint-line">${t("carousel.export.hint")}</p>`}
                </div>
              </section>
            </div>
          `}
        </div>
        ${note === null ? nothing : html`<p class="car-note" role="status">${t(note.key, note.name === undefined ? {} : { name: note.name })}</p>`}
      </div>
    `;
  }
}

View.register("carousel-page", CarouselPage);
