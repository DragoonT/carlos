/**
 * @file `light carlos:deps`: rewrite an app's `@carlos/*` and `@lightstart/*` dependencies to a
 * carlOS release's tarball URLs (from `release.json`) or to `link:` paths into local checkouts, and
 * keep its `pnpm-workspace.yaml` able to install URL tarballs and esbuild's install script.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

export class DepsError extends Error {}

const DEP_FIELDS = ["dependencies", "devDependencies"];
const CARLOS_LATEST = "https://github.com/trycarlos/carlos/releases/latest/download/release.json";
const CARLOS_RELEASE = "https://github.com/trycarlos/carlos/releases/download/v";

const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isTracked = (name) => name.startsWith("@carlos/") || name.startsWith("@lightstart/");
const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

/** The `pnpm-workspace.yaml` an app folder needs (the same content as `apps/template`'s). */
export const PNPM_WORKSPACE_TEMPLATE = `# pnpm 11 blocks URL dependencies in subdependencies and unapproved install scripts by default;
# carlOS's and Light's release tarballs depend on each other by URL, and esbuild unpacks its binary
# in an install script.
blockExoticSubdeps: false
allowBuilds:
  esbuild: true
`;

/**
 * The URL of a carlOS release's `release.json`: with a version at that release's tag, without it
 * the newest release.
 * @param {string | undefined} version
 * @returns {string}
 */
export const defaultManifestUrl = (version) => {
  if (version === undefined || version === "") return CARLOS_LATEST;
  const bare = String(version).replace(/^v/, "");
  return `${CARLOS_RELEASE}${bare}/release.json`;
};

/**
 * Parse a package.json's text and list its tracked dependencies in file order.
 * @param {string} text
 * @returns {{ field: string, name: string, spec: string }[]}
 */
export const trackedDependencies = (text) => {
  let manifest;
  try {
    manifest = JSON.parse(text);
  } catch (error) {
    throw new DepsError(`package.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!isPlainObject(manifest)) throw new DepsError("package.json is not a JSON object");
  const found = [];
  for (const field of DEP_FIELDS) {
    const dependencies = manifest[field];
    if (dependencies === undefined || dependencies === null) continue;
    if (!isPlainObject(dependencies)) throw new DepsError(`package.json ${field} is not an object`);
    for (const [name, spec] of Object.entries(dependencies)) {
      if (isTracked(name)) found.push({ field, name, spec: String(spec) });
    }
  }
  return found;
};

const rewritePackageText = (text, replacementOf) => {
  const manifest = JSON.parse(text);
  for (const field of DEP_FIELDS) {
    const dependencies = manifest[field];
    if (!isPlainObject(dependencies)) continue;
    for (const name of Object.keys(dependencies)) {
      if (!isTracked(name)) continue;
      dependencies[name] = replacementOf(name, field);
    }
  }
  return JSON.stringify(manifest, null, 2) + "\n";
};

/**
 * Rewrite a package.json's text to the URLs a release manifest lists. Fails naming every
 * dependency the manifest does not list, without changing the text.
 * @param {string} packageText
 * @param {Record<string, unknown>} release the parsed `release.json`
 * @returns {string}
 */
export const releasePackageText = (packageText, release) => {
  if (!isPlainObject(release)) throw new DepsError("release manifest is not a JSON object");
  const packages = release.packages;
  if (!isPlainObject(packages)) throw new DepsError("release manifest has no packages table");
  const tracked = trackedDependencies(packageText);
  const missing = [];
  for (const { name } of tracked) {
    if (!hasOwn(packages, name)) {
      if (!missing.includes(name)) missing.push(name);
    } else if (typeof packages[name] !== "string" || packages[name] === "") {
      throw new DepsError(`release manifest has no URL for ${name}`);
    }
  }
  if (missing.length > 0) {
    throw new DepsError(`the release manifest does not list: ${missing.join(", ")}`);
  }
  return rewritePackageText(packageText, (name) => /** @type {string} */ (packages[name]));
};

/**
 * The folder under a checkout's `packages/` whose package.json has `name`, found by reading the
 * manifests rather than guessing from the folder's name.
 * @param {string} checkoutDir
 * @param {string} name
 * @returns {string | null}
 */
export const findPackageDir = (checkoutDir, name) => {
  const packagesRoot = join(checkoutDir, "packages");
  let entries;
  try {
    entries = readdirSync(packagesRoot, { withFileTypes: true });
  } catch {
    throw new DepsError(`cannot read packages in ${checkoutDir}`);
  }
  const folders = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const folder of folders) {
    const dir = join(packagesRoot, folder);
    const manifestPath = join(dir, "package.json");
    if (!existsSync(manifestPath)) continue;
    try {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
      if (isPlainObject(manifest) && manifest.name === name) return dir;
    } catch {
      continue;
    }
  }
  return null;
};

/**
 * The `link:` specifier from an app folder to a package folder, with forward slashes.
 * @param {string} appDir
 * @param {string} packageDir
 * @returns {string}
 */
export const localLinkSpec = (appDir, packageDir) => {
  const rel = relative(resolve(appDir), resolve(packageDir)).split(sep).join("/");
  return `link:${rel}`;
};

/**
 * Rewrite a package.json's text to `link:` paths into the carlOS and Light checkouts. Fails naming
 * every package neither checkout has, without changing the text.
 * @param {string} packageText
 * @param {{ appDir: string, carlosDir: string, lightDir: string }} options
 * @returns {string}
 */
export const localPackageText = (packageText, { appDir, carlosDir, lightDir }) => {
  const tracked = trackedDependencies(packageText);
  const indexes = new Map();
  const specs = new Map();
  const missing = [];
  for (const { name } of tracked) {
    if (specs.has(name)) continue;
    const scope = name.startsWith("@carlos/") ? "carlos" : "light";
    const checkout = scope === "carlos" ? carlosDir : lightDir;
    let index = indexes.get(checkout);
    if (index === undefined) {
      index = new Map();
      const packagesRoot = join(checkout, "packages");
      let entries;
      try {
        entries = readdirSync(packagesRoot, { withFileTypes: true });
      } catch {
        throw new DepsError(`cannot read packages in ${checkout}`);
      }
      for (const entry of entries.filter((item) => item.isDirectory()).map((item) => item.name).sort()) {
        const dir = join(packagesRoot, entry);
        const manifestPath = join(dir, "package.json");
        if (!existsSync(manifestPath)) continue;
        try {
          const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
          if (isPlainObject(manifest) && typeof manifest.name === "string") index.set(manifest.name, dir);
        } catch {
          continue;
        }
      }
      indexes.set(checkout, index);
    }
    const dir = index.get(name);
    if (dir === undefined) {
      const detail = `${name} (not in ${join(checkout, "packages")})`;
      if (!missing.includes(detail)) missing.push(detail);
      continue;
    }
    specs.set(name, localLinkSpec(appDir, dir));
  }
  if (missing.length > 0) {
    throw new DepsError(`no local package for: ${missing.join(", ")}`);
  }
  return rewritePackageText(packageText, (name) => /** @type {string} */ (specs.get(name)));
};

/**
 * The nearest parent folder that is a carlOS checkout: it has `LIGHT` and `packages/carlos-host`.
 * @param {string} startDir
 * @returns {string | null}
 */
export const findCarlosCheckout = (startDir) => {
  let current = resolve(startDir);
  for (;;) {
    if (existsSync(join(current, "LIGHT")) && existsSync(join(current, "packages", "carlos-host"))) return current;
    const parent = dirname(current);
    if (parent === current) return null;
    current = parent;
  }
};

const unquote = (value) => {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
};

const yamlValue = (raw) => {
  const withoutComment = raw.replace(/\s+#.*$/, "");
  return unquote(withoutComment);
};

const topLevelKey = (line) => {
  if (line === "" || line.startsWith("#") || /^\s/.test(line)) return null;
  const match = /^([A-Za-z0-9_-]+):(?:\s*(.*))?$/.exec(line);
  return match === null ? null : { key: match[1], value: match[2] ?? "", index: 0 };
};

/**
 * Make sure `pnpm-workspace.yaml`'s text has `blockExoticSubdeps: false` and
 * `allowBuilds: { esbuild: true }`. With `null` (no file) it is the template. Existing keys and
 * comments are kept, only what is missing is added, and a conflicting value fails.
 * @param {string | null} existing
 * @returns {{ text: string, changes: string[] }}
 */
export const ensureWorkspaceText = (existing) => {
  if (existing === null) {
    return { text: PNPM_WORKSPACE_TEMPLATE, changes: ["created pnpm-workspace.yaml"] };
  }
  const lines = existing.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const changes = [];

  const findTop = (key) => {
    for (let index = 0; index < lines.length; index += 1) {
      const found = topLevelKey(lines[index]);
      if (found !== null && found.key === key) return { ...found, index };
    }
    return null;
  };

  const blockExotic = findTop("blockExoticSubdeps");
  if (blockExotic === null) {
    lines.push("blockExoticSubdeps: false");
    changes.push("added blockExoticSubdeps: false to pnpm-workspace.yaml");
  } else {
    const value = yamlValue(blockExotic.value);
    if (value !== "false") {
      throw new DepsError(
        `pnpm-workspace.yaml sets blockExoticSubdeps to ${value === "" ? "(nothing)" : value}; it must be false`,
      );
    }
  }

  const allowBuilds = findTop("allowBuilds");
  if (allowBuilds === null) {
    lines.push("allowBuilds:", "  esbuild: true");
    changes.push("added allowBuilds.esbuild: true to pnpm-workspace.yaml");
  } else {
    let end = lines.length;
    for (let index = allowBuilds.index + 1; index < lines.length; index += 1) {
      if (topLevelKey(lines[index]) !== null) {
        end = index;
        break;
      }
    }
    let esbuild = null;
    let insertAt = allowBuilds.index + 1;
    for (let index = allowBuilds.index + 1; index < end; index += 1) {
      if (/^\s+\S/.test(lines[index])) insertAt = index + 1;
    }
    for (let index = allowBuilds.index + 1; index < end; index += 1) {
      const match = /^\s+esbuild\s*:\s*(.*)$/.exec(lines[index]);
      if (match !== null) {
        esbuild = { index, value: yamlValue(match[1]) };
        break;
      }
    }
    if (esbuild === null) {
      lines.splice(insertAt, 0, "  esbuild: true");
      changes.push("added allowBuilds.esbuild: true to pnpm-workspace.yaml");
    } else if (esbuild.value !== "true") {
      throw new DepsError(
        `pnpm-workspace.yaml sets allowBuilds.esbuild to ${
          esbuild.value === "" ? "(nothing)" : esbuild.value
        }; it must be true`,
      );
    }
  }

  return { text: lines.join("\n") + "\n", changes };
};

/**
 * The tracked dependencies whose specifiers changed between two package.json texts.
 * @param {string} beforeText
 * @param {string} afterText
 * @returns {{ field: string, name: string, from: string, to: string }[]}
 */
export const dependencyChanges = (beforeText, afterText) => {
  const before = JSON.parse(beforeText);
  const after = JSON.parse(afterText);
  const changes = [];
  for (const field of DEP_FIELDS) {
    const fromDeps = isPlainObject(before[field]) ? before[field] : {};
    const toDeps = isPlainObject(after[field]) ? after[field] : {};
    for (const [name, to] of Object.entries(toDeps)) {
      if (!isTracked(name)) continue;
      const from = fromDeps[name];
      if (String(from) !== String(to)) {
        changes.push({ field, name, from: from === undefined ? "(missing)" : String(from), to: String(to) });
      }
    }
  }
  return changes;
};

const applyToFolder = (folder, nextPackageText) => {
  const packagePath = join(folder, "package.json");
  if (!existsSync(packagePath)) throw new DepsError(`no package.json in ${folder}`);
  const before = readFileSync(packagePath, "utf8");
  const after = nextPackageText(before);
  const workspacePath = join(folder, "pnpm-workspace.yaml");
  const workspaceBefore = existsSync(workspacePath) ? readFileSync(workspacePath, "utf8") : null;
  const workspaceAfter = ensureWorkspaceText(workspaceBefore);
  const changes = dependencyChanges(before, after);
  writeFileSync(packagePath, after);
  if (workspaceAfter.text !== workspaceBefore) writeFileSync(workspacePath, workspaceAfter.text);
  return { changes, workspaceChanges: workspaceAfter.changes };
};

/**
 * Write a folder's package.json with the release manifest's URLs and make sure its
 * pnpm-workspace.yaml is ready. Nothing is written when a dependency is missing or a workspace
 * value conflicts.
 * @param {{ folder: string, manifest: Record<string, unknown> }} input
 * @returns {{ changes: { field: string, name: string, from: string, to: string }[], workspaceChanges: string[] }}
 */
export const applyReleaseFolder = ({ folder, manifest }) =>
  applyToFolder(folder, (text) => releasePackageText(text, manifest));

/**
 * Write a folder's package.json with `link:` paths into local checkouts and make sure its
 * pnpm-workspace.yaml is ready. Nothing is written when a package is missing or a workspace value
 * conflicts.
 * @param {{ folder: string, carlosDir: string, lightDir: string }} input
 * @returns {{ changes: { field: string, name: string, from: string, to: string }[], workspaceChanges: string[] }}
 */
export const applyLocalFolder = ({ folder, carlosDir, lightDir }) =>
  applyToFolder(folder, (text) => localPackageText(text, { appDir: folder, carlosDir, lightDir }));

/**
 * Read a release manifest from an http(s) URL or a local file.
 * @param {string} source
 * @param {{ fetchImpl?: typeof fetch, cwd?: string }} [options]
 * @returns {Promise<Record<string, unknown>>}
 */
export const loadManifest = async (source, { fetchImpl = fetch, cwd = process.cwd() } = {}) => {
  let text;
  if (/^https?:\/\//i.test(source)) {
    let response;
    try {
      response = await fetchImpl(source);
    } catch (error) {
      throw new DepsError(`cannot fetch ${source}: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!response.ok) throw new DepsError(`cannot fetch ${source}: HTTP ${response.status}`);
    text = await response.text();
  } else {
    const file = resolve(cwd, source);
    try {
      text = readFileSync(file, "utf8");
    } catch (error) {
      throw new DepsError(`cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new DepsError(`release manifest is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
};
