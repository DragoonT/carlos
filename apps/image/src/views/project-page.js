import View, { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";
import { LAMA, MODNET } from "../lib/models.js";
import { actionError, downloadLine, eraseOnLayer, modelKept, removeBackgroundOnLayer } from "../lib/image-actions.js";

/** @typedef {import("../lib/image-actions.js").WorkerReport} WorkerReport */
/** @typedef {{ x: number, y: number }} Point */
/** @typedef {Point[]} Stroke */

/**
 * The actions an image layer has that are not a clip edit: remove its
 * background with MODNet, or paint over something and erase it with LaMa. The
 * model runs in the app's worker; the result becomes the layer's asset, so
 * Undo puts the original back.
 */
const ImageActions = defineComponent({
  tag: "image-actions",
  style: false,
  props: {
    activeSlug: T.string({ defaultValue: "" }),
    selectedClip: /** @type {import("@lightstart/light/types").TypeDefinition<any>} */ (T.object({ defaultValue: null })),
    selectedClips: /** @type {import("@lightstart/light/types").TypeDefinition<any[]>} */ (T.array({ defaultValue: [] })),
    mode: T.string({ defaultValue: "idle" }),
    busy: T.boolean({ defaultValue: false }),
    progress: "",
    error: "",
    strokeCount: T.number({ defaultValue: 0 }),
    brushRadius: T.number({ defaultValue: 40 }),
    _drawing: T.boolean({ reactive: false, defaultValue: false }),
    _overlay: /** @type {import("@lightstart/light/types").TypeDefinition<HTMLCanvasElement | null>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  _strokes: /** @type {Stroke[]} */ ([]),

  connected() {
    const read = () => {
      this.activeSlug = studioDoc.activeSlug;
      this.selectedClip = studioDoc.selectedClip;
      this.selectedClips = studioDoc.selectedClips;
    };
    read();
    this.$own([
      studioDoc.$state.subscribe("activeSlug", read),
      studioDoc.$state.subscribe("selectedClip", read),
      studioDoc.$state.subscribe("selectedClips", read),
      () => this._removeOverlay(),
    ]);
  },

  disconnected() {
    this._removeOverlay();
  },

  _selected() {
    const clip = this.selectedClip;
    return clip && clip.type === "image" && typeof clip.src === "string" && clip.src !== "" && this.selectedClips.length <= 1;
  },

  /** @returns {HTMLCanvasElement | null} */
  _sceneCanvas() {
    return /** @type {HTMLCanvasElement | null} */ (document.querySelector("studio-project-view .canvas-frame canvas"));
  },

  _removeOverlay() {
    if (this._overlay !== null) {
      this._overlay.remove();
      this._overlay = null;
    }
    this._drawing = false;
  },

  /** @param {WorkerReport} report @param {string} fallbackModel */
  _note(report, fallbackModel) {
    const device = report.device ? ` · ${report.device}` : "";
    const pct = report.pct > 0 && report.pct < 1 ? ` ${Math.round(report.pct * 100)}%` : "";
    const model = report.model || fallbackModel;
    this.progress = report.stage === "model" ? `Downloading ${model} from Hugging Face${pct}${device}` : `Running ${model}${pct}${device}`;
  },

  _removeClick() {
    this.error = "";
    if (!modelKept(MODNET)) {
      this.mode = "bg-confirm";
      return;
    }
    return this._runRemove();
  },

  async _runRemove() {
    this.mode = "idle";
    this.busy = true;
    this.progress = "Preparing MODNet";
    try {
      await removeBackgroundOnLayer(studioDoc, { onProgress: (report) => this._note(report, MODNET.model) });
    } catch (error) {
      this.error = actionError(error, "Removing the background failed.");
    } finally {
      this.busy = false;
      this.progress = "";
    }
  },

  _eraseClick() {
    this.error = "";
    if (!modelKept(LAMA)) {
      this.mode = "erase-confirm";
      return;
    }
    return this._startErase();
  },

  _startErase() {
    const canvas = this._sceneCanvas();
    if (canvas === null) {
      this.error = "The canvas is not ready yet.";
      return;
    }
    this._removeOverlay();
    const overlay = document.createElement("canvas");
    overlay.className = "image-brush-overlay";
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    const rect = canvas.getBoundingClientRect();
    Object.assign(overlay.style, {
      position: "fixed",
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    document.body.append(overlay);
    this._overlay = overlay;
    this._strokes = [];
    this.strokeCount = 0;
    this.mode = "erasing";
    this.error = "";

    const point = (/** @type {PointerEvent} */ event) => {
      const live = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - live.left) * (canvas.width / live.width),
        y: (event.clientY - live.top) * (canvas.height / live.height),
      };
    };
    const paint = (/** @type {Point} */ from, /** @type {Point} */ to) => {
      const ctx = overlay.getContext("2d");
      if (!ctx) return;
      ctx.strokeStyle = "rgba(255, 64, 64, 0.55)";
      ctx.lineWidth = this.brushRadius * 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    };

    overlay.addEventListener("pointerdown", (event) => {
      if (this.busy) return;
      event.preventDefault();
      event.stopPropagation();
      overlay.setPointerCapture(event.pointerId);
      const start = point(event);
      this._strokes.push([start]);
      this.strokeCount = this._strokes.length;
      this._drawing = true;
      paint(start, start);
    });
    overlay.addEventListener("pointermove", (event) => {
      if (!this._drawing) return;
      event.preventDefault();
      event.stopPropagation();
      const stroke = this._strokes[this._strokes.length - 1];
      if (!stroke) return;
      const next = point(event);
      paint(stroke[stroke.length - 1], next);
      stroke.push(next);
    });
    const end = (/** @type {PointerEvent} */ event) => {
      event.preventDefault();
      event.stopPropagation();
      this._drawing = false;
    };
    overlay.addEventListener("pointerup", end);
    overlay.addEventListener("pointercancel", end);
  },

  _cancelErase() {
    this._removeOverlay();
    this._strokes = [];
    this.strokeCount = 0;
    this.mode = "idle";
    this.error = "";
  },

  async _applyErase() {
    const strokes = this._strokes.map((stroke) => stroke.slice());
    if (!strokes.length) {
      this.error = "Paint over what should be erased first.";
      return;
    }
    this.busy = true;
    this.error = "";
    this.progress = "Preparing LaMa";
    try {
      await eraseOnLayer(studioDoc, {
        strokes,
        radius: this.brushRadius,
        onProgress: (report) => this._note(report, LAMA.model),
      });
      this._cancelErase();
    } catch (error) {
      this.error = actionError(error, "Erasing failed.");
    } finally {
      this.busy = false;
      this.progress = "";
    }
  },

  render() {
    if (!this._selected()) return html``;
    const busy = this.busy;
    return html`
      <section class="image-actions" data-image-actions>
        <div class="ia-head">
          <lc-icon name="image" size="14"></lc-icon>
          <span>Image actions</span>
        </div>
        <button type="button" class="ia-button" data-action="remove-bg" ?disabled=${busy} @click=${() => this._removeClick()}>
          <lc-icon name="scissors" size="14"></lc-icon><span>Remove background</span>
        </button>
        ${this.mode === "bg-confirm"
          ? html`<div class="ia-confirm">
              <p class="ia-line">${downloadLine(MODNET)}</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="confirm-bg" ?disabled=${busy} @click=${() => this._runRemove()}>Download and remove</button>
                <button type="button" class="ia-button" data-action="cancel-bg" @click=${() => { this.mode = "idle"; }}>Cancel</button>
              </div>
            </div>`
          : ""}
        <button type="button" class="ia-button" data-action="erase" ?disabled=${busy || this.mode === "erasing"} @click=${() => this._eraseClick()}>
          <lc-icon name="eraser" size="14"></lc-icon><span>Erase</span>
        </button>
        ${this.mode === "erase-confirm"
          ? html`<div class="ia-confirm">
              <p class="ia-line">${downloadLine(LAMA)}</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="confirm-erase" ?disabled=${busy} @click=${() => this._startErase()}>Download and paint</button>
                <button type="button" class="ia-button" data-action="cancel-erase" @click=${() => { this.mode = "idle"; }}>Cancel</button>
              </div>
            </div>`
          : ""}
        ${this.mode === "erasing"
          ? html`<div class="ia-confirm">
              <p class="ia-line">Paint over what should be erased, then apply.</p>
              <div class="ia-row">
                <button type="button" class="ia-button primary" data-action="apply-erase" ?disabled=${busy || this.strokeCount === 0} @click=${() => this._applyErase()}>Erase</button>
                <button type="button" class="ia-button" data-action="cancel-brush" ?disabled=${busy} @click=${() => this._cancelErase()}>Cancel</button>
              </div>
            </div>`
          : ""}
        ${this.progress ? html`<p class="ia-progress" data-progress>${this.progress}</p>` : ""}
        ${this.error ? html`<p class="ia-error" data-error>${this.error}</p>` : ""}
      </section>
    `;
  },
});

class ImageProjectPage extends View.props({
  slug: T.string({ defaultValue: "" }),
}) {
  render() {
    return html`
      <div class="image-page editor">
        <studio-project-view .slug=${this.slug}></studio-project-view>
        <image-actions></image-actions>
      </div>
    `;
  }
}

View.register("image-project-page", ImageProjectPage);
View.define(/** @type {any} */ (ImageActions));
