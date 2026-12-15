/**
 * @file Playable copies of videos Chromium cannot decode: an HEVC (or other unsupported) video is
 * re-encoded once with ffmpeg into an H.264 MP4 under `<state>/library/playable/<hash>.mp4`, one
 * job at a time, while the page asks again. A newly asked hash goes to the front of the queue; a
 * timeout grows with the video's duration; a failed hash is not tried again until the next start.
 * The folder is kept under a size cap by dropping the least recently served copies.
 */
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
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

/** The ffmpeg arguments that make an H.264 copy of `source` at `target`. */
export const playableArgs = (source: string, target: string): string[] => [
  "-nostdin",
  "-y",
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
  "-c:a",
  "aac",
  "-b:a",
  "160k",
  "-movflags",
  "+faststart",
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

  /** Ask for a playable copy: put the hash at the front of the queue and start the worker. */
  request(hash: string): void {
    if (this.failed.has(hash)) return;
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
    try {
      mkdirSync(this.folder, { recursive: true });
      rmSync(temp, { force: true });
      const result = await this.run("ffmpeg", playableArgs(video.path, temp), {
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
