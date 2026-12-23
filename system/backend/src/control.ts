/**
 * @file Commands run on the phone for its paired computer (docs/phone-control.md): a shell command
 * started in its own session, its bytes out as base64 events, one exit event per command, and a
 * hold on suspend while the computer controls the phone. A command that stops or times out takes
 * its whole process group with it.
 */
import { spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import type { ControlEvent } from "../contract.ts";
import { defineService, method, type Service } from "../host/service.ts";
import { holdSuspend, type SuspendHold } from "./suspend.ts";

/** The most command text accepted: 64 KB. */
const MAX_COMMAND = 64 * 1024;
/** The most stdin accepted, decoded: 512 KB. */
const MAX_STDIN = 512 * 1024;
/** The most output accepted across stdout and stderr: 4 MB. */
const MAX_OUTPUT = 4 * 1024 * 1024;
/** The most commands running at once. */
const MAX_COMMANDS = 4;
/** The most bytes in one output event: 48 KB. */
const FLUSH_BYTES = 48 * 1024;
/** How often a small amount of output is gathered before it is sent. */
const FLUSH_MS = 50;
/** How long to wait for a command's pipes to close after it has exited. */
const CLOSE_WAIT_MS = 500;
/** How long to wait for a killed command to go before its end is reported anyway. */
const KILL_WAIT_MS = 2000;
/** The shortest and longest time a command may run. */
const MIN_TIMEOUT_MS = 1000;
const MAX_TIMEOUT_MS = 600000;
/** The longest a hold on suspend lasts: an hour. */
const MAX_HOLD_MS = 3600000;

type ControlReason = "" | "timeout" | "stopped" | "too-much" | "failed";
type StreamKind = "out" | "err";

const SIGNAL_NUMBERS: Record<string, number> = {
  SIGHUP: 1,
  SIGINT: 2,
  SIGQUIT: 3,
  SIGILL: 4,
  SIGTRAP: 5,
  SIGABRT: 6,
  SIGBUS: 7,
  SIGFPE: 8,
  SIGKILL: 9,
  SIGUSR1: 10,
  SIGSEGV: 11,
  SIGUSR2: 12,
  SIGPIPE: 13,
  SIGALRM: 14,
  SIGTERM: 15,
  SIGSTKFLT: 16,
  SIGCHLD: 17,
  SIGCONT: 18,
  SIGSTOP: 19,
  SIGTSTP: 20,
  SIGTTIN: 21,
  SIGTTOU: 22,
  SIGURG: 23,
  SIGXCPU: 24,
  SIGXFSZ: 25,
  SIGVTALRM: 26,
  SIGPROF: 27,
  SIGWINCH: 28,
  SIGIO: 29,
  SIGPWR: 30,
  SIGSYS: 31,
};

const signalCode = (signal: string): number => {
  const value = SIGNAL_NUMBERS[signal];
  return typeof value === "number" ? 128 + value : -1;
};

const envOf = (extra: Record<string, string> | undefined): Record<string, string> => {
  const entries: [string, string][] = [];
  for (const key of Object.keys(process.env)) {
    const value = process.env[key];
    if (typeof value === "string") entries.push([key, value]);
  }
  if (extra !== undefined) {
    for (const key of Object.keys(extra)) entries.push([key, extra[key]]);
  }
  return Object.fromEntries(entries);
};

const decodeStdin = (text: string): Buffer => {
  if (text.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) throw new Error("stdin is not base64");
  if (text.length === 0) return Buffer.alloc(0);
  const bytes = Buffer.from(text, "base64");
  if (bytes.length > MAX_STDIN) throw new Error("stdin is over 512 KB decoded");
  return bytes;
};

const clampTimeout = (timeoutMs: number): number => {
  const value = Number.isFinite(timeoutMs) ? Math.trunc(timeoutMs) : MAX_TIMEOUT_MS;
  if (value < MIN_TIMEOUT_MS) return MIN_TIMEOUT_MS;
  if (value > MAX_TIMEOUT_MS) return MAX_TIMEOUT_MS;
  return value;
};

interface CommandRun {
  id: string;
  child: ChildProcess;
  group: boolean;
  reason: ControlReason;
  total: number;
  exited: boolean;
  exitCode: number | null;
  exitSignal: string | null;
  exitSent: boolean;
  timeoutTimer: ReturnType<typeof setTimeout> | null;
  closeTimer: ReturnType<typeof setTimeout> | null;
  outTimer: ReturnType<typeof setTimeout> | null;
  errTimer: ReturnType<typeof setTimeout> | null;
  outChunks: Buffer[];
  outBytes: number;
  errChunks: Buffer[];
  errBytes: number;
  outLast: number;
  errLast: number;
}

export interface PhoneControlOptions {
  /** Where an output or exit event goes: the page, through the backend's emitter. */
  emit: (value: ControlEvent) => void;
  /** The home folder a command starts in (default the user's home). */
  home?: string;
  /** Extra environment on top of the session's own. */
  env?: Record<string, string>;
  /** Whether a path exists (default `existsSync`; tests inject one). */
  exists?: (path: string) => boolean;
  /** How a hold on suspend is made (default `holdSuspend`; tests inject one). */
  hold?: (why: string) => SuspendHold;
}

export class PhoneControl {
  private emit: (value: ControlEvent) => void;
  private home: string;
  private environment: Record<string, string>;
  private setsidPath: string | null;
  private makeHold: (why: string) => SuspendHold;
  private runs = new Map<string, CommandRun>();
  private suspend: SuspendHold | null = null;
  private holdTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: PhoneControlOptions) {
    this.emit = options.emit;
    this.home = options.home ?? homedir();
    this.environment = envOf(options.env);
    this.makeHold = options.hold ?? ((why) => holdSuspend(why));
    const exists = options.exists ?? ((path: string) => existsSync(path));
    if (exists("/usr/bin/setsid")) this.setsidPath = "/usr/bin/setsid";
    else if (exists("/bin/setsid")) this.setsidPath = "/bin/setsid";
    else this.setsidPath = null;
    this.suspend = null;
    this.holdTimer = null;
  }

  /** Start a command as the session's user; its output and end arrive as events. */
  run(id: string, command: string, stdin: string, timeoutMs: number): void {
    if (id.length === 0) throw new Error("a command needs an id");
    if (this.runs.has(id)) throw new Error("a command with that id is already running");
    if (command.trim().length === 0) throw new Error("the command is empty");
    if (Buffer.byteLength(command, "utf8") > MAX_COMMAND) throw new Error("the command is over 64 KB");
    const input = decodeStdin(stdin);
    if (this.runs.size >= MAX_COMMANDS) throw new Error("four commands are already running");
    const timeout = clampTimeout(timeoutMs);
    let child: ChildProcess;
    try {
      if (this.setsidPath !== null) {
        child = spawn(this.setsidPath, ["sh", "-c", command], {
          cwd: this.home,
          env: this.environment,
          stdio: ["pipe", "pipe", "pipe"],
        });
      } else {
        child = spawn("sh", ["-c", command], {
          cwd: this.home,
          env: this.environment,
          stdio: ["pipe", "pipe", "pipe"],
        });
      }
    } catch {
      this.emit({ id, kind: "exit", data: "", code: -1, reason: "failed" });
      return;
    }
    const run: CommandRun = {
      id,
      child,
      group: this.setsidPath !== null,
      reason: "",
      total: 0,
      exited: false,
      exitCode: null,
      exitSignal: null,
      exitSent: false,
      timeoutTimer: null,
      closeTimer: null,
      outTimer: null,
      errTimer: null,
      outChunks: [],
      outBytes: 0,
      errChunks: [],
      errBytes: 0,
      outLast: 0,
      errLast: 0,
    };
    this.runs.set(id, run);
    const stdout = child.stdout;
    if (stdout !== null) {
      stdout.on("data", (chunk: Buffer) => this.receive(run, "out", chunk));
    }
    const stderr = child.stderr;
    if (stderr !== null) {
      stderr.on("data", (chunk: Buffer) => this.receive(run, "err", chunk));
    }
    const inputStream = child.stdin;
    if (inputStream !== null) {
      inputStream.on("error", () => undefined);
    }
    child.on("error", () => {
      if (run.exitSent) return;
      if (run.reason.length === 0) run.reason = "failed";
      run.exitCode = -1;
      run.exitSignal = null;
      this.finish(run);
    });
    child.on("exit", (code: number | null, signal: string | null) => {
      if (run.exitSent) return;
      run.exited = true;
      run.exitCode = code;
      run.exitSignal = signal;
      if (run.timeoutTimer !== null) {
        clearTimeout(run.timeoutTimer);
        run.timeoutTimer = null;
      }
      if (run.reason.length > 0) {
        this.finish(run);
        return;
      }
      run.closeTimer = setTimeout(() => {
        run.closeTimer = null;
        this.finish(run);
      }, CLOSE_WAIT_MS);
    });
    child.on("close", (code: number | null, signal: string | null) => {
      if (run.exitSent) return;
      run.exited = true;
      if (run.exitCode === null && run.exitSignal === null) {
        run.exitCode = code;
        run.exitSignal = signal;
      }
      this.finish(run);
    });
    run.timeoutTimer = setTimeout(() => {
      run.timeoutTimer = null;
      this.stopRun(run, "timeout");
    }, timeout);
    if (inputStream !== null) {
      try {
        if (input.length > 0) inputStream.write(input);
        inputStream.end();
      } catch {
        // The command may have exited before reading its input.
      }
    }
  }

  /** Stop one command and everything it started; "" stops every one. */
  stop(id: string): void {
    if (id.length === 0) {
      const ids: string[] = [];
      for (const key of this.runs.keys()) ids.push(key);
      for (const key of ids) {
        const run = this.runs.get(key);
        if (run !== undefined) this.stopRun(run, "stopped");
      }
      return;
    }
    const run = this.runs.get(id);
    if (run !== undefined) this.stopRun(run, "stopped");
  }

  /** Keep the phone from suspending for this many milliseconds, an hour at most; 0 lets it go. */
  hold(ms: number): void {
    this.releaseHold();
    if (!Number.isFinite(ms) || ms <= 0) return;
    const duration = Math.min(MAX_HOLD_MS, Math.trunc(ms));
    if (duration <= 0) return;
    try {
      this.suspend = this.makeHold("your computer controls this phone");
    } catch {
      this.suspend = null;
      return;
    }
    const timer = setTimeout(() => {
      this.holdTimer = null;
      this.releaseHold();
    }, duration);
    timer.unref();
    this.holdTimer = timer;
  }

  /** Stop every command and let go of any hold on suspend. */
  close(): void {
    this.stop("");
    this.releaseHold();
  }

  private releaseHold(): void {
    if (this.holdTimer !== null) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
    const hold = this.suspend;
    this.suspend = null;
    if (hold !== null) {
      try {
        hold.release();
      } catch {
        // The hold is being dropped anyway.
      }
    }
  }

  private receive(run: CommandRun, kind: StreamKind, chunk: Buffer): void {
    if (run.exitSent || run.reason.length > 0) return;
    const remaining = MAX_OUTPUT - run.total;
    if (remaining <= 0) {
      this.stopRun(run, "too-much");
      return;
    }
    const data = chunk.length > remaining ? chunk.subarray(0, remaining) : chunk;
    if (data.length === 0) return;
    run.total += data.length;
    this.enqueue(run, kind, Buffer.from(data));
    if (run.total >= MAX_OUTPUT) this.stopRun(run, "too-much");
  }

  private enqueue(run: CommandRun, kind: StreamKind, chunk: Buffer): void {
    if (kind === "out") {
      run.outChunks.push(chunk);
      run.outBytes += chunk.length;
    } else {
      run.errChunks.push(chunk);
      run.errBytes += chunk.length;
    }
    const timer = kind === "out" ? run.outTimer : run.errTimer;
    if (timer !== null) return;
    const bytes = kind === "out" ? run.outBytes : run.errBytes;
    if (bytes >= FLUSH_BYTES) {
      const last = kind === "out" ? run.outLast : run.errLast;
      const elapsed = Date.now() - last;
      if (elapsed >= FLUSH_MS) {
        this.flush(run, kind, false);
        return;
      }
      this.schedule(run, kind, Math.max(1, FLUSH_MS - elapsed));
      return;
    }
    this.schedule(run, kind, FLUSH_MS);
  }

  private schedule(run: CommandRun, kind: StreamKind, ms: number): void {
    const timer = setTimeout(() => {
      if (kind === "out") run.outTimer = null;
      else run.errTimer = null;
      if (run.exitSent) return;
      this.flush(run, kind, false);
    }, ms);
    if (kind === "out") run.outTimer = timer;
    else run.errTimer = timer;
  }

  private take(run: CommandRun, kind: StreamKind, limit: number): Buffer {
    const chunks = kind === "out" ? run.outChunks : run.errChunks;
    let bytes = kind === "out" ? run.outBytes : run.errBytes;
    if (bytes <= 0) return Buffer.alloc(0);
    if (bytes <= limit) {
      const all = Buffer.concat(chunks, bytes);
      chunks.splice(0, chunks.length);
      if (kind === "out") run.outBytes = 0;
      else run.errBytes = 0;
      return all;
    }
    const parts: Buffer[] = [];
    let left = limit;
    while (left > 0 && chunks.length > 0) {
      const head = chunks[0];
      if (head.length <= left) {
        parts.push(head);
        chunks.shift();
        left -= head.length;
        bytes -= head.length;
      } else {
        parts.push(head.subarray(0, left));
        chunks[0] = head.subarray(left);
        bytes -= left;
        left = 0;
      }
    }
    if (kind === "out") run.outBytes = bytes;
    else run.errBytes = bytes;
    return Buffer.concat(parts, limit - left);
  }

  private flush(run: CommandRun, kind: StreamKind, all: boolean): void {
    if (all) {
      for (;;) {
        const bytes = kind === "out" ? run.outBytes : run.errBytes;
        if (bytes <= 0) return;
        const data = this.take(run, kind, FLUSH_BYTES);
        this.emitData(run, kind, data);
      }
    }
    const bytes = kind === "out" ? run.outBytes : run.errBytes;
    if (bytes <= 0) return;
    const data = this.take(run, kind, FLUSH_BYTES);
    if (kind === "out") run.outLast = Date.now();
    else run.errLast = Date.now();
    this.emitData(run, kind, data);
    const left = kind === "out" ? run.outBytes : run.errBytes;
    const timer = kind === "out" ? run.outTimer : run.errTimer;
    if (left > 0 && timer === null) this.schedule(run, kind, FLUSH_MS);
  }

  private emitData(run: CommandRun, kind: StreamKind, data: Buffer): void {
    if (data.length === 0) return;
    this.emit({ id: run.id, kind, data: data.toString("base64"), code: 0, reason: "" });
  }

  private stopRun(run: CommandRun, reason: "timeout" | "stopped" | "too-much"): void {
    if (run.exitSent) return;
    if (run.reason.length === 0) run.reason = reason;
    if (run.timeoutTimer !== null) {
      clearTimeout(run.timeoutTimer);
      run.timeoutTimer = null;
    }
    this.kill(run);
    if (run.exited) {
      this.finish(run);
      return;
    }
    // A killed process stuck in the kernel sends no exit: the computer still hears the end.
    if (run.closeTimer !== null) return;
    run.closeTimer = setTimeout(() => {
      run.closeTimer = null;
      this.finish(run);
    }, KILL_WAIT_MS);
  }

  private kill(run: CommandRun): void {
    try {
      run.child.kill("SIGKILL");
    } catch {
      // The child is already gone.
    }
    if (!run.group) return;
    const pid = run.child.pid;
    if (typeof pid !== "number") return;
    try {
      const killer = spawn("kill", ["-KILL", "--", "-" + String(pid)], { stdio: ["ignore", "ignore", "ignore"] });
      killer.on("error", () => undefined);
    } catch {
      // No kill utility; the child itself was still signalled.
    }
  }

  private finish(run: CommandRun): void {
    if (run.exitSent) return;
    run.exitSent = true;
    if (run.timeoutTimer !== null) {
      clearTimeout(run.timeoutTimer);
      run.timeoutTimer = null;
    }
    if (run.closeTimer !== null) {
      clearTimeout(run.closeTimer);
      run.closeTimer = null;
    }
    if (run.outTimer !== null) {
      clearTimeout(run.outTimer);
      run.outTimer = null;
    }
    if (run.errTimer !== null) {
      clearTimeout(run.errTimer);
      run.errTimer = null;
    }
    this.runs.delete(run.id);
    this.flush(run, "out", true);
    this.flush(run, "err", true);
    let code = -1;
    if (run.reason.length === 0) {
      if (run.exitCode !== null) code = run.exitCode;
      else if (run.exitSignal !== null) code = signalCode(run.exitSignal);
    }
    this.emit({ id: run.id, kind: "exit", data: "", code, reason: run.reason });
  }
}

export const controlService = (control: PhoneControl): Service =>
  defineService({
    name: "control",
    methods: [
      method("controlRun", ["string", "string", "string", "number"], (args) =>
        control.run(args.str(0), args.str(1), args.str(2), args.num(3)),
      ),
      method("controlStop", ["string"], (args) => control.stop(args.str(0))),
      method("controlHold", ["number"], (args) => control.hold(args.num(0))),
    ],
    events: ["control"],
  });
