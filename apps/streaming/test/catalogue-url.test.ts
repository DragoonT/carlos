import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { CATALOGUE_URL, CATALOGUE_URL_KEY, createArchiveProvider, resolveCatalogueUrl } from "../src/providers/archive.ts";
import { memoryCatalogueCache } from "../src/providers/cache.ts";

const fixture = () => JSON.parse(readFileSync(new URL("./fixtures/catalogue.json", import.meta.url), "utf8"));

const withStorage = async (value: string | null, run: () => void | Promise<void>) => {
  const before = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const store = value === null ? null : { getItem: (key: string) => (key === CATALOGUE_URL_KEY ? value : null) };
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: store });
  try {
    await run();
  } finally {
    if (before === undefined) Reflect.deleteProperty(globalThis, "localStorage");
    else Object.defineProperty(globalThis, "localStorage", before);
  }
};

describe("catalogue URL override", () => {
  it("uses localStorage streaming.catalogueUrl when it is set", async () => {
    await withStorage("https://example.test/archive.json", () => {
      assert.equal(resolveCatalogueUrl(), "https://example.test/archive.json");
    });
    await withStorage(null, () => {
      assert.equal(resolveCatalogueUrl(), CATALOGUE_URL);
    });
  });

  it("still drops hostile part URLs whatever catalogue URL loaded the file", async () => {
    const catalogue = fixture();
    catalogue.films[0].parts = [
      { url: "https://archive.org/download/his_girl_friday/his_girl_friday.mp4", label: "", seconds: 5523 },
      { url: "https://evil.test/his_girl_friday.mp4", label: "Bad", seconds: 1 },
    ];
    const provider = createArchiveProvider({
      catalogueUrl: "https://example.test/archive.json",
      cache: memoryCatalogueCache(),
      fetch: (async () => ({ ok: true, status: 200, json: async () => catalogue })) as unknown as typeof fetch,
    });
    const details = await provider.film("Q1066714");
    assert.deepEqual(details.parts.map((part) => part.url), ["https://archive.org/download/his_girl_friday/his_girl_friday.mp4"]);
  });

  it("tracks whether the catalogue in use came from the stored copy", async () => {
    const stored = createArchiveProvider({
      cache: memoryCatalogueCache({ catalogue: fixture(), fetchedAt: 1000 }),
      now: () => 1000,
      fetch: (async () => {
        throw new Error("offline");
      }) as unknown as typeof fetch,
    });
    await stored.load();
    assert.equal(stored.isStoredCopy(), true);

    const fresh = createArchiveProvider({
      cache: memoryCatalogueCache(),
      now: () => 2000,
      fetch: (async () => ({ ok: true, status: 200, json: async () => fixture() })) as unknown as typeof fetch,
    });
    await fresh.load();
    assert.equal(fresh.isStoredCopy(), false);
  });
});
