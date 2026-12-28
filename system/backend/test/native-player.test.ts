/**
 * @file The native player without a Wayland session: a fake child is the helper and its stdout
 * JSON events and stdin commands are checked, along with missing binaries, early exits, close's
 * kill after the delay and the stop that never leaves a stuck player.
 */
import assert from "node:assert/strict";
import type { ChildProcess } from "node:child_process";
import { EventEmitter } from "node:events";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import type { NativePlayerState } from "../contract.ts";
import { NATIVE_PLAYER_HELPER, NativePlayer, type NativePlayerOptions } from "../src/native-player.ts";

class FakeChild extends EventEmitter {
  pid: number;
  stdinWrites: string[] = [];
  stdin = {
    write: (text: string): boolean => {
      this.stdinWrites.push(text);
      return true;
    },
  };
  stdout = new EventEmitter();
  stderr = new EventEmitter();
  killed: string[] = [];
  exitCode: number | null = null;

  constructor(pid = 100) {
    super();
    this.pid = pid;
  }

  kill(signal?: string): boolean {
    this.killed.push(signal ?? "");
    return true;
  }

  line(value: unknown): void {
    const text = typeof value === "string" ? value : JSON.stringify(value) + "\n";
    this.stdout.emit("data", Buffer.from(text));
  }

  end(code: number | null = 0, signal: string | null = null): void {
    this.exitCode = code;
    this.emit("exit", code, signal);
  }
}

interface Spawned {
  command: string;
  args: string[];
  child: FakeChild;
}

const setup = (
  options: Partial<NativePlayerOptions> & { pid?: number } = {},
): {
  player: NativePlayer;
  spawned: Spawned[];
  events: NativePlayerState[];
} => {
  const spawned: Spawned[] = [];
  const events: NativePlayerState[] = [];
  let nextPid = options.pid ?? 100;
  const player = new NativePlayer({
    exists: (path) => path === NATIVE_PLAYER_HELPER,
    spawn: (command, args) => {
      const child = new FakeChild(nextPid);
      nextPid += 1;
      spawned.push({ command, args, child });
      return child as unknown as ChildProcess;
    },
    emit: (event, value) => {
      assert.equal(event, "nativePlayer");
      events.push(value as NativePlayerState);
    },
    log: () => undefined,
    ...options,
  });
  return { player, spawned, events };
};

const waitFor = async (check: () => boolean, timeoutMs = 1000): Promise<void> => {
  const deadline = Date.now() + timeoutMs;
  while (!check()) {
    if (Date.now() > deadline) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

describe("native player", () => {
  it("starts the binary beside the backend when there is one, else /usr/bin/carlos-player", () => {
    const beside = join(dirname(process.execPath), "carlos-player");
    const at = setup({ exists: (path) => path === beside });
    at.player.open("/home/Videos/clip.mp4", "clip.mp4");
    assert.equal(at.spawned[0]?.command, beside);
    at.player.stop();

    const installed = setup();
    installed.player.open("/home/Videos/clip.mp4", "clip.mp4");
    assert.equal(installed.spawned[0]?.command, NATIVE_PLAYER_HELPER);
    assert.deepEqual(installed.spawned[0]?.args, ["/home/Videos/clip.mp4"]);
    installed.player.stop();
  });

  it("turns the player's stdout JSON lines into page events", () => {
    const { player, spawned, events } = setup({ pid: 101 });
    assert.equal(player.open("/home/Videos/clip.mp4", "clip.mp4"), "starting");
    assert.equal(spawned.length, 1);
    assert.deepEqual(events[0], {
      state: "opening",
      position: 0,
      duration: 0,
      title: "clip.mp4",
      message: "",
    });
    assert.deepEqual(player.state(), events[0]);

    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    child.stdout.emit("data", Buffer.from('{"event":"state","state":"playing","position":1200,'));
    child.stdout.emit("data", Buffer.from('"duration":5000}\n'));
    assert.deepEqual(events.at(-1), {
      state: "playing",
      position: 1200,
      duration: 5000,
      title: "clip.mp4",
      message: "",
    });
    child.line({ event: "state", state: "buffering", position: 2500, duration: 5000 });
    assert.equal(events.at(-1)?.state, "buffering");
    assert.equal(events.at(-1)?.position, 2500);
    child.line({ event: "state", state: "paused", position: 3000, duration: 5000 });
    assert.equal(events.at(-1)?.state, "paused");
    child.line("not json\n");
    assert.equal(events.at(-1)?.state, "paused");
    child.line({ event: "ended" });
    assert.equal(events.at(-1)?.state, "ended");
    child.line({ event: "error", message: "no codec" });
    assert.equal(events.at(-1)?.state, "error");
    assert.equal(events.at(-1)?.message, "no codec");
    child.end(0);
    assert.equal(events.at(-1)?.state, "error", "an error's exit keeps the error");
    player.stop();
  });

  it("logs a failure and lets close clear an error state", () => {
    const logs: string[] = [];
    const { player, spawned, events } = setup({ log: (text) => logs.push(text) });
    player.open("/home/a.mp4", "a.mp4");
    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    child.line({ event: "error", message: "no codec" });
    assert.equal(events.at(-1)?.state, "error");
    assert.ok(logs.some((line) => line.includes("no codec")), "the error message is logged");
    child.stderr.emit("data", Buffer.from("  gstreamer failed  \n"));
    child.end(1);
    assert.equal(events.at(-1)?.state, "error", "an error's exit keeps the error");
    assert.ok(logs.some((line) => line === "native player: gstreamer failed"), "the stderr tail is logged, trimmed");
    assert.ok(logs.every((line) => !line.includes("a.mp4")), "the title and path are not logged");

    const count = events.length;
    assert.equal(player.control("close"), true);
    assert.deepEqual(events.at(-1), {
      state: "closed",
      position: 0,
      duration: 0,
      title: "a.mp4",
      message: "",
    });
    assert.equal(events.length, count + 1, "close publishes closed once");
    assert.equal(player.control("close"), false);
    assert.equal(events.length, count + 1, "a second close does nothing");
  });

  it("closes when the player says the person pressed its back arrow, once", () => {
    const { player, spawned, events } = setup();
    player.open("/home/a.mp4", "a.mp4");
    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    child.line({ event: "closed", reason: "back" });
    assert.equal(events.at(-1)?.state, "closed");
    assert.equal(events.at(-1)?.message, "back", "the reason travels as the message");
    assert.equal(player.control("play"), false, "a closed player takes no commands");
    const count = events.length;
    child.end(0);
    assert.equal(events.length, count, "the exit after the closed event is not repeated");
    assert.equal(player.state()?.state, "closed");
  });

  it("quits an older player before opening another", () => {
    const { player, spawned, events } = setup({ closeTimeoutMs: 50 });
    assert.equal(player.open("/home/a.mp4", "a.mp4"), "starting");
    assert.equal(player.open("/home/b.mp4", "b.mp4"), "starting");
    assert.equal(spawned.length, 2);
    const first = spawned[0]?.child;
    const second = spawned[1]?.child;
    assert.ok(first !== undefined && second !== undefined);
    assert.deepEqual(first.stdinWrites, ["quit\n"]);
    assert.equal(events.at(-1)?.state, "opening");
    assert.equal(events.at(-1)?.title, "b.mp4");
    const count = events.length;
    first.end(0);
    assert.equal(events.length, count, "the replaced player's exit does not change the new player");
    assert.equal(player.state()?.title, "b.mp4");
    assert.equal(player.state()?.state, "opening");
    player.stop();
  });

  it("answers missing when carlos-player is absent", () => {
    let attempts = 0;
    const { player, events } = setup({
      exists: () => false,
      spawn: () => {
        attempts += 1;
        throw new Error("should not spawn");
      },
    });
    assert.equal(player.open("/home/a.mp4", "a.mp4"), "missing");
    assert.equal(attempts, 0);
    assert.equal(events.length, 0);
    assert.equal(player.state(), null);
  });

  it("writes play, pause and seek to the player's stdin", () => {
    const { player, spawned } = setup();
    assert.equal(player.control("play"), false);
    player.open("/home/a.mp4", "a.mp4");
    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    assert.equal(player.control("play"), true);
    assert.equal(player.control("pause"), true);
    assert.equal(player.control("seek", 1234), true);
    assert.equal(player.control("dance"), false);
    assert.deepEqual(child.stdinWrites, ["play\n", "pause\n", "seek 1234\n"]);
    player.stop();
  });

  it("closes with quit, then kills the player after the delay if it still runs", async () => {
    const { player, spawned, events } = setup({ closeTimeoutMs: 30 });
    player.open("/home/a.mp4", "a.mp4");
    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    assert.equal(player.control("close"), true);
    assert.deepEqual(child.stdinWrites, ["quit\n"]);
    assert.equal(child.killed.length, 0, "the kill waits for the delay");
    assert.equal(events.at(-1)?.state, "opening");
    await waitFor(() => child.killed.length > 0);
    assert.equal(child.killed[0], "SIGKILL");
    assert.equal(events.at(-1)?.state, "closed");
    assert.equal(player.state()?.state, "closed");
    assert.equal(player.control("play"), false);
  });

  it("ends in error on a spawn error and lets another player open", () => {
    const { player, spawned, events } = setup();
    player.open("/home/a.mp4", "a.mp4");
    const first = spawned[0]?.child;
    assert.ok(first !== undefined);
    first.emit("error", new Error("ENOENT"));
    assert.equal(events.at(-1)?.state, "error");
    assert.match(events.at(-1)?.message ?? "", /failed to start: ENOENT/);
    assert.equal(player.state()?.state, "error");
    assert.equal(player.open("/home/b.mp4", "b.mp4"), "starting");
    assert.equal(spawned.length, 2);
    assert.equal(player.state()?.state, "opening");
    player.stop();
  });

  it("ends in error on a synchronous spawn failure and opens again", () => {
    let fail = true;
    const { player, events } = setup({
      spawn: (() => {
        if (fail) throw new Error("no process");
        const child = new FakeChild(300);
        return child as unknown as ChildProcess;
      }) as unknown as NonNullable<NativePlayerOptions["spawn"]>,
    });
    assert.equal(player.open("/home/a.mp4", "a.mp4"), "starting");
    assert.equal(events.at(-1)?.state, "error");
    assert.match(events.at(-1)?.message ?? "", /no process/);
    fail = false;
    assert.equal(player.open("/home/b.mp4", "b.mp4"), "starting");
    assert.equal(player.state()?.state, "opening");
    player.stop();
  });

  it("reports an early exit as error or closed and never stays stuck", () => {
    const { player, spawned, events } = setup();
    player.open("/home/a.mp4", "a.mp4");
    const first = spawned[0]?.child;
    assert.ok(first !== undefined);
    first.end(1);
    assert.equal(events.at(-1)?.state, "error");
    assert.match(events.at(-1)?.message ?? "", /exited with code 1/);
    assert.equal(player.control("play"), false);

    assert.equal(player.open("/home/b.mp4", "b.mp4"), "starting");
    const second = spawned[1]?.child;
    assert.ok(second !== undefined);
    second.end(0);
    assert.equal(events.at(-1)?.state, "closed");
    assert.equal(player.state()?.state, "closed");
    assert.equal(player.control("pause"), false);

    assert.equal(player.open("/home/c.mp4", "c.mp4"), "starting");
    assert.equal(spawned.length, 3);
    player.stop();
    const third = spawned[2]?.child;
    assert.ok(third !== undefined);
    assert.deepEqual(third.stdinWrites, ["quit\n"]);
    assert.equal(third.killed.length, 1);
    assert.equal(third.killed[0], "SIGKILL");
    assert.equal(events.at(-1)?.state, "closed");
  });

  it("stop quits and kills a running player at once", () => {
    const { player, spawned, events } = setup({ closeTimeoutMs: 10000 });
    player.open("/home/a.mp4", "a.mp4");
    const child = spawned[0]?.child;
    assert.ok(child !== undefined);
    player.stop();
    assert.deepEqual(child.stdinWrites, ["quit\n"]);
    assert.deepEqual(child.killed, ["SIGKILL"]);
    assert.equal(events.at(-1)?.state, "closed");
    assert.equal(player.state()?.state, "closed");
  });
});
