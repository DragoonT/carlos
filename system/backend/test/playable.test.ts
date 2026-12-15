import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { RunResult, type Runner } from "../host/run.ts";
import { Library, hashFile } from "../src/library.ts";
import { Playable, PLAYABLE_SCALE, parseProgress, playableArgs, playableCodec, playableStreamable, playableTimeoutMs } from "../src/playable.ts";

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
