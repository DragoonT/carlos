/**
 * @file The carlOS API and app-record tables the catalogue check reads: docs/api/current.json in a
 * carlOS checkout, or the copy packed beside this package outside it.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)));

/** @param {string} dir @returns {string | null} */
const repoSurfaceAt = (dir) => {
  let current = dir;
  for (;;) {
    const candidate = join(current, "docs", "api", "current.json");
    if (existsSync(candidate)) return candidate;
    const parent = dirname(current);
    if (parent === current) return null;
    current = parent;
  }
};

/** @param {string} file @returns {Record<string, unknown>} */
const readSurface = (file) => {
  const value = JSON.parse(readFileSync(file, "utf8"));
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
};

/**
 * Load the app catalogue's tables: levels, uses, privileged capabilities, system apps, folders and
 * hardware needs.
 * @param {string} projectDir
 * @returns {{ API_FLOOR: number, API_LEVEL: number, knownUses: Set<string>, privileged: Set<string>, systemApps: Set<string>, folders: Set<string>, needs: Set<string> }}
 */
export const loadApiData = (projectDir) => {
  const packagedFile = join(packageRoot, "api", "current.json");
  const file =
    repoSurfaceAt(projectDir) ??
    (existsSync(packagedFile) ? packagedFile : null) ??
    repoSurfaceAt(packageRoot);
  if (file === null) throw new Error("carlOS API data not found (docs/api/current.json)");
  const surface = readSurface(file);
  return {
    API_FLOOR: Number(surface.API_FLOOR),
    API_LEVEL: Number(surface.API_LEVEL),
    knownUses: new Set(Array.isArray(surface.uses) ? surface.uses : Object.keys(surface.capabilities ?? {})),
    privileged: new Set(Array.isArray(surface.privileged) ? surface.privileged : []),
    systemApps: new Set(Array.isArray(surface.systemApps) ? surface.systemApps : []),
    folders: new Set(Array.isArray(surface.folders) ? surface.folders : []),
    needs: new Set(Array.isArray(surface.needs) ? surface.needs : []),
  };
};
