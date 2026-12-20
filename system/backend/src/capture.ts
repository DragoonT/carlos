/**
 * @file The screen, as a service: a screenshot with grim, and one screen recording at a time with a
 * Wayland recorder. The session is sway on Wayland, so the tools are the ones that read the
 * compositor's output: grim for stills, wf-recorder or wl-screenrec for video, or GStreamer's
 * `pipewiresrc` when it is the one installed. Which tools are there is found at start; a method
 * whose tool is missing answers that plainly. The files go to Pictures/Screenshots and
 * Videos/Screen recordings, and the media library is told each time one is written. A recording
 * holds suspend from its start to its end, as a workout does, and a process that ends on its own
 * is a failure, reported with its reason (a disk full, the output gone).
 */
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import type { CaptureAvailable, CaptureResult, CaptureState, CaptureStopResult } from "../contract.ts";
import { recordOf } from "../host/check.ts";
import { run as defaultRun, type Runner } from "../host/run.ts";
import { asyncMethod, defineService, method, type Service } from "../host/service.ts";
import type { FileLibrary } from "./files.ts";
import { holdSuspend, type SuspendHold } from "./suspend.ts";

/** The audio a recording takes. */
export type CaptureAudio = "none" | "mic" | "system";

const AUDIO: CaptureAudio[] = ["none", "mic", "system"];

/** The tools the service looks for, by the command it runs. */
export interface CaptureCommands {
  grim: string;
  wfRecorder: string;
  wlScreenrec: string;
  gst: string;
  /** GStreamer's PipeWire source, present when `pipewiresrc` can record the screen. */
  pipewirePlugin: string;
}

const DEFAULT_COMMANDS: CaptureCommands = {
  grim: "grim",
  wfRecorder: "wf-recorder",
  wlScreenrec: "wl-screenrec",
  gst: "gst-launch-1.0",
  pipewirePlugin: "/usr/lib/gstreamer-1.0/libgstpipewire.so",
};

type RecorderKind = "wf-recorder" | "wl-screenrec" | "gstreamer";

/** A process starter; the real one runs the command with its output on a pipe a test can stand in. */
export type CaptureSpawn = (command: string, args: string[]) => ChildProcess;

const defaultSpawn: CaptureSpawn = (command, args) => spawn(command, args, { stdio: ["ignore", "ignore", "pipe"] });

export interface CaptureOptions {
  home: string;
  /** Told each time a screenshot or a recording is written. */
  library?: FileLibrary | null;
  emit?: (event: string, value: unknown) => void;
  now?: () => number;
  run?: Runner;
  spawn?: CaptureSpawn;
  hold?: (why: string) => SuspendHold;
  log?: (text: string) => void;
  /** Whether a path or command is there; `/usr/bin` in a test. */
  exists?: (path: string) => boolean;
  /** The commands, when they are somewhere else. */
  commands?: Partial<CaptureCommands>;
}

/** The one recording that is running: what the service knows while its process lives. */
class Recording {
  id: string;
  path: string;
  audio: CaptureAudio;
  startedAt: number;
  child: ChildProcess;
  stopping: boolean;
  reason: string;

  constructor(id: string, path: string, audio: CaptureAudio, startedAt: number, child: ChildProcess) {
    this.id = id;
    this.path = path;
    this.audio = audio;
    this.startedAt = startedAt;
    this.child = child;
    this.stopping = false;
    this.reason = "";
  }
}

const pad = (value: number): string => String(value).padStart(2, "0");

/** A date and time as carlOS names a file: 2026-12-14 10.44.02. */
const stamp = (ms: number): string => {
  const date = new Date(ms);
  return (
    String(date.getFullYear()) +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    " " +
    pad(date.getHours()) +
    "." +
    pad(date.getMinutes()) +
    "." +
    pad(date.getSeconds())
  );
};

const audioOf = (value: unknown): CaptureAudio => (typeof value === "string" && (AUDIO as string[]).includes(value) ? (value as CaptureAudio) : "none");

/** Whether a command is on the path, or a path is there. */
const isThere = (command: string, exists: (path: string) => boolean): boolean => {
  if (command.includes("/")) return exists(command);
  const path = process.env["PATH"] ?? "";
  for (const dir of path.split(":")) if (dir.length > 0 && exists(join(dir, command))) return true;
  return false;
};

/** What a recorder is asked to do, from its kind and the audio wanted. */
const recorderArgs = (kind: RecorderKind, output: string, audio: CaptureAudio): string[] => {
  if (kind === "wf-recorder") {
    const args = ["-f", output, "-c", "libx264"];
    if (audio === "mic") args.push("--audio");
    if (audio === "system") args.push("--audio=@DEFAULT_MONITOR@");
    return args;
  }
  if (kind === "wl-screenrec") {
    const args = ["-f", output];
    if (audio === "mic") args.push("--audio");
    if (audio === "system") args.push("--audio", "--audio-device", "@DEFAULT_MONITOR@");
    return args;
  }
  const args = ["-e", "pipewiresrc", "!", "videoconvert", "!", "queue", "!", "x264enc", "tune=zerolatency", "!", "h264parse", "!", "mp4mux", "name=mux", "!", "filesink", "location=" + output];
  if (audio !== "none") {
    args.push("pulsesrc");
    if (audio === "system") args.push("device=@DEFAULT_MONITOR@");
    args.push("!", "audioconvert", "!", "avenc_aac", "!", "mux.");
  }
  return args;
};

export class Capture {
  home: string;
  library: FileLibrary | null;
  emit: (event: string, value: unknown) => void;
  clock: () => number;
  runner: Runner;
  spawner: CaptureSpawn;
  hold: (why: string) => SuspendHold;
  log: (text: string) => void;
  commands: CaptureCommands;
  screenshotTool: string | null;
  recorder: RecorderKind | null;
  recorderCommand: string;
  current: Recording | null;
  suspend: SuspendHold | null;
  timer: ReturnType<typeof setInterval> | null;

  constructor(options: CaptureOptions) {
    const exists = options.exists ?? ((path: string) => existsSync(path));
    const commands: CaptureCommands = {
      grim: options.commands?.grim ?? DEFAULT_COMMANDS.grim,
      wfRecorder: options.commands?.wfRecorder ?? DEFAULT_COMMANDS.wfRecorder,
      wlScreenrec: options.commands?.wlScreenrec ?? DEFAULT_COMMANDS.wlScreenrec,
      gst: options.commands?.gst ?? DEFAULT_COMMANDS.gst,
      pipewirePlugin: options.commands?.pipewirePlugin ?? DEFAULT_COMMANDS.pipewirePlugin,
    };
    this.home = resolve(options.home);
    this.library = options.library ?? null;
    this.emit = options.emit ?? (() => undefined);
    this.clock = options.now ?? (() => Date.now());
    this.runner = options.run ?? defaultRun;
    this.spawner = options.spawn ?? defaultSpawn;
    this.hold = options.hold ?? ((why) => holdSuspend(why));
    this.log = options.log ?? ((text) => process.stderr.write("carlos-shell: " + text + "\n"));
    this.commands = commands;
    this.screenshotTool = isThere(commands.grim, exists) ? commands.grim : null;
    this.recorder = null;
    this.recorderCommand = "";
    if (isThere(commands.wfRecorder, exists)) {
      this.recorder = "wf-recorder";
      this.recorderCommand = commands.wfRecorder;
    } else if (isThere(commands.wlScreenrec, exists)) {
      this.recorder = "wl-screenrec";
      this.recorderCommand = commands.wlScreenrec;
    } else if (isThere(commands.gst, exists) && exists(commands.pipewirePlugin)) {
      this.recorder = "gstreamer";
      this.recorderCommand = commands.gst;
    }
    this.current = null;
    this.suspend = null;
    this.timer = null;
  }

  /** Which screen tools this machine has. */
  available(): CaptureAvailable {
    return { screenshot: this.screenshotTool !== null, recording: this.recorder !== null };
  }

  /** A path under the home, checked; the default when the caller names none. */
  private outputOf(given: unknown, fallback: string): string {
    const raw = typeof given === "string" && given.trim().length > 0 ? given.trim() : fallback;
    const absolute = resolve(this.home, raw);
    if (absolute !== this.home && !absolute.startsWith(this.home + sep)) throw new Error("the output must be under the home");
    return absolute.slice(this.home.length + 1).split(sep).join("/");
  }

  /** Tell the media library what was written, when one is there to tell. */
  private changed(path: string): void {
    if (this.library === null) return;
    void this.library.noteChanged([path]).catch(() => undefined);
  }

  /** Take a PNG with grim into a path already checked under the home, with an optional screen region. */
  private async takeScreenshot(path: string, region?: string): Promise<CaptureResult> {
    const tool = this.screenshotTool;
    if (tool === null) throw new Error("no screenshot tool is installed");
    const absolute = join(this.home, path);
    mkdirSync(dirname(absolute), { recursive: true });
    const args = region === undefined ? [absolute] : ["-g", region, absolute];
    const result = await this.runner(tool, args, { timeoutMs: 15000 });
    if (result.code !== 0) {
      const why = result.stderr.trim();
      throw new Error("the screenshot failed" + (why.length > 0 ? ": " + why : ""));
    }
    this.changed(path);
    return { path };
  }

  /** Take a PNG with grim, into Pictures/Screenshots unless the caller names its file. */
  async screenshot(input: unknown): Promise<CaptureResult> {
    const record = recordOf(input) ?? {};
    const path = this.outputOf(record["output"], "Pictures/Screenshots/Screenshot " + stamp(this.clock()) + ".png");
    return this.takeScreenshot(path);
  }

  /**
   * Take a screenshot for the session's keys, into Pictures/Screenshots like an app's, with an
   * optional slurp region "X,Y WxH" passed to grim's -g. The region is refused unless it is only
   * digits, a comma, a space and an x.
   */
  async keyScreenshot(region?: string): Promise<CaptureResult> {
    if (region !== undefined && !/^\d+,\d+ \d+x\d+$/.test(region)) throw new Error("invalid screenshot region");
    const path = "Pictures/Screenshots/Screenshot " + stamp(this.clock()) + ".png";
    return this.takeScreenshot(path, region);
  }

  /** Start the one recording; a second fails while one runs. */
  async start(input: unknown): Promise<{ id: string }> {
    if (this.current !== null) throw new Error("a screen recording is already running");
    const kind = this.recorder;
    if (kind === null) throw new Error("no screen recording tool is installed");
    const record = recordOf(input) ?? {};
    const audio = audioOf(record["audio"]);
    const path = this.outputOf(record["output"], "Videos/Screen recordings/Screen recording " + stamp(this.clock()) + ".mp4");
    const absolute = join(this.home, path);
    mkdirSync(dirname(absolute), { recursive: true });
    const startedAt = this.clock();
    const id = "capture-" + startedAt.toString(36) + "-" + Math.random().toString(36).slice(2, 8);
    let child: ChildProcess;
    try {
      child = this.spawner(this.recorderCommand, recorderArgs(kind, absolute, audio));
    } catch (error) {
      throw new Error("the recorder did not start: " + (error instanceof Error ? error.message : String(error)));
    }
    const recording = new Recording(id, path, audio, startedAt, child);
    this.current = recording;
    this.suspend = this.hold("the screen is being recorded");
    this.watch(recording);
    this.timer = setInterval(() => this.tick(), 1000);
    this.emit("capture", this.snapshot(recording, "recording"));
    return { id };
  }

  /** Watch the recorder: a process that ends by itself failed. */
  private watch(recording: Recording): void {
    const stderr = recording.child.stderr;
    if (stderr !== null) {
      stderr.on("data", (chunk: Uint8Array) => {
        recording.reason = (recording.reason + Buffer.from(chunk).toString()).slice(-300).trim();
      });
    }
    recording.child.on("error", (error: Error) => {
      if (this.current !== recording) return;
      this.fail(recording, "the recorder did not start: " + error.message);
    });
    recording.child.on("exit", (code: number | null, signal: string | null) => {
      if (this.current !== recording || recording.stopping) return;
      let why = recording.reason;
      if (why.length === 0) why = code !== null ? "the recorder exited with code " + String(code) : "the recorder ended on " + (signal ?? "its own");
      this.fail(recording, why);
    });
  }

  private tick(): void {
    const recording = this.current;
    if (recording === null) return;
    this.emit("capture", this.snapshot(recording, "recording"));
  }

  /** Stop the recording cleanly: SIGINT, then wait for the recorder to finish its file. */
  async stop(): Promise<CaptureStopResult> {
    const recording = this.current;
    if (recording === null) throw new Error("no screen recording is running");
    recording.stopping = true;
    return new Promise<CaptureStopResult>((settle) => {
      const child = recording.child;
      const done = (): void => {
        const result = this.finish(recording, "stopped");
        settle(result);
      };
      if (child.exitCode !== null || child.signalCode !== null) {
        done();
        return;
      }
      child.once("exit", () => done());
      try {
        child.kill("SIGINT");
      } catch {
        done();
      }
    });
  }

  /** The current recording, or null. */
  state(): CaptureState | null {
    const recording = this.current;
    return recording === null ? null : this.snapshot(recording, "recording");
  }

  private snapshot(recording: Recording, state: "recording" | "stopped" | "failed"): CaptureState {
    const seconds = Math.max(0, Math.round((this.clock() - recording.startedAt) / 1000));
    const value: CaptureState = {
      id: recording.id,
      path: recording.path,
      audio: recording.audio,
      startedAt: recording.startedAt,
      seconds,
      state,
    };
    if (state === "failed") value.reason = recording.reason.length > 0 ? recording.reason : "the recorder stopped";
    return value;
  }

  private fail(recording: Recording, reason: string): void {
    recording.reason = reason;
    this.finish(recording, "failed");
  }

  /** Let go of a recording: suspend, the timer, the library and the event. */
  private finish(recording: Recording, state: "stopped" | "failed"): CaptureStopResult {
    if (this.current === recording) this.current = null;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    const suspend = this.suspend;
    this.suspend = null;
    if (suspend !== null) suspend.release();
    recording.stopping = false;
    this.changed(recording.path);
    const value = this.snapshot(recording, state);
    this.emit("capture", value);
    return { path: recording.path, seconds: value.seconds };
  }
}

export const captureService = (capture: Capture): Service =>
  defineService({
    name: "capture",
    methods: [
      method("captureAvailable", [], () => capture.available()),
      asyncMethod("captureScreenshot", ["value"], (args) => capture.screenshot(args.value(0))),
      asyncMethod("captureStart", ["value"], (args) => capture.start(args.value(0))),
      asyncMethod("captureStop", [], () => capture.stop()),
      method("captureState", [], () => capture.state()),
    ],
    events: ["capture"],
  });
