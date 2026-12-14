/**
 * Carousel documents: the page list behind `activeTimeline`, per-slide
 * captions, page designs, and the slide-motion edits (replace the main photo,
 * add or remove the zoom that turns a still slide into a short video).
 */
import { defineMixin } from "@lightstart/light/controller";
import {
  animatePage, deanimatePage, isPageAnimated, mainPhotoLayer, motionLayer, replaceLayerWithMedia, SLIDE_MOTION_DEFAULT_MS,
} from "../../timeline/animate-slide.js";
import { notify } from "./shared.js";

/** @import { StudioDocController } from "../controller-types.d.ts" */

/** @import { Timeline, AssetDragPayloadItem, CarouselPageOp } from "../../types.ts" */

const CAPTION_DEBOUNCE_MS = 600;

export const docCarousel = defineMixin(/** @satisfies {ThisType<StudioDocController>} */ ({
  props: {
    pages: /** @type {Timeline[]} */ ([]),
    activePage: 0,
    caption: "",
    perSlideCaptions: false,
    slideCaptions: /** @type {string[]} */ ([]),
  },
  _captionTimer: /** @type {number | ReturnType<typeof setTimeout>} */ (0),

  disconnected() {
    if (this._captionTimer) clearTimeout(this._captionTimer);
  },

  /** @param {number} idx */
  async selectPage(idx) {
    if (idx === this.activePage || idx < 0 || idx >= this.pages.length) return;
    await this.flushSave();
    this.stopPlayback();
    this._resetPlayhead();
    this.activePage = idx;
    this.activeTimeline = this.pages[idx];
    this.selectClips([], "set");
    this.drillInId = "";
    await this.loadAssets();
    this.maybeAutoPlay();
    await this.persistProjectMeta();
  },

  /** @param {CarouselPageOp} op */
  async carouselPageOp(op) {
    const edit = op.type === "add" ? { op: "add_page" }
      : op.type === "move" ? { op: "move_page", from: op.from, to: op.to }
      : { op: op.type === "remove" ? "remove_page" : "duplicate_page", idx: op.idx };
    await this.apply([edit]);
    await this.flushSave();
  },

  /** @param {number} idx @param {string} templateId @param {Record<string, unknown>} [inputs] */
  async applyPageDesign(idx, templateId, inputs) {
    await this.apply([{ op: "apply_design", idx, templateId, inputs }]);
    await this.flushSave();
  },

  _scheduleCaptionSave() {
    if (this._captionTimer) clearTimeout(this._captionTimer);
    this._captionTimer = setTimeout(() => { this._captionTimer = 0; this.persistProjectMeta(); }, CAPTION_DEBOUNCE_MS);
  },

  /** @param {string} value */
  setCaption(value) {
    this.caption = value;
    this._scheduleCaptionSave();
  },

  /** @param {boolean} on */
  togglePerSlideCaptions(on) {
    this.perSlideCaptions = !!on;
    return this.persistProjectMeta();
  },

  /** @param {string} value */
  setActiveCaption(value) {
    if (this.perSlideCaptions) {
      const arr = [...this.slideCaptions];
      while (arr.length <= this.activePage) arr.push("");
      arr[this.activePage] = value;
      this.slideCaptions = arr;
    } else this.caption = value;
    this._scheduleCaptionSave();
  },

  captionsText() {
    const main = (this.caption || "").trim();
    const out = ["=== MAIN CAPTION ===", "", main || "(empty)"];
    const per = this.slideCaptions;
    if (this.perSlideCaptions && per.some((c) => c && c.trim())) {
      out.push("", "=== PER-SLIDE CAPTIONS ===");
      for (let i = 0; i < this.pages.length; i++) {
        const c = (per[i] || "").trim();
        out.push("", `[Slide ${i + 1}]`, c || "(uses main caption)");
      }
    }
    return out.join("\n");
  },

  async copyCaptions() {
    try {
      await navigator.clipboard.writeText(this.captionsText());
      notify({ title: "Captions copied", body: "Main caption + per-slide captions on the clipboard" });
    } catch (e) { console.warn("[studio] copy captions failed:", e); }
  },

  /** @param {Timeline} nextPage @param {string} label */
  async commitActivePage(nextPage, label) {
    await this.apply([{ op: "replace_scene", timeline: nextPage }], label);
    await this.flushSave();
  },

  /** @param {AssetDragPayloadItem} asset */
  async replaceSlideMedia(asset) {
    const tl = this.activeTimeline;
    if (!tl) return;
    const target = mainPhotoLayer(tl);
    if (!target) return this.addClipsAt([asset], this.playheadNow());
    const replacement = replaceLayerWithMedia(target, /** @type {{ uri: string, kind?: string, ext?: string }} */ (asset));
    const animated = asset?.ext === "gif" || asset?.kind === "video";
    const nextPage = animated
      ? animatePage(tl, { targetId: target.id, replacement, durationMs: SLIDE_MOTION_DEFAULT_MS })
      : { ...tl, layers: (tl.layers || []).map((l) => l.id === target.id ? replacement : l) };
    await this.commitActivePage(nextPage, "Replace slide media");
    this.maybeAutoPlay();
  },

  async addSlideMotion() {
    const tl = this.activeTimeline;
    if (!tl) return;
    const target = mainPhotoLayer(tl);
    if (!target) return;
    await this.commitActivePage(animatePage(tl, { targetId: target.id, replacement: motionLayer(target), durationMs: SLIDE_MOTION_DEFAULT_MS }), "Add slide motion");
    this.maybeAutoPlay();
  },

  async removeSlideMotion() {
    if (!this.activeTimeline) return;
    this.stopPlayback();
    this._resetPlayhead();
    await this.commitActivePage(deanimatePage(this.activeTimeline), "Remove slide motion");
  },

  maybeAutoPlay() {
    if (this.activeProject?.kind !== "carousel") return;
    if (isPageAnimated(this.activeTimeline)) { if (!this.playing) this.play(); }
    else if (this.playing) this.stopPlayback();
  },
}));
