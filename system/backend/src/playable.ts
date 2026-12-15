/**
 * @file Playable copies of videos Chromium cannot decode: an HEVC (or other unsupported) video is
 * re-encoded once with ffmpeg into a fragmented H.264 MP4 under `<state>/library/playable/<hash>.mp4`,
 * one job at a time, while the page watches its progress and plays the part written so far. A newly
 * asked hash goes to the front of the queue; a timeout grows with the video's duration; a failed
 * hash is not tried again until the next start. The folder is kept under a size cap by dropping the
 * least recently served copies.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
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
  private queue: string[];
  private failed: Set<string>;
  private running: boolean;
  private served: Map<string, number>;
  private servedSeq: number;
  private active: string | null;

  constructor(options: PlayableOptions) {
    this.library = options.library;
    this.run = options.run ?? defaultRun;
    this.folder = join(options.dir, "library", "playable");
    this.maxBytes = options.maxBytes ?? PLAYABLE_MAX_BYTES;
    this.log =
      options.log ?? ((text: string) => process.stderr.write("carlos-shell: playable: " + text + "\n"));
    this.queue = [];
    this.failed = new Set();
    this.running = false;
    this.served = new Map();
    this.servedSeq = 0;
    this.active = null;
  }

  /** The copy's path when it is there, touched as recently served; null otherwise. */
  ready(hash: string): string | null {
    const file = this.copyPath(hash);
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
    return this.tempPath(hash);
  }

  /** Where this hash's copy stands, reading ffmpeg's progress file when its job is running. */
  status(hash: string): PlayableStatus {
    const video = this.library.videoOf(hash);
    if (video === null) {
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
    const duration = video.duration;
    if (playableCodec(video.codec)) {
      return {
        state: "native",
        codec: video.codec,
        progress: 1,
        converted: duration,
        duration,
        speed: 0,
        streamable: true,
      };
    }
    if (this.ready(hash) !== null) {
      return {
        state: "ready",
        codec: video.codec,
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
        codec: video.codec,
        progress: 0,
        converted: 0,
        duration,
        speed: 0,
        streamable: false,
      };
    }
    if (this.active === hash) {
      const parsed = this.readProgress(hash);
      const progress = duration > 0 ? Math.min(1, Math.max(0, parsed.converted / duration)) : 0;
      return {
        state: "converting",
        codec: video.codec,
        progress,
        converted: parsed.converted,
        duration,
        speed: parsed.speed,
        streamable: playableStreamable(parsed.converted, duration, parsed.speed, false),
      };
    }
    return {
      state: "waiting",
      codec: video.codec,
      progress: 0,
      converted: 0,
      duration,
      speed: 0,
      streamable: false,
    };
  }

  /** Ask for a playable copy: put the hash at the front of the queue and start the worker. */
  request(hash: string): void {
    if (this.failed.has(hash)) return;
    if (this.active === hash) return;
    if (this.ready(hash) !== null) return;
    const at = this.queue.indexOf(hash);
    if (at >= 0) this.queue.splice(at, 1);
    this.queue.unshift(hash);
    void this.drain();
  }

  /** Resolves when no job is queued or running; a test awaits it. */
  async whenIdle(): Promise<void> {
    while (this.running || this.queue.length > 0) {
      await new Promise<void>((resolveNext) => {
        setTimeout(resolveNext, 0);
      });
    }
  }

  /** The hashes waiting for a job, front first; a test checks the order with it. */
  pending(): string[] {
    const copy: string[] = [];
    for (const hash of this.queue) copy.push(hash);
    return copy;
  }

  private copyPath(hash: string): string {
    return join(this.folder, hash + ".mp4");
  }

  private tempPath(hash: string): string {
    return join(this.folder, hash + ".tmp.mp4");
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

  private async drain(): Promise<void> {
    if (this.running) return;
    this.running = true;
    try {
      while (this.queue.length > 0) {
        const hash = this.queue.shift() ?? "";
        if (hash.length === 0) continue;
        if (this.failed.has(hash) || this.ready(hash) !== null) continue;
        await this.make(hash);
      }
    } finally {
      this.running = false;
    }
    if (this.queue.length > 0) void this.drain();
  }

  private async make(hash: string): Promise<void> {
    const video = this.library.videoOf(hash);
    if (video === null) {
      this.fail(hash, "the video has no file");
      return;
    }
    const target = this.copyPath(hash);
    const temp = this.tempPath(hash);
    const progress = this.progressPath(hash);
    this.active = hash;
    try {
      mkdirSync(this.folder, { recursive: true });
      rmSync(temp, { force: true });
      rmSync(progress, { force: true });
      const result = await this.run("ffmpeg", playableArgs(video.path, temp, progress), {
        timeoutMs: playableTimeoutMs(video.duration),
      });
      if (result.code !== 0) {
        const why = result.timedOut ? "timed out" : result.stderr.trim().slice(-300);
        rmSync(temp, { force: true });
        this.fail(hash, why.length > 0 ? "ffmpeg failed: " + why : "ffmpeg failed");
        return;
      }
      if (!existsSync(temp) || statSync(temp).size <= 0) {
        rmSync(temp, { force: true });
        this.fail(hash, "ffmpeg wrote no file");
        return;
      }
      renameSync(temp, target);
      this.touch(hash);
      this.evict(hash);
    } catch (error) {
      rmSync(temp, { force: true });
      const why = error instanceof Error ? error.message : String(error);
      this.fail(hash, why);
    } finally {
      this.active = null;
      rmSync(progress, { force: true });
    }
  }

  private fail(hash: string, why: string): void {
    if (this.failed.has(hash)) return;
    this.failed.add(hash);
    this.log("could not prepare " + hash + ": " + why);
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
      if (!/^[0-9a-f]{24}\.mp4$/.test(name)) continue;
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
export const playableFor = (library: Library): Playable => {
  if (overridePlayable !== null) return overridePlayable;
  if (defaultPlayable === null || defaultPlayable.library !== library) {
    defaultPlayable = { library, service: new Playable({ dir: library.stateDir(), library }) };
  }
  return defaultPlayable.service;
};
