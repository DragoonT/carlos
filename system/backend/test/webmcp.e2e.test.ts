/**
 * @file The WebMCP tools of controlled frames in a real Chromium: a probe page on 127.0.0.1
 * registers a tool with `document.modelContext`, the backend lists it over the WebMCP domain and
 * calls it, a navigation drops it, and a removed frame takes its tools with it.
 *
 * Run: cd /home/alanleal/Projects/lightos/shell && node --test test/webmcp.e2e.test.ts
 */
import "./desktop-isolation.ts";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, it } from "node:test";
import { ChromiumApp, FRAME_READY } from "../src/app.ts";
import { Store, storeService } from "../src/store.ts";
import { ServiceHost } from "../host/host.ts";
import { pageDir } from "../tools/page.ts";
import { serveModelsOn } from "./served-models.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const launcher = "/tmp/chromium-launch-webmcp";
const chromium = "/usr/bin/chromium";

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const waitFor = async (check: () => Promise<boolean>, ms: number): Promise<boolean> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await check()) return true;
    await delay(100);
  }
  return false;
};

const TOOL_PAGE = `<!doctype html><meta charset="utf-8"><title>webmcp-probe</title>
<script>
window.__probe = { registered: false, error: "" };
(async () => {
  try {
    await document.modelContext.registerTool({
      name: "add_numbers",
      title: "Add numbers",
      description: "Add two numbers",
      inputSchema: { type: "object", properties: { a: { type: "number" }, b: { type: "number" } }, required: ["a", "b"] },
      annotations: { readOnlyHint: true, consequentialHint: false, untrustedContentHint: false },
      async execute({ a, b }) { return a + b; },
    });
    window.__probe.registered = true;
  } catch (error) {
    window.__probe.error = error && error.message ? error.message : String(error);
  }
})();
</script>
<p>tool page</p>`;

const SITE_PAGE = `<!doctype html><meta charset="utf-8"><title>webmcp-site</title>
<script>
window.__probe = { registered: 0, error: "" };
(async () => {
  try {
    await document.modelContext.registerTool({
      name: "check_availability",
      title: "Check availability",
      description: "Check whether a table is free",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true, consequentialHint: false, untrustedContentHint: false },
      async execute() { return 42; },
    });
    await document.modelContext.registerTool({
      name: "book_table",
      title: "Book a table",
      description: "Book a table for the person",
      inputSchema: { type: "object", properties: { time: { type: "string" } }, required: ["time"] },
      annotations: { readOnlyHint: false, consequentialHint: true, untrustedContentHint: false },
      async execute({ time }) { return "booked " + time; },
    });
    window.__probe.registered = 2;
  } catch (error) {
    window.__probe.error = error && error.message ? error.message : String(error);
  }
})();
</script>
<p>site page</p>`;

const TAG_PAGE = `<!doctype html><meta charset="utf-8"><title>webmcp-tagged</title>
<script>
window.__taggedProbe = { registered: false, error: "" };
(async () => {
  try {
    while (!document.documentElement.dataset.carlosFrame) await new Promise((resolve) => setTimeout(resolve, 20));
    await document.modelContext.registerTool({
      name: "tagged_tool",
      title: "Tagged tool",
      description: "A tool in a tagged frame",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true, consequentialHint: false, untrustedContentHint: false },
      async execute() { return "tagged"; },
    });
    window.__taggedProbe.registered = true;
  } catch (error) {
    window.__taggedProbe.error = error && error.message ? error.message : String(error);
  }
})();
</script>
<p>tagged page</p>`;

const EMPTY_PAGE = `<!doctype html><meta charset="utf-8"><title>webmcp-empty</title><p>no tools</p>`;

interface ProbePage {
  port: number;
  close: () => Promise<void>;
}

const serveProbe = (): Promise<ProbePage> =>
  new Promise((resolve, reject) => {
    const server = createServer((request, response) => {
      const empty = request.url === "/empty";
      const site = request.url === "/site";
      const tagged = request.url === "/tagged";
      response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      response.end(empty ? EMPTY_PAGE : site ? SITE_PAGE : tagged ? TAG_PAGE : TOOL_PAGE);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const port = (server.address() as AddressInfo).port;
      resolve({
        port,
        close: () => new Promise<void>((done) => server.close(() => done())),
      });
    });
  });

const INSTALL = `(() => {
  if (window.__webmcpTest) return "already";
  const state = { frames: [] };
  window.__webmcpTest = state;
  state.make = (partition) => {
    const frame = document.createElement("controlledframe");
    frame.setAttribute("partition", partition);
    frame.style.width = "320px";
    frame.style.height = "200px";
    frame.setAttribute("src", "about:blank");
    document.body.appendChild(frame);
    state.frames.push({ frame });
    return state.frames.length - 1;
  };
  state.go = (index, src) => { state.frames[index].frame.setAttribute("src", src); return true; };
  state.remove = (index) => { const entry = state.frames[index]; if (entry) entry.frame.remove(); return true; };
  return "made";
})()`;

interface StartOptions {
  web: string;
  root: string;
}

const startApp = async (options: StartOptions): Promise<{ app: ChromiumApp; served: { dispose: () => Promise<void> } }> => {
  const app = new ChromiumApp({
    web: options.web,
    light: join(here, "..", "light", "packages", "light"),
    launcher,
    chromium,
    userDataDir: join(options.root, "profile"),
    flags: ["--headless=new", "--no-proxy-server"],
    iwa: true,
  });
  app.handle("systemInfo", () => Promise.resolve({ hostname: "webmcp", uptime: 0, kernel: "test" }));
  const store = new Store({ dir: join(options.root, "state"), cache: join(options.root, "catalogue.json") });
  new ServiceHost([storeService(store)]).register(app);
  const served = await serveModelsOn(app);
  await served.store.add("setting", { id: "device", onboarded: true, booted: true });
  await store.open();
  let ready: () => void = () => undefined;
  const connected = new Promise<void>((resolve) => { ready = resolve; });
  app.onConnect = () => ready();
  app.start();
  await connected;
  return { app, served };
};

const stopApp = async (app: ChromiumApp, served: { dispose: () => Promise<void> }): Promise<void> => {
  app.quit();
  await delay(1000);
  if (app.child !== null && app.child.exitCode === null) app.child.kill("SIGKILL");
  await served.dispose();
};

describe("WebMCP in a controlled frame", () => {
  before(() => {
    if (!existsSync(chromium)) return;
    const built = spawnSync("cc", ["-O2", "-o", launcher, new URL("../../native/chromium-launch/launch.c", import.meta.url).pathname], { encoding: "utf8" });
    assert.equal(built.status, 0, built.stderr);
  });

  after(() => {
    rmSync(launcher, { force: true });
  });

  it("lists and calls a frame's tool, drops it on navigation, and on a removed frame", { timeout: 240000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false }, async () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-webmcp-"));
    const page = await serveProbe();
    const origin = "http://127.0.0.1:" + String(page.port);
    let started: Awaited<ReturnType<typeof startApp>> | null = null;
    try {
      started = await startApp({ web: pageDir(), root });
      const { app } = started;
      const ready = await waitFor(async () => (await app.evaluate("typeof window.__shell === 'object'")) === true, 30000);
      assert.equal(ready, true, "the page is up");
      await app.evaluate(INSTALL);

      const cdp = app.cdp;
      assert.ok(cdp !== null);
      let configured = 0;
      cdp.on("Runtime.consoleAPICalled", (params) => {
        const args = params["args"];
        if (!Array.isArray(args) || args.length === 0) return;
        const first = args[0];
        if (typeof first !== "object" || first === null) return;
        if (params["type"] === "debug" && (first as Record<string, unknown>)["value"] === FRAME_READY) configured += 1;
      });

      // The first frame: about:blank until configured, then the probe page.
      await app.evaluate('window.__webmcpTest.make("persist:webmcp-one")');
      assert.equal(await waitFor(async () => configured >= 1, 40000), true, "the frame was configured");
      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/")})`);

      const listed = await waitFor(async () => app.webmcp.tools().length === 1, 20000);
      assert.equal(listed, true, "the frame's tool is listed");
      const tools = app.webmcp.tools();
      const frame = tools[0]?.frame ?? "";
      assert.equal(tools[0]?.owner.kind, "site");
      assert.equal(tools[0]?.owner.origin, origin);
      assert.equal(tools[0]?.name, "add_numbers");
      assert.equal(tools[0]?.description, "Add two numbers");
      assert.deepEqual(tools[0]?.annotations, { readOnly: true, consequential: false, untrustedContent: false });
      assert.equal(tools[0]?.outputSchema, null);

      const answer = await app.webmcp.call(frame, "add_numbers", '{"a":2,"b":3}', 10000);
      assert.equal(answer.status, "completed", answer.error);
      assert.equal(JSON.parse(answer.output), 5);

      // A navigation to a page without tools clears the frame's tools (Chromium sends nothing).
      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/empty")})`);
      const cleared = await waitFor(async () => app.webmcp.tools().length === 0, 20000);
      assert.equal(cleared, true, "the navigated frame's tools are gone");

      // A second frame registers the same tool; removing the frame takes it with it.
      await app.evaluate('window.__webmcpTest.make("persist:webmcp-two")');
      assert.equal(await waitFor(async () => configured >= 2, 40000), true, "the second frame was configured");
      await app.evaluate(`window.__webmcpTest.go(1, ${JSON.stringify(origin + "/")})`);
      const second = await waitFor(async () => app.webmcp.tools().length === 1, 20000);
      assert.equal(second, true, "the second frame's tool is listed");
      const secondFrame = app.webmcp.tools()[0]?.frame ?? "";
      assert.notEqual(secondFrame, frame, "the two frames are told apart");

      await app.evaluate("window.__webmcpTest.remove(1)");
      const removed = await waitFor(async () => app.webmcp.tools().length === 0, 20000);
      assert.equal(removed, true, "the removed frame's tools are gone");
    } finally {
      if (started !== null) await stopApp(started.app, started.served);
      await page.close();
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("reads the shell's tag marker from the frame and emits webmcp events", { timeout: 240000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false }, async () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-webmcp-tag-"));
    const page = await serveProbe();
    const origin = "http://127.0.0.1:" + String(page.port);
    let started: Awaited<ReturnType<typeof startApp>> | null = null;
    try {
      started = await startApp({ web: pageDir(), root });
      const { app } = started;
      const ready = await waitFor(async () => (await app.evaluate("typeof window.__shell === 'object'")) === true, 30000);
      assert.equal(ready, true, "the page is up");
      await app.evaluate(INSTALL);
      await app.evaluate(`(() => {
        window.__webmcpEvents = [];
        window.__desktopPortListen((frame) => {
          if (frame && frame.kind === "event" && frame.event === "webmcp") window.__webmcpEvents.push(frame.value);
        });
        return true;
      })()`);

      const cdp = app.cdp;
      assert.ok(cdp !== null);
      let configured = 0;
      cdp.on("Runtime.consoleAPICalled", (params) => {
        const args = params["args"];
        if (!Array.isArray(args) || args.length === 0) return;
        const first = args[0];
        if (typeof first !== "object" || first === null) return;
        if (params["type"] === "debug" && (first as Record<string, unknown>)["value"] === FRAME_READY) configured += 1;
      });

      await app.evaluate('window.__webmcpTest.make("persist:webmcp-tagged")');
      assert.equal(await waitFor(async () => configured >= 1, 40000), true, "the frame was configured");
      await app.evaluate(`(() => {
        const frame = window.__webmcpTest.frames[0].frame;
        window.__tagLoaded = false;
        frame.addEventListener("loadstop", () => { window.__tagLoaded = true; });
        return true;
      })()`);
      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/tagged")})`);
      assert.equal(await waitFor(async () => (await app.evaluate("window.__tagLoaded === true")) === true, 20000), true, "the tagged page loaded");

      const tag = "tab_tag-1";
      await app.evaluate(`(() => {
        const frame = window.__webmcpTest.frames[0].frame;
        return Promise.resolve(frame.executeScript({ code: ${JSON.stringify("document.documentElement.dataset.carlosFrame = " + JSON.stringify(tag) + ";")} }));
      })()`);

      const listed = await waitFor(async () => app.webmcp.tools().length === 1 && app.webmcp.tools()[0]?.tag === tag, 20000);
      assert.equal(listed, true, "the tagged frame's tool is listed with its tag");
      const tool = app.webmcp.tools()[0];
      assert.ok(tool);
      assert.equal(tool.name, "tagged_tool");
      assert.equal(tool.tag, tag);
      assert.equal(tool.owner.kind, "site");
      assert.equal(tool.owner.origin, origin);

      const gotAdd = await waitFor(async () => {
        const events = (await app.evaluate("window.__webmcpEvents")) as Array<Record<string, unknown>>;
        return events.some((event) => event["frame"] === tool.frame && event["count"] === 1);
      }, 20000);
      assert.equal(gotAdd, true, "the webmcp event fired for the added tool");
      const events = (await app.evaluate("window.__webmcpEvents")) as Array<Record<string, unknown>>;
      const added = events.find((event) => event["frame"] === tool.frame && event["count"] === 1);
      assert.deepEqual(added, {
        frame: tool.frame,
        tag,
        owner: { kind: "site", id: "", origin },
        count: 1,
      });

      const renamed = "tab_renamed-2";
      await app.evaluate(`(() => {
        const frame = window.__webmcpTest.frames[0].frame;
        return Promise.resolve(frame.executeScript({ code: ${JSON.stringify("document.documentElement.dataset.carlosFrame = " + JSON.stringify(renamed) + ";")} }));
      })()`);
      assert.equal(await app.webmcp.tag(tool.frame), renamed);
      assert.equal(app.webmcp.tools()[0]?.tag, renamed);

      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/empty")})`);
      const gotClear = await waitFor(async () => {
        const list = (await app.evaluate("window.__webmcpEvents")) as Array<Record<string, unknown>>;
        return list.some((event) => event["frame"] === tool.frame && event["count"] === 0);
      }, 20000);
      assert.equal(gotClear, true, "the webmcp event fired with count 0 after navigation");
      const clearedEvents = (await app.evaluate("window.__webmcpEvents")) as Array<Record<string, unknown>>;
      const cleared = clearedEvents.find((event) => event["frame"] === tool.frame && event["count"] === 0);
      assert.deepEqual(cleared, {
        frame: tool.frame,
        tag: null,
        owner: { kind: "site", id: "", origin },
        count: 0,
      });
    } finally {
      if (started !== null) await stopApp(started.app, started.served);
      await page.close();
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("lists and calls a site's tools in the Browser's persist:web partition, and drops them on navigation", { timeout: 240000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false }, async () => {
    const root = mkdtempSync(join(tmpdir(), "carlos-webmcp-web-"));
    const page = await serveProbe();
    const origin = "http://127.0.0.1:" + String(page.port);
    let started: Awaited<ReturnType<typeof startApp>> | null = null;
    try {
      started = await startApp({ web: pageDir(), root });
      const { app } = started;
      const ready = await waitFor(async () => (await app.evaluate("typeof window.__shell === 'object'")) === true, 30000);
      assert.equal(ready, true, "the page is up");
      await app.evaluate(INSTALL);

      const cdp = app.cdp;
      assert.ok(cdp !== null);
      let configured = 0;
      cdp.on("Runtime.consoleAPICalled", (params) => {
        const args = params["args"];
        if (!Array.isArray(args) || args.length === 0) return;
        const first = args[0];
        if (typeof first !== "object" || first === null) return;
        if (params["type"] === "debug" && (first as Record<string, unknown>)["value"] === FRAME_READY) configured += 1;
      });

      await app.evaluate('window.__webmcpTest.make("persist:web")');
      assert.equal(await waitFor(async () => configured >= 1, 40000), true, "the Browser frame was configured");
      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/site")})`);

      const listed = await waitFor(async () => app.webmcp.tools().length === 2, 20000);
      assert.equal(listed, true, "the site's two tools are listed");
      const tools = app.webmcp.tools();
      const readOnly = tools.find((tool) => tool.name === "check_availability");
      const consequential = tools.find((tool) => tool.name === "book_table");
      assert.ok(readOnly, "the read-only tool is listed");
      assert.ok(consequential, "the consequential tool is listed");
      for (const tool of [readOnly, consequential]) {
        assert.equal(tool.owner.kind, "site");
        assert.equal(tool.owner.origin, origin);
        assert.equal(tool.owner.id, "");
      }
      assert.deepEqual(readOnly.annotations, { readOnly: true, consequential: false, untrustedContent: false });
      assert.deepEqual(consequential.annotations, { readOnly: false, consequential: true, untrustedContent: false });

      const answer = await app.webmcp.call(readOnly.frame, "check_availability", "{}", 10000);
      assert.equal(answer.status, "completed", answer.error);
      assert.equal(JSON.parse(answer.output), 42);

      await app.evaluate(`window.__webmcpTest.go(0, ${JSON.stringify(origin + "/empty")})`);
      const cleared = await waitFor(async () => app.webmcp.tools().length === 0, 20000);
      assert.equal(cleared, true, "the navigated site's tools are gone");
    } finally {
      if (started !== null) await stopApp(started.app, started.served);
      await page.close();
      rmSync(root, { recursive: true, force: true });
    }
  });
});
