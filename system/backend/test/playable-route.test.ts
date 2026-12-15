import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { request as httpRequest, type IncomingHttpHeaders } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";
import { createIwaServer, setMediaLibrary, setPlayable, type IwaServer, type LightApps } from "../src/iwa.ts";
import { Library, hashFile } from "../src/library.ts";
import { Playable } from "../src/playable.ts";
import { RunResult } from "../host/run.ts";

interface Answer {
  status: number;
  headers: IncomingHttpHeaders;
  body: Buffer;
}

const answer = (port: number, host: string, path: string, extra: Record<string, string> = {}): Promise<Answer> =>
  new Promise((resolve, reject) => {
    const req = httpRequest({ host: "127.0.0.1", port, path, method: "GET", headers: { host, ...extra } }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (chunk: Buffer) => chunks.push(chunk));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on("error", reject);
    req.end();
  });

describe("the loopback server's playable video copies", () => {
  let root: string;
  let home: string;
  let state: string;
  let server: IwaServer;
  let library: Library;
  let playable: Playable;
  let hevc: string;
  let h264: string;
  let broken: string;

  before(async () => {
    root = mkdtempSync(join(tmpdir(), "carlos-playable-route-"));
    home = join(root, "home");
    state = join(root, "state");
    mkdirSync(join(home, "Videos"), { recursive: true });
    const hevcFile = join(home, "Videos", "hevc.mp4");
    const h264File = join(home, "Videos", "h264.mp4");
    writeFileSync(hevcFile, "the original hevc bytes");
    writeFileSync(h264File, "the original h264 bytes");
    const brokenFile = join(home, "Videos", "broken.mp4");
    writeFileSync(brokenFile, "the original broken bytes");
    broken = hashFile(brokenFile);
    hevc = hashFile(hevcFile);
    h264 = hashFile(h264File);
    library = new Library({
      home,
      dir: state,
      run: async (command, args) => {
        if (command !== "gst-discoverer-1.0") return new RunResult(1, "", "", false);
        const codec = (args[1] ?? "").endsWith("h264.mp4") ? "H.264 (High Profile)" : "H.265 / HEVC";
        return new RunResult(
          0,
          "  Duration: 0:00:02.000000000\n  Width: 1920\n  Height: 1080\n  video codec: " + codec,
          "",
          false,
        );
      },
    });
    await library.scan();
    await library.probe();
    library.setGrants("demo", [hevc, h264, broken]);
    playable = new Playable({
      dir: state,
      library,
      run: async (_command, args) => {
        if ((args[3] ?? "").endsWith("broken.mp4")) return new RunResult(1, "", "Invalid data found when processing input", false);
        writeFileSync(args[args.length - 1] ?? "", "the playable copy");
        return new RunResult(0, "", "", false);
      },
      log: () => undefined,
    });
    setMediaLibrary(library);
    setPlayable(playable);
    server = await new Promise((resolve) => {
      const apps: LightApps = { dir: join(state, "apps"), installed: (id) => id === "demo" };
      createIwaServer(home, home, 0, resolve, undefined, undefined, apps);
    });
  });

  after(async () => {
    setPlayable(null);
    setMediaLibrary(null);
    server.close();
    if (server.node !== null) await server.node.close();
    rmSync(root, { recursive: true, force: true });
  });

  it("answers 503 with retry-after for an unplayable video with no copy, then serves the copy", async () => {
    const host = "demo.apps.localhost:" + String(server.port);
    const waiting = await answer(server.port, host, "/.carlos/media/" + hevc);
    assert.equal(waiting.status, 503);
    assert.equal(waiting.headers["retry-after"], "3");
    await playable.whenIdle();

    const ready = await answer(server.port, host, "/.carlos/media/" + hevc);
    assert.equal(ready.status, 200);
    assert.equal(ready.headers["content-type"], "video/mp4");
    assert.equal(ready.body.toString("utf8"), "the playable copy");

    const part = await answer(server.port, host, "/.carlos/media/" + hevc, { range: "bytes=4-11" });
    assert.equal(part.status, 206);
    assert.equal(part.body.toString("utf8"), "playable");
    assert.equal(part.headers["content-range"], "bytes 4-11/17");
  });

  it("serves a playable video as its original, without a 503", async () => {
    const host = "demo.apps.localhost:" + String(server.port);
    const got = await answer(server.port, host, "/.carlos/media/" + h264);
    assert.equal(got.status, 200);
    assert.equal(got.body.toString("utf8"), "the original h264 bytes");
    assert.equal(got.headers["content-type"], "video/mp4");
  });

  it("answers 415 once ffmpeg could not make the copy, so the page says so instead of waiting", async () => {
    const host = "demo.apps.localhost:" + String(server.port);
    assert.equal((await answer(server.port, host, "/.carlos/media/" + broken)).status, 503);
    await playable.whenIdle();
    assert.equal((await answer(server.port, host, "/.carlos/media/" + broken)).status, 415);
  });
});
