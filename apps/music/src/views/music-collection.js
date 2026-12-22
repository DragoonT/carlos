/**
 * @file "The crate": the three places (artists, records, songs) as pivots over the artists' crates,
 * every record's sleeve, or the songs list; the reading line while the folder is read; the empty
 * crate; pull to refresh on the artists and records places; and the strip under them. One layout
 * at every width.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { withPullToRefresh } from "@lightstart/components/mixins/pull-to-refresh.js";
import music from "../controllers/music.js";
import musicState from "../controllers/music-state.js";
import { readingLine } from "../lib/format.js";

const PLACES = /** @type {const} */ (["artists", "records", "songs"]);

const CollectionBase = View.createClass("music-collection", {
  mixins: [withPullToRefresh({ enabled: "pullable", scroller: ".music-scroll" })],
});

class MusicCollection extends CollectionBase {
  static $trackRender = true;
  static $methodHooks = true;

  get pullable() {
    return music.place.value !== "songs";
  }

  async onRefresh() {
    await music.refresh();
  }

  _indicator() {
    const pull = /** @type {{ pullY: number, refreshing: boolean }} */ (/** @type {unknown} */ (this));
    return html`<lc-pull-indicator variant="line" .pull=${pull.pullY} ?refreshing=${pull.refreshing}></lc-pull-indicator>`;
  }

  firstUpdated() {
    this._restore();
  }

  updated() {
    this._restore();
  }

  /** The songs keep their own scroll. */
  _restore() {
    if (music.place.peek() === "songs") return;
    const scroll = this.$(".music-scroll");
    if (!(scroll instanceof HTMLElement) || scroll.scrollTop === musicState.scroll) return;
    requestAnimationFrame(() => {
      if (!this.isConnected) return;
      const current = this.$(".music-scroll");
      if (current instanceof HTMLElement) current.scrollTop = musicState.scroll;
    });
  }

  /** @param {Event} event */
  _onScroll(event) {
    const scroll = event.currentTarget;
    if (scroll instanceof HTMLElement) musicState.setScroll(scroll.scrollTop);
  }

  _empty() {
    return html`<div class="music-app">
      <div class="bare">
        <div class="fan"><i></i><i></i><i></i></div>
        <h1>${t("music.empty.title")}</h1>
        <p>${t("music.empty.body")}</p>
        <div class="bare-action"><lc-button primary size="lg" @click=${() => music.openMusicFolder()}>${t("music.empty.open")}</lc-button></div>
      </div>
    </div>`;
  }

  _reading() {
    const reading = music.reading.value;
    if (reading === null) return nothing;
    const percent = reading.total > 0 ? Math.max(0, Math.min(100, (reading.done / reading.total) * 100)) : 0;
    return html`<div class="reading num">
      ${readingLine(reading.done, reading.total)}
      <div class="line"><i style=${"width:" + String(percent) + "%"}></i></div>
    </div>`;
  }

  _crates() {
    return html`<div class="body music-scroll" @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
      ${this._indicator()}
      <music-crate></music-crate>
    </div>`;
  }

  _records() {
    const albums = music.records.value;
    return html`<div class="body music-scroll" @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
      ${this._indicator()}
      <div class="shelf three">
        ${albums.map((album) => key(album.id, html`<button type="button" class="rec" data-album=${album.id} aria-label=${album.name} @click=${() => music.openAlbum(album.id)}>
          <music-sleeve .albumId=${album.id} .name=${album.name} .artist=${album.artist.length > 0 ? album.artist : t("music.manyArtists")} .cover=${music.coverFor(album.id)} ?lazy=${true}></music-sleeve>
        </button>`))}
      </div>
    </div>`;
  }

  render() {
    const albums = music.albums.value;
    const reading = music.reading.value;
    const empty = music.rowsLoaded.value && music.scanAnswered.value && reading === null && albums.length === 0;
    if (empty) return this._empty();
    const place = music.place.value;
    const options = [
      { value: "artists", label: t("music.places.artists") },
      { value: "records", label: t("music.places.records") },
      { value: "songs", label: t("music.places.songs") },
    ];
    const selected = PLACES.includes(place) ? place : "artists";
    return html`<div class="music-app">
      <div class="places">
        <lc-segmented class="pivots" block .options=${options} value=${selected} aria-label=${t("music.places.label")}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => {
            const next = event.detail.value;
            if (next === "artists" || next === "records" || next === "songs") music.setPlace(next);
          }}></lc-segmented>
      </div>
      ${this._reading()}
      ${selected === "songs" ? html`<music-songs></music-songs>` : selected === "records" ? this._records() : this._crates()}
      <music-strip></music-strip>
    </div>`;
  }
}

View.register("music-collection", MusicCollection);
