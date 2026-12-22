import assert from "node:assert/strict";
import { defineApp } from "@lightstart/app";
import { openServedStore } from "@lightstart/app/serve";
import { models } from "@carlos/models/index.ts";
import { stores } from "@carlos/models/stores.ts";
import albumModel from "@carlos/models/album.ts";
import trackModel from "@carlos/models/track.ts";
import { createHash } from "node:crypto";
import { request } from "node:http";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { describe, it } from "node:test";
import { Music, musicService, parseDiscoverer, parseEmbeddedArt } from "../src/music.ts";
import { createLoopbackServer, type LoopbackServer } from "../src/loopback.ts";
import { RunResult, type Runner } from "../host/run.ts";
import { Args } from "../host/service.ts";

/** A JPEG header, enough for the cover pipeline's fake output. */
const jpeg = (): Buffer => {
  const bytes = [0xff, 0xd8];
  bytes.push(
    0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00,
    0xff, 0xc0, 0x00, 0x11, 0x08, 0x00, 0x08, 0x00, 0x08, 0x03, 0x01, 0x22, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01,
    0xff, 0xd9,
  );
  return Buffer.from(bytes);
};

const concat = (...parts: Uint8Array[]): Buffer => Buffer.concat(parts.map((part) => Buffer.from(part)));
const le32 = (value: number): Buffer =>
  Buffer.from([value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff]);
const be32 = (value: number): Buffer =>
  Buffer.from([(value >>> 24) & 0xff, (value >>> 16) & 0xff, (value >>> 8) & 0xff, value & 0xff]);
const u24 = (value: number): Buffer => Buffer.from([(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff]);
const png = (): Buffer => Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 1]);

interface FlacOptions {
  title?: string;
  artist?: string;
  albumArtist?: string;
  album?: string;
  year?: string;
  track?: string;
  picture?: Buffer;
}

/** A small real FLAC file: STREAMINFO, VORBIS_COMMENT and optionally a PICTURE. */
const flacSong = (options: FlacOptions = {}): Buffer => {
  const comments: Array<[string, string]> = [];
  if (options.title !== undefined) comments.push(["TITLE", options.title]);
  if (options.artist !== undefined) comments.push(["ARTIST", options.artist]);
  if (options.albumArtist !== undefined) comments.push(["ALBUMARTIST", options.albumArtist]);
  if (options.album !== undefined) comments.push(["ALBUM", options.album]);
  if (options.year !== undefined) comments.push(["DATE", options.year]);
  if (options.track !== undefined) comments.push(["TRACKNUMBER", options.track]);
  const info = Buffer.alloc(34);
  info[10] = 0x0a;
  info[11] = 0xc4;
  info[12] = 0x42;
  info[13] = 0xf0;
  be32(44100).copy(info, 14);
  const bodyParts: Uint8Array[] = [le32(4), Buffer.from("test", "latin1"), le32(comments.length)];
  for (const [key, value] of comments) {
    const entry = Buffer.from(key + "=" + value, "utf8");
    bodyParts.push(le32(entry.length), entry);
  }
  const commentBlock = concat(...bodyParts);
  const block = (type: number, payload: Buffer, last: boolean): Buffer =>
    concat(Buffer.from([(last ? 0x80 : 0) | type]), u24(payload.length), payload);
  if (options.picture !== undefined) {
    const mime = Buffer.from("image/png", "latin1");
    const picture = concat(
      be32(3),
      be32(mime.length),
      mime,
      be32(0),
      be32(16),
      be32(16),
      be32(24),
      be32(0),
      be32(options.picture.length),
      options.picture,
    );
    return concat(
      Buffer.from("fLaC", "latin1"),
      block(0, info, false),
      block(4, commentBlock, false),
      block(6, picture, true),
    );
  }
  return concat(Buffer.from("fLaC", "latin1"), block(0, info, false), block(4, commentBlock, true));
};

interface Tags {
  title?: string;
  artist?: string;
  albumArtist?: string;
  album?: string;
  year?: string;
  track?: string;
  image?: boolean;
}

/** What gst-discoverer-1.0 -v prints for a file, in the shape the parser reads. */
const discoverer = (tags: Tags, duration = "0:00:03.500000000"): string => {
  const lines = ["Analyzing file", "", "Properties:", "  Duration: " + duration, "  Seekable: yes", "  Tags: "];
  if (tags.image === true) lines.push("      image: buffer of 190 bytes, type: image/png");
  if (tags.title !== undefined) lines.push("      title: " + tags.title);
  if (tags.artist !== undefined) lines.push("      artist: " + tags.artist);
  if (tags.albumArtist !== undefined) lines.push("      album artist: " + tags.albumArtist);
  if (tags.album !== undefined) lines.push("      album: " + tags.album);
  if (tags.year !== undefined) lines.push("      datetime: " + tags.year);
  if (tags.track !== undefined) lines.push("      track number: " + tags.track);
  lines.push("      audio codec: Free Lossless Audio Codec (FLAC)", "");
  return lines.join("\n");
};

/** A home, and carlOS's models in memory, for one case. */
const withHome = async (run: (home: string) => void | Promise<void>): Promise<void> => {
  const home = mkdtempSync(join(tmpdir(), "os-music-"));
  const store = await openServedStore({ app: defineApp({ name: "music-test", host: "web", stores }), models, memoryOnly: true });
  try {
    await run(home);
  } finally {
    await store.close();
    rmSync(home, { recursive: true, force: true });
  }
};

const file = (home: string, path: string, bytes: Uint8Array | string = "audio"): string => {
  const full = join(home, "Music", path);
  mkdirSync(join(full, ".."), { recursive: true });
  writeFileSync(full, bytes);
  return full;
};

const systemFile = (system: string, path: string, bytes: Uint8Array | string = "audio"): string => {
  const full = join(system, path);
  mkdirSync(join(full, ".."), { recursive: true });
  writeFileSync(full, bytes);
  return full;
};

/** A track id as the module writes it: the hash of its path relative to the root. */
const idOf = (relative: string): string => createHash("sha1").update(relative).digest("hex").slice(0, 20);

const runFor = (table: Map<string, string>): Runner => {
  const calls: Array<{ command: string; args: string[] }> = [];
  const run: Runner = async (command: string, args: string[]): Promise<RunResult> => {
    calls.push({ command, args });
    if (command === "gst-discoverer-1.0") {
      const path = args[args.length - 1] ?? "";
      return new RunResult(0, table.get(path) ?? discoverer({}), "", false);
    }
    return new RunResult(0, "", "", false);
  };
  (run as Runner & { calls: Array<{ command: string; args: string[] }> }).calls = calls;
  return run;
};

/** A fake gst-launch that writes a JPEG wherever the pipeline's filesink points. */
const coverRun = (table: Map<string, string>, play?: string): Runner => {
  const calls: Array<{ command: string; args: string[] }> = [];
  const run: Runner = async (command: string, args: string[]): Promise<RunResult> => {
    calls.push({ command, args });
    if (command === "gst-discoverer-1.0") {
      const path = args[args.length - 1] ?? "";
      return new RunResult(0, table.get(path) ?? discoverer({}), "", false);
    }
    if (args.includes("-m")) return new RunResult(0, play ?? "", "", false);
    const sink = [...args].reverse().find((arg) => arg.startsWith('location="') && arg.includes(".jpg\""));
    if (sink !== undefined) writeFileSync(sink.slice('location="'.length, -1), jpeg());
    return new RunResult(0, "", "", false);
  };
  (run as Runner & { calls: Array<{ command: string; args: string[] }> }).calls = calls;
  return run;
};

const count = (run: Runner): number => ((run as Runner & { calls?: unknown[] }).calls ?? []).length;

const launchCount = (run: Runner): number =>
  ((run as Runner & { calls?: Array<{ command: string }> }).calls ?? []).filter((call) => call.command === "gst-launch-1.0").length;

describe("music", () => {
  it("parses gst-discoverer's tags and duration", () => {
    const parsed = parseDiscoverer(discoverer({ title: "A Song", album: "An Album", track: "2", year: "2021" }, "0:03:07.250000000"));
    assert.equal(parsed.duration, 187.25);
    assert.equal(parsed.tags["title"], "A Song");
    assert.equal(parsed.tags["album"], "An Album");
    assert.equal(parsed.tags["track number"], "2");
  });

  it("reads the hex image out of a gst-launch tag message", () => {
    const stdout = 'Got message (tag): GstMessageTag, taglist=(taglist)"taglist\\,\\ image\\=\\(sample\\)89504e47:aW1hZ2UvcG5nAA__:x"';
    const art = parseEmbeddedArt(stdout);
    assert.ok(art !== null);
    assert.deepEqual([...art], [0x89, 0x50, 0x4e, 0x47]);
  });

  it("groups files into records by folder, with the tags a folder shares", async () => {
    await withHome(async (home) => {
      const one = file(home, "Fields/02-second.flac");
      const two = file(home, "Fields/01-first.flac");
      const three = file(home, "Other/only.ogg");
      const loose = file(home, "loose.wav");
      const table = new Map<string, string>([
        [one, discoverer({ title: "Second", artist: "A Band", albumArtist: "A Band", album: "Fields", year: "2021", track: "2" }, "0:00:01.000000000")],
        [two, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields", year: "2021", track: "1" }, "0:00:02.000000000")],
        [three, discoverer({ title: "Only", artist: "Another", albumArtist: "Another", album: "Other", year: "2019", track: "1" }, "0:00:04.000000000")],
        [loose, discoverer({ title: "Loose", artist: "Somebody" }, "0:00:05.000000000")],
      ]);
      const music = new Music(home, { run: runFor(table) });
      const albums = await music.library();
      assert.deepEqual(albums.map((album) => album.name), ["Fields", "Music", "Other"]);
      const fields = albums[0];
      assert.ok(fields !== undefined);
      assert.equal(fields.artist, "A Band");
      assert.equal(fields.year, 2021);
      assert.deepEqual(fields.tracks.map((track) => track.title), ["First", "Second"]);
      assert.equal(fields.tracks[0]?.duration, 2);
      assert.equal(fields.tracks[1]?.duration, 1);
      assert.equal(albums[1]?.artist, "Somebody");
      assert.equal(albums[1]?.year, 0);
      assert.ok(albums.every((album) => album.tracks.every((track) => !track.id.includes("/") && !track.id.includes("."))));
      assert.equal(JSON.stringify(albums).includes(".flac"), false);
    });
  });

  it("answers a small JPEG or PNG sidecar as it is without starting a program", async () => {
    await withHome(async (home) => {
      const track = file(home, "Fields/01-first.flac", flacSong({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields" }));
      const coverBytes = jpeg();
      file(home, "Fields/cover.jpg", coverBytes);
      const run = coverRun(new Map());
      const music = new Music(home, { run });
      const [album] = await music.library();
      assert.ok(album !== undefined);
      const covers = await music.covers([album.id]);
      assert.equal(covers.length, 1);
      assert.ok(covers[0]?.data.startsWith("data:image/jpeg;base64,"));
      assert.deepEqual([...Buffer.from((covers[0]?.data ?? "").split(",")[1] ?? "", "base64")], [...coverBytes]);
      assert.equal(launchCount(run), 0, "the small JPEG was answered without gst-launch");
      const mtime = Math.round(statSync(join(home, "Music/Fields/cover.jpg")).mtimeMs);
      assert.equal(existsSync(join(home, ".cache/carlos/music/" + album.id + "-" + String(mtime) + ".jpg")), false);
      await music.covers([album.id]);
      assert.equal(launchCount(run), 0);
      assert.ok(track.length > 0);
    });
  });

  it("passes over the empty pictures a broken copy leaves", async () => {
    await withHome(async (home) => {
      file(home, "Fields/01-first.flac", flacSong({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields", picture: png() }));
      file(home, "Fields/Folder.jpg", Buffer.alloc(0));
      file(home, "Fields/AlbumArtSmall.jpg", Buffer.alloc(0));
      const music = new Music(home, { run: coverRun(new Map()) });
      const [album] = await music.library();
      assert.ok(album !== undefined);
      const covers = await music.covers([album.id]);
      assert.ok(covers[0]?.data.startsWith("data:image/png;base64,"), "the song's own picture is the cover");
    });
  });

  it("sends a larger or other sidecar through gst-launch and caches the JPEG", async () => {
    await withHome(async (home) => {
      file(home, "Other/01.flac", flacSong({ title: "One", artist: "A Band", album: "Other" }));
      file(home, "Other/cover.jpg", Buffer.from("not a jpeg"));
      file(home, "Large/01.flac", flacSong({ title: "Two", artist: "A Band", album: "Large" }));
      file(home, "Large/cover.jpg", concat(jpeg(), Buffer.alloc(500 * 1024)));
      const run = coverRun(new Map());
      const music = new Music(home, { run });
      const albums = await music.library();
      const covers = await music.covers(albums.map((album) => album.id));
      assert.equal(covers.length, 2);
      assert.ok(covers.every((cover) => cover.data.startsWith("data:image/jpeg;base64,")));
      assert.equal(launchCount(run), 2);
      for (const album of albums) {
        const folder = album.name === "Other" ? "Other" : "Large";
        const mtime = Math.round(statSync(join(home, "Music", folder, "cover.jpg")).mtimeMs);
        assert.equal(existsSync(join(home, ".cache/carlos/music/" + album.id + "-" + String(mtime) + ".jpg")), true);
      }
    });
  });

  it("makes a cover again when a session that ended half way left an empty one, and keeps no half made file", async () => {
    await withHome(async (home) => {
      file(home, "Large/01.flac", flacSong({ title: "Two", artist: "A Band", album: "Large" }));
      file(home, "Large/cover.jpg", concat(jpeg(), Buffer.alloc(500 * 1024)));
      const folder = join(home, ".cache/carlos/music");
      const failing: Runner = async (command, args) => {
        const made = await coverRun(new Map())(command, args);
        return command === "gst-launch-1.0" ? new RunResult(1, "", "stopped", false) : made;
      };
      const first = new Music(home, { run: failing });
      const id = (await first.library())[0]?.id ?? "";
      assert.deepEqual(await first.covers([id]), []);
      assert.deepEqual(readdirSync(folder).filter((name) => name.endsWith(".jpg")), [], "a failed conversion leaves nothing behind");
      const cached = join(folder, id + "-" + String(Math.round(statSync(join(home, "Music/Large/cover.jpg")).mtimeMs)) + ".jpg");
      writeFileSync(cached, "");
      const second = new Music(home, { run: coverRun(new Map()) });
      await second.library();
      const covers = await second.covers([id]);
      assert.equal(covers.length, 1);
      assert.ok((covers[0]?.data ?? "").length > "data:image/jpeg;base64,".length);
      assert.deepEqual(readdirSync(folder).filter((name) => name.endsWith(".jpg")), [basename(cached)]);
    });
  });

  it("falls back to the first song with embedded art, answered directly when it is a small PNG", async () => {
    await withHome(async (home) => {
      file(home, "Fields/01-first.flac", flacSong({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields", track: "1" }));
      file(home, "Fields/02-second.flac", flacSong({ title: "Second", artist: "A Band", albumArtist: "A Band", album: "Fields", track: "2", picture: png() }));
      const run = coverRun(new Map());
      const music = new Music(home, { run });
      const [album] = await music.library();
      assert.ok(album !== undefined);
      const covers = await music.covers([album.id]);
      assert.equal(covers.length, 1);
      assert.ok(covers[0]?.data.startsWith("data:image/png;base64,"));
      assert.equal(launchCount(run), 0, "the embedded PNG needed no program");
    });
  });

  it("uses only a sidecar for a record of many artists", async () => {
    await withHome(async (home) => {
      file(home, "Mixed/01.flac", flacSong({ title: "One", artist: "First Artist", albumArtist: "First Artist", album: "Mixed", picture: png() }));
      file(home, "Mixed/02.flac", flacSong({ title: "Two", artist: "Second Artist", albumArtist: "Second Artist", album: "Mixed", track: "2" }));
      const music = new Music(home, { run: coverRun(new Map()) });
      const [album] = await music.library();
      assert.ok(album !== undefined);
      assert.equal(album.artist, "");
      assert.deepEqual(await music.covers([album.id]), []);
      file(home, "Mixed/front.png", png());
      const again = new Music(home, { run: coverRun(new Map()), now: () => 1_700_000_000_000 });
      const [reloaded] = await again.library();
      assert.ok(reloaded !== undefined);
      const covers = await again.covers([reloaded.id]);
      assert.equal(covers.length, 1);
      assert.ok(covers[0]?.data.startsWith("data:image/png;base64,"));
    });
  });

  it("chooses sidecars by cover, folder, front, album*, then the largest JPEG/PNG at least 20 KB", async () => {
    await withHome(async (home) => {
      file(home, "Names/01.flac", flacSong({ title: "One", artist: "A Band", album: "Names" }));
      file(home, "Names/front.png", concat(png(), Buffer.from([1])));
      file(home, "Names/folder.jpg", jpeg());
      file(home, "Names/cover.jpg", concat(jpeg(), Buffer.from([1])));
      file(home, "Names/albumart.jpg", jpeg());
      file(home, "AlbumPrefix/01.flac", flacSong({ title: "Two", artist: "A Band", album: "AlbumPrefix" }));
      file(home, "AlbumPrefix/albumart.png", concat(png(), Buffer.from([2])));
      file(home, "AlbumPrefix/cover.flac", flacSong({ title: "No", artist: "A Band" }));
      file(home, "Largest/01.flac", flacSong({ title: "Three", artist: "A Band", album: "Largest" }));
      file(home, "Largest/small.jpg", jpeg());
      file(home, "Largest/bigger.jpg", concat(jpeg(), Buffer.alloc(20 * 1024)));
      file(home, "Largest/huge.png", concat(png(), Buffer.alloc(30 * 1024)));
      const music = new Music(home, { run: coverRun(new Map()) });
      const albums = await music.library();
      const byName = new Map(albums.map((album) => [album.name, album]));
      const namesCover = byName.get("Names");
      const albumPrefix = byName.get("AlbumPrefix");
      const largest = byName.get("Largest");
      assert.ok(namesCover !== undefined && albumPrefix !== undefined && largest !== undefined);
      const [namesData] = await music.covers([namesCover.id]);
      assert.ok(namesData?.data.startsWith("data:image/jpeg;base64,"));
      assert.deepEqual([...Buffer.from((namesData?.data ?? "").split(",")[1] ?? "", "base64")], [...concat(jpeg(), Buffer.from([1]))]);
      const [albumData] = await music.covers([albumPrefix.id]);
      assert.ok(albumData?.data.startsWith("data:image/png;base64,"));
      assert.deepEqual([...Buffer.from((albumData?.data ?? "").split(",")[1] ?? "", "base64")], [...concat(png(), Buffer.from([2]))]);
      const [largestData] = await music.covers([largest.id]);
      assert.ok(largestData?.data.startsWith("data:image/png;base64,"));
      assert.equal(Buffer.from((largestData?.data ?? "").split(",")[1] ?? "", "base64").length, png().length + 30 * 1024);
    });
  });

  it("finds a cover in the parent of a disc folder, and remembers the chosen source", async () => {
    await withHome(async (home) => {
      file(home, "Discs/CD1/01.flac", flacSong({ title: "One", artist: "A Band", albumArtist: "A Band", album: "Discs", track: "1" }));
      file(home, "Discs/CD2/01.flac", flacSong({ title: "Two", artist: "A Band", albumArtist: "A Band", album: "Discs", track: "2" }));
      file(home, "Discs/cover.jpg", jpeg());
      let now = 1_700_000_000_000;
      const music = new Music(home, { run: coverRun(new Map()), now: () => now });
      const albums = await music.library();
      assert.equal(albums.length, 1);
      const album = albums[0];
      assert.ok(album !== undefined);
      const first = await music.covers([album.id]);
      assert.equal(first.length, 1);
      file(home, "Discs/cover.jpg", png());
      const second = await music.covers([album.id]);
      assert.deepEqual(second, first, "the chosen cover is remembered until a scan");
      now += 11000;
      await music.library();
      const third = await music.covers([album.id]);
      assert.equal(third.length, 1);
      assert.ok(third[0]?.data.startsWith("data:image/png;base64,"), "a new scan sees the new cover");
    });
  });

  it("refuses paths outside Music, including a symlink that points there", async () => {
    await withHome(async (home) => {
      const inside = file(home, "Fields/01-first.flac");
      const outside = join(home, "outside.flac");
      writeFileSync(outside, "not yours");
      mkdirSync(join(home, "Music"), { recursive: true });
      symlinkSync(outside, join(home, "Music", "link.flac"));
      const music = new Music(home);
      assert.equal(music.resolve("Fields/01-first.flac"), inside);
      assert.throws(() => music.resolve("../outside.flac"), /outside Music/);
      assert.throws(() => music.resolve("/etc/passwd"), /outside Music|audio/);
      assert.throws(() => music.resolve("link.flac"), /outside Music/);
    });
  });

  it("walks at most every ten seconds once loaded, then reads only changed files", async () => {
    await withHome(async (home) => {
      const track = file(home, "Fields/01-first.flac");
      const table = new Map([[track, discoverer({ title: "First", album: "Fields" })]]);
      const run = runFor(table);
      let now = 1_700_000_000_000;
      const music = new Music(home, { run, now: () => now });
      await music.library();
      const first = count(run);
      assert.ok(first > 0);
      await music.library();
      assert.equal(count(run), first, "an unchanged file is not read again");
      utimesSync(track, new Date(now + 1000), new Date(now + 1000));
      await music.library();
      assert.equal(count(run), first, "a walk within ten seconds is skipped");
      now += 11000;
      await music.library();
      assert.equal(count(run), first * 2, "a changed file is read again");
      now += 11000;
      const root = join(home, "Music");
      utimesSync(root, new Date(now), new Date(now));
      await music.library();
      assert.equal(count(run), first * 2, "only a file's own size and mtime matter");
    });
  });

  it("keeps the album and track rows in step with the folder", async () => {
    await withHome(async (home) => {
      const one = file(home, "Fields/01-first.flac");
      const two = file(home, "Fields/02-second.flac");
      const table = new Map([
        [one, discoverer({ title: "First", albumArtist: "A Band", album: "Fields", year: "2021", track: "1" })],
        [two, discoverer({ title: "Second", albumArtist: "A Band", album: "Fields", year: "2021", track: "2" })],
      ]);
      let now = 1_700_000_000_000;
      const music = new Music(home, { run: runFor(table), now: () => now });
      const albums = await music.library();
      const albumRows = await albumModel.getAll({});
      assert.deepEqual(albumRows.map((row) => [row["id"], row["name"], row["year"]]), [[albums[0]?.id, "Fields", 2021]]);
      assert.deepEqual((await trackModel.getAll({})).map((row) => row["title"]).sort(), ["First", "Second"]);

      rmSync(two);
      utimesSync(join(home, "Music", "Fields"), new Date(now + 5000), new Date(now + 5000));
      utimesSync(join(home, "Music"), new Date(now + 5000), new Date(now + 5000));
      now += 11000;
      await music.library();
      assert.deepEqual((await trackModel.getAll({})).map((row) => row["title"]), ["First"], "a track gone from the folder leaves its row");
      assert.equal(String((await trackModel.getAll({}))[0]?.["album"]), albums[0]?.id);
    });
  });

  it("lists the person's albums before the system folder's", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const mine = file(home, "Zebra/01-last.flac");
        const theirs = systemFile(system, "Aardvark/01-first.flac");
        const table = new Map<string, string>([
          [mine, discoverer({ title: "Last", artist: "Z Band", albumArtist: "Z Band", album: "Zebra", year: "2020", track: "1" })],
          [theirs, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Aardvark", year: "2021", track: "1" })],
        ]);
        const music = new Music(home, { system, run: runFor(table) });
        const albums = await music.library();
        assert.deepEqual(albums.map((album) => album.name), ["Zebra", "Aardvark"]);
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("keeps home ids and gives system tracks and albums their own", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const mine = file(home, "Fields/01-first.flac");
        const theirs = systemFile(system, "Fields/01-first.flac");
        const table = new Map<string, string>([
          [mine, discoverer({ title: "First", artist: "Home Band", albumArtist: "Home Band", album: "Fields", year: "2020", track: "1" })],
          [theirs, discoverer({ title: "First", artist: "System Band", albumArtist: "System Band", album: "Fields", year: "2020", track: "1" })],
        ]);
        const music = new Music(home, { system, run: runFor(table) });
        const albums = await music.library();
        const homeAlbum = albums.find((album) => album.artist === "Home Band");
        const systemAlbum = albums.find((album) => album.artist === "System Band");
        assert.ok(homeAlbum !== undefined);
        assert.ok(systemAlbum !== undefined);
        assert.notEqual(homeAlbum.id, systemAlbum.id);
        const homeTrack = homeAlbum.tracks[0];
        const systemTrack = systemAlbum.tracks[0];
        assert.ok(homeTrack !== undefined);
        assert.ok(systemTrack !== undefined);
        assert.equal(homeTrack.id, idOf("Fields/01-first.flac"));
        assert.notEqual(homeTrack.id, systemTrack.id);
        assert.notEqual(systemAlbum.id, systemTrack.id);
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("serves a system track and refuses a symlink leaving the system folder", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const bytes = Buffer.from("system-bytes");
        const theirs = systemFile(system, "Zoo/01-first.flac", bytes);
        const outside = join(home, "outside.flac");
        writeFileSync(outside, "not yours");
        mkdirSync(join(system, "Zoo"), { recursive: true });
        symlinkSync(outside, join(system, "Zoo/link.flac"));
        const table = new Map<string, string>([[theirs, discoverer({ title: "First", album: "Zoo" })]]);
        const music = new Music(home, { system, run: runFor(table) });
        const [album] = await music.library();
        assert.ok(album !== undefined);
        const id = album.tracks[0]?.id ?? "";
        assert.equal(await music.file(id), theirs);
        assert.equal(await music.file(idOf("system:Zoo/link.flac")), null);
        assert.throws(() => music.resolveSystem("Zoo/link.flac"), /outside Music/);
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("lists system albums when there is no Music folder", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const theirs = systemFile(system, "Zoo/01-first.flac");
        const table = new Map<string, string>([[theirs, discoverer({ title: "First", album: "Zoo" })]]);
        const music = new Music(home, { system, run: runFor(table) });
        const albums = await music.library();
        assert.deepEqual(albums.map((album) => album.name), ["Zoo"]);
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("changes nothing when the system folder is missing", async () => {
    await withHome(async (home) => {
      const track = file(home, "Fields/01-first.flac");
      const table = new Map<string, string>([[track, discoverer({ title: "First", album: "Fields" })]]);
      const plain = await new Music(home, { run: runFor(table) }).library();
      const missing = await new Music(home, { system: join(home, "nope"), run: runFor(table) }).library();
      assert.deepEqual(missing, plain);
    });
  });

  it("rescans a changed file in the system folder", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const mine = file(home, "Fields/01-first.flac");
        const theirs = systemFile(system, "Zoo/01-first.flac");
        const table = new Map<string, string>([
          [mine, discoverer({ title: "First", album: "Fields" })],
          [theirs, discoverer({ title: "First", album: "Zoo" })],
        ]);
        const run = runFor(table);
        let now = 1_700_000_000_000;
        const music = new Music(home, { system, run, now: () => now });
        await music.library();
        const first = count(run);
        assert.equal(first, 2);
        await music.library();
        assert.equal(count(run), first);
        utimesSync(theirs, new Date(now + 5000), new Date(now + 5000));
        now += 11000;
        await music.library();
        assert.equal(count(run), first + 1, "only the changed system file is read again");
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("finds a system album's cover beside the files", async () => {
    await withHome(async (home) => {
      const system = mkdtempSync(join(tmpdir(), "os-music-system-"));
      try {
        const track = systemFile(system, "Zoo/01-first.flac", flacSong({ title: "First", artist: "A Band", album: "Zoo" }));
        systemFile(system, "Zoo/cover.jpg", jpeg());
        const run = coverRun(new Map());
        const music = new Music(home, { system, run });
        const [album] = await music.library();
        assert.ok(album !== undefined);
        const covers = await music.covers([album.id]);
        assert.equal(covers.length, 1);
        assert.ok(covers[0]?.data.startsWith("data:image/jpeg;base64,"));
        assert.equal(launchCount(run), 0);
        assert.ok(track.length > 0);
      } finally {
        rmSync(system, { recursive: true, force: true });
      }
    });
  });

  it("serves a track only under Music and with its key, with Range requests", async () => {
    await withHome(async (home) => {
      const bytes = Buffer.from("0123456789abcdef");
      const track = file(home, "Fields/01-first.flac", bytes);
      const table = new Map([[track, discoverer({ title: "First", album: "Fields" })]]);
      const music = new Music(home, { run: runFor(table) });
      const [album] = await music.library();
      assert.ok(album !== undefined);
      const id = album.tracks[0]?.id ?? "";
      const web = mkdtempSync(join(tmpdir(), "os-music-web-"));
      const server = await new Promise<LoopbackServer>((resolve) => {
        createLoopbackServer(web, web, 0, resolve, undefined, music);
      });
      const get = (path: string, headers: Record<string, string>): Promise<{ status: number; body: string; headers: Record<string, string> }> =>
        new Promise((resolve, reject) => {
          const req = request({ host: "127.0.0.1", port: server.port, path, headers }, (res) => {
            const chunks: Uint8Array[] = [];
            res.on("data", (chunk: Uint8Array) => chunks.push(chunk));
            res.on("end", () =>
              resolve({
                status: res.statusCode ?? 0,
                body: Buffer.concat(chunks).toString("utf8"),
                headers: Object.fromEntries(Object.entries(res.headers).map(([key, value]) => [key, String(value)])),
              }),
            );
          });
          req.on("error", reject);
          req.end();
        });
      const host = "127.0.0.1:" + String(server.port);
      try {
        const path = "/music/" + encodeURIComponent(id) + "?k=" + music.token;
        const full = await get(path, { host });
        assert.equal(full.status, 200);
        assert.equal(full.body, bytes.toString("utf8"));
        assert.equal(full.headers["accept-ranges"], "bytes");
        assert.equal(full.headers["content-type"], "audio/flac");

        const part = await get(path, { host, range: "bytes=2-5" });
        assert.equal(part.status, 206);
        assert.equal(part.body, "2345");
        assert.equal(part.headers["content-range"], "bytes 2-5/16");
        assert.equal(part.headers["content-length"], "4");

        const suffix = await get(path, { host, range: "bytes=-4" });
        assert.equal(suffix.status, 206);
        assert.equal(suffix.body, "cdef");

        assert.equal((await get(path, { host, range: "bytes=99-" })).status, 416);
        assert.equal((await get("/music/" + encodeURIComponent(id) + "?k=wrong", { host })).status, 404);
        assert.equal((await get("/music/nothing?k=" + music.token, { host })).status, 404);
        assert.equal((await get("/music/..%2Foutside.flac?k=" + music.token, { host })).status, 404);
      } finally {
        server.close();
        rmSync(web, { recursive: true, force: true });
      }
      const url = await music.url(id, "http://127.0.0.1:1234");
      assert.match(url, /^http:\/\/127\.0\.0\.1:1234\/music\/[0-9a-f]+\?k=/);
      assert.equal(await music.url("missing", "http://127.0.0.1:1234"), "");
    });
  });

  it("starts a second time from the index without reading a file or starting a program", async () => {
    await withHome(async (home) => {
      const track = file(home, "Fields/01-first.flac", "not really a flac");
      const table = new Map([[track, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields", year: "2021", track: "1" })]]);
      const firstRun = runFor(table);
      const first = new Music(home, { run: firstRun });
      const albums = await first.library();
      assert.ok(count(firstRun) > 0, "the first start read the unparseable file with the discoverer");
      assert.equal(albums[0]?.tracks[0]?.title, "First");
      const indexFile = join(home, ".cache/carlos/music/index.json");
      assert.equal(existsSync(indexFile), true);
      const index = JSON.parse(readFileSync(indexFile, "utf8")) as { version: number; files: Array<{ relative: string }> };
      assert.equal(index.version, 2);
      assert.equal(index.files[0]?.relative, "Fields/01-first.flac");

      const secondRun = runFor(new Map());
      const second = new Music(home, { run: secondRun, now: () => 1_700_000_000_000 });
      const loaded = await second.library();
      assert.equal(loaded[0]?.tracks[0]?.title, "First", "the tags came from the index");
      await new Promise((resolve) => setTimeout(resolve, 20));
      assert.equal(count(secondRun), 0, "neither a read nor a program ran on the second start");
    });
  });

  it("reads again when the index is broken", async () => {
    await withHome(async (home) => {
      const track = file(home, "Fields/01-first.flac");
      const table = new Map([[track, discoverer({ title: "First", album: "Fields" })]]);
      const indexFile = join(home, ".cache/carlos/music/index.json");
      mkdirSync(join(home, ".cache/carlos/music"), { recursive: true });
      writeFileSync(indexFile, "{not json");
      const run = runFor(table);
      const music = new Music(home, { run });
      const albums = await music.library();
      assert.equal(albums[0]?.name, "Fields");
      assert.ok(count(run) > 0);
    });
  });

  it("answers track() for a known id while a scan is held open", async () => {
    await withHome(async (home) => {
      const known = file(home, "Fields/01-first.flac", "old bytes");
      const table = new Map([[known, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields" })]]);
      let waiting = "";
      let release: (result: RunResult) => void = () => undefined;
      const gate = new Promise<RunResult>((resolve) => {
        release = resolve;
      });
      let started: () => void = () => undefined;
      const began = new Promise<void>((resolve) => {
        started = resolve;
      });
      let now = 1_700_000_000_000;
      const base = runFor(table);
      const run: Runner = async (command, args, options) => {
        if (args[args.length - 1] === waiting) {
          started();
          return gate;
        }
        return base(command, args, options);
      };
      const music = new Music(home, { run, now: () => now });
      const albums = await music.library();
      const id = albums[0]?.tracks.find((track) => track.title === "First")?.id ?? "";
      assert.ok(id.length > 0);
      waiting = file(home, "Fields/02-second.flac", "new bytes");
      now += 11000;
      const scanning = music.library();
      await began;
      const data = await music.track(id);
      assert.equal(data.type, "audio/flac");
      assert.equal(Buffer.from(data.data, "base64").toString("utf8"), "old bytes");
      release(new RunResult(0, discoverer({ title: "Second", artist: "A Band", albumArtist: "A Band", album: "Fields" }), "", false));
      await scanning;
      assert.equal((await trackModel.getAll({})).length, 2);
    });
  });

  it("finds a song added inside an existing album folder without the top folder changing", async () => {
    await withHome(async (home) => {
      const one = file(home, "Fields/01-first.flac");
      const table = new Map([[one, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Fields", track: "1" })]]);
      let now = 1_700_000_000_000;
      const run = runFor(table);
      const music = new Music(home, { run, now: () => now });
      await music.library();
      const two = file(home, "Fields/02-second.flac");
      table.set(two, discoverer({ title: "Second", artist: "A Band", albumArtist: "A Band", album: "Fields", track: "2" }));
      now += 11000;
      const albums = await music.library();
      assert.deepEqual(albums[0]?.tracks.map((track) => track.title), ["First", "Second"]);
      assert.deepEqual((await trackModel.getAll({})).map((row) => row["title"]).sort(), ["First", "Second"]);
    });
  });

  it("adds 1,250 new tracks in one bulk write", async () => {
    await withHome(async (home) => {
      const wav = (): Buffer => {
        const le16 = (n: number): Buffer => Buffer.from([n & 0xff, (n >> 8) & 0xff]);
        const le32 = (n: number): Buffer => Buffer.from([n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff]);
        const chunk = (id: string, payload: Buffer): Buffer => Buffer.concat([Buffer.from(id, "latin1"), le32(payload.length), payload]);
        const fmt = Buffer.concat([le16(1), le16(1), le32(8000), le32(16000), le16(2), le16(16)]);
        const chunks = Buffer.concat([chunk("fmt ", fmt), chunk("data", Buffer.alloc(16))]);
        return Buffer.concat([Buffer.from("RIFF", "latin1"), le32(4 + chunks.length), Buffer.from("WAVE", "latin1"), chunks]);
      };
      const bytes = wav();
      for (let i = 0; i < 1250; i += 1) file(home, "Big/" + String(i).padStart(4, "0") + ".wav", bytes);
      let trackAdds = 0;
      let trackAddMany = 0;
      let bulkRows = 0;
      const originalAdd = trackModel.add;
      const originalAddMany = trackModel.addMany;
      trackModel.add = async (row, opts) => {
        trackAdds += 1;
        return originalAdd(row, opts);
      };
      trackModel.addMany = async (rows, opts) => {
        trackAddMany += 1;
        bulkRows += rows.length;
        return originalAddMany(rows, opts);
      };
      try {
        const music = new Music(home, { run: runFor(new Map()) });
        const albums = await music.library();
        assert.equal(albums.length, 1);
        assert.equal(albums[0]?.tracks.length, 1250);
        assert.equal(trackAdds, 0, "no track row was added one at a time");
        assert.equal(trackAddMany, 1, "all new tracks arrived in one addMany");
        assert.equal(bulkRows, 1250);
        assert.equal((await trackModel.getAll({})).length, 1250);
      } finally {
        trackModel.add = originalAdd;
        trackModel.addMany = originalAddMany;
      }
    });
  });

  it("emits musicReading for a scan reading more than 40 files, not for a small one", async () => {
    await withHome(async (home) => {
      const smallHome = mkdtempSync(join(tmpdir(), "os-music-small-"));
      try {
        for (let i = 0; i < 40; i += 1) {
          const path = join(smallHome, "Music", "Big", String(i).padStart(3, "0") + ".flac");
          mkdirSync(join(smallHome, "Music", "Big"), { recursive: true });
          writeFileSync(path, "audio");
        }
        const smallEvents: unknown[] = [];
        const smallRun: Runner = async (command) =>
          command === "gst-discoverer-1.0"
            ? new RunResult(0, discoverer({ title: "S", artist: "A", albumArtist: "A", album: "Big" }), "", false)
            : new RunResult(0, "", "", false);
        const small = new Music(smallHome, { run: smallRun, emit: (_event, value) => smallEvents.push(value) });
        await small.library();
        assert.deepEqual(smallEvents, [], "40 files is not more than 40");
      } finally {
        rmSync(smallHome, { recursive: true, force: true });
      }

      const table = new Map<string, string>();
      for (let i = 0; i < 41; i += 1) {
        const path = file(home, "Big/" + String(i).padStart(3, "0") + ".flac");
        table.set(path, discoverer({ title: "Song " + String(i), artist: "A Band", albumArtist: "A Band", album: "Big", track: String(i + 1) }));
      }
      let now = 1_700_000_000_000;
      const base = runFor(table);
      const run: Runner = async (command, args, options) => {
        now += 250;
        return base(command, args, options);
      };
      const events: Array<{ done: number; total: number }> = [];
      const music = new Music(home, {
        run,
        now: () => now,
        emit: (event, value) => {
          if (event === "musicReading" && typeof value === "object" && value !== null) {
            const reading = value as { done?: unknown; total?: unknown };
            if (typeof reading.done === "number" && typeof reading.total === "number") {
              events.push({ done: reading.done, total: reading.total });
            }
          }
        },
      });
      await music.library();
      assert.ok(events.length >= 3, "start, progress and end were reported");
      assert.deepEqual(events[0], { done: 0, total: 41 });
      assert.deepEqual(events[events.length - 1], { done: 41, total: 41 });
      for (let i = 1; i < events.length; i += 1) {
        assert.ok((events[i]?.done ?? -1) >= (events[i - 1]?.done ?? -1));
      }
      assert.equal(events.some((event) => event.done > 0 && event.done < 41), true);
    });
  });

  it("brings the first scan's rows in step every 1.5 s and serves a song read so far while the rest is held", async () => {
    await withHome(async (home) => {
      const first = file(home, "Album/a.flac", "first bytes");
      const second = file(home, "Album/b.flac", "second bytes");
      const table = new Map<string, string>([
        [first, discoverer({ title: "First", artist: "A Band", albumArtist: "A Band", album: "Album", track: "1" })],
        [second, discoverer({ title: "Second", artist: "A Band", albumArtist: "A Band", album: "Album", track: "2" })],
      ]);
      const secondId = idOf("Album/b.flac");
      await trackModel.add({ id: secondId, album: "old", title: "Old Second", artist: "Old", track: 0, duration: 0 });
      let now = 1_700_000_000_000;
      let release: () => void = () => undefined;
      const gate = new Promise<void>((resolve) => {
        release = resolve;
      });
      let started: () => void = () => undefined;
      const began = new Promise<void>((resolve) => {
        started = resolve;
      });
      const base = runFor(table);
      const run: Runner = async (command, args, options) => {
        const path = args[args.length - 1] ?? "";
        if (path === first) {
          now += 1600;
          return base(command, args, options);
        }
        if (path === second) {
          started();
          await gate;
          return base(command, args, options);
        }
        return base(command, args, options);
      };
      const music = new Music(home, { run, now: () => now });
      const scanning = music.library();
      await began;
      const rows = await trackModel.getAll({});
      const ids = rows.map((row) => String(row["id"]));
      assert.ok(ids.includes(idOf("Album/a.flac")), "the row of the song already read is there");
      assert.ok(ids.includes(secondId), "the row of a song still to be read was not deleted");
      assert.equal(rows.find((row) => String(row["id"]) === secondId)?.["title"], "Old Second");
      const data = await music.track(idOf("Album/a.flac"));
      assert.equal(data.type, "audio/flac");
      assert.equal(Buffer.from(data.data, "base64").toString("utf8"), "first bytes");
      release();
      await scanning;
      const finalRows = await trackModel.getAll({});
      assert.equal(finalRows.find((row) => String(row["id"]) === secondId)?.["title"], "Second");
    });
  });

  it("exposes the music service", async () => {
    await withHome(async (home) => {
      const service = musicService(new Music(home, { run: runFor(new Map()) }));
      assert.equal(service.name, "music");
      assert.deepEqual(
        service.methods.map((entry) => entry.name),
        ["musicCovers", "musicTrack"],
      );
      const covers = await service.methods[0]?.invoke(new Args([[]]));
      assert.deepEqual(covers, []);
    });
  });
});
