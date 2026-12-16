/**
 * @file The Internet Archive provider: a reader of the ranked catalogue file that the generator
 * builds weekly. The last good copy is cached in IndexedDB so the app opens offline and at once;
 * it refreshes in the background at most once a day. Searching is local and needs no network.
 */
import type { CachedCatalogue, CatalogueCache } from "./cache.ts";
import { indexedDbCatalogueCache } from "./cache.ts";
import type { Film, FilmDetails, FilmPage, FilmPart, Playback, Provider, Shelf } from "./types.ts";

export const ARCHIVE_ID = "archive";
export const ARCHIVE_NAME = "Internet Archive";
export const ARCHIVE_HOMEPAGE = "https://archive.org/";
export const ARCHIVE_PLAYBACK: Playback = "files";
export const PAGE_SIZE = 24;
export const DAY_MS = 24 * 60 * 60 * 1000;

/** The URL the app fetches the Archive's catalogue from. */
export const CATALOGUE_URL =
  "https://raw.githubusercontent.com/trycarlos/carlos/main/apps/streaming/catalogue/archive.json";

/**
 * Whether the page is being served by `light serve` rather than from a production build. The dev
 * page names `.light/main.js` in its script tag and its modules live under `/src/`.
 * @returns {boolean}
 */
export const isDevServer = (): boolean => {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    if (document.querySelector('script[src$="/.light/main.js"]') !== null) return true;
    return /\/src\//.test(new URL(import.meta.url).pathname);
  } catch {
    return false;
  }
};

/**
 * The catalogue URL an app runs against: `localStorage["streaming.catalogueUrl"]` when set, else
 * the development copy beside the app when `light serve` is serving sources, else CATALOGUE_URL.
 * @returns {string}
 */
export const resolveCatalogueUrl = (): string => {
  try {
    const storage = globalThis.localStorage;
    if (storage !== undefined && storage !== null) {
      const stored = storage.getItem(CATALOGUE_URL_KEY);
      if (typeof stored === "string" && stored.trim().length > 0) return stored.trim();
    }
  } catch {
    // Blocked storage falls through to the development and production URLs.
  }
  if (isDevServer()) {
    try {
      return new URL(DEV_CATALOGUE_PATH, globalThis.location?.href ?? "http://localhost/").href;
    } catch {
      return DEV_CATALOGUE_PATH;
    }
  }
  return CATALOGUE_URL;
};

/** The storage key a development override of the catalogue URL is kept under. */
export const CATALOGUE_URL_KEY = "streaming.catalogueUrl";

/** The catalogue served beside the app during development. */
export const DEV_CATALOGUE_PATH = "/catalogue/archive.json";

/** Only parts under this prefix may be played; anything else is dropped. */
export const ARCHIVE_DOWNLOAD_PREFIX = "https://archive.org/download/";

/** One part as the catalogue file stores it. */
export interface CataloguePart {
  url: string;
  label: string;
  seconds: number | null;
}

/** The ranking signals the generator writes; kept for validation and future ranking. */
export interface CatalogueSignals {
  sitelinks: number;
  downloads: number;
  rating: number | null;
  reviews: number;
  awards: number;
}

/** One film as the catalogue file stores it. */
export interface CatalogueFilm {
  id: string;
  title: string;
  year: number | null;
  minutes: number | null;
  genres: string[];
  directors: string[];
  cast: string[];
  poster: string | null;
  description: string;
  publicDomain: boolean | null;
  archive: string;
  parts: CataloguePart[];
  score: number;
  signals: CatalogueSignals;
}

/** One shelf as the catalogue file stores it. */
export interface CatalogueShelf {
  id: string;
  title: { en: string; pt: string };
  films: string[];
}

/** The version 1 catalogue file. */
export interface Catalogue {
  version: 1;
  generated: string;
  provider: string;
  shelves: CatalogueShelf[];
  films: CatalogueFilm[];
}

/** @param {unknown} value @returns {Record<string, unknown> | null} */
const recordOf = (value: unknown): Record<string, unknown> | null =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

/** @param {unknown} value @returns {boolean} */
const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

/** @param {unknown} value @returns {boolean} */
const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

/** @param {unknown} value @returns {string | null} */
const nonEmptyString = (value: unknown): string | null =>
  typeof value === "string" && value.trim().length > 0 ? value : null;

/**
 * Validate one part and drop URLs that do not point at archive.org/download.
 * @param {unknown} raw
 * @returns {{ part: CataloguePart | null; valid: boolean }}
 */
const readPart = (raw: unknown): { part: CataloguePart | null; valid: boolean } => {
  const part = recordOf(raw);
  if (part === null || typeof part["url"] !== "string" || typeof part["label"] !== "string") {
    return { part: null, valid: false };
  }
  const seconds = part["seconds"];
  if (seconds !== null && !isFiniteNumber(seconds)) return { part: null, valid: false };
  if (!part["url"].startsWith(ARCHIVE_DOWNLOAD_PREFIX)) return { part: null, valid: true };
  return { part: { url: part["url"], label: part["label"], seconds }, valid: true };
};

/**
 * Validate one film record. Returns null when any field has the wrong type; a part outside
 * archive.org/download is dropped rather than refusing the whole film.
 * @param {unknown} raw
 * @returns {CatalogueFilm | null}
 */
const readFilm = (raw: unknown): CatalogueFilm | null => {
  const film = recordOf(raw);
  if (film === null) return null;
  const id = nonEmptyString(film["id"]);
  if (id === null || typeof film["title"] !== "string") return null;
  const year = film["year"];
  if (year !== null && !isFiniteNumber(year)) return null;
  const minutes = film["minutes"];
  if (minutes !== null && !isFiniteNumber(minutes)) return null;
  if (
    !isStringArray(film["genres"]) ||
    !isStringArray(film["directors"]) ||
    !isStringArray(film["cast"])
  ) {
    return null;
  }
  const poster = film["poster"];
  if (poster !== null && typeof poster !== "string") return null;
  if (typeof film["description"] !== "string") return null;
  const publicDomain = film["publicDomain"];
  if (publicDomain !== null && typeof publicDomain !== "boolean") return null;
  if (typeof film["archive"] !== "string") return null;
  if (!Array.isArray(film["parts"])) return null;
  const parts: CataloguePart[] = [];
  for (const rawPart of film["parts"]) {
    const { part, valid } = readPart(rawPart);
    if (!valid) return null;
    if (part !== null) parts.push(part);
  }
  if (!isFiniteNumber(film["score"])) return null;
  const signals = recordOf(film["signals"]);
  if (
    signals === null ||
    !isFiniteNumber(signals["sitelinks"]) ||
    !isFiniteNumber(signals["downloads"]) ||
    (signals["rating"] !== null && !isFiniteNumber(signals["rating"])) ||
    !isFiniteNumber(signals["reviews"]) ||
    !isFiniteNumber(signals["awards"])
  ) {
    return null;
  }
  return {
    id,
    title: film["title"],
    year: year as number | null,
    minutes: minutes as number | null,
    genres: [...(film["genres"] as string[])],
    directors: [...(film["directors"] as string[])],
    cast: [...(film["cast"] as string[])],
    poster: poster as string | null,
    description: film["description"],
    publicDomain: publicDomain as boolean | null,
    archive: film["archive"],
    parts,
    score: film["score"],
    signals: {
      sitelinks: signals["sitelinks"] as number,
      downloads: signals["downloads"] as number,
      rating: signals["rating"] as number | null,
      reviews: signals["reviews"] as number,
      awards: signals["awards"] as number,
    },
  };
};

/**
 * Validate one shelf record.
 * @param {unknown} raw
 * @returns {CatalogueShelf | null}
 */
const readShelf = (raw: unknown): CatalogueShelf | null => {
  const shelf = recordOf(raw);
  if (shelf === null) return null;
  const id = nonEmptyString(shelf["id"]);
  if (id === null) return null;
  const title = recordOf(shelf["title"]);
  if (title === null || typeof title["en"] !== "string" || typeof title["pt"] !== "string") {
    return null;
  }
  if (!isStringArray(shelf["films"])) return null;
  return {
    id,
    title: { en: title["en"], pt: title["pt"] },
    films: [...(shelf["films"] as string[])],
  };
};

/**
 * Validate a catalogue file. Answers the cleaned catalogue (version 1, right field types, only
 * archive.org/download parts) or null when the file is bad and must be refused.
 * @param {unknown} data
 * @returns {Catalogue | null}
 */
export const validateCatalogue = (data: unknown): Catalogue | null => {
  const root = recordOf(data);
  if (root === null || root["version"] !== 1) return null;
  if (typeof root["generated"] !== "string" || typeof root["provider"] !== "string") return null;
  if (!Array.isArray(root["shelves"]) || !Array.isArray(root["films"])) return null;
  const shelves: CatalogueShelf[] = [];
  for (const rawShelf of root["shelves"]) {
    const shelf = readShelf(rawShelf);
    if (shelf === null) return null;
    shelves.push(shelf);
  }
  const films: CatalogueFilm[] = [];
  for (const rawFilm of root["films"]) {
    const film = readFilm(rawFilm);
    if (film === null) return null;
    films.push(film);
  }
  return {
    version: 1,
    generated: root["generated"],
    provider: root["provider"],
    shelves,
    films,
  };
};

/** Accent-insensitive and case-insensitive text for matching. */
export const normalizeText = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/**
 * Match quality of a normalized field against a normalized query: 4 exact, 3 prefix, 2 word
 * start, 1 contains, 0 otherwise.
 * @param {string} field
 * @param {string} query
 * @returns {number}
 */
const fieldQuality = (field: string, query: string): number => {
  if (query.length === 0 || field.length === 0) return 0;
  if (field === query) return 4;
  if (field.startsWith(query)) return 3;
  if (field.includes(" " + query)) return 2;
  if (field.includes(query)) return 1;
  return 0;
};

interface RankedFilm {
  film: CatalogueFilm;
  quality: number;
}

/**
 * Rank the catalogue's films for a query by match quality, then by the catalogue's score.
 * @param {readonly CatalogueFilm[]} films
 * @param {string} query
 * @returns {RankedFilm[]}
 */
const rankFilms = (films: readonly CatalogueFilm[], query: string): RankedFilm[] => {
  const normalized = normalizeText(query);
  if (normalized.length === 0) return [];
  const tokens = normalized.split(" ").filter((token) => token.length > 0);
  const ranked: RankedFilm[] = [];
  for (const film of films) {
    const title = normalizeText(film.title);
    const directors = film.directors.map(normalizeText);
    const cast = film.cast.map(normalizeText);
    const year = film.year === null ? "" : String(film.year);
    const matchesToken = (token: string): boolean =>
      title.includes(token) ||
      directors.some((director) => director.includes(token)) ||
      cast.some((member) => member.includes(token)) ||
      year.includes(token);
    if (!tokens.every(matchesToken)) continue;
    let quality = fieldQuality(title, normalized) * 250;
    for (const director of directors) quality = Math.max(quality, fieldQuality(director, normalized) * 150);
    for (const member of cast) quality = Math.max(quality, fieldQuality(member, normalized) * 110);
    quality = Math.max(quality, fieldQuality(year, normalized) * 90);
    if (quality === 0) quality = 100;
    ranked.push({ film, quality });
  }
  ranked.sort((left, right) => {
    if (right.quality !== left.quality) return right.quality - left.quality;
    if (right.film.score !== left.film.score) return right.film.score - left.film.score;
    const titleOrder = left.film.title.localeCompare(right.film.title, "en", { sensitivity: "base" });
    if (titleOrder !== 0) return titleOrder;
    return left.film.id < right.film.id ? -1 : left.film.id > right.film.id ? 1 : 0;
  });
  return ranked;
};

/** A catalogue film as the provider-neutral listing type. */
const filmOf = (film: CatalogueFilm): Film => ({
  providerId: ARCHIVE_ID,
  id: film.id,
  title: film.title,
  year: film.year === null ? null : String(film.year),
  poster: film.poster ?? "",
  genres: [...film.genres],
  directors: [...film.directors],
  cast: [...film.cast],
  publicDomain: film.publicDomain,
  minutes: film.minutes,
});

/** A catalogue film as the provider-neutral details type. */
const detailsOf = (film: CatalogueFilm): FilmDetails => ({
  ...filmOf(film),
  runtime: film.minutes === null ? null : String(film.minutes) + " min",
  description: film.description,
  parts: film.parts.map(
    (part): FilmPart => ({
      providerId: ARCHIVE_ID,
      url: part.url,
      label: part.label,
      duration: part.seconds,
    }),
  ),
});

/** The app's language, falling back to English. */
const defaultLocale = (): string => {
  try {
    const lang =
      globalThis.document?.documentElement?.lang ??
      globalThis.navigator?.language ??
      "en";
    return typeof lang === "string" ? lang : "en";
  } catch {
    return "en";
  }
};

/** Options for an Archive provider, mostly so tests can replace the URL, fetch and storage. */
export interface ArchiveProviderOptions {
  catalogueUrl?: string;
  cache?: CatalogueCache;
  now?: () => number;
  fetch?: typeof fetch;
  locale?: string;
  pageSize?: number;
}

/** An Archive provider that has loaded its catalogue from the network or the cache. */
export interface ArchiveProvider extends Provider {
  readonly catalogueUrl: string;
  load(): Promise<void>;
  refresh(): Promise<void>;
  /** Whether the catalogue currently in use came from the stored copy rather than a fresh fetch. */
  isStoredCopy(): boolean;
}

/**
 * Make an Archive provider. It reads the cached catalogue first (instant, offline), refreshes
 * over the network when there is no copy or it is older than a day, and refuses bad files while
 * keeping the last good copy.
 * @param {ArchiveProviderOptions} [options]
 * @returns {ArchiveProvider}
 */
export const createArchiveProvider = (options: ArchiveProviderOptions = {}): ArchiveProvider => {
  const url = options.catalogueUrl ?? resolveCatalogueUrl();
  const cache = options.cache ?? indexedDbCatalogueCache(ARCHIVE_ID);
  const now = options.now ?? (() => Date.now());
  const pageSize = options.pageSize ?? PAGE_SIZE;
  const fetchImpl: typeof fetch = options.fetch ?? ((input, init) => globalThis.fetch(input, init));

  let catalogue: Catalogue | null = null;
  let fetchedAt = 0;
  let fromStored = false;
  let loaded: Promise<void> | null = null;
  let refreshing: Promise<void> | null = null;

  const refresh = (): Promise<void> => {
    if (refreshing !== null) return refreshing;
    const run = (async () => {
      try {
        const response = await fetchImpl(url);
        if (!response.ok) throw new Error("catalogue answered " + String(response.status));
        const data: unknown = await response.json();
        const parsed = validateCatalogue(data);
        if (parsed === null) throw new Error("the catalogue file is not valid");
        const at = now();
        catalogue = parsed;
        fetchedAt = at;
        fromStored = false;
        await cache.write({ catalogue: parsed, fetchedAt: at });
      } catch {
        // Offline, a failed request or a bad file: keep the last good copy.
      }
    })();
    const tracked = run.finally(() => {
      if (refreshing === tracked) refreshing = null;
    });
    refreshing = tracked;
    return tracked;
  };

  const load = (): Promise<void> => {
    if (loaded !== null) return loaded;
    loaded = (async () => {
      let stored: CachedCatalogue | null = null;
      try {
        stored = await cache.read();
      } catch {
        stored = null;
      }
      if (stored !== null) {
        const parsed = validateCatalogue(stored.catalogue);
        if (parsed !== null) {
          catalogue = parsed;
          fetchedAt = stored.fetchedAt;
          fromStored = true;
        }
      }
      const hasCopy = catalogue !== null;
      const fresh = hasCopy && now() - fetchedAt < DAY_MS;
      if (fresh) return;
      if (!hasCopy) {
        await refresh();
      } else {
        void refresh();
      }
    })();
    return loaded;
  };

  const shelves = (locale: string = options.locale ?? defaultLocale()): Shelf[] => {
    if (catalogue === null) return [];
    const language = locale.toLowerCase().startsWith("pt") ? "pt" : "en";
    return catalogue.shelves.map((shelf) => ({
      id: shelf.id,
      title: language === "pt" ? shelf.title.pt : shelf.title.en,
    }));
  };

  const pageOf = (all: readonly Film[], page: number): FilmPage => {
    const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
    const start = (safePage - 1) * pageSize;
    const films = all.slice(start, start + pageSize);
    return {
      films,
      page: safePage,
      total: all.length,
      hasMore: safePage * pageSize < all.length,
    };
  };

  return {
    id: ARCHIVE_ID,
    name: ARCHIVE_NAME,
    homepage: ARCHIVE_HOMEPAGE,
    playback: ARCHIVE_PLAYBACK,
    catalogueUrl: url,
    load,
    refresh,
    isStoredCopy: () => fromStored,
    shelves,

    async browse(shelfId: string, page: number = 1): Promise<FilmPage> {
      await load();
      if (catalogue === null) return { films: [], page, total: 0, hasMore: false };
      const shelf = catalogue.shelves.find((entry) => entry.id === shelfId);
      if (shelf === undefined) return { films: [], page, total: 0, hasMore: false };
      const byId = new Map(catalogue.films.map((film) => [film.id, film]));
      const films: Film[] = [];
      for (const id of shelf.films) {
        const film = byId.get(id);
        if (film !== undefined) films.push(filmOf(film));
      }
      return pageOf(films, page);
    },

    async search(query: string, page: number = 1): Promise<FilmPage> {
      await load();
      if (catalogue === null) return { films: [], page, total: 0, hasMore: false };
      const ranked = rankFilms(catalogue.films, query);
      return pageOf(
        ranked.map((entry) => filmOf(entry.film)),
        page,
      );
    },

    async film(id: string): Promise<FilmDetails> {
      await load();
      if (catalogue === null) throw new Error("the catalogue is not loaded");
      const found = catalogue.films.find((film) => film.id === id);
      if (found === undefined) throw new Error("unknown film " + id);
      return detailsOf(found);
    },
  };
};

/** The Internet Archive as a streaming provider. */
export const archiveProvider: ArchiveProvider = createArchiveProvider();

export default archiveProvider;
