import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { RunResult, run as defaultRun } from "../host/run.ts";
import { Library, parseMediaInfo } from "../src/library.ts";

/** A JPEG header with its SOF0: enough for the size, which is read without decoding. */
const makeJpeg = (width: number, height: number): Buffer => {
  const bytes = [0xff, 0xd8];
  bytes.push(
    0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00,
    0xff, 0xc0, 0x00, 0x11, 0x08,
    (height >> 8) & 0xff, height & 0xff,
    (width >> 8) & 0xff, width & 0xff,
    0x03, 0x01, 0x22, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01,
    0xff, 0xd9,
  );
  return Buffer.from(bytes);
};

const DAY = 24 * 60 * 60 * 1000;

const withLibrary = async (run: (home: string, dir: string, root: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "os-library-"));
  const home = join(root, "home");
  const dir = join(root, "state");
  mkdirSync(home, { recursive: true });
  mkdirSync(dir, { recursive: true });
  try {
    await run(home, dir, root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const put = (home: string, path: string, data: string | Uint8Array): string => {
  const full = join(home, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, data);
  return full;
};

const sha = (path: string): string => {
  const hash = createHash("sha256");
  hash.update(readFileSync(path));
  return hash.digest("hex").slice(0, 24);
};

const sidecar = (dir: string, hash: string): string => join(dir, "library", hash + ".md");

const writeSidecar = (dir: string, hash: string, frontmatter: string, body = ""): void => {
  const file = sidecar(dir, hash);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, "---\n" + frontmatter + "\n---\n\n" + body);
};

describe("the library's grants", () => {
  it("reads grants saved for photos under gallery", async () => {
    await withLibrary(async (home, dir) => {
      const hash = "a".repeat(24);
      mkdirSync(join(dir, "library"), { recursive: true });
      writeFileSync(join(dir, "library", "grants.json"), JSON.stringify({ photos: [hash], other: ["*"] }));
      const library = new Library({ home, dir });
      assert.deepEqual(library.grantsOf("gallery"), [hash]);
      assert.equal(library.granted("gallery", hash), true);
      assert.deepEqual(library.grantsOf("photos"), []);
      assert.deepEqual(library.grantsOf("other"), ["*"]);
    });
  });
});

describe("the library's hashing", () => {
  it("names a file with 24 hex characters and never rehashes an unchanged one", async () => {
    await withLibrary(async (home, dir) => {
      let reads = 0;
      let now = 1_700_000_000_000;
      put(home, "Pictures/a.jpg", "first");
      const library = new Library({
        home,
        dir,
        now: () => now,
        hash: (path) => {
          reads += 1;
          return sha(path);
        },
      });
      const first = await library.scan();
      assert.equal(first.added, 1);
      assert.equal(reads, 1);
      const listed = library.list({ kind: "image" });
      assert.equal(listed.total, 1);
      const item = listed.items[0];
      assert.ok(item !== undefined);
      assert.match(item.hash, /^[0-9a-f]{24}$/);
      assert.equal(item.hash, sha(join(home, "Pictures/a.jpg")));

      await library.scan();
      assert.equal(reads, 1, "an unchanged file is not hashed again");

      put(home, "Pictures/a.jpg", "second, with more bytes");
      now += 1000;
      await library.scan();
      assert.equal(reads, 2, "a changed file is hashed again");
    });
  });
});

describe("the library's large files", () => {
  const large = (letter: string): Buffer => Buffer.alloc(1024 * 1024 + 1, letter);

  it("hashes a large file with sha256sum, whatever its name, and here when that fails", async () => {
    await withLibrary(async (home, dir) => {
      const path = put(home, "Music/a \\ b\n c.mp3", large("a"));
      const small = put(home, "Music/small.mp3", "few bytes");
      const asked: string[] = [];
      const real = new Library({
        home,
        dir,
        run: async (command, args, options) => {
          if (command !== "sha256sum") return new RunResult(1, "", "", false);
          asked.push(args[0] ?? "");
          return defaultRun(command, args, options);
        },
      });
      await real.scan();
      assert.equal(asked.length, 1, "only the large file is hashed apart");
      const hashes = real.list({ kind: "audio" }).items.map((item) => item.hash).sort();
      assert.deepEqual(hashes, [sha(path), sha(small)].sort());

      const without = new Library({ home, dir: join(dir, "other"), run: async () => new RunResult(-1, "", "", false) });
      await without.scan();
      assert.deepEqual(without.list({ kind: "audio" }).items.map((item) => item.hash).sort(), hashes);
    });
  });

  it("goes on from what a stopped scan had hashed", async () => {
    await withLibrary(async (home, dir) => {
      for (let i = 0; i < 60; i += 1) put(home, "Music/" + String(i).padStart(2, "0") + ".mp3", "song " + String(i));
      let reads = 0;
      const stopped = new Library({
        home,
        dir,
        hash: (path) => {
          reads += 1;
          if (reads > 55) throw new Error("stopped");
          return sha(path);
        },
      });
      await assert.rejects(stopped.scan());
      let again = 0;
      const next = new Library({
        home,
        dir,
        hash: (path) => {
          again += 1;
          return sha(path);
        },
      });
      await next.scan();
      assert.equal(again, 10, "the fifty saved are not read again");
      assert.equal(next.list({ kind: "audio" }).total, 60);
    });
  });
});

describe("the library's identity", () => {
  it("keeps a renamed file's hash, sidecar and tags", async () => {
    await withLibrary(async (home, dir) => {
      const now = 1_700_000_000_000;
      put(home, "Pictures/a.jpg", "kept");
      const library = new Library({ home, dir, now: () => now });
      await library.scan();
      const item = library.list({ kind: "image" }).items[0];
      assert.ok(item !== undefined);
      const hash = item.hash;
      library.update(hash, { tags: ["keep"], notes: "hello" });

      renameSync(join(home, "Pictures/a.jpg"), join(home, "Pictures/b.jpg"));
      const change = await library.scan();
      assert.equal(change.added, 0);
      assert.equal(change.removed, 0);
      assert.ok(change.changed >= 1);

      const moved = library.get(hash);
      assert.ok(moved !== null);
      assert.deepEqual(moved.paths, ["Pictures/b.jpg"]);
      assert.deepEqual(moved.tags, ["keep"]);
      assert.equal(moved.notes, "hello");
      assert.equal(moved.name, "b.jpg");
    });
  });

  it("names a picture under Pictures by its path relative to Pictures", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png", "a screenshot");
      put(home, "Pictures/beach.jpg", "a beach photo");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const byName = new Map();
      for (const item of library.list({}).items) byName.set(item.name, item);
      assert.ok(byName.has("Screenshots/Screenshot 2026-12-14 10.44.02.png"));
      assert.ok(byName.has("beach.jpg"));
      const nested = byName.get("Screenshots/Screenshot 2026-12-14 10.44.02.png");
      assert.equal(nested?.title, "Screenshot 2026-12-14 10.44.02");
    });
  });

  it("holds one item for the same content at two paths", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/a.jpg", "same bytes");
      put(home, "Pictures/sub/b.jpg", "same bytes");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const listed = library.list({});
      assert.equal(listed.total, 1);
      const item = listed.items[0];
      assert.ok(item !== undefined);
      const detail = library.get(item.hash);
      assert.ok(detail !== null);
      assert.deepEqual(detail.paths, ["Pictures/a.jpg", "Pictures/sub/b.jpg"]);
    });
  });

  it("marks a deleted file missing and drops it after 30 days", async () => {
    await withLibrary(async (home, dir) => {
      let now = 1_700_000_000_000;
      put(home, "Pictures/a.jpg", "gone soon");
      const library = new Library({ home, dir, now: () => now });
      await library.scan();
      const item = library.list({}).items[0];
      assert.ok(item !== undefined);
      const hash = item.hash;
      library.update(hash, { tags: ["kept"] });
      assert.equal(existsSync(sidecar(dir, hash)), true);

      rmSync(join(home, "Pictures/a.jpg"));
      const missing = await library.scan();
      assert.equal(missing.changed, 1);
      const marked = library.get(hash);
      assert.ok(marked !== null);
      assert.equal(marked.missing, true);
      assert.deepEqual(library.list({}).items, []);
      assert.equal(library.list({}).total, 0);
      assert.deepEqual(library.search("a", 10), []);

      now += 29 * DAY;
      const kept = await library.scan();
      assert.equal(kept.removed, 0);
      assert.ok(library.get(hash) !== null);

      now += 2 * DAY;
      const dropped = await library.scan();
      assert.equal(dropped.removed, 1);
      assert.equal(library.get(hash), null);
      assert.equal(existsSync(sidecar(dir, hash)), false, "its sidecar goes with it");
    });
  });

  it("lists a file again when it comes back after being missing", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/a.jpg", "comes back");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const item = library.list({}).items[0];
      assert.ok(item !== undefined);
      const hash = item.hash;

      rmSync(join(home, "Pictures/a.jpg"));
      await library.scan();
      assert.equal(library.get(hash)?.missing, true);
      assert.equal(library.list({}).total, 0);

      put(home, "Pictures/a.jpg", "comes back");
      await library.scan();
      const back = library.get(hash);
      assert.ok(back !== null);
      assert.equal(back.missing, false);
      assert.equal(library.list({}).total, 1);
      assert.equal(library.list({}).items[0]?.hash, hash);
      assert.equal(library.search("a", 10)[0]?.hash, hash);
    });
  });
});

describe("the library's sidecars", () => {
  it("reads a sidecar written the way @lightstart/library writes one", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/golden.jpg", "picture");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const item = library.list({}).items[0];
      assert.ok(item !== undefined);
      const hash = item.hash;
      writeSidecar(
        dir,
        hash,
        [
          "type: library-asset",
          "id: " + hash,
          "hash: " + hash,
          "ext: jpg",
          "mimeType: image/jpeg",
          "kind: image",
          "size: 7",
          'title: "Golden Hour"',
          'tags: ["travel","sunset"]',
          'derivedFrom: ["abcdef"]',
          'createdAt: "2026-01-01T00:00:00.000Z"',
          'updatedAt: "2026-01-01T00:00:00.000Z"',
        ].join("\n"),
        "A note body\n",
      );
      const read = library.get(hash);
      assert.ok(read !== null);
      assert.equal(read.title, "Golden Hour");
      assert.deepEqual(read.tags, ["travel", "sunset"]);
      assert.equal(read.notes, "A note body\n");

      library.update(hash, { title: "New name" });
      const text = readFileSync(sidecar(dir, hash), "utf8");
      assert.match(text, /title: New name/);
      assert.match(text, /tags: \["travel","sunset"\]/);
      assert.match(text, /derivedFrom: \["abcdef"\]/, "the lineage fields are kept");
      const again = library.get(hash);
      assert.ok(again !== null);
      assert.equal(again.title, "New name");
      assert.deepEqual(again.tags, ["travel", "sunset"]);
      assert.equal(again.notes, "A note body\n");
    });
  });
});

describe("the library's search", () => {
  it("ranks a title and tags before the file name, and the name before a transcript", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/title.jpg", "title");
      put(home, "Pictures/golden-path.jpg", "name");
      put(home, "Pictures/trans.jpg", "transcript");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const byName = new Map<string, string>();
      for (const item of library.list({}).items) byName.set(item.name, item.hash);

      const titleHash = byName.get("title.jpg");
      const nameHash = byName.get("golden-path.jpg");
      const transHash = byName.get("trans.jpg");
      assert.ok(titleHash !== undefined && nameHash !== undefined && transHash !== undefined);

      writeSidecar(dir, titleHash, 'title: "Golden Hour"\ntags: ["travel"]');
      writeSidecar(dir, nameHash, 'title: "Seaside"');
      writeSidecar(dir, transHash, 'title: "Mountain"');
      library.setTranscript(transHash, {
        language: "en",
        modelId: "test",
        createdAt: "2026-01-01T00:00:00.000Z",
        text: "a golden field at dawn",
        words: [],
        segments: [],
      });

      const found = library.search("golden", 10);
      assert.deepEqual(
        found.map((item) => item.hash),
        [titleHash, nameHash, transHash],
      );
      assert.deepEqual(library.search("GOLDEN", 10).map((item) => item.hash), [titleHash, nameHash, transHash]);
      assert.deepEqual(library.search("goldén", 10).map((item) => item.hash), [titleHash, nameHash, transHash], "accents are ignored");
    });
  });
});

describe("the library's list", () => {
  it("filters by kind and tag, sorts and pages with a capped limit", async () => {
    await withLibrary(async (home, dir) => {
      for (let i = 0; i < 5; i += 1) put(home, "Pictures/img" + String(i) + ".jpg", "image " + String(i));
      put(home, "Videos/clip.mp4", "video");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();

      assert.equal(library.list({}).total, 6);
      assert.equal(library.list({ kind: "image" }).total, 5);
      assert.equal(library.list({ kind: "video" }).total, 1);

      const page = library.list({ kind: "image", limit: 2, offset: 2 });
      assert.equal(page.total, 5);
      assert.equal(page.items.length, 2);

      const capped = library.list({ limit: 9999 });
      assert.equal(capped.items.length, 6, "a page is never longer than what there is");

      const item = library.list({ kind: "video" }).items[0];
      assert.ok(item !== undefined);
      library.update(item.hash, { tags: ["work"] });
      assert.equal(library.list({ tag: "work" }).total, 1);
      assert.equal(library.list({ tag: "none" }).total, 0);
      assert.equal(library.list({ query: "img 3" }).total, 1);
    });
  });
});

describe("the library's roots", () => {
  it("skips hidden files and anything under a hidden folder", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Pictures/visible.jpg", "seen");
      put(home, "Pictures/.secret.jpg", "hidden file");
      put(home, "Pictures/.hidden/secret.jpg", "hidden folder");
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();
      const listed = library.list({});
      assert.equal(listed.total, 1);
      assert.equal(listed.items[0]?.name, "visible.jpg");
    });
  });

  it("refuses a symlink that leads outside the home", async () => {
    await withLibrary(async (home, dir, root) => {
      const outside = join(root, "outside.jpg");
      writeFileSync(outside, "not in the home");
      put(home, "Pictures/inside.jpg", "in the home");
      symlinkSync(outside, join(home, "Pictures/link.jpg"));
      const library = new Library({ home, dir, now: () => 1_700_000_000_000 });
      await library.scan();

      const listed = library.list({});
      assert.equal(listed.total, 1);
      const item = listed.items[0];
      assert.ok(item !== undefined);
      assert.equal(item.name, "inside.jpg");

      rmSync(join(home, "Pictures/inside.jpg"));
      symlinkSync(outside, join(home, "Pictures/inside.jpg"));
      assert.equal(library.resolve(item.hash), null, "a path whose link leaves the home is refused");
    });
  });
});

describe("the library's media facts", () => {
  it("reads a video's and a sound's duration and a video's size from the discoverer", () => {
    const info = parseMediaInfo(
      [
        "Properties:",
        "  Duration: 0:00:12.500000000",
        "  video:",
        "    Width: 1920",
        "    Height: 1080",
        "    video codec: H.265 / HEVC",
      ].join("\n"),
    );
    assert.deepEqual(info, {
      duration: 12500,
      width: 1920,
      height: 1080,
      codec: "H.265 / HEVC",
      audio: false,
    });
    assert.equal(parseMediaInfo("  audio codec: AAC").audio, true);
    assert.equal(parseMediaInfo("  video codec: H.265 / HEVC\n  audio codec: AAC").audio, true);
    assert.deepEqual(parseMediaInfo("  Duration: 0:01:02.250000000"), {
      duration: 62250,
      width: 0,
      height: 0,
      codec: "",
      audio: false,
    });
    assert.equal(parseMediaInfo("  video codec: H.264 (High Profile)\n  video codec: VP9").codec, "H.264 (High Profile)");
  });

  it("reads a codec for a video indexed before codecs were kept, once", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Videos/old.mp4", "an old video");
      const first = new Library({
        home,
        dir,
        now: () => 1_700_000_000_000,
        run: async () =>
          new RunResult(
            0,
            "  Duration: 0:00:12.500000000\n  Width: 1920\n  Height: 1080\n  video codec: H.265 / HEVC",
            "",
            false,
          ),
      });
      await first.scan();
      await first.probe();
      const item = first.list({ kind: "video" }).items[0];
      assert.ok(item !== undefined);
      const indexFile = join(dir, "library", "index.json");
      const index = JSON.parse(readFileSync(indexFile, "utf8")) as {
        items: Record<string, Record<string, unknown>>;
      };
      delete index.items[item.hash]?.["codec"];
      writeFileSync(indexFile, JSON.stringify(index));

      let discovers = 0;
      const run = async (command: string): Promise<RunResult> => {
        if (command !== "gst-discoverer-1.0") return new RunResult(0, "", "", false);
        discovers += 1;
        return new RunResult(
          0,
          "  Duration: 0:00:12.500000000\n  Width: 1920\n  Height: 1080\n  video codec: H.265 / HEVC",
          "",
          false,
        );
      };
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run });
      await library.scan();
      await library.probe();
      assert.equal(discovers, 1, "a video without a codec field is probed once");
      assert.equal(library.videoOf(item.hash)?.codec, "H.265 / HEVC");
      const saved = JSON.parse(readFileSync(indexFile, "utf8")) as {
        items: Record<string, Record<string, unknown>>;
      };
      assert.equal(saved.items[item.hash]?.["codec"], "H.265 / HEVC");

      await library.probe();
      assert.equal(discovers, 1, "the codec is kept and never probed again");
    });
  });

  it("reads whether a video has sound for an entry indexed before sound was kept, once", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Videos/old.mp4", "an old silent video");
      const first = new Library({
        home,
        dir,
        now: () => 1_700_000_000_000,
        run: async () =>
          new RunResult(
            0,
            "  Duration: 0:00:12.500000000\n  Width: 1920\n  Height: 1080\n  video codec: H.265 / HEVC\n  audio codec: AAC",
            "",
            false,
          ),
      });
      await first.scan();
      await first.probe();
      const item = first.list({ kind: "video" }).items[0];
      assert.ok(item !== undefined);
      const indexFile = join(dir, "library", "index.json");
      const index = JSON.parse(readFileSync(indexFile, "utf8")) as {
        items: Record<string, Record<string, unknown>>;
      };
      delete index.items[item.hash]?.["audio"];
      writeFileSync(indexFile, JSON.stringify(index));

      let discovers = 0;
      const run = async (command: string): Promise<RunResult> => {
        if (command !== "gst-discoverer-1.0") return new RunResult(0, "", "", false);
        discovers += 1;
        return new RunResult(
          0,
          "  Duration: 0:00:12.500000000\n  Width: 1920\n  Height: 1080\n  video codec: H.265 / HEVC\n  audio codec: AAC",
          "",
          false,
        );
      };
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run });
      await library.scan();
      await library.probe();
      assert.equal(discovers, 1, "a video without an audio field is probed once");
      assert.equal(library.sourceOf(item.hash)?.audio, true);
      const saved = JSON.parse(readFileSync(indexFile, "utf8")) as {
        items: Record<string, Record<string, unknown>>;
      };
      assert.equal(saved.items[item.hash]?.["audio"], true);

      await library.probe();
      assert.equal(discovers, 1, "the sound fact is kept and never probed again");
    });
  });

  it("keeps each file's facts in the index and probes a hash once", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Videos/clip.mp4", "a video");
      put(home, "Music/song.mp3", "a sound");
      let discovers = 0;
      const run = async (command: string): Promise<RunResult> => {
        if (command !== "gst-discoverer-1.0") return new RunResult(0, "", "", false);
        discovers += 1;
        return new RunResult(0, "  Duration: 0:00:12.500000000\n  Width: 1920\n  Height: 1080", "", false);
      };
      const events: Array<{ event: string; value: unknown }> = [];
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run, emit: (event, value) => events.push({ event, value }) });
      await library.scan();
      events.length = 0;
      await library.probe();
      assert.deepEqual(events, [{ event: "libraryChanged", value: { added: 0, removed: 0, changed: 2 } }], "the apps hear the facts the probe found");

      const video = library.list({ kind: "video" }).items[0];
      const audio = library.list({ kind: "audio" }).items[0];
      assert.ok(video !== undefined && audio !== undefined);
      assert.equal(video.duration, 12500);
      assert.equal(video.width, 1920);
      assert.equal(video.height, 1080);
      assert.equal(audio.duration, 12500);
      assert.equal(audio.width, undefined);
      assert.equal(discovers, 2);

      await library.scan();
      events.length = 0;
      await library.probe();
      assert.equal(discovers, 2, "a hash whose facts are known is never probed again");
      assert.deepEqual(events, [], "and nothing is announced when nothing changed");
    });
  });

  it("lists a HEIC picture with its size and thumbnail from the converted JPEG", async () => {
    await withLibrary(async (home, dir) => {
      const heicPath = put(home, "Pictures/IMG_0001.HEIC", "an iphone HEIC picture");
      const hash = sha(heicPath);
      const calls: string[][] = [];
      let heifCalls = 0;
      const run = async (command: string, args: string[]): Promise<RunResult> => {
        calls.push([command, ...args]);
        if (command === "heif-dec") {
          heifCalls += 1;
          assert.deepEqual(args.slice(0, 2), ["-q", "90"]);
          assert.equal(args[args.length - 2], heicPath);
          writeFileSync(args[args.length - 1] ?? "", makeJpeg(80, 60));
          return new RunResult(0, "", "", false);
        }
        if (command === "gst-launch-1.0") {
          const output = [...args].reverse().find((arg) => arg.startsWith("location=") && arg.endsWith(".jpg\""));
          if (output !== undefined) writeFileSync(output.slice("location=\"".length, -1), makeJpeg(8, 8));
          return new RunResult(0, "", "", false);
        }
        return new RunResult(1, "", "", false);
      };
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run });
      await library.scan();
      await library.probe();
      const item = library.list({ kind: "image" }).items[0];
      assert.ok(item !== undefined);
      assert.equal(item.name, "IMG_0001.HEIC");
      assert.equal(item.mime, "image/heic");
      assert.equal(item.width, 80);
      assert.equal(item.height, 60);
      const copy = join(dir, "library", "playable", hash + ".jpg");
      assert.equal(existsSync(copy), true);
      assert.equal(heifCalls, 1);

      const thumbs = await library.thumbs([hash]);
      assert.equal(thumbs.length, 1);
      assert.match(thumbs[0]?.data ?? "", /^data:image\/jpeg;base64,/);
      assert.equal(heifCalls, 1, "the copy is converted once");
      const gst = calls.find((args) => args[0] === "gst-launch-1.0");
      assert.ok(gst !== undefined);
      const joined = gst.join(" ");
      assert.ok(joined.includes('location="' + copy + '"'));
      assert.ok(joined.includes("video/x-raw,width=80,height=60"));
    });
  });

  it("reads a sound's duration from its own tags without starting the discoverer", async () => {
    await withLibrary(async (home, dir) => {
      const le16 = (n: number): Buffer => Buffer.from([n & 0xff, (n >> 8) & 0xff]);
      const le32 = (n: number): Buffer => Buffer.from([n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff]);
      const chunk = (id: string, payload: Buffer): Buffer => Buffer.concat([Buffer.from(id, "latin1"), le32(payload.length), payload]);
      const fmt = Buffer.concat([le16(1), le16(2), le32(8000), le32(16000), le16(4), le16(16)]);
      const chunks = Buffer.concat([chunk("fmt ", fmt), chunk("data", Buffer.alloc(32000))]);
      const wav = Buffer.concat([Buffer.from("RIFF", "latin1"), le32(4 + chunks.length), Buffer.from("WAVE", "latin1"), chunks]);
      put(home, "Music/song.wav", wav);
      let discovers = 0;
      const run = async (command: string): Promise<RunResult> => {
        if (command === "gst-discoverer-1.0") discovers += 1;
        return new RunResult(0, "", "", false);
      };
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run });
      await library.scan();
      await library.probe();
      const audio = library.list({ kind: "audio" }).items[0];
      assert.ok(audio !== undefined);
      assert.equal(audio.duration, 2000);
      assert.equal(discovers, 0, "the sound's own tags answered its duration");
    });
  });

  it("leaves the facts absent when the discoverer is not installed", async () => {
    await withLibrary(async (home, dir) => {
      put(home, "Videos/clip.mp4", "a video");
      let calls = 0;
      const run = async (): Promise<RunResult> => {
        calls += 1;
        return new RunResult(-1, "", "", false);
      };
      const library = new Library({ home, dir, now: () => 1_700_000_000_000, run });
      await library.scan();
      await library.probe();
      const video = library.list({ kind: "video" }).items[0];
      assert.ok(video !== undefined);
      assert.equal(video.duration, undefined);
      assert.equal(video.width, undefined);
      assert.equal(calls, 1, "a missing tool is not run for every file");
    });
  });
});

describe("the library's thumbnails", () => {
  it("makes a small JPEG for an image, a poster for a video, and none for a sound", async () => {
    await withLibrary(async (home, dir) => {
      const now = 1_700_000_000_000;
      put(home, "Pictures/one.jpg", makeJpeg(64, 48));
      put(home, "Videos/clip.mp4", "a video, not a picture");
      put(home, "Music/song.mp3", "a sound, not a picture");
      const calls: string[][] = [];
      const run = async (command: string, args: string[]): Promise<RunResult> => {
        calls.push([command, ...args]);
        if (command === "gst-discoverer-1.0")
          return new RunResult(0, "  Duration: 0:00:10.000000000\n  Width: 320\n  Height: 240", "", false);
        if (command === "ffmpeg") {
          writeFileSync(args[args.length - 1] ?? "", makeJpeg(8, 8));
          return new RunResult(0, "", "", false);
        }
        const output = /location="([^"]+)"/g;
        const joined = args.join(" ");
        for (let match = output.exec(joined); match !== null; match = output.exec(joined)) {
          const target = match[1] ?? "";
          if (target.includes("/.cache/") || target.endsWith(".poster.jpg")) writeFileSync(target, makeJpeg(8, 8));
        }
        return new RunResult(0, "", "", false);
      };
      const library = new Library({ home, dir, now: () => now, run });
      await library.scan();
      await library.probe();
      const image = library.list({ kind: "image" }).items[0];
      const video = library.list({ kind: "video" }).items[0];
      const audio = library.list({ kind: "audio" }).items[0];
      assert.ok(image !== undefined);
      assert.ok(video !== undefined);
      assert.ok(audio !== undefined);

      const thumbs = await library.thumbs([image.hash, video.hash, audio.hash, "000000000000000000000000"]);

      assert.deepEqual(thumbs.map((thumb) => thumb.name).sort(), [image.hash, video.hash].sort());
      assert.match(thumbs[0]?.data ?? "", /^data:image\/jpeg,|^data:image\/jpeg;base64,/);
      assert.ok(calls.some((args) => args.includes("video/x-raw,width=64,height=48") && args.includes("quality=80")));
      const mtime = statSync(join(home, "Pictures/one.jpg")).mtimeMs;
      assert.equal(existsSync(join(home, ".cache/carlos/thumbs/256", image.hash + "-" + String(mtime) + ".jpg")), true);
      assert.equal(existsSync(join(dir, "library", video.hash + ".poster.jpg")), true);
      const poster = calls.find((args) => args[0] === "ffmpeg");
      assert.ok(poster !== undefined, "the poster frame comes from ffmpeg");
      assert.deepEqual(poster.slice(poster.indexOf("-ss"), poster.indexOf("-ss") + 2), ["-ss", "1"]);
      assert.ok(poster.includes("scale=256:192"), "scaled to the poster's long side");
      assert.equal(calls.filter((args) => args[0] === "gst-play-1.0").length, 0, "gst-play only when ffmpeg fails");

      const first = calls.filter((args) => args[0] === "ffmpeg").length;
      await library.thumbs([image.hash, video.hash]);
      assert.equal(
        calls.filter((args) => args[0] === "ffmpeg").length,
        first,
        "the poster is made once and then answered from the state folder",
      );
    });
  });
});
