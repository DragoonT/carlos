/**
 * @file Converted copies of media Chromium cannot show: every conversion carlOS makes is an entry
 * in `CONVERSIONS`, and a copy lives under `<state>/library/playable/<hash>.<ext>`. An HEVC (or
 * other unsupported) video becomes a fragmented H.264 MP4 with ffmpeg; an HEIC/HEIF picture
 * becomes a JPEG with heif-dec. Jobs run one at a time; a newly asked hash goes to the front of
 * the queue; a video's timeout grows with its duration; a failed hash is not tried again until
 * the next start. The folder is kept under a size cap by dropping the least recently served
 * copies.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import type { LibraryKind } from "../contract.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import type { Library } from "./library.ts";

/** The default cap on the playable-copies folder: 2 GiB. */
export const PLAYABLE_MAX_BYTES = 2 * 1024 * 1024 * 1024;
/** A job always has this long, whatever the video's length. */
const TIMEOUT_FLOOR_MS = 60000;
/** Beyond the floor, each second of video buys this much more time. */
const TIMEOUT_PER_SECOND_MS = 6000;
/** A job's timeout keeps this much room for the last pass. */
const TIMEOUT_MARGIN_MS = 30000;
/** How long a picture decode may take before it is killed. */
const PICTURE_TIMEOUT_MS = 60000;
/** The longest side of a playable copy, in pixels. */
const MAX_LONG_SIDE = 1920;
/** The scale filter: the longer side at most 1920, aspect kept, even dimensions, never upscaled. */
export const PLAYABLE_SCALE =
  "scale=w='if(gt(iw,ih),min(iw," +
  String(MAX_LONG_SIDE) +
  "),-2)':h='if(gt(iw,ih),-2,min(ih," +
  String(MAX_LONG_SIDE) +
  "))'";

/** Whether Chromium can play a codec named by `gst-discoverer-1.0`; "" is unknown and left alone. */
export const playableCodec = (codec: string): boolean => {
  const value = codec.trim().toLowerCase();
  if (value.length === 0) return true;
  if (value.includes("h.264") || value.includes("avc")) return true;
  if (value.includes("vp8") || value.includes("vp9")) return true;
  if (value.includes("av1")) return true;
  if (value.includes("theora")) return true;
  return false;
};

/** How long a job of this video may take before it is killed. */
export const playableTimeoutMs = (durationMs: number): number =>
  TIMEOUT_FLOOR_MS + Math.round((Math.max(0, durationMs) / 1000) * TIMEOUT_PER_SECOND_MS) + TIMEOUT_MARGIN_MS;

/** What a conversion looks at: the source item's kind, extension, codec and length. */
export interface PlayableSource {
  kind: LibraryKind;
  ext: string;
  path: string;
  codec: string;
  duration: number;
}

/** One format carlOS converts into what Chromium shows. */
export interface Conversion {
  /** A name for the conversion, for tests and logs. */
  id: string;
  /** The items it applies to, by kind, extension and/or codec. */
  matches: (source: PlayableSource) => boolean;
  /** The extension of the copy it makes, without the dot. */
  targetExt: string;
  /** The MIME type of the copy it makes. */
  targetMime: string;
  /** The tool that makes the copy. */
  command: string;
  /** The tool's arguments for a source, the temporary target and, when it reports progress, the progress file. */
  args: (source: string, target: string, progress: string) => string[];
  /** Whether the tool reports progress in a file beside the copy. */
  progress: boolean;
  /** Whether the copy can be streamed while it is still being written. */
  streamable: boolean;
  /** How long a job of this source may take before it is killed. */
  timeoutMs: (durationMs: number) => number;
}

/** A progress report parsed from ffmpeg's `-progress` file. */
export interface PlayableProgress {
  /** How far ffmpeg has encoded, in ms. */
  converted: number;
  /** The encoding speed, as a multiple of real time; 0 when unknown. */
  speed: number;
}

/** A video's place in the playable-copy pipeline, with how far its conversion has got. */
export interface PlayableStatus {
  /** `native` plays as it is, `ready` has a finished copy, `converting` is running, `waiting` is queued, `failed` could not be made. */
  state: string;
  /** The codec the library read for the source. */
  codec: string;
  /** The part converted so far, 0..1. */
  progress: number;
  /** How many milliseconds are converted. */
  converted: number;
  /** The video's duration in ms. */
  duration: number;
  /** The measured encoding speed; 0 when unknown. */
  speed: number;
  /** Whether the copy can be played from the start while it is still being written. */
  streamable: boolean;
}

const speedOf = (value: string): number => {
  const trimmed = value.trim();
  if (!trimmed.endsWith("x")) return 0;
  const speed = Number(trimmed.slice(0, trimmed.length - 1));
  return Number.isFinite(speed) && speed >= 0 ? speed : 0;
};

/** Parse ffmpeg's `-progress` text: the last complete block, ignoring one still being written. */
export const parseProgress = (text: string): PlayableProgress => {
  let converted = 0;
  let speed = 0;
  let blockConverted = 0;
  let blockSpeed = 0;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line.length === 0) continue;
    const eq = line.indexOf("=");
    if (eq < 0) continue;
    const key = line.slice(0, eq);
    const value = line.slice(eq + 1);
    if (key === "out_time_us") {
      const us = Number(value);
      if (Number.isFinite(us) && us >= 0) blockConverted = Math.round(us / 1000);
    } else if (key === "speed") {
      blockSpeed = speedOf(value);
    } else if (key === "progress" && (value === "continue" || value === "end")) {
      converted = blockConverted;
      speed = blockSpeed;
      blockConverted = 0;
      blockSpeed = 0;
    }
  }
  return { converted, speed };
};

/** Whether a copy can start playing: 4 s encoded, and with a slow encoder enough lead to stay ahead. */
export const playableStreamable = (
  converted: number,
  duration: number,
  speed: number,
  finished: boolean,
): boolean => {
  if (finished) return true;
  if (converted < 4000) return false;
  if (speed > 0 && speed < 1) return converted >= (1 - speed) * duration + 3000;
  return true;
};

/** The ffmpeg arguments that make a fragmented H.264 copy of `source` at `target`, reporting progress in `progress`. */
export const playableArgs = (source: string, target: string, progress: string): string[] => [
  "-nostdin",
  "-y",
  "-progress",
  progress,
  "-nostats",
  "-i",
  source,
  "-map",
  "0:v:0",
  "-map",
  "0:a:0?",
  "-c:v",
  "libx264",
  "-preset",
  "veryfast",
  "-crf",
  "23",
  "-pix_fmt",
  "yuv420p",
  "-vf",
  PLAYABLE_SCALE,
  "-g",
  "60",
  "-c:a",
  "aac",
  "-b:a",
  "160k",
  "-movflags",
  "+frag_keyframe+empty_moov+default_base_moof",
  target,
];

/** The HEIC/HEIF arguments that decode the primary picture to a quality-90 JPEG at `target`. */
export const heicArgs = (source: string, target: string): string[] => ["-q", "90", source, target];

/** Every format carlOS converts, each with what it matches, makes, runs and how long it may take. */
export const CONVERSIONS: Conversion[] = [
  {
    id: "video-h264",
    matches: (source) => source.kind === "video" && !playableCodec(source.codec),
    targetExt: "mp4",
    targetMime: "video/mp4",
    command: "ffmpeg",
    args: (source, target, progress) => playableArgs(source, target, progress),
    progress: true,
    streamable: true,
    timeoutMs: playableTimeoutMs,
  },
  {
    id: "heic-jpeg",
    matches: (source) => {
      if (source.kind !== "image") return false;
      const ext = source.ext.toLowerCase();
      return ext === "heic" || ext === "heif";
    },
    targetExt: "jpg",
    targetMime: "image/jpeg",
    command: "heif-dec",
    args: (source, target) => heicArgs(source, target),
    progress: false,
    streamable: false,
    timeoutMs: () => PICTURE_TIMEOUT_MS,
  },
];

/** The conversion for an item, or null when Chromium shows it as it is. */
export const conversionFor = (source: PlayableSource): Conversion | null => {
  for (const conversion of CONVERSIONS) if (conversion.matches(source)) return conversion;
  return null;
};

const copyNames: string[] = [];
for (const conversion of CONVERSIONS) {
  if (copyNames.indexOf(conversion.targetExt) < 0) copyNames.push(conversion.targetExt);
}
const COPY_NAME = new RegExp("^[0-9a-f]{24}\\.(" + copyNames.join("|") + ")$");

export interface PlayableOptions {
  /** The state folder; copies live under `<dir>/library/playable`. */
  dir: string;
  library: Library;
  run?: Runner;
  /** The folder's size cap, in bytes; 2 GiB when not named. */
  maxBytes?: number;
  log?: (text: string) => void;
}

export class Playable {
  private library: Library;
  private run: Runner;
  private folder: string;
  private maxBytes: number;
  private log: (text: string) => void;
  /** Each conversion's own lane, by its id: a picture never waits behind a video's long job. */
  private queues: Map<string, string[]>;
  private failed: Set<string>;
  private running: Set<string>;
  private served: Map<string, number>;
  private servedSeq: number;
  private active: Set<string>;
  private extraSources: Map<string, PlayableSource>;
  private waiters: Map<string, Array<() => void>>;

  constructor(options: PlayableOptions) {
    this.library = options.library;
    this.run = options.run ?? defaultRun;
    this.folder = join(options.dir, "library", "playable");
    this.maxBytes = options.maxBytes ?? PLAYABLE_MAX_BYTES;
    this.log =
      options.log ?? ((text: string) => process.stderr.write("carlos-shell: playable: " + text + "\n"));
    this.queues = new Map();
    this.failed = new Set();
    this.running = new Set();
    this.served = new Map();
    this.servedSeq = 0;
    this.active = new Set();
    this.extraSources = new Map();
    this.waiters = new Map();
  }

  /** The copy's path when it is there, touched as recently served; null otherwise. */
  ready(hash: string): string | null {
    const conversion = this.conversionOf(hash);
    if (conversion === null) return null;
    return this.readyCopy(hash, conversion);
  }

  private readyCopy(hash: string, conversion: Conversion): string | null {
    const file = this.copyPath(hash, conversion.targetExt);
    try {
      if (!statSync(file).isFile()) return null;
    } catch {
      return null;
    }
    this.touch(hash);
    return file;
  }

  /** Whether making this hash's copy failed since the backend started. */
  hasFailed(hash: string): boolean {
    return this.failed.has(hash);
  }

  /** The temporary file a job writes before renaming it into place. */
  partialPath(hash: string): string {
    const conversion = this.conversionOf(hash);
    const ext = conversion === null ? "mp4" : conversion.targetExt;
    return join(this.folder, hash + ".tmp." + ext);
  }

  /** Where this hash's copy stands, reading ffmpeg's progress file when its job is running. */
  status(hash: string): PlayableStatus {
    const source = this.sourceFor(hash);
    if (source === null) {
      return {
        state: "native",
        codec: "",
        progress: 1,
        converted: 0,
        duration: 0,
        speed: 0,
        streamable: true,
      };
    }
    const duration = source.duration;
    const conversion = conversionFor(source);
    if (conversion === null) {
      return {
        state: "native",
        codec: source.codec,
        progress: 1,
        converted: duration,
        duration,
        speed: 0,
        streamable: true,
      };
    }
    if (this.readyCopy(hash, conversion) !== null) {
      return {
        state: "ready",
        codec: source.codec,
        progress: 1,
        converted: duration,
        duration,
        speed: 0,
        streamable: true,
      };
    }
    if (this.failed.has(hash)) {
      return {
        state: "failed",
        codec: source.codec,
        progress: 0,
        converted: 0,
        duration,
        speed: 0,
        streamable: false,
      };
    }
    if (this.active.has(hash)) {
      const parsed = this.readProgress(hash);
      const progress = duration > 0 ? Math.min(1, Math.max(0, parsed.converted / duration)) : 0;
      return {
        state: "converting",
        codec: source.codec,
        progress,
        converted: parsed.converted,
        duration,
        speed: parsed.speed,
        streamable: conversion.streamable && playableStreamable(parsed.converted, duration, parsed.speed, false),
      };
    }
    return {
      state: "waiting",
      codec: source.codec,
      progress: 0,
      converted: 0,
      duration,
      speed: 0,
      streamable: false,
    };
  }

  /** Ask for a copy: put the hash at the front of the queue and start the worker. */
  request(hash: string, source?: PlayableSource): void {
    if (source !== undefined) this.extraSources.set(hash, source);
    if (this.failed.has(hash)) return;
    if (this.active.has(hash)) return;
    const conversion = this.conversionOf(hash);
    if (conversion === null) return;
    if (this.ready(hash) !== null) return;
    const queue = this.queueOf(conversion.id);
    const at = queue.indexOf(hash);
    if (at >= 0) queue.splice(at, 1);
    queue.unshift(hash);
    void this.drain(conversion.id);
  }

  /** Ask for a copy and resolve when it is ready, or null when it could not be made. */
  async ensure(hash: string, source?: PlayableSource): Promise<string | null> {
    if (source !== undefined) this.extraSources.set(hash, source);
    for (;;) {
      const copy = this.ready(hash);
      if (copy !== null) return copy;
      if (this.failed.has(hash)) return null;
      if (this.conversionOf(hash) === null) return null;
      this.request(hash, source);
      await this.waitFor(hash);
    }
  }

  /** Resolves when no job is queued or running; a test awaits it. */
  async whenIdle(): Promise<void> {
    while (this.running.size > 0 || this.pending().length > 0) {
      await new Promise<void>((resolveNext) => {
        setTimeout(resolveNext, 0);
      });
    }
  }

  /** The hashes waiting for a job, front first; a test checks the order with it. */
  pending(): string[] {
    const copy: string[] = [];
    for (const conversion of CONVERSIONS) for (const hash of this.queueOf(conversion.id)) copy.push(hash);
    return copy;
  }

  private sourceFor(hash: string): PlayableSource | null {
    const fromLibrary = this.library.sourceOf(hash);
    if (fromLibrary !== null) return fromLibrary;
    return this.extraSources.get(hash) ?? null;
  }

  private conversionOf(hash: string): Conversion | null {
    const source = this.sourceFor(hash);
    return source === null ? null : conversionFor(source);
  }

  private copyPath(hash: string, ext: string): string {
    return join(this.folder, hash + "." + ext);
  }

  private tempPath(hash: string, ext: string): string {
    return join(this.folder, hash + ".tmp." + ext);
  }

  private progressPath(hash: string): string {
    return join(this.folder, hash + ".progress");
  }

  private readProgress(hash: string): PlayableProgress {
    let text = "";
    try {
      text = readFileSync(this.progressPath(hash), "utf8");
    } catch {
      return { converted: 0, speed: 0 };
    }
    return parseProgress(text);
  }

  private touch(hash: string): void {
    this.servedSeq += 1;
    this.served.set(hash, this.servedSeq);
  }

  private waitFor(hash: string): Promise<void> {
    return new Promise<void>((resolveWait) => {
      const list = this.waiters.get(hash) ?? [];
      list.push(resolveWait);
      this.waiters.set(hash, list);
    });
  }

  private wake(hash: string): void {
    const list = this.waiters.get(hash);
    if (list === undefined) return;
    this.waiters.delete(hash);
    for (const resolveWait of list) resolveWait();
  }

  /** A conversion's lane, made when first used. */
  private queueOf(id: string): string[] {
    let queue = this.queues.get(id);
    if (queue === undefined) {
      queue = [];
      this.queues.set(id, queue);
    }
    return queue;
  }

  /** One job at a time in a conversion's lane, the newest asked first. */
  private async drain(id: string): Promise<void> {
    if (this.running.has(id)) return;
    this.running.add(id);
    const queue = this.queueOf(id);
    try {
      while (queue.length > 0) {
        const hash = queue.shift() ?? "";
        if (hash.length === 0) continue;
        if (this.failed.has(hash) || this.ready(hash) !== null) continue;
        await this.make(hash);
      }
    } finally {
      this.running.delete(id);
    }
    if (queue.length > 0) void this.drain(id);
  }

  /** heif-dec writes numbered files when a file holds several top-level images; take the first as the primary. */
  private adoptPrimary(temp: string, conversion: Conversion): void {
    if (existsSync(temp)) return;
    const suffix = "." + conversion.targetExt;
    if (!temp.endsWith(suffix)) return;
    const base = temp.slice(0, temp.length - suffix.length);
    const first = base + "-1" + suffix;
    if (!existsSync(first)) return;
    renameSync(first, temp);
    const prefix = base.slice(this.folder.length + 1) + "-";
    let names: string[];
    try {
      names = readdirSync(this.folder);
    } catch {
      return;
    }
    for (const name of names) {
      if (!name.startsWith(prefix) || !name.endsWith(suffix)) continue;
      rmSync(join(this.folder, name), { force: true });
    }
  }

  private removeTemp(hash: string, conversion: Conversion): void {
    const temp = this.tempPath(hash, conversion.targetExt);
    rmSync(temp, { force: true });
    const prefix = hash + ".tmp-";
    const suffix = "." + conversion.targetExt;
    let names: string[];
    try {
      names = readdirSync(this.folder);
    } catch {
      return;
    }
    for (const name of names) {
      if (!name.startsWith(prefix) || !name.endsWith(suffix)) continue;
      rmSync(join(this.folder, name), { force: true });
    }
  }

  private async make(hash: string): Promise<void> {
    const source = this.sourceFor(hash);
    const conversion = source === null ? null : conversionFor(source);
    if (source === null || conversion === null) {
      this.fail(hash, "the item has no file or no conversion");
      return;
    }
    const target = this.copyPath(hash, conversion.targetExt);
    const temp = this.tempPath(hash, conversion.targetExt);
    const progress = this.progressPath(hash);
    this.active.add(hash);
    try {
      mkdirSync(this.folder, { recursive: true });
      this.removeTemp(hash, conversion);
      if (conversion.progress) rmSync(progress, { force: true });
      const result = await this.run(conversion.command, conversion.args(source.path, temp, progress), {
        timeoutMs: conversion.timeoutMs(source.duration),
      });
      if (result.code !== 0) {
        const why = result.timedOut ? "timed out" : result.stderr.trim().slice(-300);
        this.removeTemp(hash, conversion);
        this.fail(hash, why.length > 0 ? conversion.command + " failed: " + why : conversion.command + " failed");
        return;
      }
      this.adoptPrimary(temp, conversion);
      if (!existsSync(temp) || statSync(temp).size <= 0) {
        this.removeTemp(hash, conversion);
        this.fail(hash, conversion.command + " wrote no file");
        return;
      }
      renameSync(temp, target);
      this.touch(hash);
      this.wake(hash);
      this.evict(hash);
    } catch (error) {
      this.removeTemp(hash, conversion);
      const why = error instanceof Error ? error.message : String(error);
      this.fail(hash, why);
    } finally {
      this.active.delete(hash);
      if (conversion.progress) rmSync(progress, { force: true });
      this.removeTemp(hash, conversion);
      this.wake(hash);
    }
  }

  private fail(hash: string, why: string): void {
    if (!this.failed.has(hash)) {
      this.failed.add(hash);
      this.log("could not prepare " + hash + ": " + why);
    }
    this.wake(hash);
  }

  /** Delete the least recently served copies while the folder is over its cap. */
  private evict(keep: string): void {
    interface Copy {
      name: string;
      hash: string;
      bytes: number;
      served: number;
    }
    const copies: Copy[] = [];
    let names: string[];
    try {
      names = readdirSync(this.folder);
    } catch {
      return;
    }
    let total = 0;
    for (const name of names) {
      if (!COPY_NAME.test(name)) continue;
      const hash = name.slice(0, 24);
      let bytes = 0;
      try {
        bytes = statSync(join(this.folder, name)).size;
      } catch {
        continue;
      }
      total += bytes;
      copies.push({ name, hash, bytes, served: this.served.get(hash) ?? 0 });
    }
    if (total <= this.maxBytes) return;
    copies.sort((a: Copy, b: Copy): number => a.served - b.served || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const copy of copies) {
      if (total <= this.maxBytes) break;
      if (copy.hash === keep) continue;
      try {
        rmSync(join(this.folder, copy.name), { force: true });
        total -= copy.bytes;
        this.served.delete(copy.hash);
      } catch {
        // It may already be gone.
      }
    }
  }
}

let defaultPlayable: { library: Library; service: Playable } | null = null;
let overridePlayable: Playable | null = null;

/** Wire a shared Playable, or null to go back to one made per library. */
export const setPlayable = (playable: Playable | null): void => {
  overridePlayable = playable;
};

/** The Playable for a library: the wired one, or one made from the library's state folder. */
export const playableFor = (library: Library, run?: Runner): Playable => {
  if (overridePlayable !== null) return overridePlayable;
  if (defaultPlayable === null || defaultPlayable.library !== library) {
    defaultPlayable = { library, service: new Playable({ dir: library.stateDir(), library, run }) };
  }
  return defaultPlayable.service;
};
