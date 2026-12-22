/**
 * @file The Songs place: the find field that filters locally by folded title, artist and record
 * name, the songs by folded title under letter headings, drawn only in the window on screen, and
 * the alphabet column that jumps to a letter as a thumb drags down it. A tap plays that song in
 * the list of all songs.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { withPointerDrag } from "@lightstart/components/mixins/pointer-drag.js";
import music from "../controllers/music.js";
import { letterAt, letterOffset, timeText, visibleItems } from "../lib/music.js";
import { songCount } from "../lib/format.js";

const SongsBase = View.createClass("music-songs", {
  mixins: [withPointerDrag({ handle: ".az", touchFallback: true })],
});

class MusicSongs extends SongsBase {
  static $trackRender = true;
  static $methodHooks = true;

  scrollPosition = signal(0);
  viewport = signal(720);
  activeLetter = signal("");
  /** @type {string} */
  _shownQuery = "";

  firstUpdated() {
    this._measure();
    this._syncActive();
  }

  updated() {
    this._measure();
    const query = music.query.value;
    if (query !== this._shownQuery) {
      this._shownQuery = query;
      this.scrollPosition.value = 0;
      const body = this.$(".body");
      if (body instanceof HTMLElement) body.scrollTop = 0;
    }
  }

  _measure() {
    const body = this.$(".body");
    if (!(body instanceof HTMLElement)) return;
    if (body.clientHeight > 0 && body.clientHeight !== this.viewport.peek()) this.viewport.value = body.clientHeight;
  }

  _syncActive() {
    const letter = letterAt(music.songLayout.peek(), this.scrollPosition.peek());
    if (letter.length > 0 && letter !== this.activeLetter.peek()) this.activeLetter.value = letter;
  }

  /** @param {Event} event */
  _onScroll(event) {
    const body = event.currentTarget;
    if (!(body instanceof HTMLElement)) return;
    this.scrollPosition.value = body.scrollTop;
    if (body.clientHeight > 0 && body.clientHeight !== this.viewport.peek()) this.viewport.value = body.clientHeight;
    this._syncActive();
  }

  /** @param {string} value */
  _query(value) {
    this.scrollPosition.value = 0;
    music.setQuery(value);
  }

  /** @param {number} clientY */
  _jumpAt(clientY) {
    const az = this.$(".az");
    if (!(az instanceof HTMLElement)) return;
    const rect = az.getBoundingClientRect();
    if (rect.height <= 0) return;
    const layout = music.songLayout.peek();
    const letters = layout.letters.some((entry) => entry.letter === "#")
      ? ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
      : [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
    const index = Math.max(0, Math.min(letters.length - 1, Math.floor(((clientY - rect.top) / rect.height) * letters.length)));
    const letter = letters[index] ?? "A";
    this.activeLetter.value = letter;
    const body = this.$(".body");
    if (body instanceof HTMLElement) body.scrollTop = letterOffset(layout, letter);
  }

  /** @param {{ y: number }} gesture */
  onDragStart({ y }) {
    this._jumpAt(y);
  }

  /** @param {{ y: number }} gesture */
  onDragMove({ y }) {
    this._jumpAt(y);
  }

  render() {
    const layout = music.songLayout.value;
    const filtering = music.filtering.value;
    const visible = visibleItems(layout.items, this.scrollPosition.value, this.viewport.value);
    const active = this.activeLetter.value || letterAt(layout, this.scrollPosition.value);
    const letters = layout.letters.some((entry) => entry.letter === "#")
      ? ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
      : [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
    const currentId = music.currentInfo.value?.trackId ?? "";
    const placeholder = t("music.find.placeholder");
    return html`
      <div class="find">
        <lc-search size="lg" .query=${music.query.value} placeholder=${placeholder} aria-label=${placeholder} spellcheck="false"
          @search-input=${(/** @type {CustomEvent<string>} */ event) => this._query(event.detail)}></lc-search>
      </div>
      <div class=${"body music-scroll tall" + (filtering ? "" : " withaz")} @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
        <div class="song-list" style=${"height:" + String(layout.total) + "px"}>
          ${filtering ? html`<div class="under">${songCount(music.visibleSongs.value.length)}</div>` : nothing}
          ${visible.map((item) => {
            if (item.kind === "letter")
              return key("letter:" + item.letter, html`<h2 class="letter" style=${"position:absolute;left:0;right:0;top:" + String(item.y) + "px;height:" + String(item.height) + "px"}>${item.letter}</h2>`);
            const song = item.song;
            const on = currentId.length > 0 && song.id === currentId;
            const sub = filtering ? [song.artist, song.album].filter((part) => part.trim().length > 0).join(", ") : song.artist;
            return key(song.id, html`<button type="button" class=${"song-row" + (on ? " on" : "")} data-song=${song.id} aria-current=${on ? "true" : nothing}
              style=${"position:absolute;left:0;right:0;top:" + String(item.y) + "px;height:" + String(item.height) + "px"}
              @click=${() => music.playSong(song.id)}>
              <span class="what">
                <span class="clip">${song.title}</span>
                ${sub.length > 0 ? html`<small class="clip">${sub}</small>` : nothing}
              </span>
              <span class="len num">${timeText(song.duration)}</span>
            </button>`);
          })}
        </div>
      </div>
      ${filtering ? nothing : html`<div class="az" aria-hidden="true" @pointerdown=${(/** @type {PointerEvent} */ event) => this._jumpAt(event.clientY)}>
        ${letters.map((letter) => letter === active ? html`<b>${letter}</b>` : html`<span>${letter}</span>`)}
      </div>`}
    `;
  }
}

View.register("music-songs", MusicSongs);
