import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { RunResult, type Runner } from "../host/run.ts";
import { Transcribe, parseParakeet, parseWhisper, splitWav } from "../src/transcribe.ts";

const HASH = "0123456789abcdef01234567";
const PARAKEET = "/usr/bin/parakeet-cli";
const WHISPER = "/usr/bin/whisper-cli";
const PARAKEET_MODEL = "ggml-parakeet-tdt-0.6b-v3-q4_0.bin";
const WHISPER_MODEL = "ggml-base.bin";

const withRoot = async (run: (root: string, home: string, dir: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-transcribe-"));
  const home = join(root, "home");
  const dir = join(root, "state");
  mkdirSync(home, { recursive: true });
  mkdirSync(dir, { recursive: true });
  try {
    await run(root, home, dir);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

interface FakeLibrary {
  resolve: (hash: string) => string | null;
  setTranscript: (hash: string, transcript: unknown) => boolean;
}

const fakeLibrary = (path: string | null, saved: { value: unknown }): FakeLibrary => ({
  resolve: () => path,
  setTranscript: (_hash: string, transcript: unknown) => {
    saved.value = transcript;
    return true;
  },
});

const modelPath = (dir: string, engine: "parakeet" | "whisper"): string => join(dir, "models", engine, engine === "parakeet" ? PARAKEET_MODEL : WHISPER_MODEL);

const only = (paths: string[]): ((path: string) => boolean) => {
  const set = new Set(paths);
  return (path: string) => set.has(path);
};

const runnerThatFails: Runner = async () => new RunResult(1, "", "not used", false);

const wavHeader = (dataLength: number): Buffer => {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(36 + dataLength, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(16000, 24);
  header.writeUInt32LE(32000, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36, "ascii");
  header.writeUInt32LE(dataLength, 40);
  return header;
};

const silenceWav = (seconds: number): Buffer => {
  const data = Buffer.alloc(Math.round(seconds * 16000) * 2);
  return Buffer.concat([wavHeader(data.length), data]);
};

describe("finding the speech engine", () => {
  it("chooses parakeet-cli with a Parakeet model first", async () => {
    await withRoot(async (_root, home, dir) => {
      const model = modelPath(dir, "parakeet");
      const transcribe = new Transcribe({
        home,
        dir,
        library: fakeLibrary(join(home, "Music/a.wav"), { value: null }),
        exists: only([PARAKEET, WHISPER, model, modelPath(dir, "whisper")]),
        commands: { parakeet: PARAKEET, whisper: WHISPER },
        backendPath: "",
        run: runnerThatFails,
      });
      const state = transcribe.state();
      assert.equal(state.available, true);
      assert.equal(state.engine, "parakeet");
      assert.equal(state.model, PARAKEET_MODEL);
      assert.deepEqual(state.jobs, []);
    });
  });

  it("falls back to whisper-cli with a multilingual model", async () => {
    await withRoot(async (_root, home, dir) => {
      const model = modelPath(dir, "whisper");
      const transcribe = new Transcribe({
        home,
        dir,
        library: fakeLibrary(join(home, "Music/a.wav"), { value: null }),
        exists: only([PARAKEET, WHISPER, model]),
        commands: { parakeet: PARAKEET, whisper: WHISPER },
        backendPath: "",
        run: runnerThatFails,
      });
      const state = transcribe.state();
      assert.equal(state.available, true);
      assert.equal(state.engine, "whisper");
      assert.equal(state.model, WHISPER_MODEL);
    });
  });

  it("names what is missing when no engine is available", async () => {
    await withRoot(async (_root, home, dir) => {
      const none = new Transcribe({
        home,
        dir,
        library: fakeLibrary(join(home, "Music/a.wav"), { value: null }),
        exists: only([]),
        commands: { parakeet: PARAKEET, whisper: WHISPER },
        backendPath: "",
        run: runnerThatFails,
      });
      const missing = none.state();
      assert.equal(missing.available, false);
      assert.match(missing.reason ?? "", /no speech engine is installed/);
      assert.throws(() => none.start(HASH), /no speech engine is installed/);

      const noModel = new Transcribe({
        home,
        dir,
        library: fakeLibrary(join(home, "Music/a.wav"), { value: null }),
        exists: only([PARAKEET, WHISPER]),
        commands: { parakeet: PARAKEET, whisper: WHISPER },
        backendPath: "",
        run: runnerThatFails,
      });
      const state = noModel.state();
      assert.equal(state.available, false);
      assert.match(state.reason ?? "", /no Parakeet model/);
      assert.match(state.reason ?? "", /no multilingual Whisper model/);
    });
  });
});

describe("reading the engine's output", () => {
  it("reads parakeet-cli's segments and tokens, in centiseconds", () => {
    const output = [
      "And so, my fellow Americans.",
      "",
      "Segments (1):",
      'Segment 0: [0 -> 1101] "And so, my fellow Americans."',
      "Tokens [2]:",
      '  [ 0] id= 1976 frame=  3 dur_idx= 4 dur_val= 4 p=0.9996 plog=-15.6206 t0=  24 t1=  56 word_start=true "▁And"',
      '  [ 1] id=  547 frame=  7 dur_idx= 4 dur_val= 4 p=0.9999 plog=-18.7922 t0=  56 t1=  88 word_start=true "▁so"',
    ].join("\n");
    const parsed = parseParakeet(output);
    assert.equal(parsed.text, "And so, my fellow Americans.");
    assert.deepEqual(parsed.segments, [{ text: "And so, my fellow Americans.", start: 0, end: 11010 }]);
    assert.deepEqual(parsed.words, [
      { text: "And", start: 240, end: 560 },
      { text: "so", start: 560, end: 880 },
    ]);
  });

  it("reads whisper-cli's JSON, grouping tokens into words", () => {
    const parsed = parseWhisper({
      result: { language: "en" },
      transcription: [
        {
          offsets: { from: 0, to: 1200 },
          text: " Hello world.",
          tokens: [
            { text: " Hello", offsets: { from: 0, to: 500 } },
            { text: " world", offsets: { from: 500, to: 1200 } },
            { text: ".", offsets: { from: 1200, to: 1200 } },
          ],
        },
      ],
    });
    assert.equal(parsed.language, "en");
    assert.equal(parsed.text, "Hello world.");
    assert.deepEqual(parsed.segments, [{ text: "Hello world.", start: 0, end: 1200 }]);
    assert.deepEqual(parsed.words, [
      { text: "Hello", start: 0, end: 500 },
      { text: "world.", start: 500, end: 1200 },
    ]);
  });
});

describe("splitting the sound", () => {
  it("splits a WAV into chunks that each start where the last ended", () => {
    const chunks = splitWav(silenceWav(2.5), 1);
    assert.equal(chunks.length, 3);
    assert.deepEqual(
      chunks.map((chunk: { start: number; bytes: Buffer }): number => chunk.start),
      [0, 1, 2],
    );
    assert.equal(chunks[2]?.bytes.length, 44 + Math.round(0.5 * 16000) * 2);
  });
});

/** A runner that writes the test WAV for the extraction and answers each engine call. */
const engineRunner = (root: string, delayMs: number, result: (input: string) => RunResult, calls: { active: number; max: number }): Runner => {
  void root;
  return async (command, args) => {
    if (command === "gst-launch-1.0") {
      const output = String(args[args.length - 1] ?? "").replace(/^location=/, "");
      writeFileSync(output, silenceWav(2.5));
      return new RunResult(0, "", "", false);
    }
    calls.active += 1;
    calls.max = Math.max(calls.max, calls.active);
    await new Promise<void>((settle) => {
      setTimeout(settle, delayMs);
    });
    calls.active -= 1;
    const at = args.indexOf("-f");
    return result(at >= 0 ? String(args[at + 1] ?? "") : "");
  };
};

const parakeetTranscribe = (home: string, dir: string, library: FakeLibrary, run: Runner, chunkSeconds = 1): Transcribe => {
  const model = modelPath(dir, "parakeet");
  const known = only([PARAKEET, model]);
  return new Transcribe({
    home,
    dir,
    library,
    exists: (path: string) => known(path) || existsSync(path),
    commands: { parakeet: PARAKEET, whisper: WHISPER, gst: "gst-launch-1.0", nice: "/usr/bin/nice" },
    backendPath: "",
    chunkSeconds,
    nice: false,
    run,
  });
};

describe("the transcription queue", () => {
  it("shifts each chunk's times by its start and writes the sidecar", async () => {
    await withRoot(async (_root, home, dir) => {
      const saved: { value: unknown } = { value: null };
      const calls = { active: 0, max: 0 };
      const run = engineRunner(home, 0, () => new RunResult(0, "", 'Segment 0: [0 -> 100] "hello"\n', false), calls);
      const transcribe = parakeetTranscribe(home, dir, fakeLibrary(join(home, "Music/a.wav"), saved), run);
      const { id } = transcribe.start(HASH);
      await transcribe.idle();
      const job = transcribe.state().jobs.find((entry) => entry.id === id);
      assert.equal(job?.state, "done");
      assert.equal(job?.pct, 100);
      const transcript = saved.value as {
        text: string;
        engine: string;
        model: string;
        segments: { text: string; start: number; end: number }[];
        words: unknown[];
      };
      assert.equal(transcript.engine, "parakeet");
      assert.equal(transcript.model, PARAKEET_MODEL);
      assert.equal(transcript.text, "hello hello hello");
      assert.deepEqual(
        transcript.segments.map((segment): number => segment.start),
        [0, 1000, 2000],
      );
    });
  });

  it("runs one job at a time", async () => {
    await withRoot(async (_root, home, dir) => {
      const library: FakeLibrary = {
        resolve: () => join(home, "Music/a.wav"),
        setTranscript: () => true,
      };
      const calls = { active: 0, max: 0 };
      const run = engineRunner(home, 15, () => new RunResult(0, "", 'Segment 0: [0 -> 100] "hi"\n', false), calls);
      const transcribe = parakeetTranscribe(home, dir, library, run);
      transcribe.start(HASH);
      transcribe.start("fedcba9876543210fedcba98");
      await transcribe.idle();
      assert.equal(calls.max, 1);
      const jobs = transcribe.state().jobs;
      assert.equal(jobs.length, 2);
      assert.ok(jobs.every((job) => job.state === "done"));
    });
  });

  it("cancels a job still waiting in the queue", async () => {
    await withRoot(async (_root, home, dir) => {
      const saved: { value: unknown } = { value: null };
      const library: FakeLibrary = {
        resolve: () => join(home, "Music/a.wav"),
        setTranscript: (_hash: string, transcript: unknown) => {
          saved.value = transcript;
          return true;
        },
      };
      const calls = { active: 0, max: 0 };
      const run = engineRunner(home, 20, () => new RunResult(0, "", 'Segment 0: [0 -> 100] "hi"\n', false), calls);
      const transcribe = parakeetTranscribe(home, dir, library, run);
      const first = transcribe.start(HASH);
      const second = transcribe.start("fedcba9876543210fedcba98");
      assert.equal(transcribe.cancel(second.id), true);
      await transcribe.idle();
      const jobs = transcribe.state().jobs;
      assert.equal(jobs.find((job) => job.id === first.id)?.state, "done");
      const cancelled = jobs.find((job) => job.id === second.id);
      assert.equal(cancelled?.state, "failed");
      assert.equal(cancelled?.reason, "cancelled");
    });
  });

  it("refuses an item the library does not have", async () => {
    await withRoot(async (_root, home, dir) => {
      const transcribe = parakeetTranscribe(home, dir, fakeLibrary(null, { value: null }), runnerThatFails);
      assert.throws(() => transcribe.start(HASH), /no such asset/);
    });
  });
});
