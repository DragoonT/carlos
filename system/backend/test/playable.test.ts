import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { RunResult, type Runner } from "../host/run.ts";
import { Library, hashFile } from "../src/library.ts";
import { CONVERSIONS, Playable, PLAYABLE_SCALE, conversionFor, parseProgress, playableArgs, playableCodec, playableStreamable, playableTimeoutMs } from "../src/playable.ts";

const withLibrary = async (
  run: (home: string, dir: string, library: Library, hashes: Record<string, string>) => Promise<void>,
): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-playable-"));
  const home = join(root, "home");
  const dir = join(root, "state");
  mkdirSync(join(home, "Videos"), { recursive: true });
  mkdirSync(dir, { recursive: true });
  const files: Record<string, string> = {
    a: "video a, HEVC",
    b: "video b, HEVC",
    c: "video c, HEVC",
    h264: "video h264",
  };
  const hashes: Record<string, string> = {};
  for (const [name, content] of Object.entries(files)) {
    const path = join(home, "Videos", name + ".mp4");
    writeFileSync(path, content);
    hashes[name] = hashFile(path);
  }
  const discover: Runner = async (command, args) => {
    if (command !== "gst-discoverer-1.0") return new RunResult(1, "", "", false);
    const codec = (args[1] ?? "").endsWith("h264.mp4") ? "H.264 (High Profile)" : "H.265 / HEVC";
    return new RunResult(
      0,
      "  Duration: 0:00:02.000000000\n  Width: 3840\n  Height: 2160\n  video codec: " + codec,
      "",
      false,
    );
  };
  const library = new Library({ home, dir, run: discover });
  await library.scan();
  await library.probe();
  try {
    await run(home, dir, library, hashes);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

describe("playable codecs", () => {
  it("accepts the codecs Chromium plays and the unknown one", () => {
    for (const codec of ["", "H.264 (High Profile)", "H.264", "AVC", "VP8", "VP9", "AV1", "Theora"]) {
      assert.equal(playableCodec(codec), true, codec);
    }
    for (const codec of ["H.265 / HEVC", "HEVC", "MPEG-2", "MPEG-4 part 2", "ProRes", "VC-1", "H.263"]) {
      assert.equal(playableCodec(codec), false, codec);
    }
  });
});

describe("playable ffmpeg arguments", () => {
  it("asks for a fragmented H.264 copy scaled down without upscaling, with AAC and progress", () => {
    const args = playableArgs(
      "/home/me/Videos/in.mov",
      "/state/library/playable/x.tmp.mp4",
      "/state/library/playable/x.progress",
    );
    const at = (flag: string): string => args[args.indexOf(flag) + 1] ?? "";
    assert.equal(args[0], "-nostdin");
    assert.equal(args[1], "-y");
    assert.equal(at("-progress"), "/state/library/playable/x.progress");
    assert.ok(args.includes("-nostats"));
    assert.equal(at("-i"), "/home/me/Videos/in.mov");
    assert.equal(at("-map"), "0:v:0");
    assert.equal(args[args.indexOf("-map") + 3], "0:a:0?");
    assert.equal(at("-c:v"), "libx264");
    assert.equal(at("-preset"), "veryfast");
    assert.equal(at("-crf"), "23");
    assert.equal(at("-pix_fmt"), "yuv420p");
    assert.equal(at("-vf"), PLAYABLE_SCALE);
    assert.match(PLAYABLE_SCALE, /1920/);
    assert.equal(at("-g"), "60");
    assert.equal(at("-c:a"), "aac");
    assert.equal(at("-b:a"), "160k");
    assert.equal(at("-movflags"), "+frag_keyframe+empty_moov+default_base_moof");
    assert.equal(args.includes("+faststart"), false);
    assert.equal(args[args.length - 1], "/state/library/playable/x.tmp.mp4");
    assert.ok(playableTimeoutMs(60000) > playableTimeoutMs(2000));
  });

  it("runs ffmpeg once, writes a temporary file, and renames it into place", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const calls: string[][] = [];
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          assert.equal(command, "ffmpeg");
          calls.push(args);
          writeFileSync(args[args.length - 1] ?? "", "h264");
          return new RunResult(0, "", "", false);
        },
      });
      const hash = hashes["a"] ?? "";
      playable.request(hash);
      assert.equal(playable.ready(hash), null);
      await playable.whenIdle();
      assert.equal(calls.length, 1);
      const target = join(dir, "library", "playable", hash + ".mp4");
      const temp = join(dir, "library", "playable", hash + ".tmp.mp4");
      assert.equal(existsSync(target), true);
      assert.equal(existsSync(temp), false);
      assert.equal(readFileSync(target, "utf8"), "h264");
      assert.equal(playable.ready(hash), target);
    });
  });
});

describe("conversions table", () => {
  it("matches each format it converts and nothing else", () => {
    const video = CONVERSIONS.find((entry) => entry.id === "video-h264");
    const heic = CONVERSIONS.find((entry) => entry.id === "heic-jpeg");
    assert.ok(video !== undefined && heic !== undefined);
    assert.equal(CONVERSIONS.length, 2);
    assert.deepEqual(
      { targetExt: video.targetExt, targetMime: video.targetMime, command: video.command, streamable: video.streamable, progress: video.progress },
      { targetExt: "mp4", targetMime: "video/mp4", command: "ffmpeg", streamable: true, progress: true },
    );
    assert.deepEqual(
      { targetExt: heic.targetExt, targetMime: heic.targetMime, command: heic.command, streamable: heic.streamable, progress: heic.progress },
      { targetExt: "jpg", targetMime: "image/jpeg", command: "heif-dec", streamable: false, progress: false },
    );
    const source = (kind: "image" | "video" | "audio", ext: string, codec = "") => ({
      kind,
      ext,
      path: "/home/me/Pictures/a." + ext,
      codec,
      duration: 2000,
    });
    assert.equal(video.matches(source("video", "mp4", "H.265 / HEVC")), true);
    assert.equal(video.matches(source("video", "mov", "MPEG-2")), true);
    assert.equal(video.matches(source("video", "mp4", "H.264 (High Profile)")), false);
    assert.equal(video.matches(source("video", "mp4", "")), false);
    assert.equal(video.matches(source("image", "heic")), false);
    assert.equal(video.matches(source("audio", "m4a")), false);
    assert.equal(heic.matches(source("image", "heic")), true);
    assert.equal(heic.matches(source("image", "HEIF")), true);
    assert.equal(heic.matches(source("image", "jpg")), false);
    assert.equal(heic.matches(source("video", "heic")), false);
    assert.equal(heic.matches(source("audio", "heic")), false);
    assert.equal(conversionFor(source("image", "heic")), heic);
    assert.equal(conversionFor(source("image", "png")), null);
    assert.equal(conversionFor(source("video", "mp4", "H.264")), null);
  });

  it("reads this format's entry and the heif-dec arguments for quality 90", () => {
    const heic = conversionFor({
      kind: "image",
      ext: "heic",
      path: "/home/me/Pictures/IMG_0001.HEIC",
      codec: "",
      duration: 0,
    });
    assert.ok(heic !== null);
    assert.equal(heic.command, "heif-dec");
    const args = heic.args(
      "/home/me/Pictures/IMG_0001.HEIC",
      "/state/library/playable/x.tmp.jpg",
      "/state/library/playable/x.progress",
    );
    assert.deepEqual(args, [
      "-q",
      "90",
      "/home/me/Pictures/IMG_0001.HEIC",
      "/state/library/playable/x.tmp.jpg",
    ]);
    assert.equal(args.includes("--with-aux"), false);
    assert.ok(heic.timeoutMs(0) > 0);
  });

  it("converts a HEIC picture to a .jpg copy with heif-dec and adopts a numbered primary image", async () => {
    await withLibrary(async (_home, dir, library) => {
      const a = "0123456789abcdef01234567";
      const calls: Array<{ command: string; args: string[] }> = [];
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          calls.push({ command, args });
          const target = args[args.length - 1] ?? "";
          // heif-dec numbers the outputs when a file has more than one top-level image.
          writeFileSync(target.slice(0, -".tmp.jpg".length) + ".tmp-1.jpg", "first");
          writeFileSync(target.slice(0, -".tmp.jpg".length) + ".tmp-2.jpg", "second");
          return new RunResult(0, "", "", false);
        },
      });
      const source = { kind: "image" as const, ext: "heic", path: "/home/me/Pictures/a.heic", codec: "", duration: 0 };
      playable.request(a, source);
      await playable.whenIdle();
      const folder = join(dir, "library", "playable");
      assert.equal(existsSync(join(folder, a + ".jpg")), true);
      assert.equal(readFileSync(join(folder, a + ".jpg"), "utf8"), "first");
      assert.equal(existsSync(join(folder, a + ".tmp-1.jpg")), false);
      assert.equal(existsSync(join(folder, a + ".tmp-2.jpg")), false);
      assert.equal(calls[0]?.command, "heif-dec");
      assert.deepEqual(calls[0]?.args.slice(0, 2), ["-q", "90"]);
      assert.equal(playable.ready(a), join(folder, a + ".jpg"));
      assert.equal(playable.status(a).state, "ready");
    });
  });

  it("converts a picture while a video's long conversion is still running: each kind has its own lane", async () => {
    await withLibrary(async (_home, dir, library) => {
      const video = "0123456789abcdef01234567";
      const picture = "89abcdef0123456789abcdef";
      let videoRuns = 0;
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          if (command === "ffmpeg") {
            videoRuns += 1;
            return new Promise<RunResult>(() => undefined);
          }
          writeFileSync(args[args.length - 1] ?? "", "jpeg");
          return new RunResult(0, "", "", false);
        },
        log: () => undefined,
      });
      playable.request(video, { kind: "video", ext: "mov", path: "/home/me/Videos/a.mov", codec: "H.265 / HEVC", duration: 600000 });
      await new Promise((resolve) => setTimeout(resolve, 10));
      assert.equal(videoRuns, 1, "the video's conversion is running");
      const copy = await playable.ensure(picture, { kind: "image", ext: "heic", path: "/home/me/Pictures/a.heic", codec: "", duration: 0 });
      assert.equal(copy, join(dir, "library", "playable", picture + ".jpg"));
      assert.equal(playable.status(video).state, "converting");
    });
  });
});

describe("playable progress", () => {
  it("parses the last complete progress block and ignores a partial one", () => {
    const text = [
      "frame=1",
      "out_time_us=1000000",
      "speed=1.50x",
      "progress=continue",
      "frame=2",
      "out_time_us=5000000",
      "speed=0.75x",
      "progress=continue",
      "frame=3",
      "out_time_us=9000000",
      "speed=N/A",
    ].join("\n");
    const got = parseProgress(text);
    assert.equal(got.converted, 5000);
    assert.equal(got.speed, 0.75);
    assert.deepEqual(parseProgress("out_time_us=1000\nprogress=end\n"), { converted: 1, speed: 0 });
    assert.deepEqual(parseProgress(""), { converted: 0, speed: 0 });
  });

  it("allows streaming from 4 seconds, with enough lead below real-time speed, or when done", () => {
    assert.equal(playableStreamable(3999, 60000, 2, false), false);
    assert.equal(playableStreamable(4000, 60000, 2, false), true);
    assert.equal(playableStreamable(4000, 60000, 0, false), true);
    assert.equal(playableStreamable(32999, 60000, 0.5, false), false);
    assert.equal(playableStreamable(33000, 60000, 0.5, false), true);
    assert.equal(playableStreamable(0, 2000, 0.2, true), true);
  });
});

describe("playable status", () => {
  it("reports waiting, converting with progress, and ready, then deletes the progress file", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      let release: () => void = () => undefined;
      const gate = new Promise<void>((settle) => {
        release = settle;
      });
      let started: () => void = () => undefined;
      const jobStarted = new Promise<void>((settle) => {
        started = settle;
      });
      let progressFile = "";
      const playable = new Playable({
        dir,
        library,
        run: async (_command, args) => {
          const target = args[args.length - 1] ?? "";
          progressFile = args[args.indexOf("-progress") + 1] ?? "";
          writeFileSync(
            progressFile,
            "frame=10\nout_time_us=1000000\nspeed=0.80x\nprogress=continue\nout_time_us=2000000\n",
          );
          started();
          await gate;
          writeFileSync(target, "copy");
          return new RunResult(0, "", "", false);
        },
      });
      const a = hashes["a"] ?? "";
      const b = hashes["b"] ?? "";
      playable.request(a);
      await jobStarted;
      const converting = playable.status(a);
      assert.equal(converting.state, "converting");
      assert.equal(converting.converted, 1000);
      assert.equal(converting.progress, 0.5);
      assert.equal(converting.speed, 0.8);
      assert.equal(converting.duration, 2000);
      assert.equal(converting.streamable, false);
      playable.request(b);
      const waiting = playable.status(b);
      assert.equal(waiting.state, "waiting");
      assert.equal(waiting.progress, 0);
      assert.equal(waiting.converted, 0);
      assert.equal(waiting.streamable, false);
      release();
      await playable.whenIdle();
      assert.equal(existsSync(progressFile), false);
      const ready = playable.status(a);
      assert.equal(ready.state, "ready");
      assert.equal(ready.progress, 1);
      assert.equal(ready.converted, 2000);
      assert.equal(ready.streamable, true);
    });
  });

  it("reports a native video as native and a failed copy as failed", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const playable = new Playable({
        dir,
        library,
        log: () => undefined,
        run: async () => new RunResult(1, "", "bad input", false),
      });
      const native = playable.status(hashes["h264"] ?? "");
      assert.equal(native.state, "native");
      assert.equal(native.progress, 1);
      assert.equal(native.streamable, true);
      const a = hashes["a"] ?? "";
      playable.request(a);
      await playable.whenIdle();
      const failed = playable.status(a);
      assert.equal(failed.state, "failed");
      assert.equal(failed.progress, 0);
      assert.equal(failed.streamable, false);
    });
  });
});

describe("playable queue", () => {
  it("runs one job at a time and moves a newly asked hash to the front", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      let release: () => void = () => undefined;
      const gate = new Promise<void>((settle) => {
        release = settle;
      });
      const started: string[] = [];
      const playable = new Playable({
        dir,
        library,
        run: async (_command, args) => {
          const last = args[args.length - 1] ?? "";
          started.push(last);
          if (started.length === 1) await gate;
          writeFileSync(last, "copy");
          return new RunResult(0, "", "", false);
        },
      });
      const a = hashes["a"] ?? "";
      const b = hashes["b"] ?? "";
      const c = hashes["c"] ?? "";
      playable.request(a);
      while (started.length === 0) await new Promise((resolve) => setTimeout(resolve, 0));
      playable.request(b);
      playable.request(c);
      playable.request(b);
      assert.deepEqual(playable.pending(), [b, c]);
      release();
      await playable.whenIdle();
      assert.equal(started.length, 3);
      assert.match(started[1] ?? "", new RegExp(b + "\\.tmp\\.mp4$"));
      assert.match(started[2] ?? "", new RegExp(c + "\\.tmp\\.mp4$"));
    });
  });

  it("does not retry a failed hash and logs it once", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      let calls = 0;
      const logs: string[] = [];
      const playable = new Playable({
        dir,
        library,
        log: (text) => logs.push(text),
        run: async () => {
          calls += 1;
          return new RunResult(1, "", "bad input", false);
        },
      });
      const hash = hashes["a"] ?? "";
      playable.request(hash);
      await playable.whenIdle();
      assert.equal(calls, 1);
      assert.equal(logs.length, 1);
      assert.match(logs[0] ?? "", /bad input/);
      playable.request(hash);
      await playable.whenIdle();
      assert.equal(calls, 1, "a failed hash is not tried again");
      assert.deepEqual(playable.pending(), []);
    });
  });
});

describe("playable size cap", () => {
  it("drops the least recently served copies past the cap", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const playable = new Playable({
        dir,
        library,
        maxBytes: 100,
        run: async (_command, args) => {
          writeFileSync(args[args.length - 1] ?? "", Buffer.alloc(40, 1));
          return new RunResult(0, "", "", false);
        },
      });
      const a = hashes["a"] ?? "";
      const b = hashes["b"] ?? "";
      const c = hashes["c"] ?? "";
      playable.request(a);
      await playable.whenIdle();
      playable.request(b);
      await playable.whenIdle();
      assert.ok(playable.ready(a) !== null);
      playable.request(c);
      await playable.whenIdle();
      const folder = join(dir, "library", "playable");
      assert.equal(existsSync(join(folder, a + ".mp4")), true, "a was served most recently");
      assert.equal(existsSync(join(folder, b + ".mp4")), false, "b was least recently served");
      assert.equal(existsSync(join(folder, c + ".mp4")), true);
    });
  });
});
