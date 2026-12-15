import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  CATALOGUE_URL,
  DAY_MS,
  archiveProvider,
  createArchiveProvider,
  normalizeText,
  validateCatalogue,
} from "../src/providers/archive.ts";
import { memoryCatalogueCache } from "../src/providers/cache.ts";

const catalogueFixture = (): Record<string, any> =>
  JSON.parse(readFileSync(new URL("./fixtures/catalogue.json", import.meta.url), "utf8"));

const responseOf = (body: unknown, ok = true, status = 200): Response =>
  ({ ok, status, json: async () => body }) as unknown as Response;

const loadedProvider = async (options: Parameters<typeof createArchiveProvider>[0] = {}) => {
  const catalogue = catalogueFixture();
  const cache = options.cache ?? memoryCatalogueCache();
  let calls = 0;
  const provider = createArchiveProvider({
    catalogueUrl: "https://example.test/archive.json",
    cache,
    fetch: (async () => {
      calls += 1;
      return responseOf(catalogue);
    }) as unknown as typeof fetch,
    ...options,
  });
  await provider.load();
  return { provider, cache, calls: () => calls, catalogue };
};

describe("archive catalogue validation", () => {
  it("accepts the version 1 fixture and drops hostile part URLs", () => {
    const good = catalogueFixture();
    const validated = validateCatalogue(good);
    assert.notEqual(validated, null);
    assert.equal(validated?.films.length, 12);
    assert.equal(validated?.shelves.length, 4);

    const hostile = catalogueFixture();
    hostile.films[0].parts = [
      { url: "https://archive.org/download/his_girl_friday/his_girl_friday.mp4", label: "", seconds: 5523 },
      { url: "https://evil.test/his_girl_friday.mp4", label: "Bad", seconds: 1 },
      { url: "http://archive.org/download/his_girl_friday/x.mp4", label: "Plain", seconds: 1 },
      { url: "https://archive.org.evil.test/download/x.mp4", label: "Lookalike", seconds: 1 },
    ];
    const clean = validateCatalogue(hostile);
    assert.notEqual(clean, null);
    assert.equal(clean?.films[0]?.parts.length, 1);
    assert.equal(
      clean?.films[0]?.parts[0]?.url,
      "https://archive.org/download/his_girl_friday/his_girl_friday.mp4",
    );
  });

  it("refuses a bad version or a wrong field type", () => {
    const wrongVersion = catalogueFixture();
    wrongVersion.version = 2;
    assert.equal(validateCatalogue(wrongVersion), null);

    const wrongField = catalogueFixture();
    wrongField.films[0].directors = "Howard Hawks";
    assert.equal(validateCatalogue(wrongField), null);

    const wrongPart = catalogueFixture();
    wrongPart.films[0].parts[0].url = 12;
    assert.equal(validateCatalogue(wrongPart), null);

    const wrongSignals = catalogueFixture();
    wrongSignals.films[0].signals = { sitelinks: "many" };
    assert.equal(validateCatalogue(wrongSignals), null);

    assert.equal(validateCatalogue({ version: 1 }), null);
    assert.equal(validateCatalogue(null), null);
  });

  it("normalizes accents and case for matching", () => {
    assert.equal(normalizeText("  Café   CHANTANT "), "cafe chantant");
    assert.equal(normalizeText("Georges Méliès"), "georges melies");
  });
});

describe("archive provider shelves, browse, search and film", () => {
  it("has the catalogue URL constant and says it plays files", () => {
    assert.equal(
      CATALOGUE_URL,
      "https://raw.githubusercontent.com/trycarlos/carlos/main/apps/streaming/catalogue/archive.json",
    );
    assert.equal(archiveProvider.playback, "files");
  });

  it("lists the catalogue's shelves in English and Portuguese", async () => {
    const { provider } = await loadedProvider();
    assert.deepEqual(
      provider.shelves("en").map((shelf) => [shelf.id, shelf.title]),
      [
        ["top", "The best"],
        ["comedy", "Comedy"],
        ["noir", "Film noir"],
        ["science-fiction", "Science fiction"],
      ],
    );
    assert.deepEqual(
      provider.shelves("pt-BR").map((shelf) => [shelf.id, shelf.title]),
      [
        ["top", "Os melhores"],
        ["comedy", "Comédia"],
        ["noir", "Film noir"],
        ["science-fiction", "Ficção científica"],
      ],
    );
  });

  it("pages through a shelf and answers empty for an unknown shelf", async () => {
    const { provider } = await loadedProvider({ pageSize: 5 });
    const first = await provider.browse("top", 1);
    assert.equal(first.page, 1);
    assert.equal(first.total, 8);
    assert.equal(first.films.length, 5);
    assert.equal(first.hasMore, true);
    assert.equal(first.films[0]?.id, "Q1066714");

    const second = await provider.browse("top", 2);
    assert.equal(second.page, 2);
    assert.equal(second.films.length, 3);
    assert.equal(second.hasMore, false);

    const unknown = await provider.browse("missing", 1);
    assert.deepEqual(unknown, { films: [], page: 1, total: 0, hasMore: false });
  });

  it("searches accents, directors, cast and year locally and ranks by quality then score", async () => {
    const { provider, calls } = await loadedProvider();
    const before = calls();
    const accent = await provider.search("cafe");
    assert.deepEqual(
      accent.films.map((film) => film.id),
      ["ia:cafe-chantant"],
    );
    const director = await provider.search("melies");
    assert.equal(director.films[0]?.id, "Q1141147");
    const cast = await provider.search("CARY GRANT");
    assert.equal(cast.films[0]?.id, "Q1066714");
    const year = await provider.search("1940");
    assert.deepEqual(
      year.films.map((film) => film.id),
      ["Q1066714"],
    );

    const exact = await provider.search("the kid");
    assert.equal(exact.films[0]?.id, "Q193101");
    assert.equal(exact.films[0]?.year, "1921");

    const ranked = await provider.search("the");
    assert.deepEqual(
      ranked.films.map((film) => film.id),
      ["Q184843", "Q193101", "Q1142246", "Q732925", "Q216378"],
    );

    assert.equal((await provider.search("   ")).films.length, 0);
    assert.equal(calls(), before, "search never touches the network");
  });

  it("reads a film from the catalogue with no metadata call", async () => {
    const { provider, calls } = await loadedProvider();
    const before = calls();
    const details = await provider.film("Q1066714");
    assert.equal(details.providerId, "archive");
    assert.equal(details.title, "His Girl Friday");
    assert.equal(details.year, "1940");
    assert.equal(details.minutes, 92);
    assert.equal(details.runtime, "92 min");
    assert.deepEqual(details.genres, ["comedy", "romance"]);
    assert.deepEqual(details.directors, ["Howard Hawks"]);
    assert.deepEqual(details.cast, ["Cary Grant", "Rosalind Russell"]);
    assert.equal(details.publicDomain, true);
    assert.equal(details.parts.length, 1);
    assert.equal(
      details.parts[0]?.url,
      "https://archive.org/download/his_girl_friday/his_girl_friday.mp4",
    );
    assert.equal(details.parts[0]?.duration, 5523);

    const sparse = await provider.film("ia:cafe-chantant");
    assert.equal(sparse.year, "1896");
    assert.equal(sparse.minutes, null);
    assert.equal(sparse.runtime, null);
    assert.equal(sparse.publicDomain, null);
    assert.equal(sparse.parts[0]?.duration, null);
    assert.equal(calls(), before, "film never touches the network");
  });

  it("drops a hostile part URL from a film's playable parts", async () => {
    const catalogue = catalogueFixture();
    catalogue.films[0].parts.push({
      url: "https://evil.test/his_girl_friday.mp4",
      label: "Bad",
      seconds: 1,
    });
    const provider = createArchiveProvider({
      cache: memoryCatalogueCache(),
      fetch: (async () => responseOf(catalogue)) as unknown as typeof fetch,
    });
    const details = await provider.film("Q1066714");
    assert.deepEqual(
      details.parts.map((part) => part.url),
      ["https://archive.org/download/his_girl_friday/his_girl_friday.mp4"],
    );
  });
});

describe("archive catalogue cache and refresh", () => {
  it("reads the stored copy offline when the network fails and opens instantly", async () => {
    const good = catalogueFixture();
    const cache = memoryCatalogueCache({ catalogue: good, fetchedAt: 1000 });
    let calls = 0;
    const provider = createArchiveProvider({
      cache,
      now: () => 1000,
      fetch: (async () => {
        calls += 1;
        throw new Error("offline");
      }) as unknown as typeof fetch,
    });
    await provider.load();
    assert.equal(calls, 0, "a fresh stored copy is not fetched again");
    assert.equal(provider.shelves("en").length, 4);
    assert.equal((await provider.browse("top", 1)).films.length, 8);
    assert.equal((await provider.film("Q1066714")).title, "His Girl Friday");
  });

  it("refreshes a stale copy in the background at most once a day", async () => {
    const old = catalogueFixture();
    const fresh = catalogueFixture();
    fresh.films[0].title = "His Girl Friday (restored)";
    const cache = memoryCatalogueCache({ catalogue: old, fetchedAt: 1000 });
    let calls = 0;
    const provider = createArchiveProvider({
      cache,
      now: () => 1000 + DAY_MS + 1,
      fetch: (async () => {
        calls += 1;
        return responseOf(fresh);
      }) as unknown as typeof fetch,
    });
    await provider.load();
    assert.equal(provider.shelves("en").length, 4, "the old copy is usable at once");
    await provider.refresh();
    assert.equal(calls, 1);
    assert.equal((await provider.film("Q1066714")).title, "His Girl Friday (restored)");
    const stored = await cache.read();
    assert.equal(stored?.fetchedAt, 1000 + DAY_MS + 1);

    const again = createArchiveProvider({
      cache,
      now: () => 1000 + DAY_MS + 1,
      fetch: (async () => {
        calls += 1;
        return responseOf(old);
      }) as unknown as typeof fetch,
    });
    await again.load();
    assert.equal(calls, 1, "the refreshed copy stays fresh for a day");
  });

  it("refuses a bad fetched file and keeps the last good cached copy in use", async () => {
    const good = catalogueFixture();
    const cache = memoryCatalogueCache({ catalogue: good, fetchedAt: 1000 });
    const provider = createArchiveProvider({
      cache,
      now: () => 5000,
      fetch: (async () => responseOf({ version: 2, films: [] })) as unknown as typeof fetch,
    });
    await provider.load();
    await provider.refresh();
    assert.equal(provider.shelves("en").length, 4);
    assert.equal((await provider.film("Q1066714")).title, "His Girl Friday");
    const stored = await cache.read();
    assert.equal(stored?.fetchedAt, 1000);
  });

  it("fetches once when there is no stored copy, caches it, then works offline", async () => {
    const good = catalogueFixture();
    const cache = memoryCatalogueCache();
    let calls = 0;
    const online = createArchiveProvider({
      cache,
      now: () => 2000,
      fetch: (async () => {
        calls += 1;
        return responseOf(good);
      }) as unknown as typeof fetch,
    });
    await online.load();
    assert.equal(calls, 1);
    assert.equal((await cache.read())?.fetchedAt, 2000);

    const offline = createArchiveProvider({
      cache,
      now: () => 3000,
      fetch: (async () => {
        calls += 1;
        throw new Error("offline");
      }) as unknown as typeof fetch,
    });
    await offline.load();
    assert.equal((await offline.film("Q1066714")).title, "His Girl Friday");
    assert.equal(calls, 1);
  });

  it("does not load anything from a bad file with no stored copy", async () => {
    const cache = memoryCatalogueCache();
    const provider = createArchiveProvider({
      cache,
      fetch: (async () => responseOf({ version: 1, saw: "nonsense" })) as unknown as typeof fetch,
    });
    await provider.load();
    assert.deepEqual(provider.shelves(), []);
    assert.equal((await provider.search("noir")).films.length, 0);
    await assert.rejects(() => provider.film("Q1066714"), /not loaded/);
    assert.equal(await cache.read(), null);
  });
});
