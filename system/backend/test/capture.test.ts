/**
 * @file The capture service without a screen: a fake runner takes the screenshot, a fake spawn is
 * the recorder, and a fixed clock names the files. It tests the file names, the keys' screenshot
 * and its region, one recording at a time, SIGINT and the wait for the file, a recorder that ends
 * by itself, the suspend hold, the library told, and machines without the tools.
 */
import assert from "node:assert/strict";
import type { ChildProcess } from "node:child_process";
import { EventEmitter } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { Capture, type CaptureSpawn } from "../src/capture.ts";
import { RunResult, type Runner } from "../host/run.ts";
import type { CaptureState } from "../contract.ts";

const at = new Date(2026, 11, 14, 10, 44, 2).getTime();

class FakeChild extends EventEmitter {
  stderr = new EventEmitter();
  exitCode: number | null = null;
  signalCode: string | null = null;
  killed: string[] = [];

  kill(signal?: string): boolean {
    this.killed.push(signal ?? "");
    return true;
  }

  end(code = 0, signal: string | null = null): void {
    this.exitCode = code;
    this.signalCode = signal;
    this.emit("exit", code, signal);
  }
}

interface Spawned {
  command: string;
  args: string[];
  child: FakeChild;
}

const withCapture = async (
  options: {
    exists?: (path: string) => boolean;
    runner?: Runner;
  },
  run: (capture: Capture, context: { spawned: Spawned[]; events: CaptureState[]; changed: string[]; holds: { released: number } }) => Promise<void>,
): Promise<void> => {
  const root = mkdtempSync(join(tmpdir(), "os-capture-"));
  const home = join(root, "home");
  const spawned: Spawned[] = [];
  const events: CaptureState[] = [];
  const changed: string[] = [];
  const holds = { released: 0 };
  try {
    const capture = new Capture({
      home,
      now: () => at,
      exists: options.exists ?? ((path) => path.endsWith("/grim") || path.endsWith("/wf-recorder")),
      run: options.runner ?? (async () => new RunResult(0, "", "", false)),
      spawn: ((command: string, args: string[]) => {
        const child = new FakeChild();
        spawned.push({ command, args, child });
        return child as unknown as ChildProcess;
      }) as CaptureSpawn,
      hold: () => ({ release: () => { holds.released += 1; } }),
      emit: (_name, value) => events.push(value as CaptureState),
      library: { noteChanged: (paths: string[]) => { changed.push(...paths); return Promise.resolve(); } },
    });
    await run(capture, { spawned, events, changed, holds });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};

const tick = (): Promise<void> => new Promise((settle) => setImmediate(settle));

describe("capture", () => {
  it("names a screenshot in Pictures and tells the library", async () => {
    let command = "";
    let args: string[] = [];
    await withCapture(
      {
        runner: async (name, argv) => {
          command = name;
          args = argv;
          return new RunResult(0, "", "", false);
        },
      },
      async (capture, { changed }) => {
        assert.deepEqual(capture.available(), { screenshot: true, recording: true });
        const shot = await capture.screenshot(undefined);
        assert.equal(shot.path, "Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png");
        assert.equal(command, "grim");
        assert.equal(args.length, 1);
        assert.ok(args[0]?.endsWith("Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png"));
        assert.deepEqual(changed, [shot.path]);
      },
    );
  });

  it("takes the keys' screenshot into Pictures/Screenshots and tells the library", async () => {
    const calls: Array<{ name: string; args: string[] }> = [];
    await withCapture(
      {
        runner: async (name, argv) => {
          calls.push({ name, args: argv });
          return new RunResult(0, "", "", false);
        },
      },
      async (capture, { changed }) => {
        const shot = await capture.keyScreenshot();
        assert.equal(shot.path, "Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png");
        assert.equal(calls[0]?.name, "grim");
        assert.equal(calls[0]?.args.length, 1);
        assert.ok(calls[0]?.args[0]?.endsWith("Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png"));
        assert.deepEqual(changed, [shot.path]);
      },
    );
  });

  it("passes a checked region to grim with -g", async () => {
    let args: string[] = [];
    await withCapture(
      {
        runner: async (_name, argv) => {
          args = argv;
          return new RunResult(0, "", "", false);
        },
      },
      async (capture) => {
        const shot = await capture.keyScreenshot("100,200 300x400");
        assert.equal(shot.path, "Pictures/Screenshots/Screenshot 2026-12-14 10.44.02.png");
        assert.deepEqual(args.slice(0, 2), ["-g", "100,200 300x400"]);
        assert.equal(args.length, 3);
        assert.ok(args[2]?.endsWith("Screenshots/Screenshot 2026-12-14 10.44.02.png"));
      },
    );
  });

  it("refuses a region that is not X,Y WxH before running grim", async () => {
    let ran = false;
    await withCapture(
      {
        runner: async () => {
          ran = true;
          return new RunResult(0, "", "", false);
        },
      },
      async (capture) => {
        for (const region of ["", "100,200", "100, 200 30x40", "-1,2 3x4", "1,2 3x4; rm", "1,2 3x", "a,b cxd"]) {
          await assert.rejects(capture.keyScreenshot(region), /region/, region);
        }
        assert.equal(ran, false);
      },
    );
  });

  it("names a recording in Videos and takes the audio asked for", async () => {
    await withCapture({}, async (capture, { spawned }) => {
      const started = await capture.start({ audio: "mic" });
      assert.match(started.id, /^capture-/);
      const first = spawned[0];
      assert.ok(first !== undefined);
      assert.equal(first.command, "wf-recorder");
      assert.ok(first.args.some((arg) => arg.endsWith("Videos/Screen recordings/Screen recording 2026-12-14 10.44.02.mp4")));
      assert.ok(first.args.includes("--audio"));
      assert.deepEqual(capture.state(), {
        id: started.id,
        path: "Videos/Screen recordings/Screen recording 2026-12-14 10.44.02.mp4",
        audio: "mic",
        startedAt: at,
        seconds: 0,
        state: "recording",
      });
      const stopping = capture.stop();
      first.child.end(0);
      const stopped = await stopping;
      assert.equal(stopped.seconds, 0);
    });
  });

  it("runs one recording at a time", async () => {
    await withCapture({}, async (capture, { spawned }) => {
      await capture.start(undefined);
      await assert.rejects(capture.start(undefined), /already running/);
      assert.equal(spawned.length, 1);
      const stopped = capture.stop();
      spawned[0]?.child.end(0);
      await stopped;
    });
  });

  it("stops with SIGINT and waits for the recorder to finish", async () => {
    await withCapture({}, async (capture, { spawned, events }) => {
      await capture.start(undefined);
      const child = spawned[0]?.child;
      assert.ok(child !== undefined);
      let settled = false;
      const stopping = capture.stop().then((value) => {
        settled = true;
        return value;
      });
      assert.deepEqual(child.killed, ["SIGINT"]);
      await tick();
      assert.equal(settled, false, "stop waits for the process to exit");
      child.end(0);
      const result = await stopping;
      assert.deepEqual(result, { path: "Videos/Screen recordings/Screen recording 2026-12-14 10.44.02.mp4", seconds: 0 });
      assert.equal(events.at(-1)?.state, "stopped");
      assert.equal(capture.state(), null);
    });
  });

  it("reports a recorder that ends by itself as failed, and lets suspend go", async () => {
    await withCapture({}, async (capture, { spawned, events, changed, holds }) => {
      await capture.start(undefined);
      const child = spawned[0]?.child;
      assert.ok(child !== undefined);
      child.stderr.emit("data", new Uint8Array(Buffer.from("No space left on device")));
      child.end(1);
      await tick();
      const last = events.at(-1);
      assert.equal(last?.state, "failed");
      assert.match(last?.reason ?? "", /No space left on device/);
      assert.equal(capture.state(), null);
      assert.equal(holds.released, 1);
      assert.equal(changed.length, 1);
    });
  });

  it("holds suspend from the start and releases it when a recording stops", async () => {
    await withCapture({}, async (capture, { spawned, holds }) => {
      await capture.start(undefined);
      assert.equal(holds.released, 0);
      const stopping = capture.stop();
      spawned[0]?.child.end(0);
      await stopping;
      assert.equal(holds.released, 1);
      await capture.start(undefined);
      assert.equal(holds.released, 1);
      const again = capture.stop();
      spawned[1]?.child.end(0);
      await again;
      assert.equal(holds.released, 2);
    });
  });

  it("answers unavailable when the tools are not installed", async () => {
    await withCapture({ exists: () => false }, async (capture) => {
      assert.deepEqual(capture.available(), { screenshot: false, recording: false });
      await assert.rejects(capture.screenshot(undefined), /no screenshot tool/);
      await assert.rejects(capture.start(undefined), /no screen recording tool/);
      await assert.rejects(capture.stop(), /no screen recording/);
    });
  });
});
