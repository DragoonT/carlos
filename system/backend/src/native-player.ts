/**
 * @file The native player, as a service: one `carlos-player FILE` at a time, its stdin commands
 * (play, pause, seek, quit) and its stdout JSON events. The player is a fullscreen Wayland window
 * of its own, so nothing places it. The binary beside the backend (a development build carries
 * it) wins over `/usr/bin/carlos-player`. A failed start, an early exit or a close ends in an
 * event rather than leaving a player stuck.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import type { NativePlayerState, NativePlayerStatus } from "../contract.ts";
import { numberOf, parseJson, recordOf, textOf } from "../host/check.ts";
import { defineService, method, type Service } from "../host/service.ts";

/** Where the installed player binary lives. */
export const NATIVE_PLAYER_HELPER = "/usr/bin/carlos-player";

/** A process starter; the real one pipes the player's stdin, stdout and stderr. */
export type NativePlayerSpawn = (command: string, args: string[]) => ChildProcess;

const defaultSpawn: NativePlayerSpawn = (command, args) =>
  spawn(command, args, { stdio: ["pipe", "pipe", "pipe"] });

export type NativePlayerOpenMode = "starting" | "missing";

export interface NativePlayerOptions {
  emit?: (event: string, value: unknown) => void;
  spawn?: NativePlayerSpawn;
  /** Whether a binary is there; `/usr/bin` in a test. */
  exists?: (path: string) => boolean;
  helper?: string;
  closeTimeoutMs?: number;
  log?: (text: string) => void;
}

class ActivePlayer {
  child: ChildProcess;
  title: string;
  state: NativePlayerStatus;
  position: number;
  duration: number;
  message: string;
  buffer: string;
  stderr: string;
  closing: boolean;
  exited: boolean;
  killTimer: ReturnType<typeof setTimeout> | null;

  constructor(child: ChildProcess, title: string) {
    this.child = child;
    this.title = title;
    this.state = "opening";
    this.position = 0;
    this.duration = 0;
    this.message = "";
    this.buffer = "";
    this.stderr = "";
    this.closing = false;
    this.exited = false;
    this.killTimer = null;
  }
}

const STATE_LINE = new Set(["playing", "paused", "buffering"]);

export class NativePlayer {
  emit: (event: string, value: unknown) => void;
  spawner: NativePlayerSpawn;
  exists: (path: string) => boolean;
  helper: string;
  closeTimeoutMs: number;
  log: (text: string) => void;
  private current: ActivePlayer | null;
  private snapshot: NativePlayerState | null;

  constructor(options: NativePlayerOptions = {}) {
    this.emit = options.emit ?? (() => undefined);
    this.spawner = options.spawn ?? defaultSpawn;
    this.exists = options.exists ?? ((path: string) => existsSync(path));
    // A development build carries its own player beside the backend (platforms/phone/dev), which
    // the installed package's in /usr/bin would otherwise shadow.
    const beside = join(dirname(process.execPath), "carlos-player");
    this.helper = options.helper ?? (this.exists(beside) ? beside : NATIVE_PLAYER_HELPER);
    this.closeTimeoutMs = options.closeTimeoutMs ?? 2000;
    this.log = options.log ?? ((text) => process.stderr.write("carlos-shell: " + text + "\n"));
    this.current = null;
    this.snapshot = null;
  }

  /** The player's public state now, or null before any open. */
  state(): NativePlayerState | null {
    if (this.snapshot === null) return null;
    return { ...this.snapshot };
  }

  /** Start the one player for `path`; an older player is asked to quit first. */
  open(path: string, title: string): NativePlayerOpenMode {
    if (!this.exists(this.helper)) return "missing";
    const previous = this.current;
    if (previous !== null) this.quit(previous);
    this.current = null;
    let child: ChildProcess;
    try {
      child = this.spawner(this.helper, [path]);
    } catch (error) {
      const why = error instanceof Error ? error.message : String(error);
      const message = "carlos-player failed to start: " + why;
      this.log("native player: " + message);
      this.snapshot = {
        state: "error",
        position: 0,
        duration: 0,
        title,
        message,
      };
      this.emit("nativePlayer", this.state());
      return "starting";
    }
    const player = new ActivePlayer(child, title);
    this.current = player;
    this.publish(player, "opening", "");
    this.watch(player);
    return "starting";
  }

  /** Play, pause, seek or close; false when no player is open or the command is unknown. */
  control(command: string, ms?: number): boolean {
    const player = this.current;
    if (player === null) {
      if (command !== "close") return false;
      const last = this.snapshot;
      if (last === null || last.state === "closed") return false;
      // A failed player has already exited; close still ends its state so the shell lets it go.
      this.snapshot = {
        state: "closed",
        position: 0,
        duration: 0,
        title: last.title,
        message: "",
      };
      this.emit("nativePlayer", this.state());
      return true;
    }
    if (player.closing) return false;
    if (command === "play" || command === "pause") return this.write(player, command);
    if (command === "seek") {
      const at = typeof ms === "number" && Number.isFinite(ms) ? Math.max(0, Math.round(ms)) : 0;
      return this.write(player, "seek " + String(at));
    }
    if (command === "close") {
      this.quit(player);
      return true;
    }
    return false;
  }

  /** Stop the player with the backend: quit, then make sure this process ends. */
  stop(): void {
    const player = this.current;
    if (player === null) return;
    if (player.killTimer !== null) {
      clearTimeout(player.killTimer);
      player.killTimer = null;
    }
    if (!player.exited) {
      this.write(player, "quit");
      // The backend is going away: no time for a quit to finish, and a stuck player ignores SIGTERM.
      try {
        player.child.kill("SIGKILL");
      } catch {
        // Already gone.
      }
    }
    this.finish(player, "closed", "");
  }

  private publish(player: ActivePlayer, state: NativePlayerStatus, message: string): void {
    if (state === "error") this.log("native player: " + message);
    player.state = state;
    player.message = message;
    const value: NativePlayerState = {
      state,
      position: player.position,
      duration: player.duration,
      title: player.title,
      message,
    };
    this.snapshot = value;
    this.emit("nativePlayer", { ...value });
  }

  private write(player: ActivePlayer, line: string): boolean {
    const stdin = player.child.stdin;
    if (stdin === null || stdin === undefined) return false;
    try {
      stdin.write(line + "\n");
      return true;
    } catch {
      return false;
    }
  }

  /** Ask a player to quit; kill it after the delay if it is still running. */
  private quit(player: ActivePlayer): void {
    if (player.exited || player.closing) return;
    player.closing = true;
    this.write(player, "quit");
    if (player.killTimer !== null) return;
    const timer = setTimeout(() => {
      player.killTimer = null;
      if (player.exited) return;
      // SIGKILL: a player stuck in GStreamer (a V4L2 decoder's deadlock froze one on the Redmi)
      // handles SIGTERM in the main loop that is stuck, and would never end.
      try {
        player.child.kill("SIGKILL");
      } catch {
        // Already gone.
      }
      if (this.current === player) this.finish(player, "closed", "");
    }, this.closeTimeoutMs);
    player.killTimer = timer;
  }

  private watch(player: ActivePlayer): void {
    const stdout = player.child.stdout;
    if (stdout !== null && stdout !== undefined) {
      stdout.on("data", (chunk: Uint8Array) => {
        if (this.current !== player) return;
        this.onData(player, Buffer.from(chunk).toString("utf8"));
      });
    }
    const stderr = player.child.stderr;
    if (stderr !== null && stderr !== undefined) {
      stderr.on("data", (chunk: Uint8Array) => {
        player.stderr = (player.stderr + Buffer.from(chunk).toString("utf8")).slice(-400);
      });
    }
    player.child.on("error", (error: Error) => {
      if (this.current !== player || player.exited) return;
      this.finish(player, "error", "carlos-player failed to start: " + error.message);
    });
    player.child.on("exit", (code: number | null, signal: string | null) => {
      this.onExit(player, code, signal);
    });
  }

  private onData(player: ActivePlayer, text: string): void {
    player.buffer += text;
    let at = player.buffer.indexOf("\n");
    while (at >= 0) {
      const line = player.buffer.slice(0, at).replace(/\r$/, "");
      player.buffer = player.buffer.slice(at + 1);
      this.onLine(player, line);
      at = player.buffer.indexOf("\n");
    }
  }

  private onLine(player: ActivePlayer, raw: string): void {
    const line = raw.trim();
    if (line.length === 0 || this.current !== player) return;
    const record = recordOf(parseJson(line));
    if (record === null) return;
    const event = textOf(record, "event");
    if (event === "state") {
      const state = textOf(record, "state");
      if (!STATE_LINE.has(state)) return;
      player.position = numberOf(record, "position", player.position);
      player.duration = numberOf(record, "duration", player.duration);
      this.publish(player, state as NativePlayerStatus, "");
    } else if (event === "ended") {
      this.publish(player, "ended", "");
    } else if (event === "error") {
      const message = textOf(record, "message");
      this.publish(player, "error", message.length > 0 ? message : "playback failed");
    } else if (event === "closed") {
      player.closing = true;
      // The reason goes on as the message: "back" when the person closed it with its back arrow,
      // which the page answers with a Back in the app below.
      this.publish(player, "closed", textOf(record, "reason"));
    }
  }

  private onExit(player: ActivePlayer, code: number | null, signal: string | null): void {
    player.exited = true;
    if (player.killTimer !== null) {
      clearTimeout(player.killTimer);
      player.killTimer = null;
    }
    const rest = player.buffer.trim();
    player.buffer = "";
    if (this.current === player && rest.length > 0) this.onLine(player, rest);
    if (this.current !== player) return;
    this.current = null;
    if (player.state === "error") {
      const detail = player.stderr.trim();
      if (detail.length > 0) this.log("native player: " + detail);
      return;
    }
    if (player.state === "closed") return;
    if (player.state === "ended" || player.closing || code === 0) {
      this.publish(player, "closed", "");
      return;
    }
    const detail = player.stderr.trim();
    const why =
      detail.length > 0
        ? detail.slice(-300)
        : code !== null
          ? "carlos-player exited with code " + String(code)
          : "carlos-player ended on " + (signal ?? "its own");
    this.publish(player, "error", why);
  }

  private finish(player: ActivePlayer, state: NativePlayerStatus, message: string): void {
    if (player.killTimer !== null) {
      clearTimeout(player.killTimer);
      player.killTimer = null;
    }
    player.exited = true;
    if (this.current === player) this.current = null;
    this.publish(player, state, message);
  }
}

export const nativePlayerService = (player: NativePlayer): Service =>
  defineService({
    name: "nativePlayer",
    methods: [
      method("nativePlayerControl", ["string", "value"], (args) => {
        const ms = args.value(1);
        return player.control(args.str(0), typeof ms === "number" && Number.isFinite(ms) ? ms : undefined);
      }),
      method("nativePlayerState", [], () => player.state()),
    ],
    events: ["nativePlayer"],
  });

let active: NativePlayer | null = null;

/** Give the loopback server the player route opens, wired from backend.ts. */
export const setNativePlayer = (player: NativePlayer | null): void => {
  active = player;
};

/** Start the player for a granted original, from the loopback POST route. */
export const openOriginal = (path: string, title: string): NativePlayerOpenMode =>
  active === null ? "missing" : active.open(path, title);
