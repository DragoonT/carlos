import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { demoStores } from "./fixtures/demo-worker.js";
import manifest from "../.light/app.js";
import { act } from "../src/lib/actions.js";
import { barsOf } from "../src/attach/bars.js";
import { backend } from "../src/lib/backend/index.js";
import apps from "../src/controllers/apps.js";
import lock from "../src/controllers/lock.js";
import system from "../src/controllers/system.js";
import windows from "../src/controllers/windows.js";

/** @type {Awaited<ReturnType<typeof openPage>> | null} */
let page = null;

/**
 * @param {() => boolean} check
 * @param {number} [timeout]
 * @returns {Promise<void>}
 */
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

const statusbar = () => /** @type {HTMLElement} */ (document.querySelector("carlos-statusbar"));

/** @param {string} id @returns {HTMLElement | null} */
const contentOf = (id) => /** @type {HTMLElement | null} */ (document.querySelector('.fwin[data-app="' + id + '"] .win-content'));

/** @param {string} value @returns {string} */
const colour = (value) => {
  if (value.trim().length === 0) return "";
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.backgroundColor = value;
  document.body.append(probe);
  const out = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return out;
};

describe("the phone's bars follow the app in front", () => {
  before(async () => {
    page = await openPage(manifest, { args: { backend: "demo", setup: "skip", boot: "fast", tiles: "dark" }, stores: demoStores() });
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/src/styles.css";
    await new Promise((resolve, reject) => {
      link.onload = () => resolve(undefined);
      link.onerror = () => reject(new Error("the page's stylesheet did not load"));
      document.head.append(link);
    });
    system.width.value = 390;
    lock.unlock();
    await until(() => document.documentElement.dataset.size === "compact" && document.querySelector("carlos-nav-bar") !== null && statusbar() !== null);
  });

  after(async () => {
    await page?.stop();
  });

  it("keeps an installed site on its colour and dark band", async () => {
    const site = (await backend().call.storeCatalogue(false)).apps.find((entry) => entry.id === "hacker-news");
    assert.ok(site !== undefined);
    await act("apps.install", { app: /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (site)), choice: { granted: [], start: true, notifications: false } });
    await until(() => apps.installed.value.some((entry) => entry.id === "hacker-news"));
    assert.equal(apps.open("hacker-news"), true);
    await until(() => windows.front.value === "app:hacker-news" && document.documentElement.dataset.front === "site" && document.querySelector('.fwin[data-app="app:hacker-news"].focused') !== null);
    const content = contentOf("app:hacker-news");
    assert.ok(content !== null);
    assert.equal(content.closest(".fwin")?.getAttribute("data-kind"), "site");
    assert.deepEqual(barsOf(content), { front: "site", top: "", end: "" });
    assert.equal(document.documentElement.style.getPropertyValue("--carlos-status-bg"), "");
    assert.equal(document.documentElement.style.getPropertyValue("--carlos-nav-scrim"), "");
    assert.notEqual(colour(getComputedStyle(statusbar()).backgroundColor), "rgba(0, 0, 0, 0)");
    assert.equal(colour(getComputedStyle(content).backgroundColor), "rgb(0, 0, 0)");
    windows.close("app:hacker-news");
    await until(() => document.querySelector('.fwin[data-app="app:hacker-news"]') === null);
  });

  it("follows a Light app in its frame into its own ground, not black", async () => {
    await until(() => apps.installed.value.some((entry) => entry.id === "solitaire"));
    assert.equal(apps.open("solitaire"), true);
    await until(() => windows.front.value === "app:solitaire");
    /** @returns {HTMLIFrameElement | null} */
    const iframeOf = () => {
      const found = document.querySelector('.fwin[data-app="app:solitaire"] iframe');
      return found instanceof HTMLIFrameElement ? found : null;
    };
    /** @returns {string} */
    const groundOf = () => {
      const doc = iframeOf()?.contentDocument;
      if (doc === null || doc === undefined || doc.documentElement === null) return "";
      return getComputedStyle(doc.documentElement).getPropertyValue("--canvas-background").trim();
    };
    await until(() => {
      const ground = groundOf();
      return ground.length > 0 && document.documentElement.dataset.front === "app" && document.documentElement.style.getPropertyValue("--carlos-status-bg").trim() === ground;
    }, 12000);
    const content = contentOf("app:solitaire");
    assert.ok(content !== null);
    assert.equal(content.closest(".fwin")?.getAttribute("data-kind"), "light");
    const ground = groundOf();
    assert.notEqual(colour(ground), "rgb(0, 0, 0)");
    assert.equal(colour(document.documentElement.style.getPropertyValue("--carlos-status-bg")), colour(ground));
    assert.equal(colour(document.documentElement.style.getPropertyValue("--carlos-nav-scrim")), colour(ground));
    assert.equal(colour(getComputedStyle(content).backgroundColor), colour(ground));
    assert.equal(colour(getComputedStyle(statusbar()).backgroundColor), colour(ground));
    const bars = barsOf(content);
    assert.equal(bars.front, "app");
    assert.equal(colour(bars.top), colour(ground));
    assert.equal(colour(bars.end), colour(ground));

    const iframe = iframeOf();
    assert.ok(iframe?.contentDocument?.documentElement != null);
    iframe.contentDocument.documentElement.style.setProperty("--canvas-background", "#123456");
    await until(() => colour(document.documentElement.style.getPropertyValue("--carlos-status-bg")) === "rgb(18, 52, 86)", 5000);
    assert.equal(colour(document.documentElement.style.getPropertyValue("--carlos-nav-scrim")), "rgb(18, 52, 86)");
    assert.equal(colour(getComputedStyle(content).backgroundColor), "rgb(18, 52, 86)");
    windows.close("app:solitaire");
    await until(() => document.querySelector('.fwin[data-app="app:solitaire"]') === null);
  });

  it("keeps a shell app on its own ground and scrim", async () => {
    windows.open("tasks");
    await until(() => windows.front.value === "tasks" && document.documentElement.dataset.front === "app" && contentOf("tasks") !== null && document.querySelector('.fwin[data-app="tasks"].focused') !== null);
    const content = contentOf("tasks");
    assert.ok(content !== null);
    assert.equal(content.closest(".fwin")?.getAttribute("data-kind"), "shell");
    const bars = barsOf(content);
    assert.equal(bars.front, "app");
    assert.equal(document.documentElement.style.getPropertyValue("--carlos-status-bg"), bars.top || "var(--canvas-background)");
    assert.equal(document.documentElement.style.getPropertyValue("--carlos-nav-scrim"), bars.end);
    windows.close("tasks");
    await until(() => document.querySelector('.fwin[data-app="tasks"]') === null);
  });
});
