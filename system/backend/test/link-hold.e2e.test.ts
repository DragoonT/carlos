/**
 * @file End to end: a finger held on a link in a Browser tab, with real Chromium and a phone's
 * width. The link's sheet opens with its words and address and the page stays where it is; Open
 * behind this page loads the link in a tab at the back; Open in new tab shows it, and Back there
 * returns to the page. A finger held on plain text opens no sheet. The link is to the same site, so
 * the new tab shares the first one's process, where a paused frame answers nothing until it runs.
 *
 * Run: cd system/backend && node --test test/link-hold.e2e.test.ts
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
import { describe, it } from "node:test";
import { ChromiumApp } from "../src/app.ts";
import { Store, storeService } from "../src/store.ts";
import { ServiceHost } from "../host/host.ts";
import { pageDir } from "../tools/page.ts";
import { serveModelsOn } from "./served-models.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const launcher = "/tmp/chromium-launch-link-hold";
const chromium = "/usr/bin/chromium";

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

const page = (title: string, body: string): string =>
  `<!doctype html><meta name="viewport" content="width=device-width"><title>${title}</title><style>body{margin:0;font:20px sans-serif}a,p{display:block;height:80px;margin:0;padding:20px}</style>${body}`;

describe("holding a link in a Browser tab, end to end", () => {
  it("opens the link's sheet, and a new tab in front or behind", { timeout: 180000, skip: !existsSync(chromium) ? "no /usr/bin/chromium" : false }, async (t) => {
    const built = spawnSync("cc", ["-O2", "-o", launcher, new URL("../../native/chromium-launch/launch.c", import.meta.url).pathname], { encoding: "utf8" });
    assert.equal(built.status, 0, built.stderr);
    const root = mkdtempSync(join(tmpdir(), "carlos-link-hold-"));
    const asked: string[] = [];
    const server = createServer((request, response) => {
      const path = request.url ?? "/";
      asked.push(path);
      response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      response.end(path === "/" ? page("The list", '<a href="/next">The next page</a><p>Only words here</p>') : page("The next page", "<p>Arrived</p>"));
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
    const origin = "http://127.0.0.1:" + String((server.address() as AddressInfo).port);
    const app = new ChromiumApp({
      web: pageDir(),
      light: join(here, "..", "light", "packages", "light"),
      launcher,
      chromium,
      userDataDir: join(root, "profile"),
      flags: ["--headless=new", "--no-proxy-server"],
      iwa: true,
    });
    const logs: string[] = [];
    app.onLog = (level, text) => logs.push(level + " " + text);
    app.handle("systemInfo", () => Promise.resolve({ hostname: "link-hold", uptime: 0, kernel: "test" }));
    const store = new Store({ dir: join(root, "state"), cache: join(root, "catalogue.json") });
    new ServiceHost([storeService(store)]).register(app);
    const served = await serveModelsOn(app);
    await served.store.add("setting", { id: "device", onboarded: true, booted: true, weather: { mode: "off", name: "", latitude: 0, longitude: 0 } });
    await store.open();
    const connected = new Promise<void>((resolve) => {
      app.onConnect = () => resolve();
    });
    app.start();
    try {
      await connected;
      assert.equal(await waitFor(async () => (await app.evaluate("typeof window.__shell === 'object'")) === true, 30000), true, "the automation hooks are up");
      const cdp = app.cdp;
      assert.ok(cdp !== null);
      const session = app.sessionId ?? undefined;
      await app.evaluate("window.__shell.mode('phone')");
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: 400, height: 860, deviceScaleFactor: 1, mobile: false }, session);
      assert.equal(await waitFor(async () => (await app.evaluate("window.__shell.size() === 'compact'")) === true, 10000), true, "a phone's width");
      await app.evaluate("window.__shell.unlock()");
      await app.evaluate("window.__shell.open('browser')");
      assert.equal(await waitFor(async () => Number(await app.evaluate("window.__browser.count()")) >= 1, 15000), true, "the Browser is open");
      await app.evaluate("window.__browser.openTab(" + JSON.stringify(origin + "/") + ")");
      const titled = (title: string) => waitFor(async () => (await app.evaluate(`document.querySelector("carlos-app-browser") !== null && window.__browser.active()?.getBoundingClientRect().height > 100`)) === true && asked.includes(title), 20000);
      assert.equal(await titled("/"), true, "the page is loaded: " + logs.slice(-5).join("; "));
      await delay(1500);

      const top = Number(await app.evaluate("window.__browser.active().getBoundingClientRect().top"));
      const count = async (): Promise<number> => Number(await app.evaluate("window.__browser.count()"));
      const active = async (): Promise<string> => String(await app.evaluate("window.__browser.active()?.getAttribute('data-tab') ?? window.__browser.active()?.getAttribute('tab') ?? ''"));
      const sheet = async (): Promise<string> => String(await app.evaluate(`(() => { const sheet = document.querySelector("carlos-browser-link carlos-sheet"); return sheet === null || !sheet.hasAttribute("open") ? "" : (sheet.getAttribute("title") ?? "") + " " + sheet.textContent; })()`));
      /** A finger down on the page and held, then lifted: the mouse seen as a phone's touch, the one input over CDP that makes Chromium's long press; Chromium may never answer the two calls. */
      const hold = async (y: number, held: () => Promise<void> = () => Promise.resolve()): Promise<void> => {
        const at = { x: 120, y: top + y, button: "left", clickCount: 1 };
        await cdp.send("Emulation.setEmitTouchEventsForMouse", { enabled: true, configuration: "mobile" }, session);
        void cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", ...at }, session).catch(() => undefined);
        await delay(1200);
        try {
          await held();
        } finally {
          void cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", ...at }, session).catch(() => undefined);
          await delay(200);
        }
        await cdp.send("Emulation.setEmitTouchEventsForMouse", { enabled: false }, session);
        await delay(300);
      };
      const press = (label: string): Promise<unknown> => app.evaluate(`(() => {
        const row = [...document.querySelectorAll("carlos-browser-link lc-list-row")].find((one) => one.getAttribute("label") === ${JSON.stringify(label)});
        const button = row?.querySelector("[part~=lc-list-row-row]");
        if (!button) return false;
        button.click();
        return true;
      })()`);

      const home = await active();
      const tabs = await count();

      await hold(140);
      assert.equal(await sheet(), "", "plain text opens no sheet");

      await hold(40, async () => {
        assert.equal(await waitFor(async () => (await sheet()).includes("The next page"), 3000), true, "the sheet opens while the finger is still down");
      });
      assert.equal(asked.includes("/next"), false, "holding does not follow the link");

      assert.equal(await press("Open behind this page"), true);
      assert.equal(await waitFor(async () => (await count()) === tabs + 1, 5000), true, "a tab more");
      assert.equal(await active(), home, "the page stays in front");
      const loadedBehind = await waitFor(() => Promise.resolve(asked.includes("/next")), 8000);
      t.diagnostic("the tab behind loads " + (loadedBehind ? "at once" : "when it is shown"));
      assert.equal(await sheet(), "", "the sheet closed");

      await hold(40);
      assert.equal(await waitFor(async () => (await sheet()).includes("The next page"), 5000), true, "held again");
      const before = asked.length;
      assert.equal(await press("Open in new tab"), true);
      assert.equal(await waitFor(async () => (await count()) === tabs + 2 && (await active()) !== home, 5000), true, "the new tab is in front");
      assert.equal(await waitFor(() => Promise.resolve(asked.length > before), 15000), true, "it loads");
      await delay(1000);

      await app.evaluate("window.__shell.back()");
      assert.equal(await waitFor(async () => (await active()) === home && (await count()) === tabs + 1, 8000), true, "Back returns to the page and closes the tab");
    } finally {
      app.quit();
      await delay(1000);
      if (app.child !== null && app.child.exitCode === null) app.child.kill("SIGKILL");
      await served.dispose();
      server.closeAllConnections();
      await new Promise<void>((done) => server.close(() => done()));
      rmSync(root, { recursive: true, force: true });
      rmSync(launcher, { force: true });
    }
  });
});
