/**
 * @file The last good catalogue copy, kept in the `catalogue` Light model (one record per
 * provider id). Storage is only a cache: a failed or full store answers nothing and never breaks
 * playback.
 */
import { discardDatabase } from "@carlos/host/carry-over";
import catalogueModel from "../models/catalogue.ts";

export const CACHE_DB_NAME = "streaming-catalogues";

/** One stored catalogue and when it was fetched. */
export interface CachedCatalogue {
  catalogue: unknown;
  fetchedAt: number;
}

/** The storage operations over the catalogue cache. */
export interface CatalogueCache {
  read(): Promise<CachedCatalogue | null>;
  write(value: CachedCatalogue): Promise<void>;
}

/** A catalogue cache that keeps one entry in memory, for tests. */
export const memoryCatalogueCache = (initial: CachedCatalogue | null = null): CatalogueCache => {
  let entry = initial;
  return {
    async read() {
      return entry;
    },
    async write(value) {
      entry = value;
    },
  };
};

/**
 * A catalogue cache over the `catalogue` model; reads and writes that fail answer nothing.
 * @param {string} key
 * @returns {CatalogueCache}
 */
export const modelCatalogueCache = (key: string): CatalogueCache => ({
  async read() {
    try {
      const row = await catalogueModel.get(key);
      if (row === null || row === undefined) return null;
      if (typeof row.fetchedAt !== "number" || !Number.isFinite(row.fetchedAt)) return null;
      return { catalogue: row.catalogue, fetchedAt: row.fetchedAt };
    } catch {
      return null;
    }
  },
  async write(value) {
    try {
      const existing = await catalogueModel.get(key, { fields: ["id"] });
      if (existing !== null && existing !== undefined) {
        await catalogueModel.edit(key, { catalogue: value.catalogue, fetchedAt: value.fetchedAt });
      } else {
        await catalogueModel.add({ id: key, catalogue: value.catalogue, fetchedAt: value.fetchedAt });
      }
    } catch {
      // A full or blocked storage loses the cache, not the catalogue in use.
    }
  },
});

/** Delete the old hand-written catalogue cache database once. */
export const discardCatalogueCache = () => discardDatabase(CACHE_DB_NAME);
