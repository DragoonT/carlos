/**
 * @file The transcode service without a phone: a fake runner answers `gst-inspect-1.0`, the
 * discoverer and the pipeline, and writes the output file the pipeline names. It tests the
 * encoder found at start, the GStreamer and ffmpeg pipelines, the progress events, the library
 * told, one job at a time, the home's hold on both paths, the timeout that grows with the sound,
 * and a machine with no encoder.
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { Transcode, defaultTranscodeOutput, timeoutFor, type TranscodeCommands } from "../src/transcode.ts";
import { RunResult, type Runner } from "../host/run.ts";
import type { TranscodeProgress } from "../contract.ts";

const COMMANDS: TranscodeCommands = {
  gst: "/usr/bin/gst-launch-1.0",
  gstInspect: "/usr/bin/gst-inspect-1.0",
  ffmpeg: "/usr/bin/ffmpeg",
  ffprobe: "/usr/bin/ffprobe",
  discoverer: "/usr/bin/gst-discoverer-1.0",
};

const withHome = async (
  run: (home: string, context: { events: TranscodeProgress[]; changed: string[]; timeouts: number[] }) => Promise<void>,
): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-transcode-"));
  const home = join(root, "home");
  mkdirSync(join(home, "Videos"), { recursive: true });
  writeFileSync(join(home, "Videos", "in.mp4"), "video");
  const events: TranscodeProgress[] = [];
  const changed: string[] = [];
  const timeouts: number[] = [];
  try {
    await run(home, { events, changed, timeouts });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

/** A runner that answers the encoder search, the discoverer, and the pipeline. */
const fakeRunner = (
  encoder: string,
  pipeline: (command: string, args: string[], options?: { timeoutMs?: number }) => RunResult | null,
  timeouts: number[],
): Runner =>
  async (command, args, options) => {
    if (command === COMMANDS.gstInspect) return new RunResult(args[0] === encoder ? 0 : 1, "", "", false);
    if (command === COMMANDS.discoverer) return new RunResult(0, "Duration: 0:00:10.000000000\n", "", false);
    if (command === COMMANDS.ffprobe) return new RunResult(0, "10\n", "", false);
    if (options?.timeoutMs !== undefined) timeouts.push(options.timeoutMs);
    const answered = pipeline(command, args, options);
    return answered ?? new RunResult(0, "", "", false);
  };

/** Write the file a GStreamer pipeline or ffmpeg names, so the service sees its output. */
const writeOutput = (args: string[]): void => {
  let output = "";
  for (const arg of args) if (arg.startsWith("location=")) output = arg.slice("location=".length);
  if (output.length === 0) output = args[args.length - 1] ?? "";
  writeFileSync(output, "aac");
};

describe("transcode", () => {
  it("finds a GStreamer AAC encoder at start and runs its pipeline", async () => {
    await withHome(async (home, { events, changed, timeouts }) => {
      let pipelineCommand = "";
      let pipelineArgs: string[] = [];
      const transcode = new Transcode({
        home,
        commands: COMMANDS,
        exists: (path) => path.startsWith("/usr/bin/") || existsSync(path),
        emit: (_name, value) => events.push(value as TranscodeProgress),
        library: { noteChanged: (paths) => { changed.push(...paths); return Promise.resolve(); } },
        run: fakeRunner("avenc_aac", (command, args) => {
          pipelineCommand = command;
          pipelineArgs = args;
          writeOutput(args);
          return null;
        }, timeouts),
      });
      await transcode.ready;
      assert.deepEqual(transcode.available(), { available: true, encoder: "avenc_aac" });
      const result = await transcode.transcodeAudio("Videos/in.mp4", "");
      assert.deepEqual(result, { path: "Videos/in-aac.mp4" });
      assert.equal(pipelineCommand, COMMANDS.gst);
      assert.ok(pipelineArgs.includes("qtdemux"));
      assert.ok(pipelineArgs.includes("avenc_aac"));
      assert.ok(pipelineArgs.includes("h264parse"));
      assert.ok(pipelineArgs.includes("faststart=true"));
      assert.equal(timeouts[0], timeoutFor(10000));
      assert.deepEqual(changed, ["Videos/in-aac.mp4"]);
      assert.deepEqual(events.map((event) => event.state), ["running", "done"]);
      assert.equal(events.at(-1)?.pct, 100);
    });
  });

  it("uses ffmpeg when GStreamer has no AAC encoder", async () => {
    await withHome(async (home, { timeouts }) => {
      let pipelineCommand = "";
      let pipelineArgs: string[] = [];
      const transcode = new Transcode({
        home,
        commands: COMMANDS,
        exists: (path) => path.startsWith("/usr/bin/") || existsSync(path),
        run: fakeRunner("none", (command, args) => {
          pipelineCommand = command;
          pipelineArgs = args;
          writeOutput(args);
          return null;
        }, timeouts),
      });
      await transcode.ready;
      assert.deepEqual(transcode.available(), { available: true, encoder: "ffmpeg" });
      await transcode.transcodeAudio("Videos/in.mp4", "Videos/out.mp4");
      assert.equal(pipelineCommand, COMMANDS.ffmpeg);
      assert.deepEqual(pipelineArgs.slice(pipelineArgs.indexOf("-c:v"), pipelineArgs.indexOf("-c:v") + 2), ["-c:v", "copy"]);
      assert.ok(pipelineArgs.includes("+faststart"));
    });
  });

  it("runs one transcode at a time", async () => {
    await withHome(async (home) => {
      let release: () => void = () => undefined;
      const waiting = new Promise<void>((settle) => { release = settle; });
      const transcode = new Transcode({
        home,
        commands: COMMANDS,
        exists: (path) => path.startsWith("/usr/bin/") || existsSync(path),
        run: async (command, args) => {
          if (command === COMMANDS.gstInspect) return new RunResult(args[0] === "avenc_aac" ? 0 : 1, "", "", false);
          if (command === COMMANDS.discoverer) return new RunResult(0, "Duration: 0:00:10.000000000\n", "", false);
          writeOutput(args);
          await waiting;
          return new RunResult(0, "", "", false);
        },
      });
      await transcode.ready;
      const first = transcode.transcodeAudio("Videos/in.mp4", "Videos/a.mp4");
      await assert.rejects(transcode.transcodeAudio("Videos/in.mp4", "Videos/b.mp4"), /already running/);
      release();
      await first;
    });
  });

  it("refuses a path outside the home", async () => {
    await withHome(async (home) => {
      const transcode = new Transcode({
        home,
        commands: COMMANDS,
        exists: (path) => path.startsWith("/usr/bin/") || existsSync(path),
        run: fakeRunner("avenc_aac", (_command, args) => {
          writeOutput(args);
          return null;
        }, []),
      });
      await transcode.ready;
      await assert.rejects(transcode.transcodeAudio("../outside.mp4", "Videos/out.mp4"), /invalid path/);
      await assert.rejects(transcode.transcodeAudio("/etc/passwd", "Videos/out.mp4"), /invalid path/);
    });
  });

  it("answers plainly when no encoder is installed", async () => {
    await withHome(async (home) => {
      const transcode = new Transcode({
        home,
        commands: COMMANDS,
        exists: () => false,
        run: async () => new RunResult(1, "", "", false),
      });
      await transcode.ready;
      assert.deepEqual(transcode.available(), {
        available: false,
        reason: "no transcoder is installed: GStreamer's gst-inspect-1.0 or ffmpeg is needed",
      });
      await assert.rejects(transcode.transcodeAudio("Videos/in.mp4", "Videos/out.mp4"), /no transcoder is installed/);
    });
  });

  it("names the default output beside the input", () => {
    assert.equal(defaultTranscodeOutput("Videos/Projects/a.mp4"), "Videos/Projects/a-aac.mp4");
    assert.equal(defaultTranscodeOutput("Videos/a.webm"), "Videos/a-aac.mp4");
  });
});
