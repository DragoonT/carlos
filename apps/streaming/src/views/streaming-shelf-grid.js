/**
 * @file One shelf as a poster grid, three across on a phone and wider on a medium window, paged
 * as the bottom of the list scrolls into view. The heading shows the shelf's name and its size.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t, language } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import streaming from "../controllers/streaming.ts";
import { filmPath } from "../lib/films.ts";
import { filmArt, filmSub, formatCount, quietLine } from "./parts.js";

/** @typedef {import("../providers/types.ts").Film} Film */

class StreamingShelfGrid extends View.props({
  shelfId: "top",
  showSub: false,
}) {
  /** @type {import("@lightstart/light/signals").Signal<Film[]>} */
  films = signal(/** @type {Film[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  total = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  page = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  hasMore = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loading = signal(true);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loadingMore = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  error = signal("");
  /** @type {string} */
  _key = "";
  /** @type {IntersectionObserver | null} */
  _observer = null;

  connected() {
    return this._reload();
  }

  updated() {
    void this._reload();
    this._observe();
  }

  disconnected() {
    this._observer?.disconnect();
    this._observer = null;
    return null;
  }

  async _reload() {
    const key = [this.shelfId, language(), streaming.catalogueTick.value].join("|");
    if (key === this._key) return;
    this._key = key;
    this.films.value = [];
    this.page.value = 0;
    this.total.value = 0;
    this.hasMore.value = false;
    this.error.value = "";
    this.loading.value = true;
    this.loadingMore.value = false;
    await streaming.load();
    await this._more(true);
  }

  /** @param {boolean} first */
  async _more(first) {
    if ((first === true ? this.loadingMore.value : this.loading.value || this.loadingMore.value)) return;
    const key = this._key;
    this.loadingMore.value = !first;
    try {
      const result = await streaming.browse(this.shelfId, this.page.value + 1);
      if (key !== this._key) return;
      this.films.value = first ? result.films : [...this.films.value, ...result.films];
      this.page.value = result.page;
      this.total.value = result.total;
      this.hasMore.value = result.hasMore;
      this.error.value = "";
    } catch {
      if (key === this._key) this.error.value = t("streaming.films.error");
    } finally {
      if (key === this._key) {
        this.loading.value = false;
        this.loadingMore.value = false;
      }
    }
  }

  _observe() {
    const root = this.$(".st-scroll-body");
    const sentinel = this.$(".st-sentinel");
    if (!(sentinel instanceof HTMLElement)) return;
    if (this._observer === null) {
      this._observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && this.hasMore.value && !this.loadingMore.value && !this.loading.value) void this._more(false);
        }
      }, { root: root instanceof HTMLElement ? root : null, rootMargin: "320px 0px" });
    }
    this._observer.disconnect();
    if (this.hasMore.value) this._observer.observe(sentinel);
  }

  _shelfTitle() {
    const shelf = streaming.shelves(language()).find((entry) => entry.id === this.shelfId);
    return shelf === undefined ? "" : shelf.title.toLowerCase();
  }

  render() {
    const films = this.films.value;
    const busy = this.loading.value;
    return html`<div class="st-place st-shelf-grid">
      <div class="st-scroll-body">
        <div class="st-sec st-shelf-sec">
          <span>${this._shelfTitle()}</span>
          <span class="st-caption st-tabular">${formatCount(this.total.value, language())}</span>
        </div>
        ${busy
          ? quietLine(t("streaming.films.loading"))
          : this.error.value.length > 0
            ? quietLine(this.error.value)
            : films.length === 0
              ? quietLine(t("streaming.films.empty"))
              : html`<div class="st-grid">
                  ${films.map((film) => key(film.providerId + ":" + film.id, html`<button type="button" class="st-poster" @click=${() => navigate(filmPath(film.providerId, film.id))}>
                    <span class="st-ph">${filmArt(film, { width: 112, height: 160 })}</span>
                    <span class="st-poster-name">${film.title}</span>
                    ${this.showSub === true ? html`<span class="st-caption st-poster-sub">${filmSub(film)}</span>` : nothing}
                  </button>`))}
                </div>`}
        ${this.loadingMore.value ? quietLine(t("streaming.films.loadingMore")) : nothing}
        <div class="st-sentinel" ?hidden=${!this.hasMore.value} aria-hidden="true"></div>
        <div class="st-bottom-space"></div>
      </div>
    </div>`;
  }
}

View.register("streaming-shelf-grid", StreamingShelfGrid);
