/**
 * @file Converted copies of media Chromium cannot show: every conversion carlOS makes is an entry
 * in `CONVERSIONS`, and a copy lives under `<state>/library/playable/<hash>.<ext>`. An HEVC video
 * becomes a fragmented H.264 MP4 with GStreamer's hardware encoder when the machine has one
 * (`v4l2h265dec` and `v4l2h264enc`) and with ffmpeg otherwise; every other unsupported video uses
 * ffmpeg. An HEIC/HEIF picture becomes a JPEG with heif-dec. Jobs run one at a time; a newly asked
 * hash goes to the front of the queue; a video's timeout grows with its duration; a failed
 * hardware job falls back to ffmpeg; a failed hash is not tried again until the next start. The
 * folder is kept under a size cap by dropping the least recently served copies. Opening a video
 * converts it only when the `convertOnOpen` setting is on; `checkAhead` converts the library's
 * newest videos in the background while charging when `convertAhead` is on, one at a time behind
 * people's requests, stopping at three quarters of the folder's cap.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import type { LibraryKind } from "../contract.ts";
import { run as defaultRun, type RunResult, type Runner } from "../host/run.ts";
import type { Library } from "./library.ts";

/** The default cap on the playable-copies folder: 2 GiB. */
export const PLAYABLE_MAX_BYTES = 2 * 1024 * 1024 * 1024;
/** The ahead worker starts no more conversions once the copies folder reaches this part of its cap. */
const AHEAD_CAP_FRACTION = 0.75;
/** How often the ahead worker checks again while the device runs, in ms. */
const AHEAD_INTERVAL_MS = 5 * 60 * 1000;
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

/** Whether a codec name is HEVC (H.265), the one the hardware path decodes. */
export const hevcCodec = (codec: string): boolean => {
  const value = codec.trim().toLowerCase();
  return value.includes("hevc") || value.includes("h.265") || value.includes("h265");
};

/** How long a job of this video may take before it is killed. */
export const playableTimeoutMs = (durationMs: number): number =>
  TIMEOUT_FLOOR_MS + Math.round((Math.max(0, durationMs) / 1000) * TIMEOUT_PER_SECOND_MS) + TIMEOUT_MARGIN_MS;

/** What a conversion looks at: the source item's kind, extension, codec, length, size and sound. */
export interface PlayableSource {
  kind: LibraryKind;
  ext: string;
  path: string;
  codec: string;
  duration: number;
  width: number;
  height: number;
  audio: boolean;
}

/** The hardware path a conversion may take instead of its software one. */
export interface HardwareConversion {
  /** The GStreamer elements that must both exist for this path to run. */
  elements: string[];
  /** Which sources take this path. */
  matches: (source: PlayableSource) => boolean;
  /** The tool that runs it; the GStreamer pipeline runs under `sh` with its output in the progress file. */
  command: string;
  /** The tool's arguments for a source, the temporary target and the progress file. */
  args: (source: PlayableSource, target: string, progress: string) => string[];
  /** The progress format the tool writes. */
  progress: "gst";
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
  /** A faster hardware path, picked when its elements are there and `matches` says so; a failure falls back to `command`. */
  hardware?: HardwareConversion;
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
  /** `native` plays as it is, `ready` has a finished copy, `converting` is running, `waiting` is queued, `idle` has no copy and no job, `failed` could not be made. */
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
  /** Whether opening an unplayable video starts its conversion. */
  onOpen: boolean;
  /** Whether unplayable videos are converted in the background while charging. */
  ahead: boolean;
  /** Which player a video is set to open in: "page" (carlOS's in the app) or "native". */
  player: "page" | "native";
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

/** Parse gst-launch's `progressreport` text: the last `N / M seconds` line, its speed over the wall time. */
export const parseGstProgress = (text: string, elapsedMs: number = 0): PlayableProgress => {
  let seconds = 0;
  for (const raw of text.split(/\r?\n/)) {
    const match = /(\d+(?:[.,]\d+)?)\s*\/\s*\d+(?:[.,]\d+)?\s*seconds/.exec(raw);
    if (match === null) continue;
    const value = Number((match[1] ?? "").replace(",", "."));
    if (Number.isFinite(value) && value >= 0) seconds = value;
  }
  const converted = Math.round(seconds * 1000);
  const speed = converted > 0 && elapsedMs > 0 ? converted / elapsedMs : 0;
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

/** What the GStreamer hardware pipeline needs of a source: its path, size and whether it has sound. */
export interface GstSource {
  path: string;
  width: number;
  height: number;
  audio: boolean;
}

/** A path as a gst-launch property value, quoted only when gst-launch's parser needs it. */
const gstLocation = (path: string): string => {
  if (/^[A-Za-z0-9_./:@%+=,-]+$/.test(path)) return "location=" + path;
  return 'location="' + path.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
};

/** The GStreamer hardware arguments: HEVC to fragmented H.264 MP4, sized to 1920 and crops of 16, with sound. */
export const gstArgs = (source: GstSource, target: string): string[] => {
  const width = Math.max(1, source.width);
  const height = Math.max(1, source.height);
  let scaledWidth = width;
  let scaledHeight = height;
  const longSide = Math.max(width, height);
  if (longSide > MAX_LONG_SIDE) {
    const factor = MAX_LONG_SIDE / longSide;
    scaledWidth = Math.max(1, Math.round(width * factor));
    scaledHeight = Math.max(1, Math.round(height * factor));
  }
  const cropRight = scaledWidth % 16;
  const cropBottom = scaledHeight % 16;
  const bitrate = Math.max(
    2000000,
    Math.round((8000000 * (scaledWidth * scaledHeight)) / (1920 * 1080)),
  );
  const args: string[] = [
    "-e",
    "filesrc",
    gstLocation(source.path),
    "!",
    "parsebin",
    "name=p",
    "p.",
    "!",
    "queue",
    "!",
    "v4l2h265dec",
    "!",
    "videoconvert",
  ];
  if (longSide > MAX_LONG_SIDE) {
    args.push(
      "!",
      "videoscale",
      "!",
      "video/x-raw,width=" + String(scaledWidth) + ",height=" + String(scaledHeight),
    );
  }
  if (cropRight > 0 || cropBottom > 0) {
    args.push("!", "videocrop");
    if (cropRight > 0) args.push("right=" + String(cropRight));
    if (cropBottom > 0) args.push("bottom=" + String(cropBottom));
  }
  args.push(
    "!",
    "video/x-raw,format=NV12",
    "!",
    "v4l2h264enc",
    "extra-controls=controls,video_bitrate=" + String(bitrate),
    "!",
    "h264parse",
    "!",
    "progressreport",
    "update-freq=1",
    "!",
    "queue",
    "!",
    "mux.",
  );
  if (source.audio) {
    args.push(
      "p.",
      "!",
      "queue",
      "!",
      "decodebin",
      "!",
      "audioconvert",
      "!",
      "audioresample",
      "!",
      "avenc_aac",
      "bitrate=160000",
      "!",
      "queue",
      "!",
      "mux.",
    );
  }
  args.push(
    "mp4mux",
    "name=mux",
    "fragment-duration=2000",
    "!",
    "filesink",
    gstLocation(target),
  );
  return args;
};

/** The alias for `gstArgs`, named beside `playableArgs`. */
export const playableGstArgs = gstArgs;

/** The `sh` arguments that run gst-launch with its output written to the progress file as it goes. */
export const gstShellArgs = (source: GstSource, target: string, progress: string): string[] => [
  "-c",
  'exec gst-launch-1.0 "$@" > "$0" 2>&1',
  progress,
  ...gstArgs(source, target),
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
    hardware: {
      elements: ["v4l2h265dec", "v4l2h264enc"],
      matches: (source) => hevcCodec(source.codec) && source.width > 0 && source.height > 0,
      command: "sh",
      args: (source, target, progress) => gstShellArgs(source, target, progress),
      progress: "gst",
    },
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
  /** Whether opening a video converts it; on when not named. */
  onOpen?: () => boolean;
  /** Whether unconverted videos are converted in the background while charging; on when not named. */
  ahead?: () => boolean;
  /** Which player a video opens in; the page's when not named. */
  player?: () => "page" | "native";
  /** Whether the device is charging; off when not named. */
  charging?: () => boolean;
  /** How often the ahead worker checks again, in ms; five minutes when not named. */
  aheadIntervalMs?: number;
}

export class Playable {
  private library: Library;
  private run: Runner;
  private folder: string;
  private maxBytes: number;
  private log: (text: string) => void;
  private onOpenFn: () => boolean;
  private aheadFn: () => boolean;
  private playerFn: () => "page" | "native";
  private chargingFn: () => boolean;
  private aheadIntervalMs: number;
  private aheadRunning: boolean;
  private aheadTimer: ReturnType<typeof setInterval> | null;
  /** Each conversion's own lane, by its id: a picture never waits behind a video's long job. */
  private queues: Map<string, string[]>;
  private failed: Set<string>;
  private running: Set<string>;
  private served: Map<string, number>;
  private servedSeq: number;
  private active: Set<string>;
  private extraSources: Map<string, PlayableSource>;
  private waiters: Map<string, Array<() => void>>;
  /** Each hardware check's answer, cached by the elements it asked for. */
  private hardwareChecks: Map<string, Promise<boolean>>;
  /** Which tool's progress format each running job writes. */
  private progressKinds: Map<string, "ffmpeg" | "gst">;
  /** When each running hardware job started, for its speed over the wall time. */
  private jobStartedAt: Map<string, number>;
  /** Callers waiting for a conversion's lane to have no running or queued job. */
  private laneWaiters: Map<string, Array<() => void>>;

  constructor(options: PlayableOptions) {
    this.library = options.library;
    this.run = options.run ?? defaultRun;
    this.folder = join(options.dir, "library", "playable");
    this.maxBytes = options.maxBytes ?? PLAYABLE_MAX_BYTES;
    this.log =
      options.log ?? ((text: string) => process.stderr.write("carlos-shell: playable: " + text + "\n"));
    this.onOpenFn = options.onOpen ?? (() => true);
    this.aheadFn = options.ahead ?? (() => true);
    this.playerFn = options.player ?? (() => "page");
    this.chargingFn = options.charging ?? (() => false);
    this.aheadIntervalMs = options.aheadIntervalMs ?? AHEAD_INTERVAL_MS;
    this.aheadRunning = false;
    this.aheadTimer = null;
    this.queues = new Map();
    this.failed = new Set();
    this.running = new Set();
    this.served = new Map();
    this.servedSeq = 0;
    this.active = new Set();
    this.extraSources = new Map();
    this.waiters = new Map();
    this.hardwareChecks = new Map();
    this.progressKinds = new Map();
    this.jobStartedAt = new Map();
    this.laneWaiters = new Map();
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

  private settingsFields(): { onOpen: boolean; ahead: boolean; player: "page" | "native" } {
    return { onOpen: this.onOpenFn(), ahead: this.aheadFn(), player: this.playerFn() };
  }

  /** Where this hash's copy stands, reading the running job's progress file. */
  status(hash: string): PlayableStatus {
    const source = this.sourceFor(hash);
    if (source === null) {
      return {
        ...this.settingsFields(),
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
        ...this.settingsFields(),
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
        ...this.settingsFields(),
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
        ...this.settingsFields(),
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
        ...this.settingsFields(),
        state: "converting",
        codec: source.codec,
        progress,
        converted: parsed.converted,
        duration,
        speed: parsed.speed,
        streamable: conversion.streamable && playableStreamable(parsed.converted, duration, parsed.speed, false),
      };
    }
    if (this.isQueued(hash)) {
      return {
        ...this.settingsFields(),
        state: "waiting",
        codec: source.codec,
        progress: 0,
        converted: 0,
        duration,
        speed: 0,
        streamable: false,
      };
    }
    return {
      ...this.settingsFields(),
      state: "idle",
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
    this.enqueue(hash, source, true);
  }

  private enqueue(hash: string, source: PlayableSource | undefined, front: boolean): void {
    if (source !== undefined) this.extraSources.set(hash, source);
    if (this.failed.has(hash)) return;
    if (this.active.has(hash)) return;
    const conversion = this.conversionOf(hash);
    if (conversion === null) return;
    if (this.ready(hash) !== null) return;
    const queue = this.queueOf(conversion.id);
    const at = queue.indexOf(hash);
    if (at >= 0) queue.splice(at, 1);
    if (front) queue.unshift(hash);
    else queue.push(hash);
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
    while (this.running.size > 0 || this.pending().length > 0 || this.aheadRunning) {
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

  /** Check now whether an ahead conversion should start or continue; safe to call often. */
  checkAhead(): void {
    if (this.aheadRunning) return;
    this.aheadRunning = true;
    void this.runAhead().catch((error: Error) => {
      this.log("could not convert ahead: " + error.message);
    });
  }

  /** Check ahead now and again every few minutes; the shell calls this at its start. */
  start(): void {
    this.checkAhead();
    if (this.aheadTimer !== null) return;
    this.aheadTimer = setInterval(() => this.checkAhead(), this.aheadIntervalMs);
    this.aheadTimer.unref();
  }

  /** Stop the periodic ahead check; a running job is left to finish. */
  stop(): void {
    if (this.aheadTimer === null) return;
    clearInterval(this.aheadTimer);
    this.aheadTimer = null;
  }

  private isQueued(hash: string): boolean {
    for (const queue of this.queues.values()) {
      if (queue.indexOf(hash) >= 0) return true;
    }
    return false;
  }

  private folderBytes(): number {
    let total = 0;
    let names: string[];
    try {
      names = readdirSync(this.folder);
    } catch {
      return 0;
    }
    for (const name of names) {
      try {
        const info = statSync(join(this.folder, name));
        if (info.isFile()) total += info.size;
      } catch {
        // It may already be gone.
      }
    }
    return total;
  }

  private waitLaneIdle(id: string): Promise<void> {
    const queue = this.queueOf(id);
    if (!this.running.has(id) && queue.length === 0) return Promise.resolve();
    return new Promise<void>((resolveWait) => {
      const list = this.laneWaiters.get(id) ?? [];
      list.push(resolveWait);
      this.laneWaiters.set(id, list);
    });
  }

  private wakeLane(id: string): void {
    const list = this.laneWaiters.get(id);
    if (list === undefined) return;
    this.laneWaiters.delete(id);
    for (const resolveWait of list) resolveWait();
  }

  private async waitJobDone(hash: string): Promise<void> {
    while (this.active.has(hash) || this.isQueued(hash)) {
      await this.waitFor(hash);
    }
  }

  private async runAhead(): Promise<void> {
    let converted = 0;
    try {
      for (;;) {
        if (!this.aheadFn() || !this.chargingFn()) break;
        if (this.folderBytes() >= this.maxBytes * AHEAD_CAP_FRACTION) break;
        const candidates = this.library.convertibleVideos();
        let next: { hash: string; source: PlayableSource } | null = null;
        for (const candidate of candidates) {
          if (this.ready(candidate.hash) !== null) continue;
          if (this.failed.has(candidate.hash)) continue;
          if (this.active.has(candidate.hash) || this.isQueued(candidate.hash)) continue;
          next = candidate;
          break;
        }
        if (next === null) break;
        const conversion = conversionFor(next.source);
        if (conversion === null) break;
        if (this.running.has(conversion.id) || this.queueOf(conversion.id).length > 0) {
          await this.waitLaneIdle(conversion.id);
          if (!this.aheadFn() || !this.chargingFn()) break;
          if (this.folderBytes() >= this.maxBytes * AHEAD_CAP_FRACTION) break;
          if (this.ready(next.hash) !== null || this.failed.has(next.hash)) continue;
          if (this.active.has(next.hash) || this.isQueued(next.hash)) continue;
        }
        this.enqueue(next.hash, next.source, false);
        await this.waitJobDone(next.hash);
        if (this.ready(next.hash) !== null) converted += 1;
      }
    } finally {
      this.aheadRunning = false;
      if (converted > 0) {
        this.log("converted " + String(converted) + " video" + (converted === 1 ? "" : "s") + " ahead");
      }
    }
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
    if (this.progressKinds.get(hash) === "gst") {
      const elapsed = Math.max(1, Date.now() - (this.jobStartedAt.get(hash) ?? Date.now()));
      return parseGstProgress(text, elapsed);
    }
    return parseProgress(text);
  }

  /** Whether a hardware pair of GStreamer elements is installed; the answer is checked once and kept. */
  private hardwareCheck(elements: string[]): Promise<boolean> {
    const key = elements.join(",");
    const cached = this.hardwareChecks.get(key);
    if (cached !== undefined) return cached;
    const check = (async (): Promise<boolean> => {
      let ok = true;
      for (const element of elements) {
        try {
          const result = await this.run("gst-inspect-1.0", ["--exists", element]);
          if (result.code !== 0) ok = false;
        } catch {
          ok = false;
        }
      }
      return ok;
    })();
    this.hardwareChecks.set(key, check);
    return check;
  }

  /** Whether a copy exists with bytes in it. */
  private wroteFile(path: string): boolean {
    try {
      return existsSync(path) && statSync(path).size > 0;
    } catch {
      return false;
    }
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
        if (this.failed.has(hash) || this.ready(hash) !== null) {
          this.wake(hash);
          continue;
        }
        await this.make(hash);
      }
    } finally {
      this.running.delete(id);
    }
    if (queue.length > 0) {
      void this.drain(id);
      return;
    }
    this.wakeLane(id);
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
      const runOnce = async (
        command: string,
        args: string[],
        kind: "ffmpeg" | "gst",
      ): Promise<RunResult> => {
        if (conversion.progress) {
          this.progressKinds.set(hash, kind);
          if (kind === "gst") this.jobStartedAt.set(hash, Date.now());
          else this.jobStartedAt.delete(hash);
        }
        return this.run(command, args, { timeoutMs: conversion.timeoutMs(source.duration) });
      };
      const hardware = conversion.hardware;
      let result: RunResult;
      if (
        hardware !== undefined &&
        hardware.matches(source) &&
        (await this.hardwareCheck(hardware.elements))
      ) {
        result = await runOnce(hardware.command, hardware.args(source, temp, progress), "gst");
        if (result.code !== 0 || result.timedOut || !this.wroteFile(temp)) {
          const why = result.timedOut
            ? "timed out"
            : result.code !== 0
              ? result.stderr.trim().slice(-300)
              : "wrote no file";
          this.log(
            "hardware conversion of " +
              hash +
              " failed" +
              (why.length > 0 ? ": " + why : "") +
              "; using " +
              conversion.command,
          );
          this.removeTemp(hash, conversion);
          if (conversion.progress) rmSync(progress, { force: true });
          this.progressKinds.delete(hash);
          this.jobStartedAt.delete(hash);
          result = await runOnce(
            conversion.command,
            conversion.args(source.path, temp, progress),
            "ffmpeg",
          );
        }
      } else {
        result = await runOnce(
          conversion.command,
          conversion.args(source.path, temp, progress),
          "ffmpeg",
        );
      }
      if (result.code !== 0) {
        const why = result.timedOut ? "timed out" : result.stderr.trim().slice(-300);
        this.removeTemp(hash, conversion);
        this.fail(hash, why.length > 0 ? conversion.command + " failed: " + why : conversion.command + " failed");
        return;
      }
      this.adoptPrimary(temp, conversion);
      if (!this.wroteFile(temp)) {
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
      this.progressKinds.delete(hash);
      this.jobStartedAt.delete(hash);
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
