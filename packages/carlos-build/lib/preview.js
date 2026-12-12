/**
 * @file A look's preview for Settings: serves the build's outputs from memory plus the shell's
 * fonts, wallpapers and icons, opens the face at a phone's size with its dev stand-in, waits until
 * it is drawn (fonts ready, the network quiet, a rendered root with text, two frames), and writes
 * the 195 × 422 picture the record names.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

/** The shell's folders a look reads on carlOS, beside the app root (`apps/<id>`). @param {string} root */
const shellFolders = (root) => {
  const shell = resolve(root, "..", "..", "shell", "app");
  return {
    fonts: join(shell, "public", "assets", "fonts"),
    wallpapers: join(shell, "public", "assets", "wallpapers"),
    icons: join(shell, "icons"),
  };
};

/**
 * The shell file a request asks for, or null when it is the build's own.
 * @param {string} pathname a decoded URL path
 * @param {{ fonts: string, wallpapers: string, icons: string }} folders
 * @returns {string | null}
 */
export const shellFileOf = (pathname, folders) => {
  const prefixes = [
    ["/assets/fonts/", folders.fonts],
    ["/.carlos/wallpapers/", folders.wallpapers],
    ["/.carlos/icons/", folders.icons],
  ];
  for (const [prefix, dir] of prefixes) if (pathname.startsWith(prefix)) return join(dir, pathname.slice(prefix.length));
  return null;
};

/** The output path a request asks for. @param {string} pathname @returns {string} */
export const outputPathOf = (pathname) => (pathname === "/" ? "index.html" : pathname.replace(/^\/+/, ""));

/** @param {Buffer} body @param {string} file @returns {{ status: number, headers: Record<string, string>, body: Buffer }} */
const answer = (body, file) => ({
  status: 200,
  headers: { "content-type": TYPES[extname(file)] ?? "application/octet-stream" },
  body,
});

/**
 * Write the look's preview into `outputs` at the path its record names.
 * @param {{
 *   root: string,
 *   preview: string,
 *   query: string,
 *   outputs: Map<string, string | Uint8Array>,
 * }} options
 */
export const makePreview = async ({ root, preview, query, outputs }) => {
  if (preview === "") return;
  const folders = shellFolders(root);
  const files = new Map();
  for (const [path, content] of outputs) files.set(path, Buffer.from(content));

  const server = createServer(async (request, response) => {
    const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
    const safe = normalize(pathname);
    const shell = shellFileOf(safe, folders);
    try {
      if (shell !== null) {
        const file = normalize(shell);
        const found = answer(await readFile(file), file);
        response.writeHead(found.status, found.headers);
        response.end(found.body);
        return;
      }
      const key = outputPathOf(safe);
      const body = files.get(key);
      if (body === undefined) throw new Error("not in the build");
      const found = answer(body, key);
      response.writeHead(found.status, found.headers);
      response.end(found.body);
    } catch {
      response.writeHead(404);
      response.end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", () => done(null)));
  const address = server.address();
  const port = typeof address === "object" && address !== null ? address.port : 0;

  const { chromium } = await import("playwright");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 0.5 });
    const url = "http://127.0.0.1:" + String(port) + "/" + (query === "" ? "" : "?" + query);
    await page.goto(url);
    await page.waitForLoadState("networkidle");
    await page.evaluate(async () => {
      if (typeof document.fonts !== "undefined" && document.fonts.ready !== undefined) await document.fonts.ready;
    });
    await page.waitForFunction(
      () => {
        const element = document.body.firstElementChild;
        if (element === null) return false;
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && document.body.textContent !== null && document.body.textContent.trim() !== "";
      },
      null,
      { timeout: 10000 },
    );
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(null)))));
    await page.waitForTimeout(600);
    outputs.set(preview, await page.screenshot());
  } finally {
    await browser.close();
    server.close();
  }
};
