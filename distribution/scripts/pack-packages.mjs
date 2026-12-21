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
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/** The public packages packed from this repository: folder, short name and package name. */
export const PACKAGES = [
  { name: "@carlos/host", dir: "carlos-host", short: "host" },
  { name: "@carlos/ui", dir: "carlos-ui", short: "ui" },
  { name: "@carlos/build", dir: "carlos-build", short: "build" },
];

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
 * The package.json a release ships. A package gets carlOS's version, no scripts and no
 * devDependencies; the template keeps its name, version and devDependencies.
 * @param {Record<string, unknown>} manifest
 * @param {{ version: string, lightVersion: string, baseUrl?: string, lightBaseUrl?: string }} options
 * @param {{ template?: boolean, label?: string }} [mode]
 * @returns {Record<string, unknown>}
 */
export const rewriteManifest = (manifest, options, { template = false, label } = {}) => {
  const resolved = optionsOf(options);
  const name = label ?? String(manifest.name ?? "package");
  const out = structuredClone(manifest);
  if (!template) {
    out.version = resolved.version;
    delete out.scripts;
    delete out.devDependencies;
  }
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"]) {
    const dependencies = out[field];
    if (dependencies === null || typeof dependencies !== "object") continue;
    out[field] = rewriteDependencies(/** @type {Record<string, string>} */ (dependencies), resolved);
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

const copyTree = (source, destination, skipDirs, skipFiles, stripTypedFiles = false) => {
  mkdirSync(destination, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      copyTree(join(source, entry.name), join(destination, entry.name), skipDirs, skipFiles, stripTypedFiles);
    } else if (entry.isFile()) {
      if (skipFiles.has(entry.name)) continue;
      const from = join(source, entry.name);
      if (stripTypedFiles && entry.name.endsWith(".ts") && !entry.name.endsWith(".d.ts")) {
        writeFileSync(join(destination, entry.name.replace(/\.ts$/, ".js")), stripTypes(readFileSync(from, "utf8")));
      } else {
        cpSync(from, join(destination, entry.name));
      }
    }
  }
};

const listJsModules = (dir, base = dir) => {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      found.push(...listJsModules(join(dir, entry.name), base));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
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

const modulesNeedingDeclarations = (pkg, source, stage) => {
  let modules;
  if (pkg.dir === "carlos-ui") modules = listJsModules(stage);
  else if (pkg.dir === "carlos-host") modules = ["dev.js", "stores.js"];
  else modules = [];
  return modules.filter((module) => !existsSync(join(source, module.replace(/\.js$/, ".d.ts"))));
};

const generateDeclarations = (pkg, source, stage) => {
  const modules = modulesNeedingDeclarations(pkg, source, stage);
  if (modules.length === 0) return;
  const sourceModules = join(source, "node_modules");
  const stageModules = join(stage, "node_modules");
  const linked = existsSync(sourceModules) && !existsSync(stageModules);
  if (linked) symlinkSync(sourceModules, stageModules, "dir");
  try {
    const args = [
      typescriptTsc(),
      "--allowJs",
      "--declaration",
      "--emitDeclarationOnly",
      "--module",
      "nodenext",
      "--moduleResolution",
      "nodenext",
      "--target",
      "esnext",
      "--skipLibCheck",
      "--noEmitOnError",
      "--allowImportingTsExtensions",
      "--typeRoots",
      join(ROOT, "system", "shell", "node_modules", "@types"),
      "--types",
      "node",
      ...modules,
    ];
    try {
      execFileSync(process.execPath, args, { cwd: stage, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    } catch (error) {
      const detail =
        error !== null && typeof error === "object" && "stderr" in error
          ? String(error.stderr).trim()
          : String(error);
      throw new Error(`declarations for ${pkg.name} failed:\n${detail}`);
    }
    for (const module of modules) {
      const declaration = module.replace(/\.js$/, ".d.ts");
      if (!existsSync(join(stage, declaration))) {
        throw new Error(`tsc wrote no ${declaration} for ${pkg.name}`);
      }
    }
  } finally {
    if (linked && existsSync(stageModules)) unlinkSync(stageModules);
  }
};

const packOne = (pkg, options, outDir, stageRoot) => {
  const source = join(ROOT, "packages", pkg.dir);
  const stage = join(stageRoot, pkg.dir);
  copyTree(source, stage, PACKAGE_SKIP_DIRS, PACKAGE_SKIP_FILES, true);
  if (pkg.dir === "carlos-build") {
    mkdirSync(join(stage, "api"), { recursive: true });
    cpSync(join(ROOT, "docs", "api", "current.json"), join(stage, "api", "current.json"));
  }
  generateDeclarations(pkg, source, stage);
  const manifest = /** @type {Record<string, unknown>} */ (
    JSON.parse(readFileSync(join(source, "package.json"), "utf8"))
  );
  const rewritten = rewriteManifest(manifest, options, { label: pkg.name });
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

const packTemplate = (options, outDir, stageRoot) => {
  const parent = join(stageRoot, "template");
  const stage = join(parent, "carlos-app-template");
  copyTree(join(ROOT, "apps", "template"), stage, TEMPLATE_SKIP_DIRS, TEMPLATE_SKIP_FILES);
  const manifest = /** @type {Record<string, unknown>} */ (
    JSON.parse(readFileSync(join(ROOT, "apps", "template", "package.json"), "utf8"))
  );
  const rewritten = rewriteManifest(manifest, options, { template: true, label: "apps/template" });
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
export const packPackages = ({ version, lightVersion, baseUrl, lightBaseUrl, out }) => {
  const options = optionsOf({ version, lightVersion, baseUrl, lightBaseUrl });
  const outDir = resolve(process.cwd(), out ?? DEFAULT_OUT);
  mkdirSync(outDir, { recursive: true });
  const stageRoot = mkdtempSync(join(tmpdir(), "carlos-pack-"));
  try {
    const tarballs = PACKAGES.map((pkg) => packOne(pkg, options, outDir, stageRoot));
    tarballs.push(packTemplate(options, outDir, stageRoot));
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

const USAGE = `usage: distribution/scripts/pack-packages <VERSION> [--light <LIGHTVERSION>] [--base-url <url>] [--light-base-url <url>] [--out <dir>]
       distribution/scripts/pack-packages --rehearse [<VERSION>] [--light <LIGHTVERSION>]`;

const parseArgs = (argv) => {
  const options = { rehearse: false };
  const takeValue = (flag, value) => {
    if (value === undefined) throw new Error(`${flag} needs a value`);
    return value;
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--rehearse") options.rehearse = true;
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
  } catch (error) {
    process.stderr.write(`pack-packages: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main();
}
