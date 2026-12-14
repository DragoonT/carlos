import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
/** @import { CaptionsClip, CaptionPage, CaptionWord } from "../types.ts" */
import { wordsByCharWeight } from "../lib/captions-build.js";
import { toSrt, toVtt, parseSrt } from "../lib/captions-io.js";
import studioDoc from "../controllers/studio-doc.js";
import { dialogs } from "../host/index.js";

const EMPH_COLORS = ["#ffd60a", "#7bf1a8", "#7ab7ff", "#ff725e"];
const EMPH_SCALES = [
  { label: "S", value: 0.9 },
  { label: "M", value: 1.15 },
  { label: "L", value: 1.35 },
];

/** @param {number} ms */
const fmt = (ms) => {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const t = Math.floor((ms % 1000) / 100);
  return `${m}:${String(s).padStart(2, "0")}.${t}`;
};

/** @param {CaptionPage} page */
const pageToText = (page) => (page.words || []).map((w) => w.text).join(" ");

export default defineComponent({
  tag: "studio-captions-panel",
  style: true,
  props: {
    clip: /** @type {import("@lightstart/light/types").TypeDefinition<any>} */ (T.object()),
    slug: "",
    playheadMs: T.number({ defaultValue: 0, sync: "studioDoc" }),
    expandedIdx: -1,
    selWordIdx: -1,
    editingIdx: -1,
    draftText: "",
    _lastScrolledIdx: T.number({ reactive: false, defaultValue: -1 }),
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (!changedProps.has("playheadMs")) return;
    const idx = this._activeIdx();
    if (idx >= 0 && idx !== this._lastScrolledIdx) {
      this._lastScrolledIdx = idx;
      this.querySelector(`[data-page-idx="${idx}"]`)?.scrollIntoView({ block: "nearest" });
    }
  },

  /** @returns {CaptionPage[]} */
  _pages() {
    return /** @type {CaptionsClip | null} */ (this.clip)?.pages || [];
  },

  _localT() {
    return this.playheadMs - (/** @type {any} */ (this.clip)?.start || 0);
  },

  _activeIdx() {
    const t = this._localT();
    return this._pages().findIndex((p) => t >= p.start && t < p.end);
  },

  /** @param {CaptionPage[]} pages */
  _patchPages(pages) {
    const clip = /** @type {any} */ (this.clip);
    if (clip?.id) studioDoc.setCaptionPages(clip.id, pages);
  },

  /** @param {number} idx @param {Partial<CaptionPage>} pagePatch */
  _patchPage(idx, pagePatch) {
    const pages = this._pages().map((p, i) => i === idx ? { ...p, ...pagePatch } : p);
    this._patchPages(pages);
  },

  /** @param {number} pageIdx @param {number} wordIdx @param {Omit<Partial<CaptionWord>, "emph"> & { emph?: CaptionWord["emph"] | null }} wordPatch */
  _patchWord(pageIdx, wordIdx, wordPatch) {
    const page = this._pages()[pageIdx];
    if (!page) return;
    const words = page.words.map((w, i) => {
      if (i !== wordIdx) return w;
      const next = /** @type {CaptionWord} */ ({ ...w, ...wordPatch });
      if (wordPatch.emph === null) delete next.emph;
      return next;
    });
    const start = Math.min(...words.map((w) => w.start));
    const end = Math.max(...words.map((w) => w.end));
    this._patchPage(pageIdx, { words, start: Math.min(page.start, start), end: Math.max(page.end, end) });
  },

  /** @param {number} ms */
  _seekTo(ms) {
    studioDoc.scrub((/** @type {any} */ (this.clip)?.start || 0) + ms);
  },

  /** @param {number} idx */
  _commitText(idx) {
    const page = this._pages()[idx];
    const texts = this.draftText.trim().split(/\s+/).filter(Boolean);
    this.editingIdx = -1;
    if (!page || !texts.length) return;
    const words = texts.length === page.words.length
      ? page.words.map((w, i) => ({ ...w, text: texts[i] }))
      : wordsByCharWeight(texts, page.start, page.end);
    this._patchPage(idx, { words });
  },

  /** @param {number} idx @param {number} wordIdx */
  _splitPage(idx, wordIdx) {
    const page = this._pages()[idx];
    if (!page || wordIdx <= 0 || wordIdx >= page.words.length) return;
    const a = page.words.slice(0, wordIdx);
    const b = page.words.slice(wordIdx);
    const cut = b[0].start;
    const pages = [...this._pages()];
    pages.splice(idx, 1,
      { ...page, words: a, end: cut },
      { ...page, words: b, start: cut });
    this._patchPages(pages);
    this.selWordIdx = -1;
  },

  /** @param {number} idx */
  _splitAtPlayhead(idx) {
    const page = this._pages()[idx];
    const t = this._localT();
    if (!page) return;
    const wordIdx = page.words.findIndex((w) => w.start >= t);
    this._splitPage(idx, wordIdx);
  },

  /** @param {number} idx */
  _mergeWithNext(idx) {
    const pages = this._pages();
    const a = pages[idx];
    const b = pages[idx + 1];
    if (!a || !b) return;
    const merged = { ...a, words: [...a.words, ...b.words], end: b.end };
    const next = [...pages];
    next.splice(idx, 2, merged);
    this._patchPages(next);
  },

  /** @param {number} idx */
  _deletePage(idx) {
    this._patchPages(this._pages().filter((_, i) => i !== idx));
    this.expandedIdx = -1;
  },

  _addPageAtPlayhead() {
    const t = Math.max(0, this._localT());
    const page = { start: t, end: t + 1200, words: [{ text: "word", start: t, end: t + 800 }] };
    this._patchPages([...this._pages(), page]);
  },

  _exportSrt() {
    const clip = /** @type {any} */ (this.clip);
    studioDoc.downloadBlob(new Blob([toSrt(this._pages(), clip?.start || 0)], { type: "text/plain" }), `${this.slug || "captions"}.srt`);
  },

  _exportVtt() {
    const clip = /** @type {any} */ (this.clip);
    studioDoc.downloadBlob(new Blob([toVtt(this._pages(), clip?.start || 0)], { type: "text/vtt" }), `${this.slug || "captions"}.vtt`);
  },

  _importSrt() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".srt,.vtt,text/plain";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const clip = /** @type {any} */ (this.clip);
      const cues = parseSrt(await file.text());
      const clipStart = clip?.start || 0;
      const pages = cues
        .map((c) => ({ start: c.startMs - clipStart, end: c.endMs - clipStart, text: c.text }))
        .filter((c) => c.end > 0)
        .map((c) => {
          const start = Math.max(0, c.start);
          return { start, end: c.end, words: wordsByCharWeight(c.text.split(/\s+/).filter(Boolean), start, c.end) };
        });
      if (!pages.length) return void dialogs.notify({ title: "Import failed", body: "No cues found in that file.", kind: "warning" });
      this._patchPages(pages);
      dialogs.notify({ title: "Captions imported", body: `${pages.length} pages loaded from ${file.name}.`, kind: "info" });
    };
    input.click();
  },

  /** @param {number} pageIdx @param {CaptionWord} word @param {number} wordIdx */
  _renderWordEditor(pageIdx, word, wordIdx) {
    /** @param {"start" | "end"} key @param {number} delta */
    const nudge = (key, delta) => this._patchWord(pageIdx, wordIdx, { [key]: Math.max(0, (word[key] || 0) + delta) });
    return html`
      <div class="cp-word-editor">
        <div class="cp-we-row">
          <span class="cp-we-label">Start</span>
          <button class="cp-we-btn" @click=${() => nudge("start", -100)}>−.1</button>
          <span class="cp-we-time">${fmt(word.start)}</span>
          <button class="cp-we-btn" @click=${() => nudge("start", 100)}>+.1</button>
          <button class="cp-we-btn" title="Set start to playhead"
            @click=${() => this._patchWord(pageIdx, wordIdx, { start: Math.max(0, this._localT()) })}>
            <lc-icon name="locate-fixed" size="10"></lc-icon>
          </button>
          <span class="cp-we-label">End</span>
          <button class="cp-we-btn" @click=${() => nudge("end", -100)}>−.1</button>
          <span class="cp-we-time">${fmt(word.end)}</span>
          <button class="cp-we-btn" @click=${() => nudge("end", 100)}>+.1</button>
        </div>
        <div class="cp-we-row">
          <span class="cp-we-label">Emphasis</span>
          ${EMPH_COLORS.map((c) => html`
            <button class="cp-emph-swatch ${word.emph?.color === c ? "is-on" : ""}" style="background:${c}"
              @click=${() => this._patchWord(pageIdx, wordIdx, { emph: { ...(word.emph || {}), color: c } })}></button>
          `)}
          ${EMPH_SCALES.map((sc) => html`
            <button class="cp-we-btn ${word.emph?.scale === sc.value ? "is-on" : ""}"
              @click=${() => this._patchWord(pageIdx, wordIdx, { emph: { ...(word.emph || {}), scale: sc.value } })}>${sc.label}</button>
          `)}
          ${word.emph ? html`
            <button class="cp-we-btn" title="Clear emphasis" @click=${() => this._patchWord(pageIdx, wordIdx, { emph: null })}>
              <lc-icon name="x" size="10"></lc-icon>
            </button>
          ` : ""}
        </div>
      </div>
    `;
  },

  /** @param {CaptionPage} page @param {number} idx */
  _renderExpanded(page, idx) {
    const t = this._localT();
    const sel = this.selWordIdx;
    return html`
      <div class="cp-expanded">
        <div class="cp-words">
          ${page.words.map((/** @type {any} */ w, /** @type {number} */ wi) => html`
            <button class="cp-word ${t >= w.start && t < w.end ? "is-live" : ""} ${sel === wi ? "is-sel" : ""} ${w.emph ? "has-emph" : ""}"
              style=${w.emph?.color ? `border-bottom-color:${w.emph.color}` : ""}
              @click=${() => { this.selWordIdx = sel === wi ? -1 : wi; }}>${w.text}</button>
          `)}
        </div>
        ${sel >= 0 && page.words[sel] ? this._renderWordEditor(idx, page.words[sel], sel) : ""}
        <div class="cp-page-actions">
          ${sel > 0 ? html`
            <button class="cp-action" @click=${() => this._splitPage(idx, sel)}>
              <lc-icon name="split" size="11"></lc-icon> Split before word
            </button>
          ` : ""}
          <button class="cp-action" @click=${() => this._splitAtPlayhead(idx)}>
            <lc-icon name="split" size="11"></lc-icon> Split at playhead
          </button>
          ${idx < this._pages().length - 1 ? html`
            <button class="cp-action" @click=${() => this._mergeWithNext(idx)}>
              <lc-icon name="merge" size="11"></lc-icon> Merge next
            </button>
          ` : ""}
          <button class="cp-action cp-action-danger" @click=${() => this._deletePage(idx)}>
            <lc-icon name="trash-2" size="11"></lc-icon> Delete
          </button>
        </div>
      </div>
    `;
  },

  render() {
    const clip = /** @type {any} */ (this.clip);
    if (!clip) return html``;
    const pages = this._pages();
    const activeIdx = this._activeIdx();
    return html`
      <div class="cp-root">
        <div class="cp-toolbar">
          <button class="cp-action" @click=${() => this._addPageAtPlayhead()} title="Add a caption page at the playhead">
            <lc-icon name="plus" size="11"></lc-icon> Add
          </button>
          ${clip.source?.hash ? html`
            <button class="cp-action" @click=${() => studioDoc.regenerateCaptions(/** @type {CaptionsClip} */ (this.clip))} title="Rebuild all pages from the source transcript">
              <lc-icon name="refresh-cw" size="11"></lc-icon> Regenerate
            </button>
          ` : ""}
          <span class="cp-spacer"></span>
          <button class="cp-action" @click=${() => this._importSrt()} title="Import SRT">
            <lc-icon name="upload" size="11"></lc-icon> SRT
          </button>
          <button class="cp-action" @click=${() => this._exportSrt()} title="Export SRT">
            <lc-icon name="download" size="11"></lc-icon> SRT
          </button>
          <button class="cp-action" @click=${() => this._exportVtt()} title="Export VTT">
            <lc-icon name="download" size="11"></lc-icon> VTT
          </button>
        </div>
        ${pages.length ? "" : html`
          <div class="cp-empty">No caption pages yet. Generate from a transcript, import an SRT, or add a page at the playhead.</div>
        `}
        <div class="cp-list">
          ${pages.map((p, i) => html`
            <div class="cp-row ${i === activeIdx ? "is-active" : ""}" data-page-idx=${i}>
              <button class="cp-time" title="Jump here" @click=${() => this._seekTo(p.start)}>${fmt(clip.start + p.start)}</button>
              ${this.editingIdx === i ? html`
                <input class="cp-text-input" .value=${this.draftText}
                  @input=${(/** @type {any} */ e) => this.draftText = e.target.value}
                  @keydown=${(/** @type {KeyboardEvent} */ e) => {
                    if (e.key === "Enter") this._commitText(i);
                    if (e.key === "Escape") this.editingIdx = -1;
                  }}
                  @blur=${() => this._commitText(i)} />
              ` : html`
                <button class="cp-text" title="Click to edit"
                  @click=${() => { this.editingIdx = i; this.draftText = pageToText(p); this.expandedIdx = i; setTimeout(() => /** @type {HTMLElement | null} */ (this.querySelector(".cp-text-input"))?.focus(), 30); }}>
                  ${pageToText(p)}
                </button>
              `}
              <button class="cp-chev" title=${this.expandedIdx === i ? "Collapse" : "Words & timing"}
                @click=${() => { this.expandedIdx = this.expandedIdx === i ? -1 : i; this.selWordIdx = -1; }}>
                <lc-icon name=${this.expandedIdx === i ? "chevron-up" : "chevron-down"} size="12"></lc-icon>
              </button>
            </div>
            ${this.expandedIdx === i ? this._renderExpanded(p, i) : ""}
          `)}
        </div>
      </div>
    `;
  },
});
