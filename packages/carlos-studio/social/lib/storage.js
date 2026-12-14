/**
 * The project paths Studio's social records live at: every record is a file
 * under Studio's root (`toolConfig("studio").root`), read and written through
 * the admin's `files`. Posts and accounts keep their old notes folders at the
 * root; `_social` sits under `media`, as the old workspace had it.
 */

import { files, toolConfig } from "../../host/index.js";
import { fileUriToPath } from "../../uri.js";

/** Studio's root folder, the one the admin config names. */
export const root = () => {
  const value = toolConfig("studio").root;
  return typeof value === "string" ? value : "";
};

/** @param {string} relative */
export const projectPath = (relative) => {
  const base = root();
  return base === "" ? relative.replace(/^\/+/, "") : `${base}/${relative.replace(/^\/+/, "")}`;
};

/** @param {string} relative @returns {Promise<string | null>} */
export const readText = (relative) => files.read(projectPath(relative));

/** @param {string} relative @param {string} text @returns {Promise<void>} */
export const writeText = async (relative, text) => files.write(projectPath(relative), text);

/** @param {string} relative @returns {Promise<boolean>} */
export const exists = (relative) => files.exists(projectPath(relative));

/** Whether Studio has a root to read and write under. */
export const hasBacking = () => root() !== "";

/**
 * The bytes behind a Studio file address or a root-relative path.
 * @param {string} uri
 * @returns {Promise<Blob | null>}
 */
export const readBlob = (uri) => {
  const found = fileUriToPath(uri, root());
  const path = found !== "" ? found : uri.replace(/^file:\/\/\//, "").replace(/^\/+/, "");
  return files.readBlob(path === "" ? uri : path);
};

/** @param {string} relative @returns {Promise<void>} */
export const remove = async (relative) => files.delete(projectPath(relative));

/** @param {string} relative */
export const listDir = (relative) => files.list(projectPath(relative));

/** The folder the social settings and insights live in. */
export const SOCIAL_DIR = "media/_social";
export const POSTS_DIR = "posts";
export const ACCOUNTS_DIR = "accounts";
export const EXPERIMENTS_DIR = `${SOCIAL_DIR}/experiments`;
export const SETTINGS_FILE = `${SOCIAL_DIR}/settings.json`;
