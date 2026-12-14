/**
 * @file Music's collection: at Compact the album grid with the mini player under it; at Medium and
 * Expanded the home the desktop design draws, the album playing at the top, recently added under
 * it, and the player at the window's foot. The scroll position lives in the resume-bound prop so a
 * collection that comes back is where the person left it.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { withPullToRefresh } from "@lightstart/components/mixins/pull-to-refresh.js";
import { t } from "@lightstart/i18n";
import music from "../controllers/music.js";
import musicState from "../controllers/music-state.js";
import { timeText, yearText } from "../lib/music.js";

/** @import { Album, LibraryItem, MediaNow } from "../lib/music.js" */

/** @param {Event} event @returns {string} */
const inputValue = (event) => {
  const target = event.target;
  return target instanceof HTMLInputElement ? target.value : "";
};

const MusicCollectionBase = View.createClass("music-collection", {
  mixins: [withPullToRefresh({ enabled: "pullable", scroller: ".music-scroll" })],
});

class MusicCollection extends MusicCollectionBase {
  static $trackRender = true;
  static $methodHooks = true;

  get pullable() {
    return music.compact.value;
  }

  async onRefresh() {
    await music.refresh();
  }

  _indicator() {
    const pull = /** @type {{ pullY: number, refreshing: boolean }} */ (/** @type {unknown} */ (this));
    return html`<lc-pull-indicator variant="line" .pull=${pull.pullY} ?refreshing=${pull.refreshing}></lc-pull-indicator>`;
  }

  _refresh() {
    const host = /** @type {{ refresh: () => Promise<void> }} */ (/** @type {unknown} */ (this));
    void host.refresh();
  }

  _commands() {
    return [{ id: "refresh", icon: "os-reload", short: t("music.command.refresh"), long: t("music.command.refresh") }];
  }

  _search() {
    if (!music.libraryMode.value) return nothing;
    return html`<input class="music-search" type="search" spellcheck="false" autocomplete="off"
      placeholder=${t("music.search.placeholder")} aria-label=${t("music.search.placeholder")}
      .value=${music.query.value} @input=${(/** @type {Event} */ event) => music.setQuery(inputValue(event))}>`;
  }

  /** @param {LibraryItem[]} items */
  _results(items) {
    return html`<div class="music-results">
      ${items.map((item) => key(item.hash, html`<button type="button" class="music-result" data-hash=${item.hash} @click=${() => music.playLibraryItem(item.hash)}>
        <span class="music-result-title">${item.title || item.name}</span>
        <span class="music-result-hint">${timeText(typeof item.duration === "number" ? item.duration / 1000 : 0)}</span>
      </button>`))}
    </div>`;
  }

  _searching() {
    return music.libraryMode.value && music.query.value.trim().length > 0;
  }

  /** @param {LibraryItem[] | null} results */
  _searchBody(results) {
    if (results === null) return nothing;
    if (results.length === 0) return html`<lc-empty-state description=${t("music.search.empty")}></lc-empty-state>`;
    return this._results(results);
  }

  firstUpdated() {
    this._restore();
  }

  updated() {
    this._restore();
  }

  _restore() {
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

  /**
   * The album covers as a grid that fills the window.
   * @param {Album[]} albums
   * @param {Map<string, string>} covers
   */
  _grid(albums, covers) {
    return html`<div class="music-grid">
      ${albums.map((album) => {
        const cover = covers.get(album.id) ?? "";
        return key(album.id, html`<button type="button" class="music-album" data-album=${album.id} aria-label=${album.name} @click=${() => music.openAlbum(album.id)}>
          <span class=${"music-album-cover" + (cover.length === 0 ? " empty" : "")} style=${cover.length === 0 ? "" : 'background-image:url("' + cover + '")'}>
            ${cover.length === 0 ? html`<lc-icon name="music" size="48"></lc-icon>` : nothing}
          </span>
          <span class="music-album-name">${album.name}</span>
          <span class="music-album-artist">${album.artist}</span>
        </button>`);
      })}
    </div>`;
  }

  /** @param {MediaNow} now */
  _mini(now) {
    return html`<button type="button" class="music-mini" @click=${() => music.openNow()}>
      <span class=${"music-mini-cover" + (now.cover.length === 0 ? " empty" : "")} style=${now.cover.length === 0 ? "" : 'background-image:url("' + now.cover + '")'}>
        ${now.cover.length === 0 ? html`<lc-icon name="music" size="48"></lc-icon>` : nothing}
      </span>
      <span class="music-mini-text">
        <span class="music-mini-title">${now.title}</span>
        <span class="music-mini-artist">${now.artist}</span>
      </span>
      <span class="music-mini-play"><lc-icon name=${now.playing ? "pause" : "play"} size="22"></lc-icon></span>
    </button>`;
  }

  /** @param {MediaNow} now */
  _hero(now) {
    const year = yearText(now.year);
    return html`<button type="button" class="music-hero" @click=${() => music.openNow()}>
      <span class=${"music-hero-cover" + (now.cover.length === 0 ? " empty" : "")} style=${now.cover.length === 0 ? "" : 'background-image:url("' + now.cover + '")'}>
        ${now.cover.length === 0 ? html`<lc-icon name="music" size="64"></lc-icon>` : nothing}
      </span>
      <span class="music-hero-text">
        <span class="music-eyebrow">${t("music.home.nowPlaying")}</span>
        <span class="music-hero-title">${now.title}</span>
        <span class="music-hero-by">${now.artist + (year.length > 0 ? " · " + year : "")}</span>
      </span>
      <span class="music-hero-play"><lc-icon name=${now.playing ? "pause" : "play"} size="28"></lc-icon></span>
    </button>`;
  }

  /**
   * @param {string} name
   * @param {string} label
   * @param {() => void} act
   * @param {boolean} [big]
   * @param {number} [size]
   */
  _control(name, label, act, big = false, size = 22) {
    return html`<button type="button" class=${"music-control" + (big ? " primary" : "")} aria-label=${label} @click=${() => act()}>
      <lc-icon name=${name} size=${String(size)}></lc-icon>
    </button>`;
  }

  /** @param {MediaNow} now */
  _player(now) {
    const playing = now.playing;
    const percent = Math.round(music.progress.value * 100);
    return html`<footer class="music-player">
      <button type="button" class="music-player-now" @click=${() => music.openNow()}>
        <span class=${"music-player-cover" + (now.cover.length === 0 ? " empty" : "")} style=${now.cover.length === 0 ? "" : 'background-image:url("' + now.cover + '")'}>
          ${now.cover.length === 0 ? html`<lc-icon name="music" size="24"></lc-icon>` : nothing}
        </span>
        <span class="music-player-text">
          <span class="music-player-title">${now.title}</span>
          <span class="music-player-artist">${now.artist}</span>
        </span>
      </button>
      <div class="music-player-controls">
        ${this._control("skip-back", t("music.controls.previous"), () => music.previous())}
        ${this._control(playing ? "pause" : "play", playing ? t("music.controls.pause") : t("music.controls.play"), () => music.toggle(), true, 24)}
        ${this._control("skip-forward", t("music.controls.next"), () => music.next())}
      </div>
      <div class="music-player-progress">
        <span class="music-time">${timeText(music.position.value)}</span>
        <span class="music-progress"><span class="music-progress-fill" style=${"width:" + String(percent) + "%"}></span></span>
        <span class="music-time">${timeText(music.duration.value)}</span>
      </div>
    </footer>`;
  }

  render() {
    const albums = music.albums.value;
    const covers = music.covers.value;
    const now = music.now.value;
    const compact = music.compact.value;
    const searching = this._searching();
    const body = searching
      ? this._searchBody(music.searchResults.value)
      : albums.length === 0
        ? html`<lc-empty-state description=${music.loading.value ? t("music.empty.loading") : t("music.empty.none")}></lc-empty-state>`
        : this._grid(albums, covers);
    if (!compact)
      return html`<div class="music-app">
        <div class="music-main">
          <div class="music-head">
            <div class="music-eyebrow">${t("music.eyebrow")}</div>
            ${this._search()}
          </div>
          <div class="music-scroll" @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
            ${this._indicator()}
            ${searching ? nothing : now === null ? nothing : this._hero(now)}
            ${searching ? nothing : html`<div class="music-section-title">${t("music.home.recentlyAdded")}</div>`}
            ${body}
          </div>
          ${now === null ? nothing : this._player(now)}
          <carlos-command-bar .items=${this._commands()} @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => {
            if (event.detail.id === "refresh") this._refresh();
          }}></carlos-command-bar>
        </div>
      </div>`;
    return html`<div class="music-app">
      <div class="music-main">
        <div class="music-head">
          <div class="music-eyebrow">${t("music.eyebrow")}</div>
          ${this._search()}
        </div>
        <div class="music-scroll" @scroll=${(/** @type {Event} */ event) => this._onScroll(event)}>
          ${this._indicator()}
          ${body}
          ${searching || now === null ? nothing : this._mini(now)}
        </div>
        <carlos-command-bar .items=${this._commands()} @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => {
          if (event.detail.id === "refresh") this._refresh();
        }}></carlos-command-bar>
      </div>
    </div>`;
  }
}

View.register("music-collection", MusicCollection);
