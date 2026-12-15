/**
 * @file What the `WebMCP` feature costs at rest: start the real backend headless with one
 * controlled frame on a plain page (no tools registered), let it settle 30 s, and read every
 * Chromium process's PSS from /proc, with the feature on and off, three runs each way. Prints each
 * run and the medians.
 *
 * Run: cd /home/alanleal/Projects/lightos/system/backend && node tools/webmcp-memory.ts
 */
import "../test/desktop-isolation.ts";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ChromiumApp } from "../src/app.ts";
import { pssFromSmapsRollup } from "../src/process-memory.ts";
import { Store, storeService } from "../src/store.ts";
import { ServiceHost } from "../host/host.ts";
import { pageDir } from "./page.ts";
import { serveModelsOn } from "../test/served-models.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const launcher = "/tmp/chromium-launch-webmcp-memory";
const chromium = "/usr/bin/chromium";
const SETTLE_MS = 30000;
const RUNS = 3;

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const waitFor = async (check: () => Promise<boolean>, ms: number): Promise<boolean> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await check()) return true;
    await delay(100);
  }
  return false;
};

const PROBE = `<!doctype html><meta charset="utf-8"><title>webmcp-memory</title><p>plain page</p>`;

const serveProbe = (): Promise<{ port: number; close: () => Promise<void> }> =>
  new Promise((resolve, reject) => {
    const server = createServer((_request, response) => {
      response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      response.end(PROBE);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const port = (server.address() as AddressInfo).port;
      resolve({ port, close: () => new Promise<void>((done) => server.close(() => done())) });
    });
  });

const INSTALL = `(() => {
  if (window.__webmcpMemory) return "already";
  const state = { frame: null };
  window.__webmcpMemory = state;
  state.make = (src) => {
    const frame = document.createElement("controlledframe");
    frame.setAttribute("partition", "persist:webmcp-memory");
    frame.style.width = "320px";
    frame.style.height = "200px";
    frame.setAttribute("src", "about:blank");
    document.body.appendChild(frame);
    state.frame = frame;
    return true;
  };
  state.go = (src) => { state.frame.setAttribute("src", src); return true; };
  return "made";
})()`;

/** Every process id under `root`, the root included. */
const descendants = (root: number): number[] => {
  const parents = new Map<number, number>();
  let names: string[] = [];
  try {
    names = readdirSync("/proc");
  } catch {
    return [root];
  }
  for (const name of names) {
    if (!/^\d+$/.test(name)) continue;
    const pid = Number(name);
    try {
      const text = readFileSync("/proc/" + name + "/stat", "utf8");
      const close = text.lastIndexOf(")");
      if (close < 0) continue;
      const fields = text.slice(close + 2).split(" ");
      const ppid = Number(fields[1]);
      if (Number.isFinite(ppid)) parents.set(pid, ppid);
    } catch {
      // The process went away while it was being read.
    }
  }
  const found: number[] = [];
  const queue = [root];
  while (queue.length > 0) {
    const pid = queue.shift();
    if (pid === undefined || found.includes(pid)) continue;
    found.push(pid);
    for (const [child, parent] of parents) if (parent === pid) queue.push(child);
  }
  return found;
};

/** A process's PSS in bytes, 0 when unreadable. */
const pssOf = (pid: number): number => {
  try {
    return pssFromSmapsRollup(readFileSync("/proc/" + String(pid) + "/smaps_rollup", "utf8"));
  } catch {
    return 0;
  }
};

/** Chromium's own name for a process: browser, renderer, gpu-process, utility, zygote... */
const kindOf = (pid: number): string => {
  try {
    const text = readFileSync("/proc/" + String(pid) + "/cmdline", "utf8").replace(/\u0000/g, " ");
    const match = /--type=([^\s]+)/.exec(text);
    return match === null ? "browser" : (match[1] ?? "browser");
  } catch {
    return "browser";
  }
};

const median = (values: number[]): number => {
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length === 0) return 0;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2 : (sorted[middle] ?? 0);
};

const mib = (bytes: number): string => (bytes / (1024 * 1024)).toFixed(1);

interface Run {
  chromium: number;
  byKind: Record<string, number>;
  self: number;
}

const measure = async (webmcp: boolean, run: number): Promise<Run> => {
  const root = mkdtempSync(join(tmpdir(), "carlos-webmcp-memory-"));
  const page = await serveProbe();
  const origin = "http://127.0.0.1:" + String(page.port);
  let app: ChromiumApp | null = null;
  let served: { dispose: () => Promise<void> } | null = null;
  try {
    app = new ChromiumApp({
      web: pageDir(),
      light: join(here, "..", "light", "packages", "light"),
      launcher,
      chromium,
      userDataDir: join(root, "profile"),
      flags: ["--headless=new", "--no-proxy-server"],
      iwa: true,
      webmcp,
    });
    app.handle("systemInfo", () => Promise.resolve({ hostname: "memory", uptime: 0, kernel: "test" }));
    const store = new Store({ dir: join(root, "state"), cache: join(root, "catalogue.json") });
    new ServiceHost([storeService(store)]).register(app);
    served = await serveModelsOn(app);
    await served.store.add("setting", { id: "device", onboarded: true, booted: true });
    await store.open();
    let ready: () => void = () => undefined;
    const connected = new Promise<void>((resolve) => { ready = resolve; });
    app.onConnect = () => ready();
    app.start();
    await connected;
    const up = await waitFor(async () => (await app?.evaluate("typeof window.__shell === 'object'")) === true, 30000);
    if (!up) throw new Error("the shell page did not come up");
    await app.evaluate(INSTALL);
    let configured = false;
    app.cdp?.on("Runtime.consoleAPICalled", (params) => {
      const args = params["args"];
      if (!Array.isArray(args) || args.length === 0) return;
      const first = args[0];
      if (typeof first === "object" && first !== null && (first as Record<string, unknown>)["value"] === "__carlos_frame_ready__") configured = true;
    });
    await app.evaluate('window.__webmcpMemory.make("about:blank")');
    const watched = await waitFor(async () => configured, 40000);
    if (!watched) throw new Error("the frame was not configured");
    await app.evaluate(`window.__webmcpMemory.go(${JSON.stringify(origin + "/")})`);
    await delay(5000);
    await delay(SETTLE_MS);
    const rootPid = app.child?.pid;
    if (rootPid === undefined) throw new Error("Chromium has no process id");
    const byKind: Record<string, number> = {};
    let total = 0;
    for (const pid of descendants(rootPid)) {
      const pss = pssOf(pid);
      total += pss;
      const kind = kindOf(pid);
      byKind[kind] = (byKind[kind] ?? 0) + pss;
    }
    process.stderr.write("run " + String(run) + " webmcp=" + String(webmcp) + ": chromium " + mib(total) + " MiB, self " + mib(pssOf(process.pid)) + " MiB\n");
    return { chromium: total, byKind, self: pssOf(process.pid) };
  } finally {
    if (app !== null) {
      app.quit();
      await delay(1000);
      if (app.child !== null && app.child.exitCode === null) app.child.kill("SIGKILL");
    }
    if (served !== null) await served.dispose();
    await page.close();
    rmSync(root, { recursive: true, force: true });
  }
};

const main = async (): Promise<void> => {
  if (!existsSync(chromium)) throw new Error("no /usr/bin/chromium");
  const built = spawnSync("cc", ["-O2", "-o", launcher, new URL("../../native/chromium-launch/launch.c", import.meta.url).pathname], { encoding: "utf8" });
  if (built.status !== 0) throw new Error(built.stderr);
  try {
    const off: Run[] = [];
    const on: Run[] = [];
    // Alternate the sides, so a change in the machine's load does not land on one side only.
    for (let run = 1; run <= RUNS; run += 1) {
      off.push(await measure(false, run));
      on.push(await measure(true, run));
    }
    const kinds = new Set<string>();
    for (const run of [...off, ...on]) for (const kind of Object.keys(run.byKind)) kinds.add(kind);
    const rows: string[] = [];
    for (const [label, runs] of [["off", off], ["on", on]] as const) {
      const parts = [...kinds].sort().map((kind) => kind + " " + mib(median(runs.map((run) => run.byKind[kind] ?? 0))));
      rows.push(label + ": chromium " + mib(median(runs.map((run) => run.chromium))) + " MiB (median), self " + mib(median(runs.map((run) => run.self))) + " MiB; " + parts.join(", "));
    }
    process.stderr.write("\nWebMCP feature at rest, median of " + String(RUNS) + " runs, " + String(SETTLE_MS / 1000) + " s settle:\n" + rows.join("\n") + "\n");
    process.stdout.write(JSON.stringify({ off, on }, null, 2) + "\n");
  } finally {
    rmSync(launcher, { force: true });
  }
};

void main();
