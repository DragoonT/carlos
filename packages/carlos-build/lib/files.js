/**
 * @file `files.json`: every file of a built bundle with its size and SHA-256, written exactly as
 * `apps/catalogue.py` writes it, after refusing what the catalogue would refuse.
 */
import { createHash } from "node:crypto";

/** The bundle limits `apps/catalogue.py` enforces (`LIGHT_MAX_FILES`, `LIGHT_MAX_FILE`, `LIGHT_MAX_TOTAL`, `LIGHT_PATH`). */
export const LIMITS = Object.freeze({
  files: 500,
  file: 5 * 1024 * 1024,
  total: 30 * 1024 * 1024,
  path: 200,
});

/** @param {string | Uint8Array} content @returns {Buffer} */
export const bytesOf = (content) => Buffer.from(typeof content === "string" ? Buffer.from(content, "utf8") : content);

/**
 * Whether the catalogue accepts a bundle path: a relative, `/`-separated path of no empty, `.` or
 * `..` segment, at most 200 bytes.
 * @param {unknown} path
 * @returns {path is string}
 */
export const isFilePath = (path) =>
  typeof path === "string" &&
  path !== "" &&
  path.length <= LIMITS.path &&
  !path.includes("\\") &&
  !path.startsWith("/") &&
  path.split("/").every((part) => part !== "" && part !== "." && part !== "..");

/**
 * The `files.json` text and its entries for every output but `files.json` itself.
 * @param {string} version
 * @param {Map<string, string | Uint8Array>} outputs
 * @returns {{ json: string, files: { path: string, size: number, sha256: string }[] }}
 */
export const filesJson = (version, outputs) => {
  const files = [];
  const seen = new Set();
  for (const [path, content] of outputs) {
    if (path === "files.json") continue;
    if (!isFilePath(path)) throw new Error(`bundle path "${String(path)}" is not one the catalogue accepts`);
    if (seen.has(path)) throw new Error(`bundle path "${path}" is listed twice`);
    seen.add(path);
    const bytes = bytesOf(content);
    if (bytes.byteLength > LIMITS.file) throw new Error(`bundle file "${path}" is larger than ${LIMITS.file} bytes`);
    files.push({ path, size: bytes.byteLength, sha256: createHash("sha256").update(bytes).digest("hex") });
  }
  files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  if (files.length > LIMITS.files) throw new Error(`bundle has ${files.length} files, more than ${LIMITS.files}`);
  const total = files.reduce((sum, file) => sum + file.size, 0);
  if (total > LIMITS.total) throw new Error(`bundle is ${total} bytes, more than ${LIMITS.total}`);
  return { json: JSON.stringify({ version, files }, null, 2) + "\n", files };
};
