/**
 * @file Audio transcoding as a service: a video's sound becomes AAC in an MP4 while its video
 * stream is copied, not re-encoded (`transcodeAudio`, the `transcode` event). The path is the
 * backend's, not the page's: `qtdemux` or `matroskademux` splits the file, the sound is decoded
 * and encoded again with the first GStreamer AAC encoder installed (`avenc_aac`, `fdkaacenc` or
 * `voaacenc`) and `mp4mux` writes the file with `faststart`; a machine with ffmpeg and no
 * GStreamer encoder uses ffmpeg instead. Which one is there is found at start, and a machine with
 * neither answers that plainly. One job runs at a time, a timeout grows with the sound's duration,
 * the media library is told the file written, and both paths are held inside the home.
 */
import { existsSync, mkdirSync, realpathSync, statSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import type { TranscodeProgress, TranscodeResult } from "../contract.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { defineService, method, type Service } from "../host/service.ts";
import type { FileLibrary } from "./files.ts";

/** The GStreamer AAC encoders, in the order the service looks for them. */
const ENCODERS = ["avenc_aac", "fdkaacenc", "voaacenc"];

/** The commands the service runs, by the name it finds them with. */
export interface TranscodeCommands {
  gst: string;
  gstInspect: string;
  ffmpeg: string;
  ffprobe: string;
  discoverer: string;
}

const DEFAULT_COMMANDS: TranscodeCommands = {
  gst: "gst-launch-1.0",
  gstInspect: "gst-inspect-1.0",
  ffmpeg: "ffmpeg",
  ffprobe: "ffprobe",
  discoverer: "gst-discoverer-1.0",
};

/** The encoder chosen at start: a GStreamer element's name, or ffmpeg. */
export type EncoderKind = "avenc_aac" | "fdkaacenc" | "voaacenc" | "ffmpeg";

/** How long the sound's duration may take to read. */
const DISCOVER_TIMEOUT_MS = 15000;
/** A job always has this long, whatever the sound's length. */
const TIMEOUT_FLOOR_MS = 60000;
/** Beyond the floor, each second of sound buys this much more time. */
const TIMEOUT_PER_SECOND_MS = 3000;
/** A job's timeout keeps this much room for the last pass. */
const TIMEOUT_MARGIN_MS = 30000;
/** How often progress is read, in milliseconds. */
const PROGRESS_INTERVAL_MS = 1000;

/** Whether a command is on the path, or a path is there. */
const isThere = (command: string, exists: (path: string) => boolean): boolean => {
  if (command.includes("/")) return exists(command);
  const path = process.env["PATH"] ?? "";
  for (const dir of path.split(":")) if (dir.length > 0 && exists(join(dir, command))) return true;
  return false;
};

/** The seconds a `gst-discoverer` duration such as `0:00:12.500000000` names; 0 when none. */
const secondsOf = (text: string): number => {
  const match = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(text);
  if (match === null) return 0;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes) || !Number.isFinite(seconds)) return 0;
  return hours * 3600 + minutes * 60 + seconds;
};

/** A video's output path when the caller names none: its name with `-aac.mp4`. */
export const defaultTranscodeOutput = (input: string): string => {
  const at = input.lastIndexOf("/");
  const dir = at < 0 ? "" : input.slice(0, at + 1);
  const name = at < 0 ? input : input.slice(at + 1);
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name;
  return dir + base + "-aac.mp4";
};

/** How long a job of this sound may take before it is killed. */
export const timeoutFor = (durationMs: number): number =>
  TIMEOUT_FLOOR_MS + Math.round((durationMs / 1000) * TIMEOUT_PER_SECOND_MS) + TIMEOUT_MARGIN_MS;

export interface TranscodeOptions {
  home: string;
  /** Told each time a transcoded file is written. */
  library?: FileLibrary | null;
  emit?: (event: string, value: unknown) => void;
  run?: Runner;
  /** Whether a path or command is there; `/usr/bin` in a test. */
  exists?: (path: string) => boolean;
  /** The commands, when they are somewhere else. */
  commands?: Partial<TranscodeCommands>;
  log?: (text: string) => void;
}

export class Transcode {
  home: string;
  library: FileLibrary | null;
  emit: (event: string, value: unknown) => void;
  runner: Runner;
  exists: (path: string) => boolean;
  commands: TranscodeCommands;
  log: (text: string) => void;
  /** The encoder found at start, or null when none is. */
  encoder: EncoderKind | null;
  /** Why no encoder is there, in plain words; "" when one is. */
  reason: string;
  /** Resolves when the start's search for an encoder is done; a test awaits it. */
  ready: Promise<void>;
  private running: boolean;
  private lastPct: number;

  constructor(options: TranscodeOptions) {
    this.home = resolve(options.home);
    this.library = options.library ?? null;
    this.emit = options.emit ?? (() => undefined);
    this.runner = options.run ?? defaultRun;
    this.exists = options.exists ?? ((path: string) => existsSync(path));
    this.commands = {
      gst: options.commands?.gst ?? DEFAULT_COMMANDS.gst,
      gstInspect: options.commands?.gstInspect ?? DEFAULT_COMMANDS.gstInspect,
      ffmpeg: options.commands?.ffmpeg ?? DEFAULT_COMMANDS.ffmpeg,
      ffprobe: options.commands?.ffprobe ?? DEFAULT_COMMANDS.ffprobe,
      discoverer: options.commands?.discoverer ?? DEFAULT_COMMANDS.discoverer,
    };
    this.log = options.log ?? ((text: string) => process.stderr.write("carlos-shell: " + text + "\n"));
    this.encoder = null;
    this.reason = "";
    this.running = false;
    this.lastPct = 0;
    this.ready = this.detect();
  }

  /** Find the GStreamer AAC encoder, else ffmpeg, or say what is missing. */
  private async detect(): Promise<void> {
    this.encoder = null;
    const gst = isThere(this.commands.gst, this.exists) && isThere(this.commands.gstInspect, this.exists);
    if (gst) {
      for (const candidate of ENCODERS) {
        const result = await this.runner(this.commands.gstInspect, [candidate], { timeoutMs: DISCOVER_TIMEOUT_MS });
        if (result.code === 0) {
          this.encoder = candidate as EncoderKind;
          this.reason = "";
          return;
        }
      }
    }
    if (isThere(this.commands.ffmpeg, this.exists)) {
      this.encoder = "ffmpeg";
      this.reason = "";
      return;
    }
    this.reason = gst
      ? "no AAC encoder is installed: GStreamer's avenc_aac, fdkaacenc or voaacenc, or ffmpeg, is needed"
      : "no transcoder is installed: GStreamer's gst-inspect-1.0 or ffmpeg is needed";
  }

  /** Whether an encoder is there, which one, and what is missing when none is. */
  available(): { available: boolean; encoder?: string; reason?: string } {
    if (this.encoder === null) return { available: false, reason: this.reason };
    return { available: true, encoder: this.encoder };
  }

  /** Re-encode `input`'s sound to AAC in MP4 at `output`, copying its video; answers the file written. */
  async transcodeAudio(inputValue: unknown, outputValue: unknown): Promise<TranscodeResult> {
    await this.ready;
    if (this.encoder === null) throw new Error(this.reason.length > 0 ? this.reason : "transcoding is not available");
    if (this.running) throw new Error("a transcode is already running");
    const input = this.inputPath(inputValue);
    const output = this.outputPath(outputValue, input.relative);
    this.running = true;
    this.lastPct = 0;
    this.emitProgress(input.relative, output.relative, 0, "running");
    let timer: ReturnType<typeof setInterval> | null = null;
    try {
      const duration = await this.durationMs(input.absolute);
      timer = setInterval(() => this.readProgress(input.absolute, output.absolute, input.relative, output.relative), PROGRESS_INTERVAL_MS);
      const encoder = this.encoder;
      const command = encoder === "ffmpeg" ? this.commands.ffmpeg : this.commands.gst;
      const args = encoder === "ffmpeg" ? this.ffmpegArgs(input.absolute, output.absolute) : this.gstArgs(input.absolute, output.absolute, encoder);
      const result = await this.runner(command, args, { timeoutMs: timeoutFor(duration) });
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      if (result.code !== 0) {
        const why = result.stderr.trim();
        throw new Error("the transcode failed" + (why.length > 0 ? ": " + why.slice(-300) : ""));
      }
      if (!this.exists(output.absolute)) throw new Error("the transcode wrote no file");
      this.emitProgress(input.relative, output.relative, 100, "done");
      this.changed(output.relative);
      return { path: output.relative };
    } catch (error) {
      if (timer !== null) clearInterval(timer);
      const why = error instanceof Error ? error.message : String(error);
      this.emitProgress(input.relative, output.relative, 0, "failed", why);
      throw error;
    } finally {
      this.running = false;
    }
  }

  /** One job's GStreamer pipeline: the demuxer, the video copied, the sound decoded and encoded. */
  private gstArgs(input: string, output: string, encoder: EncoderKind): string[] {
    const extension = input.slice(input.lastIndexOf(".") + 1).toLowerCase();
    const demux = extension === "webm" || extension === "mkv" ? "matroskademux" : "qtdemux";
    return [
      "-e",
      "-q",
      "filesrc",
      "location=" + input,
      "!",
      demux,
      "name=demux",
      "demux.video_0",
      "!",
      "queue",
      "!",
      "h264parse",
      "!",
      "mp4mux",
      "name=mux",
      "faststart=true",
      "!",
      "filesink",
      "location=" + output,
      "demux.audio_0",
      "!",
      "queue",
      "!",
      "decodebin",
      "!",
      "audioconvert",
      "!",
      "audioresample",
      "!",
      encoder,
      "bitrate=128000",
      "!",
      "mux.",
    ];
  }

  /** One job's ffmpeg arguments: the video copied, the sound as AAC, the index first. */
  private ffmpegArgs(input: string, output: string): string[] {
    return [
      "-nostdin",
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-i",
      input,
      "-c:v",
      "copy",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      output,
    ];
  }

  /** How long the sound is, from the discoverer or ffprobe; 0 when neither can read it. */
  private async durationMs(input: string): Promise<number> {
    if (isThere(this.commands.discoverer, this.exists)) {
      const result = await this.runner(this.commands.discoverer, ["-v", input], { timeoutMs: DISCOVER_TIMEOUT_MS });
      if (result.code === 0) {
        const seconds = secondsOf(result.stdout + "\n" + result.stderr);
        if (seconds > 0) return Math.round(seconds * 1000);
      }
    }
    if (isThere(this.commands.ffprobe, this.exists)) {
      const result = await this.runner(
        this.commands.ffprobe,
        ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", input],
        { timeoutMs: DISCOVER_TIMEOUT_MS },
      );
      if (result.code === 0) {
        const seconds = Number(result.stdout.trim());
        if (Number.isFinite(seconds) && seconds > 0) return Math.round(seconds * 1000);
      }
    }
    return 0;
  }

  /** Read the output's size against the input's while the job runs, and tell the page when it moved. */
  private readProgress(input: string, output: string, inputRelative: string, outputRelative: string): void {
    let pct = 0;
    try {
      const inputSize = statSync(input).size;
      const outputSize = statSync(output).size;
      if (inputSize > 0) pct = Math.min(99, Math.floor((outputSize / inputSize) * 100));
    } catch {
      return;
    }
    if (pct === this.lastPct) return;
    this.lastPct = pct;
    this.emitProgress(inputRelative, outputRelative, pct, "running");
  }

  private emitProgress(input: string, output: string, pct: number, state: TranscodeProgress["state"], reason?: string): void {
    const value: TranscodeProgress = { input, output, pct, state };
    if (reason !== undefined && reason.length > 0) value.reason = reason;
    this.emit("transcode", value);
  }

  /** Tell the media library what was written, when one is there to tell. */
  private changed(path: string): void {
    if (this.library === null) return;
    void this.library.noteChanged([path]).catch(() => undefined);
  }

  /** A path relative to the home, with no `.`, `..` or empty segment and no leading `/`. */
  private relativeOf(given: unknown): string {
    if (typeof given !== "string") throw new Error("a path is needed");
    const raw = given.trim();
    if (raw.length === 0) throw new Error("a path is needed");
    if (raw.includes("\u0000") || raw.startsWith("/")) throw new Error("invalid path");
    const parts = raw.split("/");
    for (const part of parts) if (part.length === 0 || part === "." || part === "..") throw new Error("invalid path");
    return parts.join("/");
  }

  /** An input file under the home, after its symlinks. */
  private inputPath(given: unknown): { absolute: string; relative: string } {
    const relative = this.relativeOf(given);
    const absolute = join(this.home, relative);
    if (!this.exists(absolute)) throw new Error("no such file");
    let real: string;
    try {
      real = realpathSync(absolute);
    } catch {
      throw new Error("no such file");
    }
    if (!this.contains(real)) throw new Error("the file must be under the home");
    return { absolute: real, relative };
  }

  /** An output file under the home, its folders made; the default when none is named. */
  private outputPath(given: unknown, inputRelative: string): { absolute: string; relative: string } {
    const named = typeof given === "string" ? given.trim() : "";
    const relative = named.length > 0 ? this.relativeOf(named) : defaultTranscodeOutput(inputRelative);
    if (relative === inputRelative) throw new Error("the output must be another file");
    const absolute = join(this.home, relative);
    const parent = dirname(absolute);
    this.contained(parent);
    mkdirSync(parent, { recursive: true });
    if (this.exists(absolute) && !this.contains(realpathSync(absolute))) throw new Error("the file must be under the home");
    return { absolute, relative };
  }

  /** Whether a real path is the home or inside it. */
  private contains(real: string): boolean {
    return real === this.home || real.startsWith(this.home + sep);
  }

  /** Whether the nearest folder that exists above this path resolves inside the home. */
  private contained(path: string): void {
    let at = path;
    while (!this.exists(at)) {
      const parent = dirname(at);
      if (parent === at) break;
      at = parent;
    }
    if (!this.contains(realpathSync(at))) throw new Error("the file must be under the home");
  }
}

export const transcodeService = (transcode: Transcode): Service =>
  defineService({
    name: "transcode",
    methods: [
      method("transcodeAudio", ["string", "string"], (args) => transcode.transcodeAudio(args.str(0), args.str(1))),
    ],
    events: ["transcode"],
  });
