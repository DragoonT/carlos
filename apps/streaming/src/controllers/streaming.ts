/**
 * @file Streaming's state and behaviour: the catalogue's load state, the saved progress in
 * continue watching, the browser's connection, provider switches and the lookups the views ask
 * for. The views draw what it answers; the providers, progress store and pure libs do the work.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { language } from "@lightstart/i18n";
import { archiveProvider } from "../providers/archive.ts";
import { providers, providerById, registry, searchAll, setProviderEnabled } from "../providers/index.ts";
import { carryOverProgress, continueWatching, getProgress } from "../store/progress.ts";
import { discardCatalogueCache } from "../providers/cache.ts";
import type { ProgressEntry } from "../store/progress.ts";
import type { Film, FilmDetails, FilmPage, Provider, Shelf } from "../providers/types.ts";
import { browserOnline, isOffline } from "../lib/offline.ts";

/** A next film found on one of a provider's shelves. */
export interface NextFilm {
  shelfId: string;
  film: Film;
}

class Streaming extends Controller {
  width = signal(env.width);
  compact = computed(() => this.width.value < 600);
  desktop = computed(() => this.width.value >= 1200);
  ready = signal(false);
  storedCopy = signal(false);
  online = signal(browserOnline());
  offline = computed(() => isOffline({ storedCopy: this.storedCopy.value, online: this.online.value }));
  continueList = signal<ProgressEntry[]>([]);
  latestContinue = computed(() => this.continueList.value[0] ?? null);
  /** Changes when a provider is switched on or off, so the views redraw. */
  registryTick = signal(0);
  /** Changes when the catalogue is refreshed, so shelves redraw. */
  catalogueTick = signal(0);

  private _loading: Promise<void> | null = null;

  constructor() {
    super("streaming");
  }

  connected() {
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    if (typeof window !== "undefined") {
      const onConnection = () => {
        this.online.value = browserOnline();
        if (this.online.value) void this.afterConnection();
      };
      window.addEventListener("online", onConnection);
      window.addEventListener("offline", onConnection);
      this.$own(() => {
        window.removeEventListener("online", onConnection);
        window.removeEventListener("offline", onConnection);
      });
    }
    return this._start();
  }

  /** Carry the old hand-written data over, then load the catalogue and progress. */
  private async _start(): Promise<void> {
    await carryOverProgress();
    await discardCatalogueCache();
    return this.load();
  }

  /** Load the catalogue and the saved progress once, answering the shared promise. */
  load(): Promise<void> {
    if (this._loading !== null) return this._loading;
    this._loading = (async () => {
      await archiveProvider.load();
      this.storedCopy.value = archiveProvider.isStoredCopy();
      this.continueList.value = await continueWatching();
      this.ready.value = true;
      this.catalogueTick.value += 1;
    })();
    return this._loading;
  }

  /** The connection came back: refresh when the last copy was stored, and pick up progress. */
  async afterConnection(): Promise<void> {
    if (archiveProvider.isStoredCopy()) await this.retry();
    else await this.refreshProgress();
  }

  /** Fetch a fresh catalogue copy, keeping the stored one when the network fails. */
  async retry(): Promise<void> {
    await archiveProvider.refresh();
    this.storedCopy.value = archiveProvider.isStoredCopy();
    this.catalogueTick.value += 1;
    await this.refreshProgress();
  }

  /** Read continue watching again. */
  async refreshProgress(): Promise<void> {
    this.continueList.value = await continueWatching();
  }

  /**
   * The catalogue's shelves in a language, in the catalogue's order.
   * @param {string} [locale]
   * @returns {Shelf[]}
   */
  shelves(locale: string = language()): Shelf[] {
    void this.catalogueTick.value;
    return archiveProvider.shelves(locale);
  }

  /**
   * One page of a shelf.
   * @param {string} shelfId
   * @param {number} [page]
   * @returns {Promise<FilmPage>}
   */
  browse(shelfId: string, page = 1): Promise<FilmPage> {
    return archiveProvider.browse(shelfId, page);
  }

  /**
   * Search every enabled provider, merged.
   * @param {string} query
   * @param {number} [page]
   * @returns {Promise<Film[]>}
   */
  search(query: string, page = 1): Promise<Film[]> {
    return searchAll(query, page);
  }

  /**
   * One film's details.
   * @param {string} providerId
   * @param {string} filmId
   * @returns {Promise<FilmDetails>}
   */
  film(providerId: string, filmId: string): Promise<FilmDetails> {
    return registry.film(providerId, filmId);
  }

  /**
   * A film's saved position, or null.
   * @param {string} providerId
   * @param {string} filmId
   * @returns {Promise<ProgressEntry | null>}
   */
  progressFor(providerId: string, filmId: string): Promise<ProgressEntry | null> {
    return getProgress(providerId, filmId);
  }

  /** The providers plugged in, in registry order. @returns {readonly Provider[]} */
  providerList(): readonly Provider[] {
    return providers;
  }

  /**
   * The provider with `id`, or null.
   * @param {string} id
   * @returns {Provider | null}
   */
  providerById(id: string): Provider | null {
    return providerById(id);
  }

  /**
   * Whether a provider is on.
   * @param {string} id
   * @returns {boolean}
   */
  providerOn(id: string): boolean {
    void this.registryTick.value;
    return registry.isEnabled(id);
  }

  /**
   * Turn a provider on or off and save the choice.
   * @param {string} id
   * @param {boolean} on
   */
  setProviderOn(id: string, on: boolean): void {
    setProviderEnabled(id, on);
    this.registryTick.value += 1;
  }

  /** The enabled providers, in registry order. @returns {Provider[]} */
  enabledProviders(): Provider[] {
    void this.registryTick.value;
    return providers.filter((entry) => registry.isEnabled(entry.id));
  }

  /**
   * The film after `filmId` on the first Archive shelf that holds it.
   * @param {string} filmId
   * @returns {Promise<NextFilm | null>}
   */
  async nextFilmFor(filmId: string): Promise<NextFilm | null> {
    void this.catalogueTick.value;
    for (const shelf of archiveProvider.shelves()) {
      let page = 1;
      let found = false;
      for (;;) {
        const result = await archiveProvider.browse(shelf.id, page);
        for (let index = 0; index < result.films.length; index += 1) {
          const film = result.films[index];
          if (film === undefined) continue;
          if (found) return { shelfId: shelf.id, film };
          if (film.id === filmId) {
            found = true;
            const next = result.films[index + 1];
            if (next !== undefined) return { shelfId: shelf.id, film: next };
          }
        }
        if (found) {
          if (!result.hasMore) return null;
        } else if (!result.hasMore) {
          break;
        }
        page += 1;
      }
    }
    return null;
  }
}

export default new Streaming();
