/**
 * Horizontal strip of carousel page thumbnails. Select / add / duplicate /
 * remove / reorder pages. Thumbnails render each page scene to a data URL
 * (cached by a cheap content hash). Cover badge on page 1.
 */
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { renderSceneToBlob } from "../render/scene.js";
import { getFs } from "../controllers/doc/shared.js";

/** @import { Timeline } from "../types.ts" */

/** @param {Timeline} scene */
const sceneHash = (scene) => {
  try { return `${scene.layers?.length || 0}:${JSON.stringify(scene.layers).length}:${scene.meta?.background || ""}`; }
  catch { return Math.random().toString(36); }
};

export default defineComponent({
  tag: "studio-carousel-filmstrip",
  style: true,
  props: {
    pages: [],
    activePage: 0,
    slug: "",
    thumbs: T.object({ defaultValue: {} }),
    dragFrom: -1,
    dragOver: -1,
  },

  connected() { this._refreshThumbs(); },
  updated() { return this._refreshThumbs(); },

  async _refreshThumbs() {
    const pages = /** @type {any[]} */ (this.pages) || [];
    const fs = getFs();
    let changed = false;
    const next = /** @type {Record<string, any>} */ ({ ...this.thumbs });
    for (let i = 0; i < pages.length; i++) {
      const key = `${i}:${sceneHash(pages[i])}`;
      if (next[`p${i}`]?.key === key) continue;
      try {
        const blob = await renderSceneToBlob(/** @type {any} */ (pages[i]), { format: "png", quality: 0.7, fs, slug: this.slug });
        if (blob) { next[`p${i}`] = { key, url: URL.createObjectURL(blob) }; changed = true; }
      } catch { }
    }
    for (const k of Object.keys(next)) {
      const idx = Number(k.slice(1));
      if (idx >= pages.length) { delete next[k]; changed = true; }
    }
    if (changed) this.thumbs = next;
  },

  /**
   * @param {string} type
   * @param {unknown} detail
   */
  _emit(type, detail) { this.$emit(type, detail); },

  /**
   * @param {DragEvent} e
   * @param {number} i
   */
  _onDragStart(e, i) {
    this.dragFrom = i;
    /** @type {DataTransfer} */ (e.dataTransfer).effectAllowed = "move";
    try { /** @type {DataTransfer} */ (e.dataTransfer).setData("text/plain", String(i)); } catch {}
  },
  /**
   * @param {DragEvent} e
   * @param {number} i
   */
  _onDragOver(e, i) { e.preventDefault(); if (this.dragOver !== i) this.dragOver = i; },
  /**
   * @param {DragEvent} e
   * @param {number} i
   */
  _onDrop(e, i) {
    e.preventDefault();
    const from = this.dragFrom;
    this.dragFrom = -1; this.dragOver = -1;
    if (from < 0 || from === i) return;
    this._emit("move", { from, to: i });
  },
  _onDragEnd() { this.dragFrom = -1; this.dragOver = -1; },

  render() {
    const pages = /** @type {any[]} */ (this.pages) || [];
    return html`
      <div class="cf-root">
        <div class="cf-strip">
          ${pages.map((_, i) => {
            const t = /** @type {any} */ (this.thumbs)[`p${i}`];
            const active = i === this.activePage;
            return html`
              <div class="cf-slide ${active ? "is-active" : ""} ${this.dragOver === i ? "is-dragover" : ""}"
                draggable="true"
                @click=${() => this._emit("select", { idx: i })}
                @dragstart=${(/** @type {DragEvent} */ e) => this._onDragStart(e, i)}
                @dragover=${(/** @type {DragEvent} */ e) => this._onDragOver(e, i)}
                @drop=${(/** @type {DragEvent} */ e) => this._onDrop(e, i)}
                @dragend=${() => this._onDragEnd()}>
                <div class="cf-thumb" style=${t?.url ? `background-image:url(${t.url})` : ""}></div>
                <span class="cf-index">${i === 0 ? "Cover" : i + 1}</span>
                <div class="cf-slide-actions">
                  <button class="cf-mini" title="Design" @click=${(e) => { e.stopPropagation(); this._emit("design", { idx: i }); }}>
                    <lc-icon name="palette" size="11"></lc-icon>
                  </button>
                  <button class="cf-mini" title="Duplicate" @click=${(e) => { e.stopPropagation(); this._emit("duplicate", { idx: i }); }}>
                    <lc-icon name="copy" size="11"></lc-icon>
                  </button>
                  ${pages.length > 1 ? html`
                    <button class="cf-mini cf-danger" title="Remove" @click=${(e) => { e.stopPropagation(); this._emit("remove", { idx: i }); }}>
                      <lc-icon name="trash-2" size="11"></lc-icon>
                    </button>
                  ` : ""}
                </div>
              </div>
            `;
          })}
          <button class="cf-add" title="Add slide" @click=${() => this._emit("add", {})}>
            <lc-icon name="plus" size="18"></lc-icon>
            <span>Slide</span>
          </button>
        </div>
        <div class="cf-count">${pages.length} slide${pages.length === 1 ? "" : "s"}</div>
      </div>
    `;
  },
});
