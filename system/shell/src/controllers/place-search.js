/**
 * @file The city search Weather and Settings › Location share: queries rest 400 ms between
 * requests, look a place up from two letters through Open-Meteo's geocoding API, and keep the
 * results, busy state and last error as signals. The geocoding URLs and parsing stay in
 * `lib/weather.js`.
 */
import { Controller } from "@lightstart/light/controller/class";
import { signal } from "@lightstart/light/signals";
import { geocodeUrl, parseGeocodeResults } from "../lib/weather.js";
import preferences from "./preferences.js";

/** @import { FoundPlace } from "../lib/weather.js" */

/** How long typing rests before a geocoding request; and the shortest words looked up. */
const SEARCH_DEBOUNCE = 400;
const SEARCH_MIN = 2;

class PlaceSearch extends Controller {
  query = signal("");
  /** @type {import("@lightstart/light/signals").Signal<FoundPlace[]>} */
  results = signal(/** @type {FoundPlace[]} */ ([]));
  searching = signal(false);
  searchError = signal("");

  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;
  _generation = 0;

  constructor() {
    super("place-search");
  }

  connected() {
    this.$own(() => {
      if (this._timer !== null) clearTimeout(this._timer);
      this._timer = null;
    });
    return null;
  }

  /** @param {string} text */
  setQuery(text) {
    const value = String(text);
    this.query.value = value;
    this.searchError.value = "";
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    const generation = ++this._generation;
    if (value.trim().length < SEARCH_MIN) {
      this.results.value = [];
      this.searching.value = false;
      return;
    }
    this.searching.value = true;
    this._timer = setTimeout(() => {
      this._timer = null;
      void this._search(value, generation);
    }, SEARCH_DEBOUNCE);
  }

  /** Forget the words, results and error. */
  clear() {
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    this._generation += 1;
    this.query.value = "";
    this.results.value = [];
    this.searching.value = false;
    this.searchError.value = "";
  }

  /** @param {string} text @param {number} generation */
  async _search(text, generation) {
    if (typeof fetch !== "function") return;
    const url = geocodeUrl(text, preferences.saved.value?.language ?? "en");
    if (url.length === 0) return;
    try {
      const response = await fetch(url);
      if (generation !== this._generation) return;
      if (!response.ok) throw new Error("HTTP " + String(response.status));
      const found = parseGeocodeResults(await response.json());
      if (generation !== this._generation) return;
      this.results.value = found;
      this.searchError.value = "";
    } catch (error) {
      if (generation !== this._generation) return;
      this.results.value = [];
      this.searchError.value = String(error);
    } finally {
      if (generation === this._generation) this.searching.value = false;
    }
  }
}

export default new PlaceSearch();
