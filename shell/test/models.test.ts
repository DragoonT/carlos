import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import type { SpeechModelProgress } from "../contract.ts";
import { SPEECH_MODELS, Transcribe, type SpeechModelSpec } from "../src/transcribe.ts";

const PARAKEET = "/usr/bin/parakeet-cli";
const WHISPER = "/usr/bin/whisper-cli";

const DATA = Buffer.from("a speech model, in a test: ".repeat(64));

const sha256 = (data: Buffer): string => createHash("sha256").update(data).digest("hex");

const spec = (overrides: Partial<SpeechModelSpec> = {}): SpeechModelSpec => ({
  engine: "parakeet",
  file: "ggml-parakeet-tdt-0.6b-v3-q4_0.bin",
  size: DATA.length,
  sha256: sha256(DATA),
  url: "https://example.test/speech/ggml-test.bin",
  package: "whisper.cpp",
  licence: "MIT",
  ...overrides,
});

/** A response body that hands `data` over in small chunks, optionally slowly. */
const bodyOf = (data: Buffer, slow = false) => {
  const chunks: Uint8Array[] = [];
  for (let at = 0; at < data.length; at += 16) chunks.push(new Uint8Array(data.subarray(at, at + 16)));
  let index = 0;
  return {
    getReader: () => ({
      read: async (): Promise<{ done: boolean; value?: Uint8Array }> => {
        if (slow) await new Promise<void>((settle) => setTimeout(settle, 10));
        if (index >= chunks.length) return { done: true };
        const value = chunks[index];
        index += 1;
        return { done: false, value };
      },
      cancel: async (): Promise<void> => undefined,
    }),
  };
};

const responseOf = (data: Buffer, status = 200, slow = false) => ({
  ok: status >= 200 && status < 300,
  status,
  body: bodyOf(data, slow),
});

const withRoot = async (run: (dir: string) => Promise<void>): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-models-"));
  try {
    await run(join(root, "state"));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const transcribeFor = (dir: string, options: { model?: SpeechModelSpec; fetch?: typeof fetch; freeSpace?: () => number | null; events?: SpeechModelProgress[] } = {}): Transcribe => {
  const model = options.model ?? spec();
  const exists = (path: string): boolean => path === PARAKEET || path === WHISPER || existsSync(path);
  return new Transcribe({
    home: dir,
    dir,
    library: { resolve: () => null, setTranscript: () => true },
    exists,
    commands: { parakeet: PARAKEET, whisper: WHISPER },
    backendPath: "",
    models: { parakeet: model },
    fetch: options.fetch,
    freeSpace: options.freeSpace ?? (() => 1024 * 1024 * 1024),
    run: async () => assert.fail("the engine does not run in this test"),
    emit: (event, value) => {
      if (event === "speechModel") options.events?.push(value as SpeechModelProgress);
    },
    nice: false,
  });
};

describe("the speech model", () => {
  it("downloads the model, reports progress and finds the engine without a restart", async () => {
    await withRoot(async (dir) => {
      const events: SpeechModelProgress[] = [];
      const seen: { url: string; headers: Record<string, string> }[] = [];
      const model = spec();
      const fetchLike = async (url: string, init: { headers?: Record<string, string> }) => {
        seen.push({ url, headers: init.headers ?? {} });
        return responseOf(DATA);
      };
      const transcribe = transcribeFor(dir, { model, fetch: fetchLike as unknown as typeof fetch, events });

      assert.equal(transcribe.modelState().model.present, false);
      assert.equal(transcribe.modelState().engine, "parakeet");
      assert.equal(transcribe.modelState().binary, true);
      assert.equal(transcribe.state().available, false);

      assert.equal(transcribe.downloadModel("parakeet"), true);
      await transcribe.idle();

      assert.equal(seen[0]?.url, model.url);
      assert.equal(seen[0]?.headers["range"], undefined);
      assert.ok(events.some((event) => event.state === "downloading"));
      assert.equal(events[events.length - 1]?.state, "done");
      assert.equal(events[events.length - 1]?.pct, 100);
      assert.equal(transcribe.modelState().model.present, true);
      assert.equal(transcribe.state().available, true);
      const target = join(dir, "models", "parakeet", model.file);
      assert.equal(sha256(readFileSync(target)), model.sha256);
    });
  });

  it("resumes a part with a Range request", async () => {
    await withRoot(async (dir) => {
      const model = spec();
      const partDir = join(dir, "models", "parakeet");
      mkdirSync(partDir, { recursive: true });
      const half = Math.floor(DATA.length / 2);
      writeFileSync(join(partDir, model.file + ".part"), DATA.subarray(0, half));
      const ranges: string[] = [];
      const fetchLike = async (_url: string, init: { headers?: Record<string, string> }) => {
        const range = init.headers?.["range"] ?? "";
        ranges.push(range);
        const from = range.startsWith("bytes=") ? Number(range.slice(6, range.length - 1)) : 0;
        return responseOf(DATA.subarray(from), from > 0 ? 206 : 200);
      };
      const transcribe = transcribeFor(dir, { model, fetch: fetchLike as unknown as typeof fetch });

      assert.equal(transcribe.downloadModel("parakeet"), true);
      await transcribe.idle();

      assert.deepEqual(ranges, ["bytes=" + String(half) + "-"]);
      assert.equal(readFileSync(join(dir, "models", "parakeet", model.file)).equals(DATA), true);
      assert.equal(transcribe.modelState().model.present, true);
    });
  });

  it("refuses a download whose hash does not match", async () => {
    await withRoot(async (dir) => {
      const events: SpeechModelProgress[] = [];
      const model = spec({ sha256: "0".repeat(64) });
      const fetchLike = async () => responseOf(DATA);
      const transcribe = transcribeFor(dir, { model, fetch: fetchLike as unknown as typeof fetch, events });

      assert.equal(transcribe.downloadModel("parakeet"), true);
      await transcribe.idle();

      const last = events[events.length - 1];
      assert.equal(last?.state, "failed");
      assert.match(last?.error ?? "", /SHA-256/);
      assert.equal(existsSync(join(dir, "models", "parakeet", model.file)), false);
      assert.equal(existsSync(join(dir, "models", "parakeet", model.file + ".part")), false);
      assert.equal(transcribe.modelState().model.present, false);
    });
  });

  it("cancels a download and keeps the part to resume", async () => {
    await withRoot(async (dir) => {
      const events: SpeechModelProgress[] = [];
      const model = spec();
      const fetchLike = async () => responseOf(DATA, 200, true);
      const transcribe = transcribeFor(dir, { model, fetch: fetchLike as unknown as typeof fetch, events });

      assert.equal(transcribe.downloadModel("parakeet"), true);
      assert.equal(transcribe.cancelDownload(), true);
      await transcribe.idle();

      const last = events[events.length - 1];
      assert.equal(last?.state, "cancelled");
      assert.equal(existsSync(join(dir, "models", "parakeet", model.file)), false);
      assert.equal(existsSync(join(dir, "models", "parakeet", model.file + ".part")), true);
      assert.equal(transcribe.modelState().downloading, null);
    });
  });

  it("refuses when the free space is the model plus the margin short", async () => {
    await withRoot(async (dir) => {
      const transcribe = transcribeFor(dir, { model: spec(), freeSpace: () => 1024 });
      assert.throws(() => transcribe.downloadModel("parakeet"), /not enough space/);
      assert.equal(transcribe.modelState().downloading, null);
    });
  });

  it("removes the model and makes the engine unavailable again", async () => {
    await withRoot(async (dir) => {
      const model = spec();
      const fetchLike = async () => responseOf(DATA);
      const transcribe = transcribeFor(dir, { model, fetch: fetchLike as unknown as typeof fetch });
      transcribe.downloadModel("parakeet");
      await transcribe.idle();
      assert.equal(transcribe.state().available, true);

      assert.equal(transcribe.removeModel(), true);
      assert.equal(transcribe.modelState().model.present, false);
      assert.equal(transcribe.state().available, false);
    });
  });

  it("names the real Hugging Face addresses and checks their hashes", () => {
    assert.match(SPEECH_MODELS.parakeet.url, /^https:\/\/huggingface\.co\/ggml-org\/parakeet-GGUF\//);
    assert.match(SPEECH_MODELS.whisper.url, /^https:\/\/huggingface\.co\/ggerganov\/whisper\.cpp\//);
    assert.equal(SPEECH_MODELS.parakeet.sha256.length, 64);
    assert.equal(SPEECH_MODELS.whisper.sha256.length, 64);
  });
});
