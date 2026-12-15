/**
 * @file The provider registry: which catalogues are plugged in, which are enabled (all by default,
 * saved), and the two helpers the screens use: shelves grouped by provider and a search merged
 * across every enabled provider.
 */
import { archiveProvider } from "./archive.ts";
import type { Film, FilmDetails, Playback, Provider, Shelf } from "./types.ts";

/** The shape of the storage this module reads and writes. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export const PROVIDERS_KEY = "streaming.providers.v1";
/** The storage key used before sources were called providers; still read when the new key is absent. */
export const LEGACY_SOURCES_KEY = "streaming.sources.v1";

/** The providers plugged in, in the order the screens show them. */
export const providers: readonly Provider[] = Object.freeze([archiveProvider]);

/** The storage when there is one in this environment, otherwise null. */
export const storageOrNull = (): StorageLike | null => {
  try {
    const storage = (globalThis as { localStorage?: StorageLike }).localStorage;
    return storage !== undefined && storage !== null ? storage : null;
  } catch {
    return null;
  }
};

/** A small in-memory stand-in for a browser that refuses or lacks localStorage. */
const memoryStorage = (): StorageLike => {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
};

/** One provider and the shelves it offers. */
export interface ProviderShelves {
  provider: Provider;
  providerId: string;
  providerName: string;
  homepage: string;
  playback: Playback;
  shelves: Shelf[];
}

/** A registry over a list of providers, with its enabled set saved in storage. */
export interface Registry {
  readonly providers: readonly Provider[];
  enabledIds(): string[];
  isEnabled(id: string): boolean;
  setEnabled(id: string, enabled: boolean): void;
  enabledProviders(): Provider[];
  shelvesByProvider(): ProviderShelves[];
  search(query: string, page?: number): Promise<Film[]>;
  provider(id: string): Provider | null;
  film(providerId: string, id: string): Promise<FilmDetails>;
  filmKey(providerId: string, filmId: string): string;
}

/**
 * Make a registry over `list`, saving which providers are enabled in `storage`. With no saved
 * choice every provider in `list` is enabled; enabling or disabling one saves the updated list.
 * The old sources key is read when the new providers key is absent, so saved choices survive.
 * @param {readonly Provider[]} list
 * @param {StorageLike | null} [storage]
 * @returns {Registry}
 */
export const createRegistry = (list: readonly Provider[], storage: StorageLike | null = storageOrNull()): Registry => {
  const store = storage ?? memoryStorage();
  const known = new Set(list.map((provider) => provider.id));

  const readItem = (key: string): string | null => {
    try {
      return store.getItem(key);
    } catch {
      return null;
    }
  };

  const readEnabled = (): Set<string> => {
    const current = readItem(PROVIDERS_KEY);
    const raw = current === null || current.length === 0 ? readItem(LEGACY_SOURCES_KEY) : current;
    if (raw === null || raw.length === 0) return new Set(known);
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set(known);
      return new Set(parsed.filter((item): item is string => typeof item === "string" && known.has(item)));
    } catch {
      return new Set(known);
    }
  };

  let enabled = readEnabled();

  const write = (): void => {
    const ids = list.filter((provider) => enabled.has(provider.id)).map((provider) => provider.id);
    try {
      store.setItem(PROVIDERS_KEY, JSON.stringify(ids));
    } catch {
      // A full or blocked storage loses the setting, not the catalogue.
    }
  };

  const enabledProviders = (): Provider[] => list.filter((provider) => enabled.has(provider.id));

  const provider = (id: string): Provider | null => list.find((entry) => entry.id === id) ?? null;

  return {
    providers: list,
    enabledIds: () => enabledProviders().map((entry) => entry.id),
    isEnabled: (id) => enabled.has(id),
    setEnabled: (id, on) => {
      if (!known.has(id)) return;
      if (on) enabled.add(id);
      else enabled.delete(id);
      write();
    },
    enabledProviders,
    shelvesByProvider: () =>
      enabledProviders().map((entry) => ({
        provider: entry,
        providerId: entry.id,
        providerName: entry.name,
        homepage: entry.homepage,
        playback: entry.playback,
        shelves: entry.shelves().map((shelf) => ({ id: shelf.id, title: shelf.title })),
      })),
    search: async (query, page = 1) => {
      const pages = await Promise.all(enabledProviders().map(async (entry) => (await entry.search(query, page)).films));
      const seen = new Set<string>();
      const merged: Film[] = [];
      for (const films of pages) {
        for (const film of films) {
          const key = film.providerId + ":" + film.id;
          if (seen.has(key)) continue;
          seen.add(key);
          merged.push(film);
        }
      }
      return merged;
    },
    provider,
    film: async (providerId, id) => {
      const found = provider(providerId);
      if (found === null) throw new Error("unknown provider " + providerId);
      if (found.load !== undefined) await found.load();
      return await found.film(id);
    },
    filmKey: (providerId, filmId) => providerId + ":" + filmId,
  };
};

/** The default registry with the Archive plugged in. */
export const registry = createRegistry(providers);

/** The enabled providers, in registry order. */
export const enabledProviders = (): Provider[] => registry.enabledProviders();

/** Whether a provider is enabled. */
export const isProviderEnabled = (id: string): boolean => registry.isEnabled(id);

/** Turn a provider on or off and save the choice. */
export const setProviderEnabled = (id: string, enabled: boolean): void => registry.setEnabled(id, enabled);

/** Every enabled provider's shelves, grouped by provider. */
export const shelvesByProvider = (): ProviderShelves[] => registry.shelvesByProvider();

/** Search every enabled provider and merge the results, provider by provider, without duplicates. */
export const searchAll = (query: string, page: number = 1): Promise<Film[]> => registry.search(query, page);

/** One provider by id, or null when it is not plugged in. */
export const providerById = (id: string): Provider | null => registry.provider(id);

/** One film by its provider and id. */
export const getFilm = (providerId: string, id: string): Promise<FilmDetails> => registry.film(providerId, id);
