import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { withResize } from "@lightstart/components/mixins/resize.js";
import { withVisible } from "./with-lazy-thumbs.js";
import { frameIndexAt } from "../lib/filmstrip.js";
import { filmstripFor } from "./tl-filmstrip/filmstrips.js";
import { getFs } from "../controllers/doc/shared.js";

/** @import { TypeDefinition as Prop } from "@lightstart/light/types" */
/** @import { Filmstrip } from "../types.ts" */

export default defineComponent({
  tag: "studio-tl-filmstrip",
  mixins: [withResize("_draw"), withVisible("_reveal")],
  props: {
    src: "",
    slug: "",
    inMs: 0,
    spanMs: 0,
    _visible: T.boolean({ reactive: false, defaultValue: false }),
    _strip: /** @type {Prop<Filmstrip | null>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("src") || changedProps.has("slug")) this._strip = null;
    if (changedProps.has("src") || changedProps.has("slug") || changedProps.has("inMs") || changedProps.has("spanMs")) return this._draw();
  },

  _reveal() {
    if (this._visible) return;
    this._visible = true;
    this._draw();
  },

  async _draw() {
    if (!this._visible || !this.src || !this.slug) return;
    const fs = getFs();
    if (!fs) return;
    if (!this._strip) this._strip = await filmstripFor(fs, this.slug, this.src);
    const strip = this._strip;
    const canvas = this.querySelector("canvas");
    if (!strip || !strip.frames.length || !canvas || !canvas.clientWidth) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight || strip.height;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const frameW = Math.max(8, Math.round((strip.width / Math.max(1, strip.height)) * height));
    const span = this.spanMs || strip.durationMs || 1;
    for (let x = 0; x < width; x += frameW) {
      const sourceMs = (this.inMs || 0) + ((x + frameW / 2) / width) * span;
      const frame = strip.frames[frameIndexAt(sourceMs, strip.durationMs, strip.frames.length)];
      if (frame) ctx.drawImage(frame, x, 0, frameW, height);
    }
  },

  render() {
    return html`<canvas style="width:100%;height:100%;display:block;"></canvas>`;
  },
});
