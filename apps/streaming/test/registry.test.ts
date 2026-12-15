import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { createArchiveProvider } from "../src/providers/archive.ts";
import { memoryCatalogueCache } from "../src/providers/cache.ts";
import { LEGACY_SOURCES_KEY, PROVIDERS_KEY, createRegistry } from "../src/providers/index.ts";
import type { Film, Provider } from "../src/providers/types.ts";

const catalogue = (): Record<string, any> =>
  JSON.parse(readFileSync(new URL("./fixtures/catalogue.json", import.meta.url), "utf8"));

const responseOf = (body: unknown): Response =>
  ({ ok: true, status: 200, json: async () => body }) as unknown as Response;

const loadedArchive = async () => {
  const provider = createArchiveProvider({
    cache: memoryCatalogueCache(),
    fetch: (async () => responseOf(catalogue())) as unknown as typeof fetch,
  });
  await provider.load();
  return provider;
};

const memoryStorage = () => {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    map,
  };
};

const fakeFilm = (id: string, title: string, year: string | null): Film => ({
  providerId: "fake",
  id,
  title,
  year,
  poster: "",
  genres: [],
  directors: [],
  cast: [],
  publicDomain: null,
  minutes: null,
});

const fakeProvider: Provider = {
  id: "fake",
  name: "Fake Embed",
  homepage: "https://example.test/",
  playback: "embed",
  shelves: () => [{ id: "classics", title: "Classics" }],
  async browse(shelfId, page = 1) {
    return {
      films: [fakeFilm("b1", "Browsed " + shelfId, "1999")],
      page,
      total: 1,
      hasMore: false,
    };
  },
  async search(query, page = 1) {
    return {
      films: [fakeFilm("f1", "Fake " + query, "2001")],
      page,
      total: 1,
      hasMore: false,
    };
  },
  async film(id) {
    return {
      ...fakeFilm(id, "Fake film", "2001"),
      runtime: null,
      description: "",
      parts: [],
    };
  },
};

describe("provider registry", () => {
  it("groups the shelves of every enabled provider by provider, with its playback", async () => {
    const archive = await loadedArchive();
    const registry = createRegistry([archive, fakeProvider], memoryStorage());
    const groups = registry.shelvesByProvider();
    assert.equal(groups.length, 2);
    assert.equal(groups[0]?.providerId, "archive");
    assert.equal(groups[0]?.playback, "files");
    assert.equal(groups[0]?.shelves.length, 4);
    assert.equal(groups[1]?.providerId, "fake");
    assert.equal(groups[1]?.playback, "embed");
    assert.deepEqual(groups[1]?.shelves, [{ id: "classics", title: "Classics" }]);
  });

  it("merges search results from every enabled provider", async () => {
    const archive = await loadedArchive();
    const registry = createRegistry([archive, fakeProvider], memoryStorage());
    const merged = await registry.search("suddenly");
    assert.equal(merged.length, 2);
    assert.equal(merged[0]?.providerId, "archive");
    assert.equal(merged[0]?.id, "Q550814");
    assert.equal(merged[0]?.year, "1954");
    assert.equal(merged[1]?.providerId, "fake");
    assert.equal(merged[1]?.title, "Fake suddenly");
  });

  it("leaves a disabled provider out of shelves and search, and saves the choice", async () => {
    const archive = await loadedArchive();
    const storage = memoryStorage();
    const registry = createRegistry([archive, fakeProvider], storage);
    registry.setEnabled("fake", false);
    assert.equal(registry.isEnabled("fake"), false);
    assert.deepEqual(registry.enabledIds(), ["archive"]);
    assert.equal(JSON.parse(storage.getItem(PROVIDERS_KEY) ?? "[]")[0], "archive");

    const groups = registry.shelvesByProvider();
    assert.equal(groups.length, 1);
    assert.equal(groups[0]?.providerId, "archive");

    const again = createRegistry([archive, fakeProvider], storage);
    assert.equal(again.isEnabled("fake"), false);
    assert.equal(again.isEnabled("archive"), true);

    const merged = await again.search("the");
    assert.equal(merged.some((film) => film.providerId === "archive"), true);
    assert.equal(merged.some((film) => film.providerId === "fake"), false);
  });

  it("reads the old sources key when the new providers key is absent", async () => {
    const archive = await loadedArchive();
    const storage = memoryStorage();
    storage.setItem(LEGACY_SOURCES_KEY, JSON.stringify(["archive"]));

    const migrated = createRegistry([archive, fakeProvider], storage);
    assert.deepEqual(migrated.enabledIds(), ["archive"]);
    assert.equal(migrated.isEnabled("fake"), false);

    migrated.setEnabled("fake", true);
    assert.deepEqual(JSON.parse(storage.getItem(PROVIDERS_KEY) ?? "[]"), ["archive", "fake"]);

    const afterward = createRegistry([archive, fakeProvider], storage);
    assert.deepEqual(afterward.enabledIds(), ["archive", "fake"]);
  });

  it("prefers the new providers key over the old sources key", async () => {
    const archive = await loadedArchive();
    const storage = memoryStorage();
    storage.setItem(LEGACY_SOURCES_KEY, JSON.stringify(["archive"]));
    storage.setItem(PROVIDERS_KEY, JSON.stringify(["fake"]));

    const registry = createRegistry([archive, fakeProvider], storage);
    assert.deepEqual(registry.enabledIds(), ["fake"]);
  });

  it("has every provider enabled by default and finds films by provider id", async () => {
    const archive = await loadedArchive();
    const registry = createRegistry([archive, fakeProvider], memoryStorage());
    assert.deepEqual(registry.enabledIds(), ["archive", "fake"]);
    assert.equal(registry.provider("fake")?.playback, "embed");
    const details = await registry.film("archive", "Q1066714");
    assert.equal(details.title, "His Girl Friday");
    assert.equal(registry.filmKey("archive", "Q1066714"), "archive:Q1066714");
  });
});
