#!/usr/bin/env node
// @ts-nocheck -- a picture script: it runs in node and hands functions to the page.
/**
 * @file Writes a picture of every state of Music from its built bundle, named after the boards of
 * design/music, so the two can be laid side by side. The bundle runs in headless Chromium over the
 * host API's stand-in with the tests' fixture; build it first (`pnpm build`).
 *
 * Usage: node test/shots.mjs [folder, /tmp/music-app by default] [board...]
 */
import { mkdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COVERS, FIXTURE } from "./fixture.js";
import { themeOf } from "../../../packages/carlos-ui/theme/theme.js";

const { chromium } = await import(new URL("../../../../light/node_modules/playwright/index.mjs", import.meta.url).href);
const bundle = fileURLToPath(new URL("../bundle/", import.meta.url));
const [out = "/tmp/music-app", ...only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const fonts = fileURLToPath(new URL("../../../system/shell/public/assets/fonts/", import.meta.url));
const FACES = [[300, "selawkl"], [350, "selawksl"], [400, "selawk"], [600, "selawksb"], [700, "selawkb"]]
  .map(([weight, file]) => `@font-face{font-family:Selawik;font-weight:${weight};src:url(/fonts/${file}.ttf)}`).join("");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" };
const server = createServer((request, response) => {
  const path = new URL(request.url ?? "/", "http://x").pathname;
  const file = extname(path).length > 0 ? path.slice(1) : "index.html";
  try {
    const body = readFileSync(file.startsWith("fonts/") ? join(fonts, file.slice(6)) : join(bundle, file));
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port;

const rows = {
  album: FIXTURE.map(({ tracks: _tracks, ...row }) => row),
  track: FIXTURE.flatMap((entry) => entry.tracks),
};
const lamina = rows.track.filter((entry) => entry.album === "lamina").map((entry) => entry.id);
const now = (trackId, queue, position, patch = {}) => {
  const track = rows.track.find((entry) => entry.id === trackId);
  const album = rows.album.find((entry) => entry.id === track.album);
  return { trackId, albumId: album.id, title: track.title, artist: track.artist, album: album.name, year: album.year, cover: "", playing: false, position, duration: track.duration, at: Date.now(), shuffle: false, repeat: false, index: queue.indexOf(trackId), queue, ...patch };
};
const galope = { "media.now": now("lamina-t6", lamina, 98), "media.status": { state: "playing", trackId: "lamina-t6", problem: "" } };
const belchior = rows.track.filter((entry) => entry.album === "belchior").map((entry) => entry.id);
const place = (index) => async (page) => page.locator(".pivots .segmented-option").nth(index).click();

/** @type {Record<string, { path?: string, theme?: string, state?: Record<string, unknown>, act?: (page: any) => Promise<unknown>, empty?: boolean, only?: string[], size?: [number, number] }>} */
const BOARDS = {
  Crate: { state: galope },
  Artist: { path: "/artist/bob%20marley", state: galope },
  Records: { state: galope, act: place(1) },
  Songs: { state: galope, act: async (page) => {
    await place(2)(page);
    await page.locator(".az span", { hasText: /^C$/ }).click({ force: true });
  } },
  Find: { state: galope, act: async (page) => {
    await place(2)(page);
    await page.locator("lc-search input").fill("tropic");
  } },
  Record: { path: "/album/lamina", state: galope },
  Mix: { path: "/album/mixed", state: galope },
  Now: { path: "/now", state: galope },
  NowOpening: { path: "/now", state: { "media.now": now("lamina-t7", lamina, 0), "media.status": { state: "opening", trackId: "lamina-t7", problem: "" } } },
  NowFailed: { path: "/now", state: { "media.now": now("lamina-t8", lamina, 0), "media.status": { state: "failed", trackId: "lamina-t8", problem: "damaged" } } },
  NowLong: { path: "/now", state: { "media.now": now("belchior-t1", belchior, 42), "media.status": { state: "playing", trackId: "belchior-t1", problem: "" } } },
  NowQueue: { path: "/now", state: galope, act: async (page) => {
    await page.locator("music-now button.next").click();
    await page.waitForTimeout(500);
  } },
  Reading: { state: { "music.reading": { done: 412, total: 1246 } }, only: ["Alceu Valença", "Belchior", "Bob Marley"] },
  Empty: { empty: true },
  CratePalette: { theme: "palette", state: galope },
  CrateDay: { theme: "day", state: galope },
  NowNight: { path: "/now", theme: "night", state: galope },
  WideCrate: { state: galope, size: [1060, 760] },
  WideRecords: { state: galope, act: place(1), size: [1060, 760] },
  WideRecord: { path: "/album/lamina", state: galope, size: [1060, 760] },
  WideNow: { path: "/now", state: galope, size: [1060, 760] },
};

const browser = await chromium.launch();
const shoot = async ([name, board]) => {
  const [width, height] = board.size ?? [390, 844];
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, locale: "en-GB" });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.error(name + ": " + String(error)));
  const albums = board.empty === true ? [] : rows.album.filter((entry) => board.only === undefined || board.only.includes(entry.artist));
  const kept = new Set(albums.map((entry) => entry.id));
  await page.addInitScript(({ album, track, covers }) => {
    globalThis.__carlosDev = {
      rows: { album, track },
      answers: { "music.covers": (payload) => (Array.isArray(payload[0]) ? payload[0] : payload).filter((id) => covers[id] !== undefined).map((id) => ({ id, data: covers[id] })) },
    };
  }, { album: albums, track: rows.track.filter((entry) => kept.has(entry.album)), covers: COVERS });
  await page.goto(base + (board.path ?? "/"));
  await page.waitForFunction(() => globalThis.__dev !== undefined && document.querySelector(".music-app") !== null);
  await page.evaluate(({ theme, state }) => {
    globalThis.__dev.emit("system.theme", theme);
    for (const [key, value] of Object.entries(state)) globalThis.__dev.emit(key, value);
    if (innerWidth < 600) document.documentElement.style.setProperty("--layout-navbar-clear", "62px");
  }, { theme: themeOf(board.theme ?? "cobalt"), state: board.state ?? {} });
  await page.addStyleTag({ content: FACES });
  await page.evaluate(() => Promise.all([300, 400, 600, 700].map((weight) => document.fonts.load(weight + " 20px Selawik"))));
  await page.waitForTimeout(400);
  if (board.act !== undefined) await board.act(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(out, name + ".png") });
  await context.close();
};
const wanted = Object.entries(BOARDS).filter(([name]) => only.length === 0 || only.includes(name));
for (let at = 0; at < wanted.length; at += 4) await Promise.all(wanted.slice(at, at + 4).map(shoot));
await browser.close();
server.close();
console.log(String(wanted.length) + " pictures in " + out);
