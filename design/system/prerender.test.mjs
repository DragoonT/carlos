import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { loadBundle, prerenderBoards, preparePage } from "./prerender.mjs";

const { chromium } = await import(new URL("../../../light/node_modules/playwright/index.mjs", import.meta.url).href);

const fixture = fileURLToPath(new URL("./test-fixtures/tags.dc.html", import.meta.url));
const fixtureHtml = readFileSync(fixture, "utf8");

const tempBoard = () => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-prerender-test-"));
  const file = join(dir, "tags.dc.html");
  cpSync(fixture, file);
  return { dir, file };
};

const boardSource = (name) => fixtureHtml.replace("<title>Live tags</title>", `<title>Live tags ${name}</title>`);

const tempBoards = (names) => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-prerender-test-"));
  for (const name of names) writeFileSync(join(dir, `${name}.dc.html`), boardSource(name));
  return dir;
};

const tempCache = () => mkdtempSync(join(tmpdir(), "carlos-prerender-cache-"));

const cacheEntries = (cacheDir) => readdirSync(cacheDir).filter((name) => /^[0-9a-f]{64}\.html\.gz$/.test(name));

const viewport = { width: 360, height: 320 };

const loadImageDiff = async (page, first, second) => {
  const url = (buffer) => `data:image/png;base64,${buffer.toString("base64")}`;
  return page.evaluate(async ([a, b]) => {
    const load = (src) => new Promise((done, fail) => {
      const image = new Image();
      image.onload = () => done(image);
      image.onerror = fail;
      image.src = src;
    });
    const [one, two] = await Promise.all([load(a), load(b)]);
    const width = one.naturalWidth;
    const height = one.naturalHeight;
    const canvas = (image) => {
      const element = document.createElement("canvas");
      element.width = width;
      element.height = height;
      const context = element.getContext("2d");
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, width, height).data;
    };
    const left = canvas(one);
    const right = canvas(two);
    let differing = 0;
    for (let i = 0; i < left.length; i += 4) {
      if (Math.abs(left[i] - right[i]) > 2 || Math.abs(left[i + 1] - right[i + 1]) > 2 || Math.abs(left[i + 2] - right[i + 2]) > 2 || Math.abs(left[i + 3] - right[i + 3]) > 2) differing++;
    }
    return differing;
  }, [url(first), url(second)]);
};

test("a tagged board is prerendered to static HTML", async () => {
  const { dir, file } = tempBoard();
  const written = await prerenderBoards(dir, { theme: "night" });
  assert.deepEqual(written, ["tags.dc.html"]);
  const html = readFileSync(file, "utf8");
  assert.doesNotMatch(html, /<script\b/i);
  assert.match(html, /carlos-tile-name/);
  assert.match(html, /part="lc-list-row-label"/);
  assert.match(html, /label="Files"/);
  assert.match(html, /<svg\b/i);
  assert.match(html, /data-inline-icon/);
});

test("data-props sets an object or array prop before the tag renders", async () => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-prerender-test-"));
  const file = join(dir, "Props.dc.html");
  const sections = [{ label: "Places", items: [{ id: "home", icon: "os-home", text: "Home", on: true }] }];
  writeFileSync(file, `<!doctype html>\n<html lang="en"><head><title>Props</title></head><body><carlos-nav-pane data-props='${JSON.stringify({ sections })}'></carlos-nav-pane></body></html>\n`);
  const written = await prerenderBoards(dir, { theme: "night" });
  assert.deepEqual(written, ["Props.dc.html"]);
  const html = readFileSync(file, "utf8");
  assert.doesNotMatch(html, /data-props/);
  assert.match(html, /Home/);
  assert.match(html, /class="item on"/);
});

test("a board without tags is left byte for byte unchanged", async () => {
  const dir = mkdtempSync(join(tmpdir(), "carlos-prerender-test-"));
  const file = join(dir, "Plain.dc.html");
  const html = "<!doctype html>\n<html lang=\"en\"><head><title>Plain</title></head><body><p>Nothing live.</p></body></html>\n";
  writeFileSync(file, html);
  const written = await prerenderBoards(dir, { theme: "night" });
  assert.deepEqual(written, []);
  assert.equal(readFileSync(file, "utf8"), html);
});

test("the static board screenshots like the live one", async () => {
  const { dir, file } = tempBoard();
  await prerenderBoards(dir, { theme: "night" });
  const bundle = await loadBundle();
  const browser = await chromium.launch();
  try {
    const live = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await live.goto(pathToFileURL(fixture).href, { waitUntil: "load" });
    await live.setViewportSize(viewport);
    await preparePage(live, { theme: "night", bundle });
    const liveShot = await live.screenshot();

    const fixed = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await fixed.goto(pathToFileURL(file).href, { waitUntil: "load" });
    const fixedShot = await fixed.screenshot();

    const differing = await loadImageDiff(fixed, liveShot, fixedShot);
    assert.ok(differing <= 4, `screenshots differ in ${differing} pixels`);
  } finally {
    await browser.close();
  }
});

test("the page pool prerenders several boards and returns them in directory order", async () => {
  const names = ["Alpha", "Bravo", "Charlie", "Delta"];
  const dir = tempBoards(names);
  const cacheDir = tempCache();
  const written = await prerenderBoards(dir, { theme: "night", concurrency: 2, cacheDir, log: false });
  const expected = readdirSync(dir).filter((file) => file.endsWith(".dc.html"));
  assert.deepEqual(written, expected);
  for (const name of names) {
    const html = readFileSync(join(dir, `${name}.dc.html`), "utf8");
    assert.match(html, new RegExp(`<title>Live tags ${name}</title>`));
    assert.doesNotMatch(html, /<script\b/i);
    assert.match(html, /carlos-tile-name/);
    for (const other of names) {
      if (other !== name) assert.doesNotMatch(html, new RegExp(`<title>Live tags ${other}</title>`));
    }
  }
});

test("a second run with the same inputs comes byte for byte from the cache", async () => {
  const dir = tempBoards(["Cache"]);
  const file = join(dir, "Cache.dc.html");
  const cacheDir = tempCache();
  const original = readFileSync(file, "utf8");
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  const first = readFileSync(file, "utf8");
  const entries = cacheEntries(cacheDir);
  assert.equal(entries.length, 1);

  writeFileSync(file, original);
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  assert.equal(readFileSync(file, "utf8"), first);

  writeFileSync(file, original);
  writeFileSync(join(cacheDir, entries[0]), gzipSync("<!-- cached marker -->"));
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  assert.equal(readFileSync(file, "utf8"), "<!-- cached marker -->");
});

test("a changed board renders again, the unchanged one stays cached and stale entries are pruned", async () => {
  const dir = tempBoards(["Changed", "Unchanged"]);
  const changedFile = join(dir, "Changed.dc.html");
  const unchangedFile = join(dir, "Unchanged.dc.html");
  const cacheDir = tempCache();
  const originalChanged = readFileSync(changedFile, "utf8");
  const originalUnchanged = readFileSync(unchangedFile, "utf8");
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  const oldEntries = new Set(cacheEntries(cacheDir));
  assert.equal(oldEntries.size, 2);

  writeFileSync(changedFile, originalChanged);
  writeFileSync(unchangedFile, originalUnchanged);
  for (const name of oldEntries) writeFileSync(join(cacheDir, name), gzipSync("<!-- cached marker -->"));
  writeFileSync(changedFile, originalChanged.replace("<title>Live tags Changed</title>", "<title>Live tags Changed again</title>"));

  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  assert.match(readFileSync(changedFile, "utf8"), /<title>Live tags Changed again<\/title>/);
  assert.equal(readFileSync(unchangedFile, "utf8"), "<!-- cached marker -->");

  const newEntries = new Set(cacheEntries(cacheDir));
  assert.equal(newEntries.size, 2);
  assert.equal([...newEntries].filter((name) => oldEntries.has(name)).length, 1);
  assert.equal([...oldEntries].filter((name) => !newEntries.has(name)).length, 1);
});

test("a corrupt cache entry is treated as a miss and rendered again", async () => {
  const dir = tempBoards(["Corrupt"]);
  const file = join(dir, "Corrupt.dc.html");
  const original = readFileSync(file, "utf8");
  const cacheDir = tempCache();
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  const rendered = readFileSync(file, "utf8");
  const [entry] = cacheEntries(cacheDir);

  writeFileSync(file, original);
  writeFileSync(join(cacheDir, entry), "not gzip at all");
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  assert.equal(readFileSync(file, "utf8"), rendered);
  assert.deepEqual(cacheEntries(cacheDir), [entry]);
  assert.equal(gunzipSync(readFileSync(join(cacheDir, entry))).toString("utf8"), rendered);
});

test("a different theme does not hit the first theme's cache entry", async () => {
  const dir = tempBoards(["Theme"]);
  const file = join(dir, "Theme.dc.html");
  const original = readFileSync(file, "utf8");
  const cacheDir = tempCache();
  await prerenderBoards(dir, { theme: "night", cacheDir, log: false });
  const [nightEntry] = cacheEntries(cacheDir);

  writeFileSync(file, original);
  writeFileSync(join(cacheDir, nightEntry), gzipSync("<!-- cached marker -->"));
  await prerenderBoards(dir, { theme: "day", cacheDir, log: false });
  const html = readFileSync(file, "utf8");
  assert.notEqual(html, "<!-- cached marker -->");
  assert.match(html, /carlos-tile-name/);
  const entries = cacheEntries(cacheDir);
  assert.equal(entries.length, 1);
  assert.notEqual(entries[0], nightEntry);
  assert.equal(gunzipSync(readFileSync(join(cacheDir, entries[0]))).toString("utf8"), html);
});
