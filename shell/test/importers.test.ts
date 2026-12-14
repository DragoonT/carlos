/**
 * @file The importers against recorded-shaped provider bodies, a fake fetch and a fake runner:
 * each provider's search parsing and licence, a missing key, no network, an import into the right
 * folder with a safe name, the 500 MB cap, a wrong content type refused, and yt-dlp missing.
 */
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { Importers, MAX_IMPORT_BYTES, type ImportSearchAnswer, type ImportSearchItem, type ImportSearchResult, type SecretReader } from "../src/importers.ts";
import { RunResult, type Runner } from "../host/run.ts";

const bytesOf = (value: string): Uint8Array => new TextEncoder().encode(value);

interface Reply {
  status?: number;
  json?: unknown;
  contentType?: string;
  contentLength?: number;
  bytes?: Uint8Array;
}

interface FakeFetch {
  fetch: typeof fetch;
  calls: string[];
  headers: Record<string, string>[];
}

const responder = (handler: (url: string) => Reply): FakeFetch => {
  const calls: string[] = [];
  const headers: Record<string, string>[] = [];
  const fetchFn = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(url);
    const seen: Record<string, string> = {};
    const raw = init?.headers;
    if (raw !== undefined) {
      if (raw instanceof Headers) raw.forEach((value, key) => { seen[key.toLowerCase()] = value; });
      else if (Array.isArray(raw)) for (const pair of raw) seen[String(pair[0]).toLowerCase()] = String(pair[1]);
      else for (const key of Object.keys(raw)) {
        const value = (raw as Record<string, string>)[key];
        if (typeof value === "string") seen[key.toLowerCase()] = value;
      }
    }
    headers.push(seen);
    const reply = handler(url);
    const status = reply.status ?? 200;
    const body = reply.bytes ?? bytesOf(JSON.stringify(reply.json ?? {}));
    const map = new Map<string, string>();
    if (reply.contentType !== undefined) map.set("content-type", reply.contentType);
    if (reply.contentLength !== undefined) map.set("content-length", String(reply.contentLength));
    let sent = false;
    const reader = {
      read: async (): Promise<{ done: boolean; value?: Uint8Array }> => {
        if (sent) return { done: true };
        sent = true;
        return { done: false, value: body };
      },
      cancel: async (): Promise<void> => undefined,
    };
    const response = {
      ok: status >= 200 && status < 300,
      status,
      statusText: "",
      headers: { get: (name: string): string | null => map.get(name.toLowerCase()) ?? null },
      json: async (): Promise<unknown> => JSON.parse(new TextDecoder().decode(body)) as unknown,
      text: async (): Promise<string> => new TextDecoder().decode(body),
      arrayBuffer: async (): Promise<ArrayBuffer> => body.slice().buffer,
      body: { getReader: () => reader },
    };
    return response as unknown as Response;
  };
  return { fetch: fetchFn as unknown as typeof fetch, calls, headers };
};

const itemsOf = (answer: ImportSearchAnswer): ImportSearchItem[] => {
  assert.ok("items" in answer, "expected a search answer with items");
  return (answer as ImportSearchResult).items;
};

interface Harness {
  importers: Importers;
  home: string;
  changed: string[];
}

const withImporters = async (
  options: { secrets?: Record<string, string>; fetch?: typeof fetch; run?: Runner; ytdlp?: boolean },
  body: (harness: Harness) => Promise<void>,
): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-importers-"));
  const home = join(root, "home");
  const changed: string[] = [];
  try {
    const passwords: SecretReader = { secret: (id) => options.secrets?.[id] ?? null };
    const importers = new Importers({
      home,
      passwords,
      fetch: options.fetch,
      run: options.run,
      ytdlp: options.ytdlp ?? false,
      library: {
        noteChanged: (paths) => {
          changed.push(...paths);
          return Promise.resolve();
        },
      },
    });
    await body({ importers, home, changed });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const ALL_KEYS: Record<string, string> = {
  "importers/pexels": "pexels-key",
  "importers/giphy": "giphy-key",
  "importers/tenor": "tenor-key",
  "importers/jamendo": "jamendo-key",
  "importers/freesound": "freesound-key",
};

const PEXELS_PHOTOS = {
  photos: [
    {
      id: 42,
      width: 800,
      height: 600,
      url: "https://www.pexels.com/photo/42/",
      photographer: "Ana",
      photographer_url: "https://www.pexels.com/@ana",
      alt: "A lake",
      src: { original: "https://images.pexels.com/photos/42/a.jpg", medium: "https://images.pexels.com/photos/42/m.jpg" },
    },
  ],
  next_page: "https://api.pexels.com/v1/search?page=2",
};

const PEXELS_VIDEOS = {
  videos: [
    {
      id: 7,
      width: 1920,
      height: 1080,
      url: "https://www.pexels.com/video/7/",
      image: "https://images.pexels.com/videos/7/poster.jpg",
      duration: 12.5,
      user: { name: "Bo" },
      video_files: [
        { link: "https://videos.pexels.com/video-files/7-2150.mp4", width: 3840, height: 2160 },
        { link: "https://videos.pexels.com/video-files/7-1080.mp4", width: 1920, height: 1080 },
        { link: "https://videos.pexels.com/video-files/7-720.mp4", width: 1280, height: 720 },
      ],
    },
  ],
  next_page: "",
};

const GIPHY = {
  data: [
    {
      id: "abc",
      title: "Mind blown",
      username: "someone",
      url: "https://giphy.com/gifs/abc",
      images: {
        original: { url: "https://media.giphy.com/media/abc/giphy.gif", width: "480", height: "270" },
        downsized_medium: { url: "https://media.giphy.com/media/abc/downsized.gif" },
        fixed_width: { url: "https://media.giphy.com/media/abc/fixed.gif" },
      },
    },
  ],
  pagination: { total_count: 1, count: 1, offset: 0 },
};

const TENOR = {
  results: [
    {
      id: "t1",
      content_description: "Thumbs up",
      itemurl: "https://tenor.com/view/t1",
      media_formats: {
        gif: { url: "https://media.tenor.com/t1/giphy.gif", dims: [498, 498], duration: 2.5 },
        tinygif: { url: "https://media.tenor.com/t1/tiny.gif" },
      },
    },
  ],
};

const JAMENDO = {
  headers: { status: "success", results_count: 1 },
  results: [
    {
      id: "j1",
      name: "Sunrise",
      artist_name: "Ada",
      audio: "https://prod-1.storage.jamendo.com/?trackid=1",
      audiodownload: "https://prod-1.storage.jamendo.com/download/track/1/mp32",
      album_image: "https://imgjam.com/a.jpg",
      shareurl: "https://www.jamendo.com/track/1",
      duration: 180,
      license_ccurl: "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    },
  ],
};

const FREESOUND = {
  results: [
    {
      id: 5,
      name: "Splash",
      username: "foley",
      duration: 1.25,
      license: "http://creativecommons.org/publicdomain/zero/1.0/",
      previews: { "preview-hq-mp3": "https://cdn.freesound.org/previews/5_hq.mp3" },
      images: { waveform_l: "https://cdn.freesound.org/w.png" },
    },
  ],
  next: "https://freesound.org/apiv2/search/text/?page=2",
};

describe("importers", () => {
  it("parses Pexels photos and videos, with the Pexels licence", async () => {
    const fake = responder((url) => ({ json: url.includes("/videos/") ? PEXELS_VIDEOS : PEXELS_PHOTOS }));
    await withImporters({ secrets: ALL_KEYS, fetch: fake.fetch }, async ({ importers }) => {
      const photos = itemsOf(await importers.importSearch("pexels-photos", "lake", 1));
      assert.equal(photos[0]?.id, "pexels-img-42");
      assert.equal(photos[0]?.kind, "image");
      assert.equal(photos[0]?.title, "A lake");
      assert.equal(photos[0]?.author, "Ana");
      assert.equal(photos[0]?.licence, "Pexels licence");
      assert.equal(photos[0]?.url, "https://images.pexels.com/photos/42/a.jpg");
      assert.equal(photos[0]?.page, "https://www.pexels.com/photo/42/");
      assert.equal(photos[0]?.width, 800);

      const videos = itemsOf(await importers.importSearch("pexels-videos", "lake", 1));
      assert.equal(videos[0]?.id, "pexels-vid-7");
      assert.equal(videos[0]?.kind, "video");
      assert.equal(videos[0]?.url, "https://videos.pexels.com/video-files/7-1080.mp4");
      assert.equal(videos[0]?.duration, 12500);
      assert.equal(fake.headers[0]?.["authorization"], "pexels-key");
    });
  });

  it("parses Giphy, Tenor, Jamendo and Freesound with their licences", async () => {
    const fake = responder((url) => {
      if (url.includes("giphy")) return { json: GIPHY };
      if (url.includes("tenor")) return { json: TENOR };
      if (url.includes("jamendo")) return { json: JAMENDO };
      return { json: FREESOUND };
    });
    await withImporters({ secrets: ALL_KEYS, fetch: fake.fetch }, async ({ importers }) => {
      const giphy = itemsOf(await importers.importSearch("giphy", "mind blown", 1));
      assert.equal(giphy[0]?.id, "giphy-abc");
      assert.equal(giphy[0]?.kind, "gif");
      assert.equal(giphy[0]?.licence, "GIPHY terms");
      assert.equal(giphy[0]?.url, "https://media.giphy.com/media/abc/downsized.gif");

      const tenor = itemsOf(await importers.importSearch("tenor", "thumbs up", 1));
      assert.equal(tenor[0]?.id, "tenor-t1");
      assert.equal(tenor[0]?.licence, "Tenor terms");
      assert.equal(tenor[0]?.width, 498);
      assert.equal(tenor[0]?.duration, 2500);

      const jamendo = itemsOf(await importers.importSearch("jamendo", "uplifting", 1));
      assert.equal(jamendo[0]?.id, "jamendo-j1");
      assert.equal(jamendo[0]?.kind, "audio");
      assert.equal(jamendo[0]?.licence, "CC-BY-NC-SA 3.0");
      assert.equal(jamendo[0]?.url, "https://prod-1.storage.jamendo.com/download/track/1/mp32");
      assert.equal(jamendo[0]?.duration, 180000);

      const freesound = itemsOf(await importers.importSearch("freesound", "splash", 1));
      assert.equal(freesound[0]?.id, "fs-5");
      assert.equal(freesound[0]?.licence, "CC0 1.0");
      assert.equal(freesound[0]?.page, "https://freesound.org/s/5/");
      assert.equal(freesound[0]?.duration, 1250);
    });
  });

  it("parses a YouTube search through yt-dlp", async () => {
    const line = JSON.stringify({
      id: "abc12345678",
      title: "A video",
      channel: "A channel",
      duration: 90,
      url: "https://www.youtube.com/watch?v=abc12345678",
    });
    const runner: Runner = async () => new RunResult(0, line + "\n", "", false);
    await withImporters({ run: runner, ytdlp: true }, async ({ importers }) => {
      const items = itemsOf(await importers.importSearch("youtube", "waterfall", 1));
      assert.equal(items[0]?.id, "yt-abc12345678");
      assert.equal(items[0]?.kind, "video");
      assert.equal(items[0]?.title, "A video");
      assert.equal(items[0]?.author, "A channel");
      assert.equal(items[0]?.licence, "YouTube's own");
      assert.equal(items[0]?.duration, 90000);
      assert.equal(items[0]?.page, "https://www.youtube.com/watch?v=abc12345678");
    });
  });

  it("answers that a provider needs a key, without a request", async () => {
    const fake = responder(() => ({ json: GIPHY }));
    await withImporters({ secrets: {}, fetch: fake.fetch }, async ({ importers }) => {
      assert.deepEqual(await importers.importSearch("giphy", "cats", 1), { unavailable: "needs a key" });
      assert.deepEqual(await importers.importSearch("freesound", "cats", 1), { unavailable: "needs a key" });
      assert.equal(fake.calls.length, 0);
    });
  });

  it("answers offline when the network fails", async () => {
    const offline = (async (): Promise<Response> => {
      throw new Error("network down");
    }) as unknown as typeof fetch;
    await withImporters({ secrets: ALL_KEYS, fetch: offline }, async ({ importers }) => {
      assert.deepEqual(await importers.importSearch("giphy", "cats", 1), { unavailable: "offline" });
    });
  });

  it("answers that yt-dlp is missing for a YouTube search", async () => {
    await withImporters({ ytdlp: false }, async ({ importers }) => {
      assert.deepEqual(await importers.importSearch("youtube", "cats", 1), { unavailable: "yt-dlp is not installed" });
    });
  });

  it("imports a searched item into its kind's folder with a safe name and tells the library", async () => {
    const image = bytesOf("jpeg-bytes");
    const fake = responder((url) => {
      if (url.includes("api.pexels.com")) {
        return {
          json: {
            photos: [
              {
                id: 9,
                width: 640,
                height: 480,
                url: "https://www.pexels.com/photo/9/",
                photographer: "Ana",
                alt: "../../etc/passwd",
                src: { original: "https://images.pexels.com/photos/9/a.jpg" },
              },
            ],
          },
        };
      }
      return { bytes: image, contentType: "image/jpeg", contentLength: image.length };
    });
    await withImporters({ secrets: ALL_KEYS, fetch: fake.fetch }, async ({ importers, home, changed }) => {
      const items = itemsOf(await importers.importSearch("pexels-photos", "lake", 1));
      const item = items[0];
      assert.ok(item !== undefined);
      const imported = await importers.importItem("pexels-photos", item.id);
      assert.equal(imported.kind, "image");
      assert.equal(imported.mime, "image/jpeg");
      assert.ok(imported.path.startsWith("Pictures/Imported/pexels-photos/"));
      assert.ok(imported.path.endsWith(".jpg"));
      assert.equal(dirname(join(home, imported.path)), join(home, "Pictures/Imported/pexels-photos"));
      assert.ok(existsSync(join(home, imported.path)));
      assert.equal(readFileSync(join(home, imported.path), "utf8"), "jpeg-bytes");
      assert.deepEqual(changed, [imported.path]);
      assert.equal(imported.facts.author, "Ana");
      assert.equal(imported.facts.licence, "Pexels licence");
      assert.equal(imported.facts.page, "https://www.pexels.com/photo/9/");
    });
  });

  it("imports a direct HTTPS URL into the URL provider's folder", async () => {
    const sound = bytesOf("mp3-bytes");
    const fake = responder(() => ({ bytes: sound, contentType: "audio/mpeg", contentLength: sound.length }));
    await withImporters({ fetch: fake.fetch }, async ({ importers }) => {
      const imported = await importers.importItem("url", "https://example.test/sounds/rain.mp3");
      assert.equal(imported.kind, "audio");
      assert.equal(imported.path, "Music/Imported/url/rain.mp3");
      assert.equal(imported.facts.source, "https://example.test/sounds/rain.mp3");
    });
  });

  it("refuses a file larger than 500 MB", async () => {
    const fake = responder(() => ({ bytes: bytesOf("x"), contentType: "image/jpeg", contentLength: MAX_IMPORT_BYTES + 1 }));
    await withImporters({ fetch: fake.fetch }, async ({ importers }) => {
      await assert.rejects(importers.importItem("url", "https://example.test/huge.jpg"), /larger than 500 MB/);
    });
  });

  it("refuses a wrong content type", async () => {
    const fake = responder(() => ({ bytes: bytesOf("<html></html>"), contentType: "text/html" }));
    await withImporters({ fetch: fake.fetch, ytdlp: false }, async ({ importers }) => {
      await assert.rejects(importers.importItem("url", "https://example.test/page.html"), /content type/);
    });
  });
});
