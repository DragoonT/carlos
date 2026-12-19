import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { describe, it } from "node:test";
import { RunResult, type Runner } from "../host/run.ts";
import { Library, hashFile } from "../src/library.ts";
import {
  CONVERSIONS,
  Playable,
  PLAYABLE_SCALE,
  conversionFor,
  gstArgs,
  gstShellArgs,
  parseGstProgress,
  parseProgress,
  playableArgs,
  playableCodec,
  playableStreamable,
  playableTimeoutMs,
} from "../src/playable.ts";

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
    mpeg: "video mpeg",
  };
  const hashes: Record<string, string> = {};
  for (const [name, content] of Object.entries(files)) {
    const path = join(home, "Videos", name + ".mp4");
    writeFileSync(path, content);
    hashes[name] = hashFile(path);
  }
  const discover: Runner = async (command, args) => {
    if (command !== "gst-discoverer-1.0") return new RunResult(1, "", "", false);
    const name = args[1] ?? "";
    const codec = name.endsWith("h264.mp4")
      ? "H.264 (High Profile)"
      : name.endsWith("mpeg.mp4")
        ? "MPEG-2"
        : "H.265 / HEVC";
    return new RunResult(
      0,
      "  Duration: 0:00:02.000000000\n  Width: 3840\n  Height: 2160\n  video codec: " +
        codec +
        "\n  audio codec: AAC",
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


const withOrderedVideos = async (
  run: (home: string, dir: string, library: Library, hashes: Record<string, string>) => Promise<void>,
): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-playable-ahead-"));
  const home = join(root, "home");
  const dir = join(root, "state");
  mkdirSync(join(home, "Videos"), { recursive: true });
  mkdirSync(dir, { recursive: true });
  const discover: Runner = async (command) => {
    if (command !== "gst-discoverer-1.0") return new RunResult(1, "", "", false);
    return new RunResult(
      0,
      "  Duration: 0:00:02.000000000\n  Width: 1920\n  Height: 1080\n  video codec: H.265 / HEVC\n  audio codec: AAC",
      "",
      false,
    );
  };
  let clock = 1000;
  const library = new Library({ home, dir, now: () => clock, run: discover });
  const hashes: Record<string, string> = {};
  for (const name of ["oldest", "middle", "newest"]) {
    const path = join(home, "Videos", name + ".mp4");
    writeFileSync(path, "video " + name + ", HEVC");
    await library.noteChanged([path]);
    hashes[name] = hashFile(path);
    clock += 1000;
  }
  await library.probe();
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
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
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

describe("playable gstreamer hardware arguments", () => {
  const source = (width: number, height: number, audio: boolean) => ({
    path: "/home/me/Videos/in.mp4",
    width,
    height,
    audio,
  });
  const target = "/state/library/playable/x.tmp.mp4";
  const option = (args: string[], index: number, flag: string): string => args[args.indexOf(flag) + index] ?? "";

  it("sizes and crops 1920x1080 with sound, 8 Mbit/s, AAC and progress", () => {
    const args = gstArgs(source(1920, 1080, true), target);
    assert.equal(args[0], "-e");
    assert.equal(option(args, 1, "filesrc"), "location=/home/me/Videos/in.mp4");
    assert.ok(args.includes("parsebin"));
    assert.equal(option(args, 1, "parsebin"), "name=p");
    assert.ok(args.includes("v4l2h265dec"));
    assert.ok(args.includes("videoconvert"));
    const crop = args.indexOf("videocrop");
    assert.equal(args[crop + 1], "bottom=8");
    assert.equal(args.includes("right=0"), false);
    assert.equal(args.includes("videoscale"), false);
    assert.ok(args.includes("video/x-raw,format=NV12"));
    assert.equal(option(args, 1, "v4l2h264enc"), "extra-controls=controls,video_bitrate=8000000");
    assert.ok(args.includes("h264parse"));
    assert.ok(args.includes("progressreport"));
    assert.equal(option(args, 1, "progressreport"), "update-freq=1");
    assert.ok(args.includes("decodebin"));
    assert.ok(args.includes("audioconvert"));
    assert.ok(args.includes("audioresample"));
    assert.equal(option(args, 1, "avenc_aac"), "bitrate=160000");
    assert.ok(args.includes("mp4mux"));
    assert.equal(option(args, 1, "mp4mux"), "name=mux");
    assert.equal(option(args, 1, "filesink"), "location=" + target);
    const shell = gstShellArgs(source(1920, 1080, true), target, "/state/library/playable/x.progress");
    assert.deepEqual(shell.slice(0, 3), [
      "-c",
      'exec gst-launch-1.0 "$@" > "$0" 2>&1',
      "/state/library/playable/x.progress",
    ]);
    assert.deepEqual(shell.slice(3), args);
  });

  it("crops a portrait 1080x1920 on the right", () => {
    const args = gstArgs(source(1080, 1920, false), target);
    const crop = args.indexOf("videocrop");
    assert.equal(args[crop + 1], "right=8");
    assert.equal(args.includes("bottom=0"), false);
    assert.equal(args.includes("videoscale"), false);
    assert.equal(option(args, 1, "v4l2h264enc"), "extra-controls=controls,video_bitrate=8000000");
  });

  it("scales 3840x2160 to 1920x1080 and crops the height to 1072", () => {
    const args = gstArgs(source(3840, 2160, true), target);
    const scale = args.indexOf("videoscale");
    assert.ok(scale >= 0);
    assert.equal(args[scale + 2], "video/x-raw,width=1920,height=1080");
    const crop = args.indexOf("videocrop");
    assert.equal(args[crop + 1], "bottom=8");
    assert.equal(option(args, 1, "v4l2h264enc"), "extra-controls=controls,video_bitrate=8000000");
  });

  it("keeps 1280x720 uncropped with a bitrate scaled by its pixels", () => {
    const args = gstArgs(source(1280, 720, false), target);
    assert.equal(args.includes("videocrop"), false);
    assert.equal(args.includes("videoscale"), false);
    assert.equal(option(args, 1, "v4l2h264enc"), "extra-controls=controls,video_bitrate=3555556");
  });

  it("leaves the sound branch out when the source has no sound", () => {
    const args = gstArgs(source(1920, 1080, false), target);
    assert.equal(args.includes("decodebin"), false);
    assert.equal(args.includes("avenc_aac"), false);
    assert.ok(args.includes("mp4mux"));
    assert.ok(args.includes("video/x-raw,format=NV12"));
  });
});

describe("playable hardware path", () => {
  it("checks both elements once, caches yes, and converts with the hardware pipeline", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const commands: Array<{ command: string; args: string[] }> = [];
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          commands.push({ command, args });
          if (command === "gst-inspect-1.0") return new RunResult(0, "", "", false);
          if (command === "sh") {
            const location = args[args.length - 1] ?? "";
            writeFileSync(location.slice("location=".length), "hardware");
            return new RunResult(0, "", "", false);
          }
          return new RunResult(1, "", "", false);
        },
        log: () => undefined,
      });
      const a = hashes["a"] ?? "";
      const b = hashes["b"] ?? "";
      playable.request(a);
      await playable.whenIdle();
      playable.request(b);
      await playable.whenIdle();
      const inspect = commands.filter((call) => call.command === "gst-inspect-1.0");
      assert.deepEqual(
        inspect.map((call) => call.args[1]),
        ["v4l2h265dec", "v4l2h264enc"],
        "each element is checked once for both videos",
      );
      const sh = commands.filter((call) => call.command === "sh");
      assert.equal(sh.length, 2);
      assert.equal(commands.some((call) => call.command === "ffmpeg"), false);
      const first = sh[0]?.args ?? [];
      assert.equal(first[0], "-c");
      assert.equal(first[1], 'exec gst-launch-1.0 "$@" > "$0" 2>&1');
      assert.match(first[2] ?? "", new RegExp(a + "\\.progress$"));
      assert.equal(first[3], "-e");
      assert.ok(first.includes("bottom=8"));
      assert.ok(first.includes("avenc_aac"));
      const folder = join(dir, "library", "playable");
      assert.equal(readFileSync(join(folder, a + ".mp4"), "utf8"), "hardware");
      assert.equal(readFileSync(join(folder, b + ".mp4"), "utf8"), "hardware");
      assert.equal(existsSync(join(folder, a + ".progress")), false);
    });
  });

  it("caches no when an element is missing and uses ffmpeg for every video", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const commands: string[][] = [];
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          commands.push([command, ...args]);
          if (command === "gst-inspect-1.0") {
            return new RunResult(args[1] === "v4l2h264enc" ? 1 : 0, "", "", false);
          }
          if (command === "ffmpeg") {
            writeFileSync(args[args.length - 1] ?? "", "software");
            return new RunResult(0, "", "", false);
          }
          return new RunResult(1, "", "", false);
        },
        log: () => undefined,
      });
      const a = hashes["a"] ?? "";
      const b = hashes["b"] ?? "";
      playable.request(a);
      await playable.whenIdle();
      playable.request(b);
      await playable.whenIdle();
      const inspect = commands.filter((call) => call[0] === "gst-inspect-1.0");
      assert.equal(inspect.length, 2, "the missing element is not checked again");
      assert.equal(commands.filter((call) => call[0] === "ffmpeg").length, 2);
      assert.equal(commands.filter((call) => call[0] === "sh").length, 0);
      assert.equal(
        readFileSync(join(dir, "library", "playable", a + ".mp4"), "utf8"),
        "software",
      );
    });
  });

  it("uses ffmpeg without checking the elements for a non-HEVC codec", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const commands: string[] = [];
      const playable = new Playable({
        dir,
        library,
        run: async (command, args) => {
          commands.push(command);
          if (command === "ffmpeg") {
            writeFileSync(args[args.length - 1] ?? "", "software");
            return new RunResult(0, "", "", false);
          }
          return new RunResult(1, "", "", false);
        },
        log: () => undefined,
      });
      const mpeg = hashes["mpeg"] ?? "";
      playable.request(mpeg);
      await playable.whenIdle();
      assert.deepEqual(commands, ["ffmpeg"]);
      assert.equal(playable.status(mpeg).state, "ready");
    });
  });

  it("logs a hardware failure once, deletes its output, and falls back to ffmpeg", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      const logs: string[] = [];
      const commands: string[] = [];
      const playable = new Playable({
        dir,
        library,
        log: (text) => logs.push(text),
        run: async (command, args) => {
          commands.push(command);
          if (command === "gst-inspect-1.0") return new RunResult(0, "", "", false);
          if (command === "sh") {
            const location = args[args.length - 1] ?? "";
            const temp = location.slice("location=".length);
            writeFileSync(temp, "partial hardware output");
            return new RunResult(1, "", "not-negotiated", false);
          }
          if (command === "ffmpeg") {
            const temp = args[args.length - 1] ?? "";
            assert.equal(existsSync(temp), false, "the hardware output is deleted before ffmpeg runs");
            writeFileSync(temp, "software");
            return new RunResult(0, "", "", false);
          }
          return new RunResult(1, "", "", false);
        },
      });
      const a = hashes["a"] ?? "";
      playable.request(a);
      await playable.whenIdle();
      assert.equal(commands.filter((command) => command === "sh").length, 1);
      assert.equal(commands.filter((command) => command === "ffmpeg").length, 1);
      assert.equal(logs.length, 1);
      assert.match(logs[0] ?? "", /hardware/);
      assert.match(logs[0] ?? "", /not-negotiated/);
      const target = join(dir, "library", "playable", a + ".mp4");
      assert.equal(readFileSync(target, "utf8"), "software");
      assert.equal(playable.ready(a), target);
      assert.equal(playable.status(a).state, "ready");
    });
  });

  it("reports a hardware job's gst progress and streams from its progress file", async () => {
    await withLibrary(async (_home, dir, library) => {
      const hash = "0123456789abcdef01234567";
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
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(0, "", "", false);
          if (command !== "sh") return new RunResult(1, "", "", false);
          progressFile = args[2] ?? "";
          const location = args[args.length - 1] ?? "";
          const temp = location.slice("location=".length);
          writeFileSync(
            progressFile,
            "progressreport0 (00:00:01): 1 / 12 seconds (8,3 %)\nprogressreport0 (00:00:02): 2 / 12 seconds (16,7 %)\n",
          );
          started();
          await gate;
          writeFileSync(temp, "hardware copy");
          writeFileSync(progressFile, "progressreport0 (00:00:12): 12 / 12 seconds (100,0 %)\n");
          return new RunResult(0, "", "", false);
        },
        log: () => undefined,
      });
      playable.request(hash, {
        kind: "video",
        ext: "mp4",
        path: "/home/me/Videos/a.mp4",
        codec: "H.265 / HEVC",
        duration: 12000,
        width: 1920,
        height: 1080,
        audio: true,
      });
      await jobStarted;
      const converting = playable.status(hash);
      assert.equal(converting.state, "converting");
      assert.equal(converting.converted, 2000);
      assert.equal(converting.progress, 2000 / 12000);
      assert.equal(converting.streamable, false);
      assert.ok(converting.speed > 0, "speed is converted time over the wall time");
      release();
      await playable.whenIdle();
      assert.equal(existsSync(progressFile), false);
      assert.equal(playable.status(hash).state, "ready");
      assert.equal(playable.status(hash).streamable, true);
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
      width: 1920,
      height: 1080,
      audio: false,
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
      width: 0,
      height: 0,
      audio: false,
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
      const source = {
        kind: "image" as const,
        ext: "heic",
        path: "/home/me/Pictures/a.heic",
        codec: "",
        duration: 0,
        width: 0,
        height: 0,
        audio: false,
      };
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
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
          if (command === "ffmpeg") {
            videoRuns += 1;
            return new Promise<RunResult>(() => undefined);
          }
          writeFileSync(args[args.length - 1] ?? "", "jpeg");
          return new RunResult(0, "", "", false);
        },
        log: () => undefined,
      });
      playable.request(video, {
        kind: "video",
        ext: "mov",
        path: "/home/me/Videos/a.mov",
        codec: "H.265 / HEVC",
        duration: 600000,
        width: 1920,
        height: 1080,
        audio: true,
      });
      await new Promise((resolve) => setTimeout(resolve, 10));
      assert.equal(videoRuns, 1, "the video's conversion is running");
      const copy = await playable.ensure(picture, {
        kind: "image",
        ext: "heic",
        path: "/home/me/Pictures/a.heic",
        codec: "",
        duration: 0,
        width: 0,
        height: 0,
        audio: false,
      });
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

  it("parses the last gst progressreport line and computes its speed over wall time", () => {
    const text = [
      "Setting pipeline to PAUSED ...",
      "progressreport0 (00:00:01): 1 / 12 seconds (8,3 %)",
      "progressreport0 (00:00:03): 3.5 / 12 seconds (29,2 %)",
      "progressreport0 (00:00:04): 4 / 12 sec",
    ].join("\n");
    const got = parseGstProgress(text, 2000);
    assert.equal(got.converted, 3500);
    assert.equal(got.speed, 1.75);
    assert.deepEqual(
      parseGstProgress("progressreport0 (00:00:02): 2 / 12 seconds (16.7 %)", 1000),
      { converted: 2000, speed: 2 },
    );
    assert.deepEqual(parseGstProgress("", 1000), { converted: 0, speed: 0 });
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
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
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

  it("reports idle without a job and carries the onOpen and ahead settings", async () => {
    await withLibrary(async (_home, dir, library, hashes) => {
      let onOpen = true;
      let ahead = true;
      let player: "page" | "native" = "page";
      const playable = new Playable({
        dir,
        library,
        charging: () => false,
        onOpen: () => onOpen,
        ahead: () => ahead,
        player: () => player,
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
          writeFileSync(args[args.length - 1] ?? "", "copy");
          return new RunResult(0, "", "", false);
        },
      });
      const a = hashes["a"] ?? "";
      const idle = playable.status(a);
      assert.equal(idle.state, "idle");
      assert.equal(idle.onOpen, true);
      assert.equal(idle.ahead, true);
      assert.equal(idle.player, "page");
      onOpen = false;
      ahead = false;
      player = "native";
      const off = playable.status(a);
      assert.equal(off.state, "idle");
      assert.equal(off.onOpen, false);
      assert.equal(off.ahead, false);
      assert.equal(off.player, "native");
      playable.request(a);
      await playable.whenIdle();
      assert.equal(playable.status(a).state, "ready");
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
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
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
        run: async (command) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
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

describe("playable ahead", () => {
  it("converts newest first while charging, yields to a person's request, and logs once per run", async () => {
    await withOrderedVideos(async (_home, dir, library, hashes) => {
      const logs: string[] = [];
      const started: string[] = [];
      let release: () => void = () => undefined;
      const gate = new Promise<void>((settle) => {
        release = settle;
      });
      let noteFirst: () => void = () => undefined;
      const firstStarted = new Promise<void>((settle) => {
        noteFirst = settle;
      });
      const playable = new Playable({
        dir,
        library,
        charging: () => true,
        onOpen: () => false,
        ahead: () => true,
        log: (text) => logs.push(text),
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
          if (command !== "ffmpeg") return new RunResult(1, "", "", false);
          const source = args[args.indexOf("-i") + 1] ?? "";
          started.push(basename(source));
          if (started.length === 1) {
            noteFirst();
            await gate;
          }
          writeFileSync(args[args.length - 1] ?? "", "copy");
          return new RunResult(0, "", "", false);
        },
      });
      playable.checkAhead();
      await firstStarted;
      assert.deepEqual(started, ["newest.mp4"]);
      playable.request(hashes["oldest"] ?? "");
      release();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4", "oldest.mp4", "middle.mp4"]);
      assert.equal(logs.length, 1);
      assert.match(logs[0] ?? "", /2 videos ahead/);
    });
  });

  it("lets a running ahead job finish when unplugged or turned off and starts no new ones", async () => {
    await withOrderedVideos(async (_home, _dir, library, hashes) => {
      let charging = true;
      let ahead = true;
      const logs: string[] = [];
      const started: string[] = [];
      let release: () => void = () => undefined;
      const gate = new Promise<void>((settle) => {
        release = settle;
      });
      let noteFirst: () => void = () => undefined;
      const firstStarted = new Promise<void>((settle) => {
        noteFirst = settle;
      });
      const playable = new Playable({
        dir: _dir,
        library,
        charging: () => charging,
        onOpen: () => false,
        ahead: () => ahead,
        log: (text) => logs.push(text),
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
          if (command !== "ffmpeg") return new RunResult(1, "", "", false);
          started.push(basename(args[args.indexOf("-i") + 1] ?? ""));
          if (started.length === 1) {
            noteFirst();
            await gate;
          }
          writeFileSync(args[args.length - 1] ?? "", "copy");
          return new RunResult(0, "", "", false);
        },
      });
      playable.checkAhead();
      await firstStarted;
      charging = false;
      release();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4"]);
      assert.ok(playable.ready(hashes["newest"] ?? "") !== null);
      assert.equal(playable.ready(hashes["middle"] ?? ""), null);
      assert.equal(logs.length, 1);
      assert.match(logs[0] ?? "", /1 video ahead/);

      playable.checkAhead();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4"], "still unplugged");

      charging = true;
      ahead = false;
      playable.checkAhead();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4"], "ahead turned off");

      ahead = true;
      playable.checkAhead();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4", "middle.mp4", "oldest.mp4"]);
      assert.equal(logs.length, 2);
      assert.match(logs[1] ?? "", /2 videos ahead/);
    });
  });

  it("stops starting ahead jobs once the copies folder reaches three quarters of its cap", async () => {
    await withOrderedVideos(async (_home, dir, library, hashes) => {
      const logs: string[] = [];
      const started: string[] = [];
      const playable = new Playable({
        dir,
        library,
        maxBytes: 400,
        charging: () => true,
        onOpen: () => false,
        ahead: () => true,
        log: (text) => logs.push(text),
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
          if (command !== "ffmpeg") return new RunResult(1, "", "", false);
          started.push(basename(args[args.indexOf("-i") + 1] ?? ""));
          writeFileSync(args[args.length - 1] ?? "", Buffer.alloc(160, 1));
          return new RunResult(0, "", "", false);
        },
      });
      playable.checkAhead();
      await playable.whenIdle();
      assert.deepEqual(started, ["newest.mp4", "middle.mp4"]);
      assert.equal(playable.ready(hashes["oldest"] ?? ""), null);
      assert.equal(logs.length, 1);
      assert.match(logs[0] ?? "", /2 videos ahead/);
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
        run: async (command, args) => {
          if (command === "gst-inspect-1.0") return new RunResult(1, "", "", false);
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
