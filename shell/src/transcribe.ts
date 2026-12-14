/**
 * @file Speech to text as a service: a library item's sound becomes a time-stamped transcript,
 * kept as the library's transcript sidecar (`transcribeItem`, `transcribeCancel`,
 * `transcribeState`, the `transcribe` event). The engine is found at start: Parakeet TDT 0.6B v3
 * through whisper.cpp's `parakeet-cli` (the choice measured on the phone) with a ggml model under
 * `<state>/models/parakeet`, else `whisper-cli` with a multilingual ggml model under
 * `<state>/models/whisper`, else nothing is available and the reason names what is missing. No
 * model is downloaded here.
 *
 * One job runs at a time; the others wait. The item's sound is extracted to 16 kHz mono WAV with
 * GStreamer, split into chunks the engine handles, each chunk is run, its words and segments are
 * shifted by the chunk's start and merged, and the transcript is written with
 * `library.setTranscript`. The engine runs at low priority (`nice`), and suspend is held while a
 * job runs, as a workout or a screen recording holds it.
 */
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { tmpdir } from "node:os";
import type { TranscribeJob, TranscribeState } from "../contract.ts";
import { numberOf, recordOf, textOf } from "../host/check.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { defineService, method, type Service } from "../host/service.ts";
import { holdSuspend, type SuspendHold } from "./suspend.ts";

/** What the service needs from the media library: an item's file, and its transcript sidecar. */
export interface TranscriptLibrary {
  resolve(hash: string): string | null;
  setTranscript(hash: string, transcript: unknown): boolean;
}

export type EngineKind = "parakeet" | "whisper";

/** The speech engine found at start. */
export interface Engine {
  kind: EngineKind;
  command: string;
  /** The model file. */
  model: string;
  /** The model file's name, kept in the transcript. */
  modelName: string;
  /** `GGML_BACKEND_PATH`, when the CPU backend must be named. */
  backendPath: string;
}

export interface TranscribeOptions {
  /** The person's home; a library item's path is under it. */
  home: string;
  /** The state folder; the models live under `<dir>/models` and the sidecars in the library's. */
  dir: string;
  library: TranscriptLibrary;
  emit?: (event: string, value: unknown) => void;
  now?: () => number;
  run?: Runner;
  /** Whether a path is there; `/usr/bin` in a test. */
  exists?: (path: string) => boolean;
  /** The commands, when they are somewhere else. */
  commands?: { parakeet?: string; whisper?: string; gst?: string; nice?: string };
  /** The ggml CPU backend to name, overriding the one found under `/usr/lib`. */
  backendPath?: string;
  /** How long each chunk is, in seconds; the engine handles about this much well. */
  chunkSeconds?: number;
  /** Run the engine through `nice`; a test turns it off. */
  nice?: boolean;
  /** Where the temporary chunk files go. */
  tempDir?: () => string;
  hold?: (why: string) => SuspendHold;
  log?: (text: string) => void;
}

export interface TranscriptWord {
  text: string;
  start: number;
  end: number;
}

export interface TranscriptSegment {
  text: string;
  start: number;
  end: number;
}

export interface ParsedTranscript {
  text: string;
  words: TranscriptWord[];
  segments: TranscriptSegment[];
  language: string;
}

/** How long one chunk is: Parakeet and Whisper both take a short stretch around this well. */
export const DEFAULT_CHUNK_SECONDS = 30;
/** The sample rate and shape the sound is extracted to. */
const SAMPLE_RATE = 16000;
/** How long extraction or one engine run may take before it is killed. */
const EXTRACT_TIMEOUT_MS = 10 * 60 * 1000;
const ENGINE_TIMEOUT_MS = 5 * 60 * 1000;
/** The completed jobs the queue keeps, beside the queued and running ones. */
const MAX_JOBS = 20;

const PARAKEET_MODELS = [
  "ggml-parakeet-tdt-0.6b-v3-q4_0.bin",
  "ggml-parakeet-tdt-0.6b-v3-q8_0.bin",
  "ggml-parakeet-tdt-0.6b-v3.bin",
];
const WHISPER_MODELS = [
  "ggml-base.bin",
  "ggml-small.bin",
  "ggml-medium.bin",
  "ggml-base-q5_1.bin",
  "ggml-small-q5_1.bin",
];
const BACKEND_DIRS = ["/usr/lib", "/usr/lib/whisper.cpp", "/usr/local/lib"];

const DEFAULT_COMMANDS = {
  parakeet: "parakeet-cli",
  whisper: "whisper-cli",
  gst: "gst-launch-1.0",
  nice: "nice",
};

/** A command on the path, or a path that is there. */
const isThere = (command: string, exists: (path: string) => boolean): boolean => {
  if (command.includes("/")) return exists(command);
  const path = process.env["PATH"] ?? "";
  for (const dir of path.split(":")) if (dir.length > 0 && exists(join(dir, command))) return true;
  return false;
};

/** The first model file that is there, as an absolute path, or "". */
const findModel = (exists: (path: string) => boolean, dirs: string[], names: string[]): string => {
  for (const dir of dirs) {
    for (const name of names) {
      const path = join(dir, name);
      if (exists(path)) return path;
    }
  }
  return "";
};

/** The ggml CPU backend to name, preferring the armv8.2_2 variant the phone's A76 supports. */
const findBackendPath = (dirs: string[]): string => {
  for (const dir of dirs) {
    let names: string[];
    try {
      names = readdirSync(dir);
    } catch {
      continue;
    }
    names.sort((a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0));
    let first = "";
    for (const name of names) {
      if (!name.startsWith("libggml-cpu") || !name.endsWith(".so")) continue;
      if (name.indexOf("armv8.2_2") >= 0) return join(dir, name);
      if (first.length === 0) first = join(dir, name);
    }
    if (first.length > 0) return first;
  }
  return "";
};

const engineReason = (
  parakeetCommand: boolean,
  whisperCommand: boolean,
  parakeetModel: boolean,
  whisperModel: boolean,
  modelDir: string,
): string => {
  if (!parakeetCommand && !whisperCommand) {
    return "no speech engine is installed: parakeet-cli (whisper.cpp 1.9 or newer) or whisper-cli is needed";
  }
  const missing: string[] = [];
  if (!parakeetCommand) missing.push("parakeet-cli is not installed");
  else if (!parakeetModel)
    missing.push("no Parakeet model is in " + join(modelDir, "parakeet") + " (" + PARAKEET_MODELS[0] + ")");
  if (!whisperCommand) missing.push("whisper-cli is not installed");
  else if (!whisperModel)
    missing.push("no multilingual Whisper model is in " + join(modelDir, "whisper") + " (" + WHISPER_MODELS[0] + ")");
  return missing.join(", and ");
};

/** A WAV file's data chunk and its format. */
interface WavData {
  offset: number;
  length: number;
  channels: number;
  rate: number;
  bits: number;
}

/** The data chunk of a RIFF/WAVE file, or null when it is not one. */
const wavData = (data: Buffer): WavData | null => {
  if (data.length < 12) return null;
  if (data.toString("ascii", 0, 4) !== "RIFF" || data.toString("ascii", 8, 12) !== "WAVE") return null;
  let channels = 1;
  let rate = SAMPLE_RATE;
  let bits = 16;
  let offset = -1;
  let length = 0;
  let at = 12;
  while (at + 8 <= data.length) {
    const id = data.toString("ascii", at, at + 4);
    const size = data.readUInt32LE(at + 4);
    const body = at + 8;
    if (id === "fmt " && body + 16 <= data.length) {
      channels = Math.max(1, data.readUInt16LE(body + 2));
      rate = Math.max(1, data.readUInt32LE(body + 4));
      bits = data.readUInt16LE(body + 14);
    } else if (id === "data") {
      offset = body;
      length = Math.min(size, data.length - body);
      break;
    }
    at = body + size + (size % 2);
  }
  if (offset < 0) return null;
  return { offset, length, channels, rate, bits: bits > 0 ? bits : 16 };
};

/** A canonical 44-byte PCM WAV header for a data chunk of this length. */
const wavHeader = (channels: number, rate: number, bits: number, dataLength: number): Buffer => {
  const blockAlign = channels * Math.max(1, Math.floor(bits / 8));
  const byteRate = rate * blockAlign;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(36 + dataLength, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bits, 34);
  header.write("data", 36, "ascii");
  header.writeUInt32LE(dataLength, 40);
  return header;
};

/** A chunk of the sound: where it starts, in seconds, and a WAV file of its samples. */
export interface WavChunk {
  start: number;
  bytes: Buffer;
}

/** Split a 16 kHz mono WAV into chunks of `seconds`, each a WAV file of its own. */
export const splitWav = (data: Buffer, seconds: number): WavChunk[] => {
  const info = wavData(data);
  if (info === null) return [];
  const frame = Math.max(1, info.channels * Math.max(1, Math.floor(info.bits / 8)));
  const secondsPerByte = 1 / (frame * info.rate);
  const wanted = Math.max(1, seconds);
  const chunkBytes = Math.max(frame, Math.round((wanted * frame * info.rate) / frame) * frame);
  const chunks: WavChunk[] = [];
  let at = 0;
  while (at < info.length) {
    const size = Math.min(chunkBytes, info.length - at);
    const body = data.subarray(info.offset + at, info.offset + at + size);
    chunks.push({
      start: at * secondsPerByte,
      bytes: Buffer.concat([wavHeader(info.channels, info.rate, info.bits, size), body]),
    });
    at += size;
  }
  return chunks;
};

/** The text in a quoted token, unescaping a quote or a backslash. */
const unquote = (value: string): string => value.replace(/\\"/g, '"').replace(/\\\\/g, "\\");

/**
 * `parakeet-cli -ps`'s segments and tokens, read from its output. Segment lines carry centiseconds
 * (`[0 -> 1101]` is 11.01 s); token lines carry `t0`/`t1` in the same unit, and a word starts where
 * `word_start=true` appears. Times come back in milliseconds.
 */
export const parseParakeet = (output: string): ParsedTranscript => {
  const segments: TranscriptSegment[] = [];
  const words: TranscriptWord[] = [];
  let current: TranscriptWord | null = null;
  const pushCurrent = (): void => {
    if (current !== null) {
      const text = current.text.trim();
      if (text.length > 0) words.push({ text, start: current.start, end: current.end });
    }
    current = null;
  };
  for (const line of output.split(/\r?\n/)) {
    const segment = /^Segment\s+\d+:\s*\[(\d+)\s*->\s*(\d+)\]\s*"(.*)"\s*$/.exec(line);
    if (segment !== null) {
      const start = Number(segment[1]) * 10;
      const end = Number(segment[2]) * 10;
      const text = unquote(segment[3] ?? "").trim();
      segments.push({ text, start, end });
      continue;
    }
    if (!/^\s*\[\s*\d+\]/.test(line)) continue;
    const t0 = /t0=\s*(\d+)/.exec(line);
    const t1 = /t1=\s*(\d+)/.exec(line);
    const started = /word_start=(\w+)/.exec(line);
    const text = /"([^"]*)"\s*$/.exec(line);
    if (t0 === null || t1 === null || text === null) continue;
    const start = Number(t0[1]) * 10;
    const end = Number(t1[1]) * 10;
    const wordStart = started !== null && started[1] === "true";
    const piece = unquote(text[1] ?? "").split("▁").join(" ");
    if (wordStart && current !== null) pushCurrent();
    if (current === null) current = { text: piece, start, end };
    else {
      current.text += piece;
      current.end = end;
    }
  }
  pushCurrent();
  const texts: string[] = [];
  for (const segment of segments) if (segment.text.length > 0) texts.push(segment.text);
  let body = texts.join(" ").trim();
  if (body.length === 0) {
    const pieces: string[] = [];
    for (const word of words) pieces.push(word.text.trim());
    body = pieces.join(" ").trim();
  }
  if (body.length === 0) body = output.trim();
  return { text: body, words, segments, language: "" };
};

interface Token {
  text: string;
  start: number;
  end: number;
}

/** Words from Whisper's tokens, joining subwords until a token starts with a space. */
const wordsFromTokens = (tokens: Token[]): TranscriptWord[] => {
  const words: TranscriptWord[] = [];
  let current: TranscriptWord | null = null;
  for (const token of tokens) {
    if (token.text.length === 0) continue;
    if (token.text.startsWith("[_")) continue;
    const begins = token.text.startsWith(" ");
    if (begins && current !== null) {
      words.push(current);
      current = null;
    }
    const piece = begins ? token.text.slice(1) : token.text;
    if (current === null) current = { text: piece, start: token.start, end: token.end };
    else {
      current.text += piece;
      current.end = token.end;
    }
  }
  if (current !== null) words.push(current);
  return words;
};

/** Words spread evenly over a segment, for Whisper's JSON without tokens. */
const wordsFromSegment = (segment: TranscriptSegment): TranscriptWord[] => {
  const pieces = segment.text.split(/\s+/).filter((piece: string): boolean => piece.length > 0);
  const words: TranscriptWord[] = [];
  if (pieces.length === 0) return words;
  const span = Math.max(0, segment.end - segment.start) / pieces.length;
  for (let i = 0; i < pieces.length; i += 1) {
    words.push({
      text: pieces[i] ?? "",
      start: Math.round(segment.start + span * i),
      end: Math.round(segment.start + span * (i + 1)),
    });
  }
  return words;
};

/**
 * `whisper-cli -ojf`'s JSON, read: each segment's text and offsets in milliseconds, and its tokens
 * grouped into words. A file without tokens gets words spread over each segment.
 */
export const parseWhisper = (value: unknown): ParsedTranscript => {
  const root = recordOf(value) ?? {};
  const segments: TranscriptSegment[] = [];
  const words: TranscriptWord[] = [];
  const parts: string[] = [];
  const list = root["transcription"];
  if (Array.isArray(list)) {
    const entries = list as unknown[];
    for (const entry of entries) {
      const record = recordOf(entry);
      if (record === null) continue;
      const offsets = recordOf(record["offsets"]) ?? {};
      const start = numberOf(offsets, "from", 0);
      const end = numberOf(offsets, "to", start);
      const text = textOf(record, "text").trim();
      const segment: TranscriptSegment = { text, start, end };
      segments.push(segment);
      if (text.length > 0) parts.push(text);
      const tokens: Token[] = [];
      const tokenList = record["tokens"];
      if (Array.isArray(tokenList)) {
        for (const token of tokenList as unknown[]) {
          const item = recordOf(token);
          if (item === null) continue;
          const tokenOffsets = recordOf(item["offsets"]) ?? {};
          tokens.push({
            text: textOf(item, "text"),
            start: numberOf(tokenOffsets, "from", start),
            end: numberOf(tokenOffsets, "to", start),
          });
        }
      }
      const segmentWords = tokens.length > 0 ? wordsFromTokens(tokens) : wordsFromSegment(segment);
      for (const word of segmentWords) words.push(word);
    }
  }
  const result = recordOf(root["result"]) ?? {};
  return { text: parts.join(" ").trim(), words, segments, language: textOf(result, "language") };
};

class Job {
  id: string;
  hash: string;
  state: "queued" | "running" | "done" | "failed";
  pct: number;
  reason: string;
  cancelled: boolean;

  constructor(id: string, hash: string) {
    this.id = id;
    this.hash = hash;
    this.state = "queued";
    this.pct = 0;
    this.reason = "";
    this.cancelled = false;
  }

  view(): TranscribeJob {
    const value: TranscribeJob = { id: this.id, hash: this.hash, state: this.state, pct: this.pct };
    if (this.reason.length > 0) value.reason = this.reason;
    return value;
  }
}

export class Transcribe {
  private dir: string;
  private library: TranscriptLibrary;
  private emit: (event: string, value: unknown) => void;
  private clock: () => number;
  private runner: Runner;
  private exists: (path: string) => boolean;
  private commands: { parakeet: string; whisper: string; gst: string; nice: string };
  private chunkSeconds: number;
  private useNice: boolean;
  private makeTemp: () => string;
  private hold: (why: string) => SuspendHold;
  private log: (text: string) => void;
  private engine: Engine | null;
  private reason: string;
  private jobs: Job[];
  private running: boolean;

  constructor(options: TranscribeOptions) {
    this.dir = options.dir;
    this.library = options.library;
    this.emit = options.emit ?? (() => undefined);
    this.clock = options.now ?? (() => Date.now());
    this.runner = options.run ?? defaultRun;
    this.exists = options.exists ?? ((path: string) => existsSync(path));
    this.commands = {
      parakeet: options.commands?.parakeet ?? DEFAULT_COMMANDS.parakeet,
      whisper: options.commands?.whisper ?? DEFAULT_COMMANDS.whisper,
      gst: options.commands?.gst ?? DEFAULT_COMMANDS.gst,
      nice: options.commands?.nice ?? DEFAULT_COMMANDS.nice,
    };
    this.chunkSeconds = options.chunkSeconds ?? DEFAULT_CHUNK_SECONDS;
    this.useNice = options.nice ?? true;
    this.makeTemp = options.tempDir ?? (() => mkdtempSync(join(tmpdir(), "carlos-transcribe-")));
    this.hold = options.hold ?? ((why: string) => holdSuspend(why));
    this.log = options.log ?? ((text: string) => process.stderr.write("carlos-shell: " + text + "\n"));
    this.jobs = [];
    this.running = false;
    const modelDir = join(this.dir, "models");
    const parakeetCommand = isThere(this.commands.parakeet, this.exists);
    const whisperCommand = isThere(this.commands.whisper, this.exists);
    const parakeetModel = findModel(this.exists, [join(modelDir, "parakeet"), modelDir], PARAKEET_MODELS);
    const whisperModel = findModel(this.exists, [join(modelDir, "whisper"), modelDir], WHISPER_MODELS);
    const backend = options.backendPath ?? findBackendPath(BACKEND_DIRS);
    this.engine = null;
    if (parakeetCommand && parakeetModel.length > 0) {
      this.engine = { kind: "parakeet", command: this.commands.parakeet, model: parakeetModel, modelName: basename(parakeetModel), backendPath: backend };
    } else if (whisperCommand && whisperModel.length > 0) {
      this.engine = { kind: "whisper", command: this.commands.whisper, model: whisperModel, modelName: basename(whisperModel), backendPath: backend };
    }
    this.reason = this.engine === null ? engineReason(parakeetCommand, whisperCommand, parakeetModel.length > 0, whisperModel.length > 0, modelDir) : "";
  }

  /** Whether a speech engine and its model are there, and what is missing when not. */
  available(): { available: boolean; reason?: string } {
    if (this.engine !== null) return { available: true };
    return { available: false, reason: this.reason };
  }

  /** The queue: whether an engine is there, which one, and each job's state. */
  state(): TranscribeState {
    const jobs: TranscribeJob[] = [];
    for (const job of this.jobs) jobs.push(job.view());
    const value: TranscribeState = { available: this.engine !== null, jobs };
    if (this.engine === null && this.reason.length > 0) value.reason = this.reason;
    if (this.engine !== null) {
      value.engine = this.engine.kind;
      value.model = this.engine.modelName;
    }
    return value;
  }

  /** Queue a library item for transcription; answers the job's id. */
  start(hash: string): { id: string } {
    if (this.engine === null) throw new Error(this.reason.length > 0 ? this.reason : "transcription is not available");
    if (this.library.resolve(hash) === null) throw new Error("no such asset");
    for (const job of this.jobs) {
      if (job.hash === hash && (job.state === "queued" || job.state === "running")) return { id: job.id };
    }
    const job = new Job(this.newId(), hash);
    this.jobs.push(job);
    this.trim();
    this.emitJob(job);
    void this.pump();
    return { id: job.id };
  }

  /** Cancel a queued job now, or a running one at its next step. */
  cancel(id: string): boolean {
    for (const job of this.jobs) {
      if (job.id !== id) continue;
      if (job.state === "queued") {
        job.cancelled = true;
        job.state = "failed";
        job.reason = "cancelled";
        this.emitJob(job);
        return true;
      }
      if (job.state === "running") {
        job.cancelled = true;
        job.reason = "cancelled";
        return true;
      }
      return false;
    }
    return false;
  }

  /** Wait until the queue is empty; a test uses it. */
  async idle(): Promise<void> {
    for (;;) {
      if (!this.running && this.nextQueued() === null) return;
      await new Promise<void>((settle) => {
        setTimeout(settle, 5);
      });
    }
  }

  private newId(): string {
    return "transcribe-" + this.clock().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }

  private trim(): void {
    if (this.jobs.length <= MAX_JOBS) return;
    const kept: Job[] = [];
    let excess = this.jobs.length - MAX_JOBS;
    for (const job of this.jobs) {
      if (excess > 0 && job.state !== "queued" && job.state !== "running") {
        excess -= 1;
        continue;
      }
      kept.push(job);
    }
    this.jobs = kept;
  }

  private nextQueued(): Job | null {
    for (const job of this.jobs) if (job.state === "queued") return job;
    return null;
  }

  private emitJob(job: Job): void {
    this.emit("transcribe", job.view());
  }

  /** Start the next queued job, one at a time. */
  private async pump(): Promise<void> {
    if (this.running) return;
    const job = this.nextQueued();
    if (job === null) return;
    this.running = true;
    job.state = "running";
    job.pct = 0;
    this.emitJob(job);
    const hold = this.hold("the library is being transcribed");
    try {
      const transcript = await this.runJob(job);
      if (job.cancelled) throw new Error("cancelled");
      this.library.setTranscript(job.hash, transcript);
      job.state = "done";
      job.pct = 100;
      this.emitJob(job);
    } catch (error) {
      job.state = "failed";
      if (job.cancelled) job.reason = "cancelled";
      else job.reason = error instanceof Error ? error.message : String(error);
      if (job.reason.length === 0) job.reason = "transcription failed";
      this.emitJob(job);
    } finally {
      hold.release();
      this.running = false;
      void this.pump();
    }
  }

  /** Extract, split, run each chunk and merge: the job's transcript sidecar. */
  private async runJob(job: Job): Promise<Record<string, unknown>> {
    const engine = this.engine;
    if (engine === null) throw new Error(this.reason);
    const path = this.library.resolve(job.hash);
    if (path === null) throw new Error("the item's file is gone");
    const temp = this.makeTemp();
    try {
      const wav = join(temp, "audio.wav");
      await this.extract(path, wav);
      const chunks = splitWav(readFileSync(wav), this.chunkSeconds);
      if (chunks.length === 0) throw new Error("the sound is empty");
      const words: TranscriptWord[] = [];
      const segments: TranscriptSegment[] = [];
      const texts: string[] = [];
      let language = "";
      for (let index = 0; index < chunks.length; index += 1) {
        if (job.cancelled) throw new Error("cancelled");
        const chunk = chunks[index];
        if (chunk === undefined) continue;
        const file = join(temp, "chunk-" + String(index).padStart(4, "0") + ".wav");
        writeFileSync(file, chunk.bytes);
        const parsed = await this.runEngine(engine, file);
        if (language.length === 0 && parsed.language.length > 0) language = parsed.language;
        const offset = Math.round(chunk.start * 1000);
        for (const word of parsed.words) words.push({ text: word.text, start: word.start + offset, end: word.end + offset });
        for (const segment of parsed.segments) segments.push({ text: segment.text, start: segment.start + offset, end: segment.end + offset });
        if (parsed.text.length > 0) texts.push(parsed.text);
        job.pct = Math.min(99, Math.round(((index + 1) / chunks.length) * 100));
        this.emitJob(job);
      }
      const transcript: Record<string, unknown> = {
        text: texts.join(" ").trim(),
        words,
        segments,
        engine: engine.kind,
        model: engine.modelName,
      };
      if (language.length > 0) transcript["language"] = language;
      return transcript;
    } finally {
      try {
        rmSync(temp, { recursive: true, force: true });
      } catch {
        this.log("could not remove " + temp);
      }
    }
  }

  /** The sound as 16 kHz mono WAV, through GStreamer. */
  private async extract(input: string, output: string): Promise<void> {
    const args = [
      "-q",
      "filesrc",
      "location=" + input,
      "!",
      "decodebin",
      "!",
      "audioconvert",
      "!",
      "audioresample",
      "!",
      "audio/x-raw,rate=" + String(SAMPLE_RATE) + ",channels=1",
      "!",
      "wavenc",
      "!",
      "filesink",
      "location=" + output,
    ];
    const result = await this.runner(this.commands.gst, args, { timeoutMs: EXTRACT_TIMEOUT_MS });
    if (result.code !== 0 || !this.exists(output)) {
      const why = result.stderr.trim();
      throw new Error("the sound could not be read" + (why.length > 0 ? ": " + why.slice(-300) : ""));
    }
  }

  /** One chunk through the engine, parsed; the engine runs through `nice`. */
  private async runEngine(engine: Engine, file: string): Promise<ParsedTranscript> {
    const env: Record<string, string> = {};
    if (engine.backendPath.length > 0) env["GGML_BACKEND_PATH"] = engine.backendPath;
    let command = engine.command;
    let args: string[];
    if (engine.kind === "parakeet") {
      args = ["-m", engine.model, "-t", "4", "-ps", "-f", file];
    } else {
      args = ["-m", engine.model, "-f", file, "-ojf", "-of", file.slice(0, file.length - 4), "-l", "auto", "-np"];
    }
    if (this.useNice && isThere(this.commands.nice, this.exists)) {
      args = ["-n", "10", command, ...args];
      command = this.commands.nice;
    }
    const result = await this.runner(command, args, { timeoutMs: ENGINE_TIMEOUT_MS, env });
    if (result.code !== 0) {
      const why = result.stderr.trim();
      throw new Error("the speech engine failed" + (why.length > 0 ? ": " + why.slice(-300) : ""));
    }
    if (engine.kind === "parakeet") return parseParakeet(result.stdout + "\n" + result.stderr);
    const jsonFile = file.slice(0, file.length - 4) + ".json";
    let value: unknown = null;
    try {
      value = JSON.parse(readFileSync(jsonFile, "utf8")) as unknown;
    } catch {
      throw new Error("the speech engine wrote no transcript");
    }
    return parseWhisper(value);
  }
}

export const transcribeService = (transcribe: Transcribe): Service =>
  defineService({
    name: "transcribe",
    methods: [
      method("transcribeItem", ["string"], (args) => transcribe.start(args.str(0))),
      method("transcribeCancel", ["string"], (args) => transcribe.cancel(args.str(0))),
      method("transcribeState", [], () => transcribe.state()),
    ],
    events: ["transcribe"],
  });
