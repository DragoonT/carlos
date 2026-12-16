/**
 * @file The for you pivot: the film you were watching as a 2×2 tile, the providers and Add as
 * tiles, then the catalogue's shelves as three-across grids, top first. Offline it puts the No
 * connection panel above them and dims the shelves.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t, language } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import streaming from "../controllers/streaming.ts";
import { filmPath, providerMark, minutesLeft } from "../lib/films.ts";
import { progressFraction } from "../lib/playback.ts";
import { filmArt, progressLine } from "./parts.js";

/** @typedef {import("../providers/types.ts").Film} Film */
/** @typedef {{ id: string, title: string, year: string | null, poster: string, minutes: number | null }} ContinueFilm */

class StreamingHome extends View {
  static icons = ["plus", "wifi", "refresh-cw"];

  /** @type {import("@lightstart/light/signals").Signal<Record<string, Film[]>>} */
  shelfFilms = signal(/** @type {Record<string, Film[]>} */ ({}));
  /** @type {import("@lightstart/light/signals").Signal<ContinueFilm | null>} */
  continueFilm = signal(/** @type {ContinueFilm | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loading = signal(true);
  /** @type {string} */
  _loadedKey = "";

  connected() {
    return this._load();
  }

  updated() {
    void this._load();
  }

  async _load() {
    await streaming.load();
    const key = [language(), streaming.catalogueTick.value, streaming.latestContinue.value?.key ?? ""].join("|");
    if (key === this._loadedKey) return;
    this._loadedKey = key;
    const locale = language();
    const shelves = streaming.shelves(locale);
    const entries = await Promise.all(shelves.map(async (shelf) => {
      try {
        const page = await streaming.browse(shelf.id, 1);
        return /** @type {[string, Film[]]} */ ([shelf.id, page.films.slice(0, 9)]);
      } catch {
        return /** @type {[string, Film[]]} */ ([shelf.id, []]);
      }
    }));
    this.shelfFilms.value = Object.fromEntries(entries);
    const continueEntry = streaming.latestContinue.value;
    if (continueEntry === null) {
      this.continueFilm.value = null;
    } else {
      try {
        const details = await streaming.film(continueEntry.providerId, continueEntry.filmId);
        this.continueFilm.value = {
          id: details.id,
          title: details.title,
          year: details.year,
          poster: details.poster,
          minutes: details.minutes,
        };
      } catch {
        this.continueFilm.value = {
          id: continueEntry.filmId,
          title: continueEntry.title,
          year: null,
          poster: continueEntry.poster,
          minutes: continueEntry.duration > 0 ? Math.round(continueEntry.duration / 60) : null,
        };
      }
    }
    this.loading.value = false;
    void this.$requestUpdate();
  }

  _continueTile() {
    const entry = streaming.latestContinue.value;
    if (entry === null) return nothing;
    const detail = this.continueFilm.value;
    const film = detail !== null && detail.id === entry.filmId
      ? detail
      : { id: entry.filmId, title: entry.title, year: null, poster: entry.poster, minutes: entry.duration > 0 ? Math.round(entry.duration / 60) : null };
    const left = minutesLeft(entry.position, entry.duration);
    const leftLabel = left === null ? t("streaming.home.continueWatching") : t("streaming.home.continueLeft", { minutes: left });
    return html`<button type="button" class="st-tile st-tile-cont st-tile-w2h2" aria-label=${t("streaming.resume.play", { title: film.title })} @click=${() => navigate(filmPath(entry.providerId, entry.filmId))}>
      <carlos-tile role="content" color="#0c0e15" .name=${leftLabel}>
        <span slot="cover" class="st-tile-cover">${filmArt(film, { width: 174, height: 174 })}</span>
        <span class="st-tile-live">${film.title}</span>
        ${progressLine(progressFraction(entry.position, entry.duration), "st-tile-prog")}
      </carlos-tile>
    </button>`;
  }

  /**
   * @param {string} providerId
   * @param {string} name
   */
  _providerTile(providerId, name) {
    const mark = providerMark(providerId);
    return html`<button type="button" class="st-tile" aria-label=${t("streaming.home.openProvider", { name })} @click=${() => navigate("/films")}>
      <carlos-tile role="door" color=${mark.background} ?ink=${mark.ink === "#121212"} .name=${mark.short}>
        <lc-icon slot="glyph" name="film" size="22"></lc-icon>
      </carlos-tile>
    </button>`;
  }

  _addTile() {
    return html`<button type="button" class="st-tile" aria-label=${t("streaming.home.addProvider")} @click=${() => navigate("/providers")}>
      <carlos-tile role="door" color="#6a00ff" name="">
        <lc-icon slot="glyph" name="plus" size="22"></lc-icon>
      </carlos-tile>
    </button>`;
  }

  _offlinePanel() {
    if (!streaming.offline.value) return nothing;
    return html`<section class="st-offline" role="status" aria-live="polite">
      <div class="st-offline-title"><lc-icon name="wifi" size="20"></lc-icon><span>${t("streaming.offline.title")}</span></div>
      <p class="st-caption st-offline-caption">${t("streaming.offline.caption")}</p>
      <button type="button" class="st-retry" @click=${() => void streaming.retry()}><lc-icon name="refresh-cw" size="16"></lc-icon><span>${t("streaming.offline.retry")}</span></button>
    </section>`;
  }

  _shelves() {
    const shelves = streaming.shelves(language());
    const filmsByShelf = this.shelfFilms.value;
    const dim = streaming.offline.value;
    if (shelves.length === 0) return html`<p class="st-quiet">${this.loading.value ? t("streaming.home.loading") : t("streaming.home.empty")}</p>`;
    return html`${shelves.map((shelf) => {
      const films = filmsByShelf[shelf.id] ?? [];
      if (films.length === 0) return nothing;
      return html`<section class=${"st-shelf" + (dim ? " st-dim" : "")} data-shelf=${shelf.id}>
        <div class="st-sec"><span>${shelf.title.toLowerCase()}</span></div>
        <div class="st-grid">
          ${films.map((film) => key(film.id, html`<button type="button" class="st-poster" @click=${() => navigate(filmPath(film.providerId, film.id))}>
            <span class="st-ph">${filmArt(film, { width: 112, height: 160 })}</span>
            <span class="st-poster-name">${film.title}</span>
          </button>`))}
        </div>
      </section>`;
    })}`;
  }

  render() {
    const providers = streaming.enabledProviders();
    return html`<div class="st-place">
      <div class="st-scroll-body">
        ${streaming.desktop.value ? html`<h1 class="st-page-title">${t("streaming.pivots.forYou")}</h1>` : nothing}
        <div class="st-home-top">
          ${this._offlinePanel()}
          <div class="st-tiles">
            ${this._continueTile()}
            ${providers.map((provider) => this._providerTile(provider.id, provider.name))}
            ${this._addTile()}
          </div>
        </div>
        ${this._shelves()}
        <div class="st-bottom-space"></div>
      </div>
    </div>`;
  }
}

View.register("streaming-home", StreamingHome);
