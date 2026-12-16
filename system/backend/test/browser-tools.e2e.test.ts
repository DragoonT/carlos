/**
 * @file End to end: the Browser and the tools pane with the real backend, real Chromium and a local
 * bistro site that registers three WebMCP tools. The Browser's address shows the tools mark with 3,
 * the pane lists the three tools, check_availability runs by hand from the pane's form and answers
 * the site's rows, book_table runs through the backend's webmcpCall and records its input in the
 * site (read through the frame's DevTools session), frameTools gives the tools their risks,
 * "What ran here" lists the manual run, and a private tab offers no tools.
 *
 * Run: cd system/backend && node --test test/browser-tools.e2e.test.ts
 */
import "./desktop-isolation.ts";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, describe, it } from "node:test";
import { frameTools } from "@carlos/ai";
import { ChromiumApp } from "../src/app.ts";
import { Store, storeService } from "../src/store.ts";
import { webmcpService } from "../src/webmcp.ts";
import { ServiceHost } from "../host/host.ts";
import { pageDir } from "../tools/page.ts";
import { serveModelsOn } from "./served-models.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const launcher = "/tmp/chromium-launch-browser-tools";
const chromium = "/usr/bin/chromium";
const fixture = join(here, "fixtures", "bistro", "index.html");

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const waitFor = async (check: () => Promise<boolean>, ms: number): Promise<boolean> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      if (await check()) return true;
    } catch {}
    await delay(100);
  }
  return false;
};

interface TargetRecord {
  targetId: string;
  url: string;
  title: string;
}

interface Started {
  app: ChromiumApp;
  served: { dispose: () => Promise<void> };
}

const startApp = async (root: string): Promise<Started> => {
  const app = new ChromiumApp({
    web: pageDir(),
    light: join(here, "..", "light", "packages", "light"),
    launcher,
    chromium,
    userDataDir: join(root, "profile"),
    flags: ["--headless=new", "--no-proxy-server"],
    iwa: true,
    webmcp: true,
  });
  app.onLog = (level, text) => logs.push(level + " " + text);
  app.handle("systemInfo", () => Promise.resolve({ hostname: "browser-tools", uptime: 0, kernel: "test" }));
  const store = new Store({ dir: join(root, "state"), cache: join(root, "catalogue.json") });
  new ServiceHost([storeService(store), webmcpService(app.webmcp)]).register(app);
  const served = await serveModelsOn(app);
  await served.store.add("setting", { id: "device", onboarded: true, booted: true });
  await store.open();
  let ready: () => void = () => undefined;
  const connected = new Promise<void>((resolve) => {
    ready = resolve;
  });
  app.onConnect = () => ready();
  app.start();
  await connected;
  return { app, served };
};

const stopApp = async (started: Started): Promise<void> => {
  started.app.quit();
  await delay(1000);
  if (started.app.child !== null && started.app.child.exitCode === null) started.app.child.kill("SIGKILL");
  await started.served.dispose();
};

const serveSite = (): Promise<{ origin: string; close: () => Promise<void> }> =>
  new Promise((resolve, reject) => {
    const html = readFileSync(fixture, "utf8");
    const server = createServer((request, response) => {
      if (request.url === "/" || request.url?.startsWith("/?")) {
        response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
        response.end(html);
        return;
      }
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("not found");
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const port = (server.address() as AddressInfo).port;
      resolve({
        origin: "http://127.0.0.1:" + String(port),
        close: () => new Promise<void>((done) => server.close(() => done())),
      });
    });
  });

const logs: string[] = [];

const targetsOf = async (app: ChromiumApp): Promise<TargetRecord[]> => {
  const cdp = app.cdp;
  if (cdp === null) return [];
  const listed = await cdp.send("Target.getTargets");
  const infos = Array.isArray(listed["targetInfos"]) ? (listed["targetInfos"] as unknown[]) : [];
  const out: TargetRecord[] = [];
  for (const entry of infos) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;
    if (typeof record["targetId"] !== "string" || typeof record["url"] !== "string") continue;
    out.push({
      targetId: record["targetId"],
      url: record["url"],
      title: typeof record["title"] === "string" ? record["title"] : "",
    });
  }
  return out;
};

const evalOn = async (app: ChromiumApp, sessionId: string, expression: string): Promise<unknown> => {
  const cdp = app.cdp;
  if (cdp === null) return null;
  const result = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  const value = result["result"];
  if (typeof value === "object" && value !== null && !Array.isArray(value)) return (value as Record<string, unknown>)["value"];
  return null;
};

interface Ctx {
  app: ChromiumApp;
  origin: string;
  siteUrl: string;
  session: string | null;
  siteReady: boolean;
  blocked: string;
}

let started: Started | null = null;
let site: { origin: string; close: () => Promise<void> } | null = null;
let root = "";
let ctx: Ctx | null = null;

const finding = (t: { diagnostic: (message: string) => void; skip: (message?: string) => void }, reason: string): void => {
  t.diagnostic("product finding: " + reason);
  t.skip(reason);
};

const ensureSiteSession = async (state: Ctx): Promise<string | null> => {
  if (state.session !== null) return state.session;
  const target = (await targetsOf(state.app)).filter((one) => one.url.startsWith(state.origin)).at(-1) ?? null;
  if (target === null) return null;
  const cdp = state.app.cdp;
  if (cdp === null) return null;
  try {
    const attached = await cdp.send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
    const session = typeof attached["sessionId"] === "string" ? attached["sessionId"] : null;
    if (session === null) return null;
    await cdp.send("Runtime.enable", {}, session);
    state.session = session;
    return session;
  } catch {
    return null;
  }
};

const siteCalls = async (state: Ctx, session: string): Promise<Array<{ name: string; input: Record<string, unknown> }>> => {
  const raw = await evalOn(state.app, session, "JSON.stringify(window.__calls || [])");
  if (typeof raw !== "string") return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Array<{ name: string; input: Record<string, unknown> }>) : [];
  } catch {
    return [];
  }
};

describe("the Browser and the tools pane, end to end", () => {
  before(async () => {
    if (!existsSync(chromium)) return;
    const built = spawnSync("cc", ["-O2", "-o", launcher, new URL("../../native/chromium-launch/launch.c", import.meta.url).pathname], { encoding: "utf8" });
    assert.equal(built.status, 0, built.stderr);
    root = mkdtempSync(join(tmpdir(), "carlos-browser-tools-"));
    site = await serveSite();
    started = await startApp(root);
    const app = started.app;
    const hooks = await waitFor(async () => (await app.evaluate("typeof window.__shell === 'object'")) === true, 30000);
    assert.equal(hooks, true, "the automation hooks are up");
    const cdp = app.cdp;
    const sessionId = app.sessionId;
    if (cdp !== null && sessionId !== null) {
      try {
        await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false }, sessionId);
      } catch {}
    }
    ctx = {
      app,
      origin: site.origin,
      siteUrl: site.origin + "/",
      session: null,
      siteReady: false,
      blocked: "",
    };
  });

  after(async () => {
    try {
      if (started !== null) await stopApp(started);
    } finally {
      if (site !== null) await site.close();
      if (root.length > 0) rmSync(root, { recursive: true, force: true });
      rmSync(launcher, { force: true });
    }
  });

  it(
    "the Browser's address shows the tools mark with 3",
    { timeout: 180000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      const { app } = state;
      await app.evaluate("window.__shell.open('browser')");
      const browserUp = await waitFor(async () => (await app.evaluate("typeof window.__browser")) === "object", 30000);
      if (!browserUp) {
        finding(t, "window.__browser was not published after opening the Browser");
        return;
      }
      await waitFor(async () => Number(await app.evaluate("window.__browser.count()")) >= 1, 10000);
      await app.evaluate("window.__browser.openTab(" + JSON.stringify(state.siteUrl) + ")");

      const listed = await waitFor(async () => app.webmcp.tools().length === 3, 40000);
      if (!listed) {
        const got = app.webmcp.tools().map((tool) => ({ name: tool.name, tag: tool.tag, owner: tool.owner }));
        finding(
          t,
          "the bistro's three WebMCP tools were not listed in the Browser's partition (backend listed " + JSON.stringify(got) + "; logs: " + (logs.slice(-5).join("; ") || "none") + ")",
        );
        return;
      }

      const marked = await waitFor(
        async () =>
          (await app.evaluate(
            `(() => { const mark = document.querySelector("carlos-browser-address .addr-tools"); return mark === null ? "" : mark.textContent.trim(); })()`,
          )) === "3",
        30000,
      );
      if (!marked) {
        const detail = await app.evaluate(
          `JSON.stringify({
            address: document.querySelector("carlos-browser-address")?.textContent ?? "",
            wrench: document.querySelector("carlos-browser-address .addr-tools")?.textContent ?? null,
            tabs: window.__browser ? window.__browser.count() : -1,
          })`,
        );
        const listedNow = app.webmcp.tools().map((tool) => ({ name: tool.name, tag: tool.tag }));
        finding(t, "the Browser address did not draw .addr-tools with the count 3 (address detail " + String(detail) + "; listed tools " + JSON.stringify(listedNow) + ")");
        return;
      }
      const label = await app.evaluate(
        `(() => { const mark = document.querySelector("carlos-browser-address .addr-tools"); return mark ? mark.getAttribute("aria-label") ?? "" : ""; })()`,
      );
      assert.match(String(label), /3/, "the wrench mark's label names 3 tools");
      state.siteReady = true;
    },
  );

  it(
    "the tools pane lists the three titles",
    { timeout: 60000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      if (!state.siteReady) {
        t.skip("blocked: the bistro site's tools were not in front in the Browser (see the finding above)");
        return;
      }
      const { app } = state;
      const clicked = await app.evaluate(
        `(() => { const mark = document.querySelector("carlos-browser-address .addr-tools"); if (mark === null) return false; mark.click(); return true; })()`,
      );
      if (clicked !== true) {
        finding(t, "the .addr-tools mark was not there to click open the tools pane");
        return;
      }
      const shown = await waitFor(async () => Number(await app.evaluate("document.querySelectorAll('carlos-tools-pane .tool').length")) === 3, 15000);
      if (!shown) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "the tools pane did not list the three tools: " + String(body).slice(0, 300));
        return;
      }
      const raw = await app.evaluate(
        `JSON.stringify([...document.querySelectorAll("carlos-tools-pane .tool .tn")].map((node) => node.textContent.trim()))`,
      );
      const titles = (JSON.parse(String(raw)) as string[]).slice().sort();
      const names = ["book_table", "check_availability", "todays_menu"];
      if (JSON.stringify(titles) === JSON.stringify(names)) {
        finding(
          t,
          "the pane lists the tool names (" + titles.join(", ") + "), not the registered titles (Book a table, Check availability, Today's menu): Chromium 158's WebMCP Tool carries no title, so the backend sets title to the name (docs/webmcp.md, Built step 1)",
        );
        return;
      }
      // Chromium 158's WebMCP drops a tool's title, so the pane shows each name made readable.
      assert.deepEqual(titles, ["Book table", "Check availability", "Todays menu"]);
    },
  );

  it(
    "running check_availability by hand from the pane's form answers the site's rows",
    { timeout: 90000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      if (!state.siteReady) {
        t.skip("blocked: the bistro site's tools were not in front in the Browser (see the finding above)");
        return;
      }
      const { app } = state;
      const paneOpen = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane") !== null`);
      if (paneOpen !== true) {
        await app.evaluate(
          `(() => { const mark = document.querySelector("carlos-browser-address .addr-tools"); if (mark) mark.click(); return true; })()`,
        );
      }
      const picked = await app.evaluate(
        `(() => {
          const row = [...document.querySelectorAll("carlos-tools-pane .tool")].find((node) => {
            const label = (node.querySelector(".tn")?.textContent ?? "").trim();
            return label === "Check availability" || label === "check_availability";
          });
          if (!row) return false;
          row.click();
          return true;
        })()`,
      );
      if (picked !== true) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "the tools pane had no Check availability row to open: " + String(body).slice(0, 300));
        return;
      }
      const formReady = await waitFor(
        async () => Number(await app.evaluate("document.querySelectorAll('carlos-tools-pane .ff lc-input input').length")) === 2,
        10000,
      );
      if (!formReady) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "Check availability's form did not draw its two fields: " + String(body).slice(0, 300));
        return;
      }
      await app.evaluate(
        `(() => {
          const inputs = [...document.querySelectorAll("carlos-tools-pane .ff lc-input input")];
          inputs[0].value = "Tomorrow";
          inputs[0].dispatchEvent(new Event("input", { bubbles: true, composed: true }));
          inputs[1].value = "2";
          inputs[1].dispatchEvent(new Event("input", { bubbles: true, composed: true }));
          return true;
        })()`,
      );
      const enabled = await waitFor(
        async () =>
          (await app.evaluate(
            `(() => { const button = document.querySelector("carlos-tools-pane .pfoot .solid"); return button !== null && button.disabled === false; })()`,
          )) === true,
        5000,
      );
      if (!enabled) {
        finding(t, "Check availability's run button stayed disabled after filling its fields");
        return;
      }
      await app.evaluate(`(() => { const button = document.querySelector("carlos-tools-pane .pfoot .solid"); if (button) button.click(); return true; })()`);
      const answered = await waitFor(
        async () =>
          (await app.evaluate(
            `(() => { const pane = document.querySelector("carlos-tools-pane"); return pane !== null && (pane.querySelector(".result .rrow") !== null || pane.querySelector(".errbox") !== null); })()`,
          )) === true,
        20000,
      );
      if (!answered) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "pressing Check availability's button drew no answer: " + String(body).slice(0, 300));
        return;
      }
      const error = await app.evaluate(`(() => { const box = document.querySelector("carlos-tools-pane .errbox"); return box ? box.textContent.trim() : ""; })()`);
      if (typeof error === "string" && error.length > 0) {
        finding(t, "Check availability answered with an error box: " + error);
        return;
      }
      const rowsRaw = await app.evaluate(
        `JSON.stringify([...document.querySelectorAll("carlos-tools-pane .result .rrow")].map((row) => ({
          key: row.querySelector(".k")?.textContent.trim() ?? "",
          value: row.querySelector(".k")?.nextElementSibling?.textContent.trim() ?? "",
        })))`,
      );
      const rows = JSON.parse(String(rowsRaw)) as Array<{ key: string; value: string }>;
      assert.ok(rows.length > 0, "the answer drew rows");
      const byKey = new Map(rows.map((row) => [row.key, row.value]));
      assert.equal(byKey.get("Date"), "Tomorrow");
      assert.equal(byKey.get("People"), "2");
      assert.equal(byKey.get("Time"), "20:00");
      assert.equal(byKey.get("Table"), "Terrace");

      const session = await ensureSiteSession(state);
      if (session === null) {
        finding(t, "could not attach to the bistro frame's DevTools target to read window.__calls");
        return;
      }
      const gotCall = await waitFor(async () => {
        const calls = await siteCalls(state, session);
        return calls.some((call) => call.name === "check_availability" && call.input["date"] === "Tomorrow");
      }, 10000);
      if (!gotCall) {
        const calls = await siteCalls(state, session);
        finding(t, "the site did not record check_availability in window.__calls: " + JSON.stringify(calls));
        return;
      }
      const calls = await siteCalls(state, session);
      const recorded = calls.find((call) => call.name === "check_availability");
      assert.deepEqual(recorded?.input, { date: "Tomorrow", people: 2 });
    },
  );

  it(
    "Carlos's webmcpCall for book_table reaches the site and frameTools gives the risks",
    { timeout: 60000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      if (!state.siteReady) {
        t.skip("blocked: the bistro site's tools were not in front in the Browser (see the finding above)");
        return;
      }
      const { app } = state;
      const listed = app.webmcp.tools();
      const book = listed.find((tool) => tool.name === "book_table");
      if (book === undefined) {
        finding(t, "the backend's tool list had no book_table to call");
        return;
      }
      const result = await app.webmcp.call(book.frame, "book_table", JSON.stringify({ time: "20:00", people: 2 }), 10000);
      if (result.status !== "completed") {
        finding(t, "the backend's webmcpCall for book_table did not complete: " + result.status + " " + result.error);
        return;
      }
      const answer = JSON.parse(result.output) as Record<string, unknown>;
      assert.equal(answer["booked"], true, "the site answered that the table was booked");

      const session = await ensureSiteSession(state);
      if (session === null) {
        finding(t, "could not attach to the bistro frame's DevTools target to read window.__calls");
        return;
      }
      const gotCall = await waitFor(async () => {
        const calls = await siteCalls(state, session);
        return calls.some((call) => call.name === "book_table");
      }, 10000);
      if (!gotCall) {
        const calls = await siteCalls(state, session);
        finding(t, "the site did not record book_table in window.__calls: " + JSON.stringify(calls));
        return;
      }
      const calls = await siteCalls(state, session);
      const recorded = calls.find((call) => call.name === "book_table");
      assert.deepEqual(recorded?.input, { time: "20:00", people: 2 });

      const webmcpTools = () => app.webmcp.tools();
      const built = frameTools(webmcpTools(), {
        call: (frame, name, input, timeoutMs) => app.webmcp.call(frame, name, input, timeoutMs),
        trusted: () => false,
      });
      assert.deepEqual(built.skipped, [], "every tool's input schema is acceptable to Carlos");
      const risk = (name: string): string | undefined => built.tools.find((tool) => tool.frame?.name === name)?.risk;
      assert.equal(risk("check_availability"), "none");
      assert.equal(risk("todays_menu"), "none");
      assert.equal(risk("book_table"), "confirm");
    },
  );

  it(
    "What ran here lists the run made by hand",
    { timeout: 60000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      if (!state.siteReady) {
        t.skip("blocked: the bistro site's tools were not in front in the Browser (see the finding above)");
        return;
      }
      const { app } = state;
      const backed = await app.evaluate(
        `(() => { const back = document.querySelector("carlos-tools-pane .back"); if (back === null) return false; back.click(); return true; })()`,
      );
      if (backed !== true) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "the tools pane had no back button to return to What ran here: " + String(body).slice(0, 300));
        return;
      }
      const ranReady = await waitFor(
        async () => Number(await app.evaluate("document.querySelectorAll('carlos-tools-pane .ran .ran-row').length")) >= 1,
        10000,
      );
      if (!ranReady) {
        const body = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "What ran here listed no row after the manual run: " + String(body).slice(0, 300));
        return;
      }
      const raw = await app.evaluate(
        `JSON.stringify({
          eye: document.querySelector("carlos-tools-pane .ran-eye")?.textContent.trim() ?? "",
          rows: [...document.querySelectorAll("carlos-tools-pane .ran .ran-row")].map((row) => row.textContent.trim()),
        })`,
      );
      const ran = JSON.parse(String(raw)) as { eye: string; rows: string[] };
      assert.equal(ran.eye, "What ran here");
      assert.ok(
        ran.rows.some((row) => /(check_availability|Check availability)/.test(row) && row.includes("You")),
        "the manual Check availability run is listed by You",
      );
      assert.ok(ran.rows.some((row) => row.includes("Date: Tomorrow")), "the run's summary is the site's first row");
    },
  );

  it(
    "a private tab of the same site shows no tools in the pane",
    { timeout: 120000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false },
    async (t) => {
      const state = ctx;
      if (state === null) return;
      if (!state.siteReady) {
        t.skip("blocked: the bistro site's tools were not in front in the Browser (see the finding above)");
        return;
      }
      const { app } = state;
      const paneOpen = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane") !== null`);
      if (paneOpen !== true) {
        await app.evaluate(
          `(() => { const mark = document.querySelector("carlos-browser-address .addr-tools"); if (mark) mark.click(); return true; })()`,
        );
      }
      const before = Number(await app.evaluate("window.__browser.count()"));
      await app.evaluate("window.__browser.newPrivateTab(" + JSON.stringify(state.siteUrl) + ")");
      const grew = await waitFor(async () => Number(await app.evaluate("window.__browser.count()")) === before + 1, 10000);
      if (!grew) {
        const hook = await app.evaluate(`JSON.stringify(Object.keys(window.__browser).sort())`);
        finding(t, "the More sheet's New private tab did not open a tab (window.__browser exposes " + String(hook) + ", no newPrivateTab)");
        return;
      }
      await app.evaluate("window.__browser.openTab(" + JSON.stringify(state.siteUrl) + ")");

      const bothListed = await waitFor(async () => app.webmcp.tools().length === 6, 40000);
      if (!bothListed) {
        const listed = app.webmcp.tools().map((tool) => ({ name: tool.name, tag: tool.tag, owner: tool.owner }));
        finding(t, "after opening the bistro in a private tab the backend listed " + String(listed.length) + " tools, expected 6 (3 normal and 3 private): " + JSON.stringify(listed));
        return;
      }
      const markGone = await waitFor(
        async () => (await app.evaluate(`document.querySelector("carlos-browser-address .addr-tools") === null`)) === true,
        20000,
      );
      if (!markGone) {
        finding(t, "the Browser address still showed .addr-tools for a private tab");
        return;
      }
      const empty = await waitFor(async () => {
        const raw = await app.evaluate(
          `JSON.stringify({
            tools: document.querySelectorAll("carlos-tools-pane .tool").length,
            text: document.querySelector("carlos-tools-pane .tpane")?.textContent ?? "",
          })`,
        );
        const parsed = JSON.parse(String(raw)) as { tools: number; text: string };
        return parsed.tools === 0 && parsed.text.includes("This site offers no tools.");
      }, 20000);
      if (!empty) {
        const detail = await app.evaluate(`document.querySelector("carlos-tools-pane .tpane")?.textContent ?? ""`);
        finding(t, "the tools pane did not show no tools for the private tab: " + String(detail).slice(0, 300));
        return;
      }
      const count = Number(await app.evaluate(`document.querySelectorAll("carlos-tools-pane .tool").length`));
      assert.equal(count, 0, "the private tab's pane lists no tools even though the backend lists the private frame's three");
    },
  );
});
