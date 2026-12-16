/**
 * @file Search: one field over every enabled provider, debounced 150 ms, with each result as a
 * row of poster (or title card), title and `year · provider`. An empty answer says what it
 * looked for and suggests a director or a year.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { navigate } from "@lightstart/app/web";
import streaming from "../controllers/streaming.ts";
import { filmMeta, filmPath } from "../lib/films.ts";
import { filmArt, quietLine } from "./parts.js";

/** @typedef {import("../providers/types.ts").Film} Film */

const DEBOUNCE_MS = 150;

class StreamingSearch extends View {
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  query = signal("");
  /** @type {import("@lightstart/light/signals").Signal<Film[]>} */
  results = signal(/** @type {Film[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  searching = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  searched = signal(false);
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;
  /** Token to drop an older request's answer. */
  _token = 0;

  connected() {
    return streaming.load();
  }

  disconnected() {
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    return null;
  }

  /** @param {string} value */
  _input(value) {
    this.query.value = value;
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    const term = value.trim();
    const token = ++this._token;
    if (term.length === 0) {
      this.results.value = [];
      this.searching.value = false;
      this.searched.value = false;
      return;
    }
    this.searching.value = true;
    this._timer = setTimeout(() => {
      this._timer = null;
      void this._run(term, token);
    }, DEBOUNCE_MS);
  }

  /**
   * @param {string} term
   * @param {number} token
   */
  async _run(term, token) {
    /** @type {Film[]} */
    let films = [];
    try {
      films = await streaming.search(term);
    } catch {
      films = [];
    }
    if (token !== this._token) return;
    this.results.value = films;
    this.searching.value = false;
    this.searched.value = true;
  }

  /** @param {string} providerId */
  _providerName(providerId) {
    const provider = streaming.providerById(providerId);
    return provider === null ? providerId : provider.name;
  }

  _body() {
    const query = this.query.value.trim();
    if (query.length === 0)
      return html`<div class="st-search-hint">${t("streaming.search.prompt")}</div>`;
    if (this.searching.value) return quietLine(t("streaming.search.searching"));
    if (this.searched.value && this.results.value.length === 0)
      return html`<div class="st-search-empty" role="status">
        <div class="st-search-empty-title">${t("streaming.search.emptyTitle", { query })}</div>
        <div class="st-caption">${t("streaming.search.emptyHint")}</div>
      </div>`;
    const results = this.results.value;
    if (results.length === 0) return nothing;
    return html`<div class="st-sec"><span>${t("streaming.search.heading")}</span><span class="st-caption st-tabular">${results.length}</span></div>
      ${results.map((film) => key(film.providerId + ":" + film.id, html`<button type="button" class="st-result" aria-label=${t("streaming.search.result", { title: film.title })} @click=${() => navigate(filmPath(film.providerId, film.id))}>
        <span class="st-result-ph">${filmArt(film, { width: 44, height: 64 })}</span>
        <span class="st-result-text">
          <span class="st-result-name">${film.title}</span>
          <span class="st-caption">${filmMeta(film, this._providerName(film.providerId))}</span>
        </span>
      </button>`))}`;
  }

  render() {
    return html`<div class="st-place st-search">
      <div class="st-search-field">
        <lc-search inline class="st-search-input" placeholder=${t("streaming.search.placeholder")}
          .ariaLabel=${t("streaming.search.label")}
          .query=${this.query.value}
          @search-input=${(/** @type {CustomEvent<string>} */ event) => this._input(event.detail)}></lc-search>
      </div>
      <div class="st-scroll-body st-search-body">
        ${this._body()}
        <div class="st-bottom-space"></div>
      </div>
    </div>`;
  }
}

View.register("streaming-search", StreamingSearch);
