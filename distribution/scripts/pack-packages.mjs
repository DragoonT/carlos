#!/usr/bin/env node
/**
 * @file Pack carlOS's JavaScript packages and the app template for a GitHub release. Each
 * package is staged into a temp folder without its tests or node_modules, with its `version`
 * set to carlOS's, its scripts and devDependencies dropped, and its `@carlos/*` and
 * `@lightstart/*` dependencies pointed at release tarball URLs. `pnpm pack` writes the three
 * package tarballs; the template is written as `carlos-app-template-<VERSION>.tar.gz`.
 *
 * `--rehearse` serves the tarballs on loopback, packs Light with its `scripts/release/pack.js
 * --base-url`, installs the template in a fresh folder outside both repositories and runs its
 * build, check, typecheck and test scripts.
 */
import { execFileSync, spawn } from "node:child_process";
import {
  cpSync,
  createReadStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const DEP_FIELDS = ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"];

const readManifestFile = (file) =>
  /** @type {Record<string, unknown>} */ (JSON.parse(readFileSync(file, "utf8")));

const carlosDependencyNames = (manifest) => {
  const names = [];
  for (const field of ["dependencies", "devDependencies"]) {
    const dependencies = manifest[field];
    if (dependencies === null || typeof dependencies !== "object" || Array.isArray(dependencies)) continue;
    for (const name of Object.keys(dependencies)) {
      if (name.startsWith("@carlos/")) names.push(name);
    }
  }
  return names;
};

/**
 * Every `@carlos/*` package under `packages/`, by its package.json name.
 * @param {string} [root]
 * @returns {Map<string, { name: string, dir: string, short: string, manifest: Record<string, unknown> }>}
 */
export const packageFolders = (root = ROOT) => {
  const packagesDir = join(root, "packages");
  const found = new Map();
  if (!existsSync(packagesDir)) return found;
  for (const entry of readdirSync(packagesDir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  )) {
    if (!entry.isDirectory()) continue;
    const manifestPath = join(packagesDir, entry.name, "package.json");
    if (!existsSync(manifestPath)) continue;
    const manifest = readManifestFile(manifestPath);
    const name = manifest.name;
    if (typeof name !== "string" || !name.startsWith("@carlos/")) continue;
    if (found.has(name)) {
      throw new Error(`packages/ has more than one package named ${name}`);
    }
    found.set(name, { name, dir: entry.name, short: name.slice("@carlos/".length), manifest });
  }
  return found;
};

/**
 * The `@carlos/*` packages packed for a release: every package any app under `apps/` (with
 * `app.json` and `package.json`) or the app template depends on, plus their `@carlos/*`
 * dependencies transitively, sorted by name.
 * @param {string} [root]
 * @returns {{ name: string, dir: string, short: string }[]}
 */
export const packedPackages = (root = ROOT) => {
  const known = packageFolders(root);
  const seeds = [];
  const appsDir = join(root, "apps");
  if (existsSync(appsDir)) {
    for (const entry of readdirSync(appsDir, { withFileTypes: true }).sort((a, b) =>
      a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
    )) {
      if (!entry.isDirectory()) continue;
      const folder = join(appsDir, entry.name);
      const manifestPath = join(folder, "package.json");
      if (!existsSync(manifestPath)) continue;
      const isApp = existsSync(join(folder, "app.json"));
      if (!isApp && entry.name !== "template") continue;
      seeds.push(...carlosDependencyNames(readManifestFile(manifestPath)));
    }
  }
  const selected = new Set();
  const queue = [...seeds];
  for (let index = 0; index < queue.length; index += 1) {
    const name = queue[index];
    if (selected.has(name)) continue;
    const pkg = known.get(name);
    if (pkg === undefined) {
      throw new Error(`carlOS app or template depends on ${name}, but packages/ has no package.json with that name`);
    }
    selected.add(name);
    queue.push(...carlosDependencyNames(pkg.manifest));
  }
  return [...selected]
    .map((name) => {
      const pkg = known.get(name);
      return { name: pkg.name, dir: pkg.dir, short: pkg.short };
    })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
};

/** The public packages packed from this repository, derived from the apps and template. */
export const PACKAGES = packedPackages();

const DEFAULT_OUT = join(ROOT, "distribution", "dist", "packages");

const PACKAGE_SKIP_DIRS = new Set(["node_modules", "test", "tests", "dist", ".git", ".light", ".deployed", ".data"]);
const PACKAGE_SKIP_FILES = new Set(["pnpm-lock.yaml", "package-lock.json", ".DS_Store"]);

const TEMPLATE_SKIP_DIRS = new Set(["node_modules", ".light", ".deployed", ".data", "dist", "bundle", ".git"]);
const TEMPLATE_SKIP_FILES = new Set(["pnpm-lock.yaml", "package-lock.json", ".DS_Store"]);

/** The URL carlOS's release tarballs live at by default. */
export const defaultCarlosBase = (version) =>
  `https://github.com/trycarlos/carlos/releases/download/v${version}`;

/** The URL Light's release tarballs live at by default. */
export const defaultLightBase = (lightVersion) =>
  `https://github.com/alantriesagain/lightstart/releases/download/v${lightVersion}`;

/** The tarball name `pnpm pack` gives a `@carlos/<short>` package. */
export const carlosTarballName = (short, version) => `carlos-${short}-${version}.tgz`;

/** The tarball name Light's release gives a `@lightstart/<short>` package. */
export const lightTarballName = (short, lightVersion) => `lightstart-${short}-${lightVersion}.tgz`;

/** The app template's tarball name. */
export const templateTarballName = (version) => `carlos-app-template-${version}.tar.gz`;

/** The tarball name Light's release gives any package name (scoped or unscoped). */
export const packedTarballName = (name, version) =>
  `${String(name).replace(/^@/, "").replace("/", "-")}-${version}.tgz`;

/**
 * The names of Light's public packages at the pinned commit's tree: packages in the checkout
 * whose package.json has no `"private": true`.
 * @param {string} lightDir
 * @param {string} commit
 * @returns {string[]}
 */
export const lightPublicPackageNames = (lightDir, commit) => {
  let files;
  try {
    files = execFileSync("git", ["-C", lightDir, "ls-tree", "-r", "--name-only", commit, "packages"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    })
      .split(/\r?\n/)
      .map((file) => file.trim())
      .filter((file) => /^packages\/[^/]+\/package\.json$/.test(file))
      .sort();
  } catch (error) {
    const detail =
      error !== null && typeof error === "object" && "stderr" in error ? String(error.stderr).trim() : String(error);
    throw new Error(`cannot list Light's packages at the pinned commit ${commit} in ${lightDir}: ${detail}`);
  }
  const names = [];
  for (const file of files) {
    let manifest;
    try {
      manifest = JSON.parse(
        execFileSync("git", ["-C", lightDir, "show", `${commit}:${file}`], {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
        }),
      );
    } catch (error) {
      const detail =
        error !== null && typeof error === "object" && "stderr" in error ? String(error.stderr).trim() : String(error);
      throw new Error(`cannot read ${commit}:${file} in ${lightDir}: ${detail}`);
    }
    if (manifest !== null && typeof manifest === "object" && manifest.private !== true) {
      if (typeof manifest.name !== "string" || manifest.name === "") {
        throw new Error(`Light package ${file} at ${commit} has no name`);
      }
      names.push(manifest.name);
    }
  }
  return names;
};

/**
 * The release.json attached beside the tarballs: carlOS's version, Light's version, and every
 * release tarball URL by package name.
 * @param {{ version: string, lightVersion: string, baseUrl?: string, lightBaseUrl?: string, lightPackages: string[], carlosPackages?: { name: string, short: string }[] }} input
 * @returns {{ carlos: string, light: string, packages: Record<string, string> }}
 */
export const releaseManifestFor = ({
  version,
  lightVersion,
  baseUrl,
  lightBaseUrl,
  lightPackages,
  carlosPackages = PACKAGES,
}) => {
  const resolved = optionsOf({ version, lightVersion, baseUrl, lightBaseUrl });
  /** @type {Record<string, string>} */
  const packages = {};
  const add = (name, url) => {
    if (Object.prototype.hasOwnProperty.call(packages, name)) {
      throw new Error(`release.json: package name ${name} is listed twice`);
    }
    packages[name] = url;
  };
  for (const pkg of carlosPackages) {
    add(pkg.name, `${resolved.baseUrl}/${carlosTarballName(pkg.short, resolved.version)}`);
  }
  for (const name of [...lightPackages].sort()) {
    add(name, `${resolved.lightBaseUrl}/${packedTarballName(name, resolved.lightVersion)}`);
  }
  return { carlos: resolved.version, light: resolved.lightVersion, packages };
};

/**
 * The Light version a pinned Light commit's release tags name: exactly one tag matching
 * `v[0-9]*`, without its `v`. Fails when the commit has no release tag or more than one.
 * @param {string[]} tags
 * @param {string} commit
 * @returns {string}
 */
export const lightVersionFromTags = (tags, commit) => {
  const release = [...tags].filter((tag) => /^v[0-9]/.test(tag)).sort();
  if (release.length === 0) {
    throw new Error(
      `Light's pinned commit ${commit} has no release tag v*: release Light at that commit first, or move the pin (scripts/pin-light)`,
    );
  }
  if (release.length > 1) {
    throw new Error(`Light's pinned commit ${commit} has more than one release tag: ${release.join(", ")}`);
  }
  return release[0].slice(1);
};

const trimSlash = (url) => String(url).replace(/\/+$/, "");

const optionsOf = ({ version, lightVersion, baseUrl, lightBaseUrl }) => {
  if (!version) throw new Error("no VERSION");
  if (!lightVersion) throw new Error("no Light version (--light)");
  return {
    version,
    lightVersion,
    baseUrl: trimSlash(baseUrl ?? defaultCarlosBase(version)),
    lightBaseUrl: trimSlash(lightBaseUrl ?? defaultLightBase(lightVersion)),
  };
};

/**
 * Rewrite one dependency's specifier to its release URL. Third-party dependencies are left
 * as they are.
 * @param {string} name
 * @param {string} spec
 * @param {{ version: string, lightVersion: string, baseUrl: string, lightBaseUrl: string }} options
 * @returns {string}
 */
export const rewriteSpec = (name, spec, options) => {
  const { version, lightVersion, baseUrl, lightBaseUrl } = optionsOf(options);
  if (name.startsWith("@carlos/")) {
    return `${baseUrl}/${carlosTarballName(name.slice("@carlos/".length), version)}`;
  }
  if (name.startsWith("@lightstart/")) {
    return `${lightBaseUrl}/${lightTarballName(name.slice("@lightstart/".length), lightVersion)}`;
  }
  return spec;
};

/**
 * Rewrite every dependency in a dependency map.
 * @param {Record<string, string>} dependencies
 * @param {{ version: string, lightVersion: string, baseUrl?: string, lightBaseUrl?: string }} options
 * @returns {Record<string, string>}
 */
export const rewriteDependencies = (dependencies, options) => {
  const resolved = optionsOf(options);
  return Object.fromEntries(
    Object.entries(dependencies).map(([name, spec]) => [name, rewriteSpec(name, spec, resolved)]),
  );
};

const LOCAL_TOKENS = ["link:", "workspace:", "file:"];

/**
 * Refuse a manifest that still names a local path, workspace or link.
 * @param {Record<string, unknown>} manifest
 * @param {string} label
 * @returns {void}
 */
export const assertNoLocalSpecs = (manifest, label) => {
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"]) {
    const dependencies = manifest[field];
    if (dependencies === null || typeof dependencies !== "object") continue;
    for (const [name, spec] of Object.entries(dependencies)) {
      const value = String(spec);
      const token = LOCAL_TOKENS.find((candidate) => value.includes(candidate));
      if (token !== undefined) {
        throw new Error(`${label}: ${name} still has ${value} (${token}) in ${field}`);
      }
    }
  }
};

/**
 * Refuse a manifest that depends on a `@lightstart/*` package that is not public at the pinned
 * Light commit.
 * @param {Record<string, unknown>} manifest
 * @param {string[]} publicLightPackages
 * @param {string} label
 * @returns {void}
 */
export const assertLightDependenciesPublic = (manifest, publicLightPackages, label) => {
  const known = new Set(publicLightPackages);
  const missing = [];
  for (const field of DEP_FIELDS) {
    const dependencies = manifest[field];
    if (dependencies === null || typeof dependencies !== "object" || Array.isArray(dependencies)) continue;
    for (const name of Object.keys(dependencies)) {
      if (name.startsWith("@lightstart/") && !known.has(name) && !missing.includes(name)) missing.push(name);
    }
  }
  if (missing.length > 0) {
    throw new Error(`${label} depends on non-public Light package${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}`);
  }
};

/**
 * The exports of a packed package, naming the shipped `.js` and `.d.ts` files. An entry that
 * names a `.ts` file maps to `{ types, default }`, and a TypeScript package that exports `./*`
 * also maps `./*.ts` so imports such as `@carlos/models/album.ts` resolve unchanged.
 * @param {Record<string, unknown>} exports
 * @param {{ typescript?: boolean }} [mode]
 * @returns {Record<string, unknown>}
 */
export const packedExports = (exports, { typescript = false } = {}) => {
  /** @type {Record<string, unknown>} */
  const shipped = {};
  for (const [key, target] of Object.entries(exports)) {
    if (typeof target === "string") {
      if (target === "./*" || !target.endsWith(".ts") || target.endsWith(".d.ts")) shipped[key] = target;
      else shipped[key] = { types: target.replace(/\.ts$/, ".d.ts"), default: target.replace(/\.ts$/, ".js") };
      continue;
    }
    if (target !== null && typeof target === "object" && !Array.isArray(target)) {
      const conditions = /** @type {Record<string, unknown>} */ ({ ...target });
      let base = null;
      for (const value of Object.values(conditions)) {
        if (typeof value === "string" && value.endsWith(".ts") && !value.endsWith(".d.ts")) {
          base = value.replace(/\.ts$/, "");
          break;
        }
      }
      if (base !== null) {
        for (const [condition, value] of Object.entries(conditions)) {
          if (typeof value !== "string" || !value.endsWith(".ts") || value.endsWith(".d.ts")) continue;
          conditions[condition] = condition === "types" ? value.replace(/\.ts$/, ".d.ts") : value.replace(/\.ts$/, ".js");
        }
        if (typeof conditions.types !== "string") conditions.types = `${base}.d.ts`;
        if (typeof conditions.default !== "string") conditions.default = `${base}.js`;
      }
      shipped[key] = conditions;
      continue;
    }
    shipped[key] = target;
  }
  if (
    typescript &&
    Object.prototype.hasOwnProperty.call(exports, "./*") &&
    !Object.prototype.hasOwnProperty.call(shipped, "./*.ts")
  ) {
    shipped["./*.ts"] = { types: "./*.d.ts", default: "./*.js" };
  }
  return shipped;
};

/**
 * The package.json a release ships. A package gets carlOS's version, no scripts and no
 * devDependencies; the template keeps its name, version and devDependencies.
 * @param {Record<string, unknown>} manifest
 * @param {{ version: string, lightVersion: string, baseUrl?: string, lightBaseUrl?: string }} options
 * @param {{ template?: boolean, label?: string, typescript?: boolean }} [mode]
 * @returns {Record<string, unknown>}
 */
export const rewriteManifest = (manifest, options, { template = false, label, typescript = false } = {}) => {
  const resolved = optionsOf(options);
  const name = label ?? String(manifest.name ?? "package");
  const out = structuredClone(manifest);
  if (!template) {
    out.version = resolved.version;
    delete out.scripts;
    delete out.devDependencies;
  }
  for (const field of DEP_FIELDS) {
    const dependencies = out[field];
    if (dependencies === null || typeof dependencies !== "object") continue;
    out[field] = rewriteDependencies(/** @type {Record<string, string>} */ (dependencies), resolved);
  }
  if (!template && out.exports !== null && typeof out.exports === "object" && !Array.isArray(out.exports)) {
    out.exports = packedExports(/** @type {Record<string, unknown>} */ (out.exports), { typescript });
  }
  assertNoLocalSpecs(out, name);
  return out;
};

const stripTypes = (source) => {
  const warn = process.emitWarning;
  process.emitWarning = () => {};
  try {
    return stripTypeScriptTypes(source);
  } finally {
    process.emitWarning = warn;
  }
};

const TS_SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\brequire\s*\(\s*|\bdeclare\s+module\s*)(["'])([^"']+)\.ts\2/g;

/**
 * Rewrite `.ts` module specifiers to `.js`, the files a packed package ships. Declaration
 * specifiers (`.d.ts`) name files that ship as declarations and are left alone.
 * @param {string} source
 * @returns {string}
 */
export const toJsSpecifiers = (source) =>
  source.replace(TS_SPECIFIER, (match, prefix, quote, spec) =>
    spec.endsWith(".d") ? match : `${prefix}${quote}${spec}.js${quote}`,
  );

const strippedModule = (source) => {
  const js = toJsSpecifiers(stripTypes(source));
  const code = js
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/export\s*\{\s*\};?/g, "")
    .replace(/^\s*import\s[^;]*?\sfrom\s*["'][^"']+["'];?/gm, "");
  return code.trim() === "" ? null : js;
};

const copyTree = (source, destination, skipDirs, skipFiles, { raw = false } = {}) => {
  mkdirSync(destination, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      copyTree(join(source, entry.name), join(destination, entry.name), skipDirs, skipFiles, { raw });
    } else if (entry.isFile()) {
      if (skipFiles.has(entry.name)) continue;
      const from = join(source, entry.name);
      const to = join(destination, entry.name);
      if (raw) {
        cpSync(from, to);
      } else if (entry.name.endsWith(".js") || entry.name.endsWith(".d.ts")) {
        const text = readFileSync(from, "utf8");
        const rewritten = toJsSpecifiers(text);
        if (rewritten !== text) writeFileSync(to, rewritten);
        else cpSync(from, to);
      } else {
        cpSync(from, to);
      }
    }
  }
};

const listFiles = (dir, base = dir) => {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      found.push(...listFiles(join(dir, entry.name), base));
    } else if (entry.isFile()) {
      found.push(relative(base, join(dir, entry.name)).split(sep).join("/"));
    }
  }
  return found.sort();
};

const typescriptTsc = () => {
  const candidates = [
    join(ROOT, "system", "shell", "node_modules", "typescript", "lib", "tsc.js"),
    join(ROOT, "system", "backend", "node_modules", "typescript", "lib", "tsc.js"),
  ];
  const found = candidates.find((candidate) => existsSync(candidate));
  if (found === undefined) {
    throw new Error("no TypeScript compiler in the repository (looked in system/shell and system/backend node_modules)");
  }
  return found;
};

const generateDeclarations = (pkg, source, stage) => {
  const files = listFiles(stage);
  const declarations = files.filter((file) => file.endsWith(".d.ts"));
  const declared = new Set(declarations.map((file) => file.replace(/\.d\.ts$/, "")));
  const modules = files.filter((file) => {
    if (file.endsWith(".d.ts")) return false;
    if (!file.endsWith(".ts") && !file.endsWith(".js")) return false;
    const base = file.replace(/\.(ts|js)$/, "");
    return !declared.has(base) && !existsSync(join(source, `${base}.d.ts`));
  });
  if (modules.length === 0) return;
  const sourceModules = join(source, "node_modules");
  const stageModules = join(stage, "node_modules");
  const linked = existsSync(sourceModules) && !existsSync(stageModules);
  if (linked) symlinkSync(sourceModules, stageModules, "dir");
  const exclude = [
    ...new Set([
      ...declarations,
      ...[...declared].flatMap((base) => [`${base}.js`, `${base}.ts`]),
    ]),
  ].filter((file) => existsSync(join(stage, file)));
  const tsc = typescriptTsc();
  const configPath = join(stage, "tsconfig.json");
  const writeConfig = () =>
    writeFileSync(
      configPath,
      JSON.stringify(
        {
          compilerOptions: {
            allowJs: true,
            declaration: true,
            emitDeclarationOnly: true,
            allowImportingTsExtensions: true,
            target: "es2024",
            module: "esnext",
            moduleResolution: "bundler",
            lib: ["es2024", "dom", "dom.iterable"],
            types: ["node"],
            strict: true,
            skipLibCheck: true,
            noEmitOnError: true,
            typeRoots: [join(dirname(tsc), "..", "..", "@types")],
          },
          include: ["**/*.js", "**/*.ts"],
          exclude: ["node_modules", ...exclude],
        },
        null,
        2,
      ),
    );
  const runTsc = () => {
    try {
      execFileSync(process.execPath, [tsc, "-p", stage], {
        cwd: stage,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      return "";
    } catch (error) {
      return error !== null && typeof error === "object"
        ? [error.stdout, error.stderr]
            .filter((part) => typeof part === "string" && part.trim() !== "")
            .map((part) => String(part).trim())
            .join("\n") || (error.message ?? String(error))
        : String(error);
    }
  };
  try {
    writeConfig();
    const detail = runTsc();
    if (detail !== "") throw new Error(`declarations for ${pkg.name} failed:\n${detail}`);
    for (const module of modules) {
      const declaration = module.replace(/\.(ts|js)$/, ".d.ts");
      if (!existsSync(join(stage, declaration))) {
        throw new Error(`tsc wrote no ${declaration} for ${pkg.name}`);
      }
    }
  } finally {
    if (existsSync(configPath)) unlinkSync(configPath);
    if (linked && existsSync(stageModules)) unlinkSync(stageModules);
  }
};

const convertStagedPackage = (stage) => {
  for (const file of listFiles(stage)) {
    const full = join(stage, file);
    if (file.endsWith(".d.ts")) {
      const text = readFileSync(full, "utf8");
      const rewritten = toJsSpecifiers(text);
      if (rewritten !== text) writeFileSync(full, rewritten);
    } else if (file.endsWith(".ts")) {
      const js = strippedModule(readFileSync(full, "utf8"));
      writeFileSync(full.replace(/\.ts$/, ".js"), js ?? "");
      rmSync(full);
    } else if (file.endsWith(".js")) {
      const text = readFileSync(full, "utf8");
      const rewritten = toJsSpecifiers(text);
      if (rewritten !== text) writeFileSync(full, rewritten);
    }
  }
};

const packOne = (pkg, options, outDir, stageRoot, lightPackages) => {
  const source = join(ROOT, "packages", pkg.dir);
  const stage = join(stageRoot, pkg.dir);
  copyTree(source, stage, PACKAGE_SKIP_DIRS, PACKAGE_SKIP_FILES, { raw: true });
  if (pkg.dir === "carlos-build") {
    mkdirSync(join(stage, "api"), { recursive: true });
    cpSync(join(ROOT, "docs", "api", "current.json"), join(stage, "api", "current.json"));
  }
  const typescript = listFiles(stage).some((file) => file.endsWith(".ts") && !file.endsWith(".d.ts"));
  generateDeclarations(pkg, source, stage);
  convertStagedPackage(stage);
  const manifest = readManifestFile(join(source, "package.json"));
  const rewritten = rewriteManifest(manifest, options, { label: pkg.name, typescript });
  assertLightDependenciesPublic(rewritten, lightPackages, pkg.name);
  writeFileSync(join(stage, "package.json"), `${JSON.stringify(rewritten, null, 2)}\n`);
  execFileSync("pnpm", ["pack", "--pack-destination", outDir], {
    cwd: stage,
    stdio: ["ignore", "pipe", "pipe"],
  });
  const tarball = join(outDir, carlosTarballName(pkg.short, options.version));
  if (!existsSync(tarball)) {
    const found = existsSync(outDir) ? readdirSync(outDir).join(", ") : "(no folder)";
    throw new Error(`pnpm pack wrote no ${tarball}; found in out: ${found}`);
  }
  const packed = /** @type {Record<string, unknown>} */ (
    JSON.parse(execFileSync("tar", ["-xOzf", tarball, "package/package.json"], { encoding: "utf8" }))
  );
  assertNoLocalSpecs(packed, `packed ${pkg.name}`);
  if (packed.version !== options.version) {
    throw new Error(`packed ${pkg.name} has version ${String(packed.version)}, expected ${options.version}`);
  }
  return tarball;
};

const packTemplate = (options, outDir, stageRoot, lightPackages) => {
  const parent = join(stageRoot, "template");
  const stage = join(parent, "carlos-app-template");
  copyTree(join(ROOT, "apps", "template"), stage, TEMPLATE_SKIP_DIRS, TEMPLATE_SKIP_FILES);
  const manifest = readManifestFile(join(ROOT, "apps", "template", "package.json"));
  const rewritten = rewriteManifest(manifest, options, { template: true, label: "apps/template" });
  assertLightDependenciesPublic(rewritten, lightPackages, "carlos-app-template");
  writeFileSync(join(stage, "package.json"), `${JSON.stringify(rewritten, null, 2)}\n`);
  const tarball = join(outDir, templateTarballName(options.version));
  execFileSync("tar", ["-czf", tarball, "-C", parent, "carlos-app-template"], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, COPYFILE_DISABLE: "1" },
  });
  const packed = /** @type {Record<string, unknown>} */ (
    JSON.parse(
      execFileSync("tar", ["-xOzf", tarball, "carlos-app-template/package.json"], { encoding: "utf8" }),
    )
  );
  assertNoLocalSpecs(packed, "carlos-app-template");
  return tarball;
};

/**
 * Pack the three packages and the template into `out`.
 * @param {{ version: string, lightVersion: string, baseUrl?: string, lightBaseUrl?: string, out?: string }} input
 * @returns {string[]}
 */
export const packPackage = (name, { version, lightVersion, baseUrl, lightBaseUrl, out, lightPackages }) => {
  const options = optionsOf({ version, lightVersion, baseUrl, lightBaseUrl });
  const pkg = packedPackages().find((candidate) => candidate.name === name);
  if (pkg === undefined) throw new Error(`no packed carlOS package named ${name}`);
  const outDir = resolve(process.cwd(), out ?? DEFAULT_OUT);
  mkdirSync(outDir, { recursive: true });
  const stageRoot = mkdtempSync(join(tmpdir(), "carlos-pack-"));
  try {
    const light = lightPackages ?? lightPublicPackageNames(lightCheckout(), pinnedLightCommit());
    return packOne(pkg, options, outDir, stageRoot, light);
  } finally {
    rmSync(stageRoot, { recursive: true, force: true });
  }
};

export const packPackages = ({ version, lightVersion, baseUrl, lightBaseUrl, out }) => {
  const options = optionsOf({ version, lightVersion, baseUrl, lightBaseUrl });
  const outDir = resolve(process.cwd(), out ?? DEFAULT_OUT);
  mkdirSync(outDir, { recursive: true });
  const stageRoot = mkdtempSync(join(tmpdir(), "carlos-pack-"));
  try {
    const lightPackages = lightPublicPackageNames(lightCheckout(), pinnedLightCommit());
    const packages = packedPackages();
    const tarballs = packages.map((pkg) => packOne(pkg, options, outDir, stageRoot, lightPackages));
    tarballs.push(packTemplate(options, outDir, stageRoot, lightPackages));
    const manifest = releaseManifestFor({
      ...options,
      lightPackages,
      carlosPackages: packages,
    });
    writeFileSync(join(outDir, "release.json"), `${JSON.stringify(manifest, null, 2)}\n`);
    return tarballs;
  } finally {
    rmSync(stageRoot, { recursive: true, force: true });
  }
};

const startServer = (rootDir) =>
  new Promise((resolveServer, reject) => {
    const server = createServer((request, response) => {
      try {
        const url = new URL(request.url ?? "/", "http://127.0.0.1");
        const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
        let file = resolve(rootDir, rel);
        if (file !== rootDir && !file.startsWith(rootDir + sep)) {
          response.writeHead(403);
          response.end();
          return;
        }
        if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
        if (!existsSync(file) || !statSync(file).isFile()) {
          response.writeHead(404);
          response.end("not found");
          return;
        }
        const gzip = file.endsWith(".tgz") || file.endsWith(".tar.gz");
        response.writeHead(200, {
          "content-type": gzip ? "application/gzip" : "application/octet-stream",
          "content-length": statSync(file).size,
        });
        if (request.method === "HEAD") {
          response.end();
          return;
        }
        createReadStream(file).pipe(response);
      } catch (error) {
        response.writeHead(500);
        response.end(String(error));
      }
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolveServer({ server, port: typeof address === "object" && address !== null ? address.port : 0 });
    });
  });

const runStep = (command, args, cwd) =>
  new Promise((resolveRun) => {
    const child = spawn(command, args, { cwd, stdio: "inherit" });
    child.on("error", (error) => resolveRun({ code: 1, error }));
    child.on("exit", (code) => resolveRun({ code: code ?? 1 }));
  });

const lightCheckout = () => resolve(process.env.LIGHT_DIR ?? join(ROOT, "..", "light"));

const pinnedLightCommit = () => {
  const file = join(ROOT, "LIGHT");
  if (!existsSync(file)) throw new Error(`no LIGHT file at ${file}`);
  const commit = readFileSync(file, "utf8").trim();
  if (commit === "") throw new Error("LIGHT is empty");
  return commit;
};

const lightTagsAt = (lightDir, commit) => {
  try {
    return execFileSync("git", ["-C", lightDir, "tag", "--points-at", commit, "v*"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    })
      .split(/\r?\n/)
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");
  } catch (error) {
    const detail =
      error !== null && typeof error === "object" && "stderr" in error ? String(error.stderr).trim() : String(error);
    throw new Error(`cannot list Light's tags in ${lightDir}: ${detail}`);
  }
};

const verifyLightTag = (lightDir, commit, lightVersion) => {
  const tag = `v${lightVersion}`;
  let target;
  try {
    target = execFileSync("git", ["-C", lightDir, "rev-parse", "-q", "--verify", `refs/tags/${tag}^{commit}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch {
    throw new Error(`Light's checkout at ${lightDir} has no tag ${tag}; tag Light at the commit pinned in LIGHT (${commit}) first`);
  }
  if (target !== commit) {
    throw new Error(`Light's tag ${tag} points at ${target}, not the commit pinned in LIGHT (${commit})`);
  }
};

const apkbuildVersion = () => {
  const file = join(ROOT, "distribution", "apk", "carlos", "APKBUILD");
  const match = readFileSync(file, "utf8").match(/^pkgver=(.+)$/m);
  return match?.[1]?.trim() ?? null;
};

const rehearse = async ({ version, lightVersion, baseUrl, lightBaseUrl, out }) => {
  const lightDir = lightCheckout();
  const resolvedVersion = version ?? apkbuildVersion();
  const resolvedLight =
    lightVersion ?? lightVersionFromTags(lightTagsAt(lightDir, pinnedLightCommit()), pinnedLightCommit());
  if (!resolvedVersion) throw new Error("no VERSION for the rehearsal");
  if (!resolvedLight) throw new Error("no Light version for the rehearsal (pass --light)");

  const work = mkdtempSync(join(tmpdir(), "carlos-pack-rehearse-"));
  const lightRelease = join(work, "light");
  const carlosRelease = join(work, "carlos");
  mkdirSync(lightRelease, { recursive: true });
  mkdirSync(carlosRelease, { recursive: true });

  const { server, port } = await startServer(work);
  const local = `http://127.0.0.1:${port}`;
  const results = [];
  const record = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    process.stdout.write(`${ok ? "ok  " : "FAIL"} ${name}${detail ? ` (${detail})` : ""}\n`);
  };
  const runAndRecord = async (name, command, args, cwd) => {
    process.stdout.write(`\n== ${name} ==\n`);
    const { code, error } = await runStep(command, args, cwd);
    record(name, code === 0, error ? error.message : code === 0 ? "" : `exit ${code}`);
    return code === 0;
  };

  process.stdout.write(
    `Rehearsing carlOS ${resolvedVersion} with Light ${resolvedLight} in ${work}\n` +
      `  serving ${work} at ${local}\n  Light checkout: ${lightDir}\n`,
  );

  try {
    process.stdout.write("\n== Light: pack.js ==\n");
    let lightPacked = true;
    try {
      execFileSync(
        "node",
        [
          "scripts/release/pack.js",
          "--base-url",
          `${local}/light`,
        ],
        { cwd: lightDir, stdio: "inherit" },
      );
    } catch (error) {
      lightPacked = false;
      record("light pack", false, error instanceof Error ? error.message.split("\n")[0] : String(error));
      process.stderr.write(
        "\nLight's scripts/release/pack.js --base-url failed; the rehearsal cannot continue.\n",
      );
    }
    if (lightPacked) {
      const releaseDir = join(lightDir, ".release");
      const tarballs = existsSync(releaseDir)
        ? readdirSync(releaseDir).filter((name) => name.endsWith(".tgz"))
        : [];
      for (const name of tarballs) cpSync(join(releaseDir, name), join(lightRelease, name));
      record("light pack", tarballs.length > 0, `${tarballs.length} tarballs in ${lightRelease}`);
    }

    if (!lightPacked || results.some((entry) => !entry.ok)) {
      throw new Error("Light's package tarballs were not made");
    }

    process.stdout.write("\n== carlOS: pack-packages ==\n");
    try {
      const tarballs = packPackages({
        version: resolvedVersion,
        lightVersion: resolvedLight,
        baseUrl: `${local}/carlos`,
        lightBaseUrl: `${local}/light`,
        out: carlosRelease,
      });
      for (const tarball of tarballs) process.stdout.write(`  ${tarball}\n`);
      process.stdout.write(`  ${join(carlosRelease, "release.json")}\n`);
      record("carlOS pack", true, `${tarballs.length} tarballs`);
    } catch (error) {
      record("carlOS pack", false, error instanceof Error ? error.message : String(error));
      throw error;
    }

    const template = join(carlosRelease, templateTarballName(resolvedVersion));
    const project = join(work, "project");
    mkdirSync(project, { recursive: true });
    execFileSync("tar", ["-xzf", template, "-C", project]);
    const app = join(project, "carlos-app-template");
    cpSync(join(app, "app.json.example"), join(app, "app.json"));

    const manifest = JSON.parse(readFileSync(join(app, "package.json"), "utf8"));
    assertNoLocalSpecs(manifest, "unpacked template");
    if (manifest.overrides !== undefined || manifest.pnpm?.overrides !== undefined) {
      throw new Error("unpacked template has overrides");
    }
    record("template unpack", true, app);

    process.stdout.write("\n== pnpm install ==\n");
    const installed = await runAndRecord("pnpm install", "pnpm", ["install"], app);
    if (!installed) throw new Error("pnpm install failed");

    await runAndRecord("pnpm run build", "pnpm", ["run", "build"], app);
    await runAndRecord("pnpm run check", "pnpm", ["run", "check"], app);
    await runAndRecord("pnpm run typecheck", "pnpm", ["run", "typecheck"], app);
    await runAndRecord("pnpm run test", "pnpm", ["run", "test"], app);
    cpSync(join(app, "app.json.example"), join(app, "app.json"));
    await runAndRecord("pnpm run build (app.json)", "pnpm", ["run", "build"], app);
    await runAndRecord("pnpm exec light carlos:check .", "pnpm", ["exec", "light", "carlos:check", "."], app);

    process.stdout.write("\n== rehearsal results ==\n");
    for (const entry of results) {
      process.stdout.write(`${entry.ok ? "ok  " : "FAIL"} ${entry.name}${entry.detail ? ` — ${entry.detail}` : ""}\n`);
    }
    const failed = results.filter((entry) => !entry.ok);
    if (failed.length > 0) {
      throw new Error(`${failed.length} step${failed.length === 1 ? "" : "s"} failed; kept ${work}`);
    }
    process.stdout.write(`\nRehearsal passed (${results.length} steps)\n`);
    rmSync(work, { recursive: true, force: true });
  } catch (error) {
    process.stderr.write(`\nRehearsal failed: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  } finally {
    await new Promise((done) => server.close(done));
  }
};

const runCapture = (command, args, cwd) =>
  new Promise((resolveRun) => {
    const child = spawn(command, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (error) => resolveRun({ code: 1, stdout, stderr: `${stderr}${error.message}\n` }));
    child.on("close", (code) => resolveRun({ code: code ?? 1, stdout, stderr }));
  });

const tailOf = (text, max = 4000) => {
  const trimmed = String(text).trim();
  return trimmed.length > max ? trimmed.slice(-max) : trimmed;
};

const copyApp = (source, destination) => {
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, {
    recursive: true,
    filter: (path) => basename(path) !== "node_modules",
  });
};

const appFolders = () => {
  const appsDir = join(ROOT, "apps");
  if (!existsSync(appsDir)) return [];
  return readdirSync(appsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
    .map((id) => ({ id, folder: join(appsDir, id) }))
    .filter(({ folder }) => existsSync(join(folder, "app.json")) && existsSync(join(folder, "package.json")));
};

const ESBUILD_HASH = /^(.*)-([A-Z0-9]{8})(\.[^./]+)$/;

const normalizedBaseName = (name) => {
  const match = ESBUILD_HASH.exec(name);
  return match === null ? name : `${match[1]}${match[3]}`;
};

const normalizedBundlePath = (rel) => {
  const slash = rel.lastIndexOf("/");
  const dir = slash === -1 ? "" : rel.slice(0, slash + 1);
  const base = slash === -1 ? rel : rel.slice(slash + 1);
  return `${dir}${normalizedBaseName(base)}`;
};

const readBundle = (dir) => {
  const files = new Map();
  if (!existsSync(dir)) return { missing: true, files };
  const walk = (current) => {
    const entries = readdirSync(current, { withFileTypes: true }).sort((a, b) =>
      a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
    );
    for (const entry of entries) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        const rel = relative(dir, full).split(sep).join("/");
        if (basename(rel) === "files.json") continue;
        files.set(rel, {
          data: readFileSync(full),
          png: rel.toLowerCase().endsWith(".png"),
        });
      }
    }
  };
  walk(dir);
  return { missing: false, files };
};

const hashNameMappings = (bundles) => {
  const mappings = new Map();
  for (const bundle of bundles) {
    for (const rel of bundle.files.keys()) {
      const base = rel.slice(rel.lastIndexOf("/") + 1);
      const normalized = normalizedBaseName(base);
      if (normalized !== base) mappings.set(base, normalized);
    }
  }
  return [...mappings].sort((a, b) => b[0].length - a[0].length);
};

const normalizeBundle = (bundle, mappings) => {
  const files = new Map();
  for (const [rel, entry] of bundle.files) {
    const path = normalizedBundlePath(rel);
    let data = entry.data;
    if (!entry.png) {
      let text = data.toString("utf8");
      for (const [from, to] of mappings) text = text.split(from).join(to);
      data = Buffer.from(text, "utf8");
    }
    const list = files.get(path) ?? [];
    list.push({ data, png: entry.png, original: rel });
    files.set(path, list);
  }
  for (const list of files.values()) {
    list.sort((a, b) => Buffer.compare(a.data, b.data));
  }
  return { missing: bundle.missing, files };
};

const shortLine = (line, max = 240) => (line.length > max ? `${line.slice(0, max)}…` : line);

const diffExcerpt = (name, localData, releaseData) => {
  const localLines = localData.toString("utf8").split("\n");
  const releaseLines = releaseData.toString("utf8").split("\n");
  let index = 0;
  while (
    index < localLines.length &&
    index < releaseLines.length &&
    localLines[index] === releaseLines[index]
  ) {
    index += 1;
  }
  const localLine = index < localLines.length ? localLines[index] : "(end of file)";
  const releaseLine = index < releaseLines.length ? releaseLines[index] : "(end of file)";
  return `${name} line ${index + 1}:\n    local:   ${shortLine(localLine)}\n    release: ${shortLine(releaseLine)}`;
};

export const compareBundlesNormally = (localDir, releaseDir) => {
  const local = readBundle(localDir);
  const release = readBundle(releaseDir);
  if (local.missing && release.missing) return { identical: true, detail: "identical", excerpt: "", sizes: [] };
  if (local.missing) return { identical: false, detail: "local bundle missing", excerpt: "", sizes: [] };
  if (release.missing) return { identical: false, detail: "release bundle missing", excerpt: "", sizes: [] };
  const mappings = hashNameMappings([local, release]);
  const normalizedLocal = normalizeBundle(local, mappings);
  const normalizedRelease = normalizeBundle(release, mappings);
  const names = [
    ...new Set([...normalizedLocal.files.keys(), ...normalizedRelease.files.keys()]),
  ].sort();
  const differences = [];
  const sizes = [];
  let excerpt = "";
  for (const name of names) {
    const left = normalizedLocal.files.get(name);
    const right = normalizedRelease.files.get(name);
    const localBytes = left === undefined ? 0 : left.reduce((sum, entry) => sum + entry.data.length, 0);
    const releaseBytes = right === undefined ? 0 : right.reduce((sum, entry) => sum + entry.data.length, 0);
    const percent =
      localBytes === 0 ? (releaseBytes === 0 ? 0 : 100) : ((releaseBytes - localBytes) / localBytes) * 100;
    sizes.push({ name, local: localBytes, release: releaseBytes, percent, flagged: Math.abs(percent) > 1 });
    if (left === undefined) {
      differences.push(`extra:${name}`);
      if (excerpt === "") excerpt = `extra file in release: ${name}`;
      continue;
    }
    if (right === undefined) {
      differences.push(`missing:${name}`);
      if (excerpt === "") excerpt = `missing file in release: ${name}`;
      continue;
    }
    if (left.length !== right.length) {
      differences.push(`changed:${name}`);
      if (excerpt === "") excerpt = `${name}: ${left.length} file(s) locally, ${right.length} in release`;
      continue;
    }
    let differs = false;
    for (let index = 0; index < left.length; index += 1) {
      const a = left[index];
      const b = right[index];
      if (a.png || b.png) {
        if (a.data.length !== b.data.length) {
          differs = true;
          if (excerpt === "") excerpt = `${name} PNG size ${a.data.length} -> ${b.data.length}`;
          break;
        }
        continue;
      }
      if (!a.data.equals(b.data)) {
        differs = true;
        if (excerpt === "") excerpt = diffExcerpt(name, a.data, b.data);
        break;
      }
    }
    if (differs) differences.push(`changed:${name}`);
  }
  if (differences.length === 0) return { identical: true, detail: "identical", excerpt: "", sizes };
  return { identical: false, detail: differences.join(", "), excerpt, sizes };
};

/**
 * The `@carlos/*` and `@lightstart/*` packages present at more than one version or source in
 * the JSON `pnpm list --depth Infinity --json` prints.
 * @param {unknown} list
 * @returns {{ name: string, versions: { version: string, source: string }[] }[]}
 */
export const duplicateReleasePackages = (list) => {
  const found = new Map();
  const visit = (node) => {
    if (node === null || typeof node !== "object") return;
    for (const field of ["dependencies", "devDependencies", "optionalDependencies"]) {
      const dependencies = node[field];
      if (dependencies === null || typeof dependencies !== "object" || Array.isArray(dependencies)) continue;
      for (const [name, info] of Object.entries(dependencies)) {
        if (name.startsWith("@carlos/") || name.startsWith("@lightstart/")) {
          const record = info !== null && typeof info === "object" ? info : {};
          const version = String(record.version ?? "");
          const source = String(record.resolved ?? record.path ?? "");
          let versions = found.get(name);
          if (versions === undefined) {
            versions = new Map();
            found.set(name, versions);
          }
          versions.set(`${version}\0${source}`, { version, source });
        }
        visit(info);
      }
    }
  };
  if (Array.isArray(list)) for (const item of list) visit(item);
  else visit(list);
  return [...found]
    .filter(([, versions]) => versions.size > 1)
    .map(([name, versions]) => ({ name, versions: [...versions.values()] }))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
};

const printTable = (rows) => {
  const headers = ["app", "install", "dupes", "build", "check", "bundle", "size"];
  const widths = headers.map((header) =>
    Math.max(header.length, ...rows.map((row) => String(row[header]).length)),
  );
  const line = (cells) => `| ${cells.map((cell, index) => String(cell).padEnd(widths[index])).join(" | ")} |`;
  process.stdout.write(`\n${line(headers)}\n${line(widths.map((width) => "-".repeat(width)))}\n`);
  for (const row of rows) process.stdout.write(`${line(headers.map((header) => row[header]))}\n`);
};

const entryOf = (folder) => {
  const record = JSON.parse(readFileSync(join(folder, "app.json"), "utf8"));
  return typeof record.entry === "string" && record.entry !== "" ? record.entry.replace(/\/+$/, "") : "bundle";
};

const printDepsChanges = (stdout) => {
  process.stdout.write(`${stdout}${stdout.endsWith("\n") || stdout === "" ? "" : "\n"}`);
};

const rehearseApps = async ({ version, lightVersion }) => {
  const lightDir = lightCheckout();
  const resolvedVersion = version ?? apkbuildVersion();
  const resolvedLight =
    lightVersion ?? lightVersionFromTags(lightTagsAt(lightDir, pinnedLightCommit()), pinnedLightCommit());
  if (!resolvedVersion) throw new Error("no VERSION for the rehearsal");
  if (!resolvedLight) throw new Error("no Light version for the rehearsal (pass --light)");

  const work = mkdtempSync(join(tmpdir(), "carlos-pack-rehearse-apps-"));
  const copies = mkdtempSync(join(tmpdir(), "carlos-pack-apps-copies-"));
  const baselines = mkdtempSync(join(tmpdir(), "carlos-pack-apps-baselines-"));
  const lightRelease = join(work, "light");
  const carlosRelease = join(work, "carlos");
  mkdirSync(lightRelease, { recursive: true });
  mkdirSync(carlosRelease, { recursive: true });

  const { server, port } = await startServer(work);
  const local = `http://127.0.0.1:${port}`;
  let failed = false;
  try {
    process.stdout.write(
      `Rehearsing carlOS ${resolvedVersion} with Light ${resolvedLight} against every app in ${work}\n` +
        `  serving ${work} at ${local}\n  Light checkout: ${lightDir}\n`,
    );

    process.stdout.write("\n== Light: pack.js ==\n");
    try {
      execFileSync("node", ["scripts/release/pack.js", "--base-url", `${local}/light`], {
        cwd: lightDir,
        stdio: "inherit",
      });
    } catch (error) {
      process.stderr.write(
        `\nLight's scripts/release/pack.js --base-url failed: ${error instanceof Error ? error.message : String(error)}\n`,
      );
      process.exitCode = 1;
      return;
    }
    const lightReleaseDir = join(lightDir, ".release");
    const lightTarballs = existsSync(lightReleaseDir)
      ? readdirSync(lightReleaseDir).filter((name) => name.endsWith(".tgz"))
      : [];
    if (lightTarballs.length === 0) throw new Error("Light's package tarballs were not made");
    for (const name of lightTarballs) cpSync(join(lightReleaseDir, name), join(lightRelease, name));
    process.stdout.write(`  ${lightTarballs.length} Light tarballs in ${lightRelease}\n`);

    process.stdout.write("\n== carlOS: pack-packages ==\n");
    const tarballs = packPackages({
      version: resolvedVersion,
      lightVersion: resolvedLight,
      baseUrl: `${local}/carlos`,
      lightBaseUrl: `${local}/light`,
      out: carlosRelease,
    });
    for (const tarball of tarballs) process.stdout.write(`  ${tarball}\n`);
    process.stdout.write(`  ${join(carlosRelease, "release.json")}\n`);

    const manifestUrl = `${local}/carlos/release.json`;
    const depsUrl = pathToFileURL(join(ROOT, "packages", "carlos-build", "lib", "deps.js")).href;
    const rows = [];
    for (const { id, folder } of appFolders()) {
      process.stdout.write(`\n== ${id} ==\n`);
      const copy = join(copies, id);
      copyApp(folder, copy);
      const row = { app: id, install: "-", dupes: "-", build: "-", check: "-", bundle: "-", size: "-" };
      const entry = entryOf(folder);

      let localFailure = "";
      const baselineDir = join(baselines, id);
      const localDepsScript =
        `import { applyLocalFolder } from ${JSON.stringify(depsUrl)};\n` +
        `const result = applyLocalFolder({ folder: ${JSON.stringify(copy)}, carlosDir: ${JSON.stringify(ROOT)}, lightDir: ${JSON.stringify(lightDir)} });\n` +
        `for (const change of result.changes) console.log(\`  \${change.field} \${change.name}: \${change.from} -> \${change.to}\`);\n` +
        `for (const change of result.workspaceChanges) console.log(\`  \${change}\`);\n`;
      rmSync(join(copy, "node_modules"), { recursive: true, force: true });
      rmSync(join(copy, entry), { recursive: true, force: true });
      const localDeps = await runCapture("node", ["--input-type=module", "-e", localDepsScript], copy);
      if (localDeps.code !== 0) {
        process.stdout.write(`local deps failed:\n${tailOf(localDeps.stderr || localDeps.stdout)}\n`);
        localFailure = "deps";
      } else {
        printDepsChanges(localDeps.stdout);
        const localInstall = await runCapture("pnpm", ["install"], copy);
        if (localInstall.code !== 0) {
          process.stdout.write(`local pnpm install failed:\n${tailOf(`${localInstall.stdout}\n${localInstall.stderr}`)}\n`);
          localFailure = "install";
        } else {
          const localBuild = await runCapture("pnpm", ["exec", "light", "build"], copy);
          if (localBuild.code !== 0) {
            process.stdout.write(`local light build failed:\n${tailOf(`${localBuild.stdout}\n${localBuild.stderr}`)}\n`);
            localFailure = "build";
          } else if (!existsSync(join(copy, entry))) {
            process.stdout.write(`local light build wrote no ${entry}\n`);
            localFailure = "build (no bundle)";
          } else {
            cpSync(join(copy, entry), baselineDir, { recursive: true });
          }
        }
      }
      rmSync(join(copy, "node_modules"), { recursive: true, force: true });
      rmSync(join(copy, entry), { recursive: true, force: true });

      const depsScript =
        `import { loadManifest, applyReleaseFolder } from ${JSON.stringify(depsUrl)};\n` +
        `const manifest = await loadManifest(${JSON.stringify(manifestUrl)});\n` +
        `const result = applyReleaseFolder({ folder: ${JSON.stringify(copy)}, manifest });\n` +
        `for (const change of result.changes) console.log(\`  \${change.field} \${change.name}: \${change.from} -> \${change.to}\`);\n` +
        `for (const change of result.workspaceChanges) console.log(\`  \${change}\`);\n`;
      const deps = await runCapture("node", ["--input-type=module", "-e", depsScript], copy);
      if (deps.code !== 0) {
        process.stdout.write(`deps release failed:\n${tailOf(deps.stderr || deps.stdout)}\n`);
        row.install = "FAIL (deps)";
        rows.push(row);
        failed = true;
        continue;
      }
      printDepsChanges(deps.stdout);

      const install = await runCapture("pnpm", ["install"], copy);
      if (install.code !== 0) {
        process.stdout.write(`pnpm install failed:\n${tailOf(`${install.stdout}\n${install.stderr}`)}\n`);
        row.install = "FAIL";
        rows.push(row);
        failed = true;
        continue;
      }
      row.install = "ok";

      const listed = await runCapture("pnpm", ["list", "--depth", "Infinity", "--json"], copy);
      if (listed.code !== 0) {
        process.stdout.write(`pnpm list failed:\n${tailOf(`${listed.stdout}\n${listed.stderr}`)}\n`);
        row.dupes = "FAIL (list)";
        failed = true;
      } else {
        let parsed;
        try {
          parsed = JSON.parse(listed.stdout);
        } catch (error) {
          process.stdout.write(
            `pnpm list JSON could not be parsed: ${error instanceof Error ? error.message : String(error)}\n`,
          );
          row.dupes = "FAIL (list)";
          failed = true;
        }
        if (parsed !== undefined) {
          const duplicates = duplicateReleasePackages(parsed);
          if (duplicates.length === 0) {
            row.dupes = "ok";
          } else {
            row.dupes = `FAIL (${duplicates.map((entry) => entry.name).join(", ")})`;
            failed = true;
            for (const entry of duplicates) {
              process.stdout.write(`duplicate package ${entry.name}:\n`);
              for (const version of entry.versions) {
                process.stdout.write(`  ${version.version} ${version.source}\n`);
              }
            }
          }
        }
      }

      const build = await runCapture("pnpm", ["exec", "light", "build"], copy);
      if (build.code !== 0) {
        process.stdout.write(`light build failed:\n${tailOf(`${build.stdout}\n${build.stderr}`)}\n`);
        row.build = "FAIL";
        rows.push(row);
        failed = true;
        continue;
      }
      row.build = "ok";

      const check = await runCapture("pnpm", ["exec", "light", "carlos:check", "."], copy);
      if (check.code !== 0) {
        process.stdout.write(`light carlos:check failed:\n${tailOf(`${check.stdout}\n${check.stderr}`)}\n`);
        const repoCheck = await runCapture("light", ["carlos:check", `apps/${id}`], ROOT);
        if (repoCheck.code !== 0) {
          row.check = "fails in repo too";
          process.stdout.write(`  light carlos:check also fails for apps/${id} in the repo; not counted as a rehearsal failure\n`);
        } else {
          row.check = "FAIL";
          failed = true;
        }
      } else {
        row.check = "ok";
      }

      if (localFailure !== "") {
        row.bundle = `no baseline (local ${localFailure} failed)`;
        failed = true;
      } else {
        const comparison = compareBundlesNormally(baselineDir, join(copy, entry));
        if (comparison.sizes.length > 0) {
          process.stdout.write("  bundle sizes (local -> release):\n");
          for (const size of comparison.sizes) {
            const marker = size.flagged ? "  FLAG >1%" : "";
            const sign = size.percent >= 0 ? "+" : "";
            process.stdout.write(
              `    ${size.name}: ${size.local} -> ${size.release} (${sign}${size.percent.toFixed(2)}%)${marker}\n`,
            );
          }
        }
        const flagged = comparison.sizes.filter((size) => size.flagged);
        const largest = comparison.sizes.reduce((max, size) => Math.max(max, Math.abs(size.percent)), 0);
        row.size =
          comparison.sizes.length === 0 ? "-" : `${largest.toFixed(2)}%${flagged.length > 0 ? " FLAG" : ""}`;
        if (comparison.identical) {
          row.bundle = "identical";
        } else {
          // Minified names follow the install's module paths, so only a size change past 1% fails.
          row.bundle = flagged.length > 0 ? `differs: ${comparison.detail}` : "same size (names differ)";
          if (flagged.length > 0) failed = true;
          process.stdout.write(`bundle differs from the local build: ${comparison.detail}\n`);
          if (comparison.excerpt !== "") {
            process.stdout.write(`  ${comparison.excerpt.replace(/\n/g, "\n  ")}\n`);
          }
        }
      }
      rows.push(row);
    }

    process.stdout.write("\n== apps rehearsal summary ==\n");
    printTable(rows);
    process.stdout.write(
      failed
        ? "\nSome apps failed to install, build, check or match their local bundle\n"
        : "\nEvery app installed, built and checked\n",
    );
    if (failed) process.exitCode = 1;
  } catch (error) {
    process.stderr.write(`\nApps rehearsal failed: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  } finally {
    await new Promise((done) => server.close(done));
    rmSync(work, { recursive: true, force: true });
    rmSync(copies, { recursive: true, force: true });
    rmSync(baselines, { recursive: true, force: true });
  }
};

const USAGE = `usage: distribution/scripts/pack-packages <VERSION> [--light <LIGHTVERSION>] [--base-url <url>] [--light-base-url <url>] [--out <dir>]
       distribution/scripts/pack-packages --rehearse [<VERSION>] [--light <LIGHTVERSION>]
       distribution/scripts/pack-packages --rehearse-apps [<VERSION>] [--light <LIGHTVERSION>]`;

const parseArgs = (argv) => {
  const options = { rehearse: false, rehearseApps: false };
  const takeValue = (flag, value) => {
    if (value === undefined) throw new Error(`${flag} needs a value`);
    return value;
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--rehearse") options.rehearse = true;
    else if (arg === "--rehearse-apps") options.rehearseApps = true;
    else if (arg === "--no-verify-light") options.noVerifyLight = true;
    else if (arg === "-h" || arg === "--help") options.help = true;
    else if (arg === "--light") options.lightVersion = takeValue(arg, argv[++index]);
    else if (arg.startsWith("--light=")) options.lightVersion = arg.slice("--light=".length);
    else if (arg === "--base-url") options.baseUrl = takeValue(arg, argv[++index]);
    else if (arg.startsWith("--base-url=")) options.baseUrl = arg.slice("--base-url=".length);
    else if (arg === "--light-base-url") options.lightBaseUrl = takeValue(arg, argv[++index]);
    else if (arg.startsWith("--light-base-url=")) options.lightBaseUrl = arg.slice("--light-base-url=".length);
    else if (arg === "--out") options.out = takeValue(arg, argv[++index]);
    else if (arg.startsWith("--out=")) options.out = arg.slice("--out=".length);
    else if (arg.startsWith("-")) throw new Error(`unknown option: ${arg}`);
    else if (options.version === undefined) options.version = arg;
    else throw new Error(`more than one VERSION (${options.version}, ${arg})`);
  }
  return options;
};

const VERSION_RE = /^\d+\.\d+\.\d+$/;

const main = async () => {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`pack-packages: ${error instanceof Error ? error.message : String(error)}\n${USAGE}\n`);
    process.exitCode = 2;
    return;
  }
  if (options.help) {
    process.stdout.write(`${USAGE}\n`);
    return;
  }
  if (options.version !== undefined && !VERSION_RE.test(options.version)) {
    process.stderr.write(`pack-packages: '${options.version}' is not a version (want X.Y.Z)\n`);
    process.exitCode = 2;
    return;
  }
  if (options.lightVersion !== undefined && !VERSION_RE.test(options.lightVersion)) {
    process.stderr.write(`pack-packages: Light version '${options.lightVersion}' is not a version (want X.Y.Z)\n`);
    process.exitCode = 2;
    return;
  }
  try {
    if (options.rehearseApps) {
      await rehearseApps(options);
      return;
    }
    if (options.rehearse) {
      await rehearse(options);
      return;
    }
    if (options.version === undefined) throw new Error("no VERSION");
    let lightVersion = options.lightVersion;
    if (!options.noVerifyLight) {
      const lightDir = lightCheckout();
      const commit = pinnedLightCommit();
      if (lightVersion === undefined) {
        lightVersion = lightVersionFromTags(lightTagsAt(lightDir, commit), commit);
      } else {
        verifyLightTag(lightDir, commit, lightVersion);
      }
    } else if (lightVersion === undefined) {
      const lightDir = lightCheckout();
      const commit = pinnedLightCommit();
      lightVersion = lightVersionFromTags(lightTagsAt(lightDir, commit), commit);
    }
    const tarballs = packPackages({ ...options, lightVersion });
    for (const tarball of tarballs) process.stdout.write(`${tarball}\n`);
    process.stdout.write(`${join(resolve(process.cwd(), options.out ?? DEFAULT_OUT), "release.json")}\n`);
  } catch (error) {
    process.stderr.write(`pack-packages: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main();
}
