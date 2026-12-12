/**
 * @file The apps the shell's page carries in `public/`: for `light build --apps <dir>`, every folder
 * under `public/apps/`, `public/locks/`, `public/homes/` and `public/keyboards/` is built (a Light
 * app, under its tab base) or copied (a component) from the same id in `<dir>`.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";

/** The public folders the shell carries, in the order the page's build refreshes them. */
export const AREAS = Object.freeze(["apps", "locks", "homes", "keyboards"]);

/**
 * What an area's folders are made from: `apps` is a Light app built under its base; the others are
 * components whose committed bundles already use relative paths, copied as they are.
 * @param {string} area
 * @returns {"build" | "copy"}
 */
export const actionOf = (area) => (area === "apps" ? "build" : "copy");

/**
 * The base a carried app is built under, the folder it is served from in a tab.
 * @param {string} id
 * @returns {string}
 */
export const baseOf = (id) => `/apps/${id}`;

/**
 * The `pnpm exec light build` arguments that build `id` straight into `outDir`, flat, under its base.
 * @param {string} id
 * @param {string} outDir the absolute folder the bundle is written into
 * @returns {string[]}
 */
export const buildArgs = (id, outDir) => ["exec", "light", "build", "--out", outDir, "--flat", "--base", baseOf(id)];

/**
 * The folder a component is copied from and the record copied beside its files.
 * @param {string} sourceDir the folder of app folders (`../../apps` for the shell)
 * @param {string} id
 * @param {string} entry the record's `entry`, such as `bundle/`
 * @returns {{ folder: string, record: string }}
 */
export const copyEntry = (sourceDir, id, entry) => ({
  folder: join(sourceDir, id, entry),
  record: join(sourceDir, id, "app.json"),
});

/** @param {string} path @returns {Promise<Record<string, unknown>>} */
const recordAt = async (path) => {
  const value = JSON.parse(await readFile(path, "utf8"));
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
};

/** @param {unknown} value @returns {string} */
const textOf = (value) => (typeof value === "string" ? value : "");

/** The ids the page carries under an area, sorted; an area with no folder carries none. */
const idsOf = async (publicDir, area) => {
  try {
    const entries = await readdir(join(publicDir, area), { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  } catch {
    return [];
  }
};

/**
 * Run `pnpm exec light build` in an app folder, failing with the app's output when the build fails.
 * @param {string} cwd
 * @param {string[]} args
 * @param {string} id
 * @returns {Promise<void>}
 */
const buildApp = (cwd, args, id) =>
  new Promise((resolve, reject) => {
    const child = spawn("pnpm", args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (chunk) => {
      output += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      output += String(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`building ${id} failed (exit ${String(code)}):\n${output.trim()}`));
    });
  });

/**
 * Build or copy every app the page carries into `public/`, from the app folders in `sourceDir`.
 * @param {{ root: string, sourceDir: string }} options
 * @returns {Promise<void>}
 */
export const publishCarried = async ({ root, sourceDir }) => {
  const publicDir = join(root, "public");
  for (const area of AREAS) {
    for (const id of await idsOf(publicDir, area)) {
      const source = join(sourceDir, id);
      if (!existsSync(join(source, "app.json"))) throw new Error(`public/${area}/${id} is carried, but ${source} has no app.json`);
      const target = join(publicDir, area, id);
      if (actionOf(area) === "build") {
        await buildApp(source, buildArgs(id, target), id);
        await cp(join(source, "app.json"), join(target, "app.json"));
      } else {
        const entry = textOf((await recordAt(join(source, "app.json"))).entry);
        const { folder, record } = copyEntry(sourceDir, id, entry);
        await rm(target, { recursive: true, force: true });
        await cp(folder, target, { recursive: true });
        await cp(record, join(target, "app.json"));
      }
    }
  }
};
