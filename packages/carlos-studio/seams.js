/**
 * The wiring between the Studio core and its host: the admin's files and
 * history, the tool config's root, and Studio's own media library.
 * `whenStudioReady()` calls `connectStudio()` once, on the first Studio or
 * Social page; every core seam is given its implementation here.
 */

import { adminConfig, dialogs, files, history, toolConfig } from "./host/index.js";
import { configurePaths, SNIPPETS_ROOT_NAME } from "./lib/paths.js";
import { configureRender } from "./render/seams.js";
import { configureAssetUsage } from "./assets/usage.js";
import { configureTemplateLibrary } from "./templates/lib.js";
import { configureTemplateStudio } from "./templates/adapter.js";
import { configureCaptureDefault } from "./snippets/capture.js";
import { configureUserSnippets } from "./snippets/user-snippets.js";
import { normalizeBrandKit } from "./lib/brand.js";
import { importToLibrary, libraryHashFromUri } from "./library.js";
import { fileUriToPath } from "./uri.js";
import { parseMarkdown, serializeMarkdown } from "./lib/markdown.js";

/** @import { BrandKit, StudioFs } from "./types.ts" */

/** @param {unknown} value */
const text = (value) => String(value ?? "");

/** @param {string} source */
const parseRecord = (source) => {
  if (source.trim() === "") return null;
  if (source.trimStart().startsWith("---")) return parseMarkdown(source);
  try {
    const data = /** @type {unknown} */ (JSON.parse(source));
    return data !== null && typeof data === "object" && !Array.isArray(data) ? /** @type {Record<string, unknown>} */ (data) : null;
  } catch {
    return parseMarkdown(source);
  }
};

/** @param {string} root @param {string} relative */
const readRecord = async (root, relative) => {
  const source = await files.read(`${root}/${relative}`);
  return source === null ? null : parseRecord(source);
};

/**
 * The project files the Studio core reads and writes, over the admin's
 * `files`: a `file:///<path>` address is `<root>/<path>`, the old workspace's layout under the root.
 * @param {string} root
 * @returns {StudioFs}
 */
export const studioFs = (root) => {
  /** @param {string} uri */
  const path = (uri) => {
    const found = fileUriToPath(uri, root);
    if (found === "") throw new Error(`"${uri}" is not a Studio file address`);
    return found;
  };
  /** @param {string} dir */
  const removeFolder = async (dir) => {
    const base = dir.replace(/\/+$/, "");
    for (const entry of await files.list(base)) {
      const child = `${base}/${entry.name}`;
      if (entry.kind === "dir") await removeFolder(child);
      else await files.delete(child);
    }
  };
  return {
    exists: (uri) => files.exists(path(uri)),
    readFile: (uri) => files.read(path(uri)),
    readFileAsBlob: (uri) => files.readBlob(path(uri)),
    list: async (uri) => {
      const base = uri.endsWith("/") ? uri : `${uri}/`;
      return (await files.list(path(uri))).map((entry) => ({
        name: entry.name,
        uri: `${base}${entry.name}`,
        type: entry.kind === "dir" ? "folder" : "file",
      }));
    },
    writeFile: (uri, content) => files.write(path(uri), content),
    delete: (uri) => files.delete(path(uri)),
    deleteFolder: (uri) => removeFolder(path(uri)),
    rename: async (oldUri, newUri) => {
      const content = await files.readBlob(path(oldUri));
      if (content === null) throw new Error(`"${oldUri}" does not exist`);
      await files.write(path(newUri), content);
      await files.delete(path(oldUri));
    },
    getRootPath: () => root,
  };
};

/**
 * The brand kit a render resolves tokens against, read from Studio's records.
 * @param {string} root
 * @returns {Promise<BrandKit | null>}
 */
const brandKitOf = async (root) => normalizeBrandKit(await readRecord(root, "branding/brand-kit.md"));

/** @param {string} root @param {string} slug */
const contentPath = (root, slug) => fileUriToPath(`file:///${slug}.md`, root);

/** @type {{ root: string, entries: Array<{ path: string, frontmatter: Record<string, unknown> }> }} */
let snippetCache = { root: "", entries: [] };

/** @param {string} root */
const refreshSnippets = async (root) => {
  const dir = `${root}/${SNIPPETS_ROOT_NAME}`;
  const entries = await files.list(dir).catch(() => []);
  const out = [];
  for (const entry of entries) {
    if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
    const slug = `${SNIPPETS_ROOT_NAME}/${entry.name.replace(/\.md$/, "")}`;
    const source = await files.read(`${dir}/${entry.name}`);
    const frontmatter = source === null ? null : parseRecord(source);
    if (frontmatter !== null) out.push({ path: slug, frontmatter });
  }
  snippetCache = { root, entries: out };
};

/** @param {string} root */
const userSnippets = (root) => ({
  /** @param {string} slug */
  readContent: async (slug) => {
    const source = await files.read(contentPath(root, slug));
    return source === null ? null : parseRecord(source);
  },
  /**
   * @param {string} slug
   * @param {Record<string, unknown>} record
   */
  writeContent: async (slug, record) => {
    await history.snapshot([contentPath(root, slug)], `Save ${text(record.name) || "snippet"}`, () =>
      files.write(contentPath(root, slug), serializeMarkdown(record)));
    await refreshSnippets(root);
  },
  /** @param {string} slug */
  deleteContent: async (slug) => {
    await history.snapshot([contentPath(root, slug)], "Delete snippet", () => files.delete(contentPath(root, slug)));
    await refreshSnippets(root);
  },
  /** @param {{ type: string }} query */
  contentEntries: (query) => (snippetCache.root === root ? snippetCache.entries : []).filter((entry) => entry.frontmatter.type === query.type),
});

/** @param {string} root */
const wire = (root) => {
  const media = typeof toolConfig("studio").media === "string" ? String(toolConfig("studio").media) : "media";
  configurePaths({ media, library: media + "/_library", social: media + "/_social", snippets: media + "/_snippets" });
  configureRender({ brandKit: () => brandKitOf(root) });
  configureAssetUsage({ libraryHashFromUri });
  configureTemplateLibrary({
    importToLibrary: async ({ blob, name }) => {
      const file = name === undefined ? blob : new File([blob], name, { type: blob.type });
      return { uri: await importToLibrary(file) };
    },
  });
  configureTemplateStudio({ createFromTemplate: async () => ({ projects: [] }) });
  configureCaptureDefault({ openScreenRecorder: () => dialogs.message("Screen recording is not available in Studio yet.", { kind: "warning" }) });
  configureUserSnippets(userSnippets(root));
};

/**
 * Wire every Studio seam to the admin's files, history and dialogs. Answers a
 * message when Studio's root is missing or not one of the admin's folders,
 * and wires nothing then.
 * @returns {Promise<string | null>}
 */
export const connectStudio = async () => {
  const configured = toolConfig("studio").root;
  const root = typeof configured === "string" ? configured : "";
  if (root === "") return "Studio's root is not set; add tools.studio.root to the admin config.";
  const config = adminConfig.value;
  if (config === null) return "The admin config has not loaded, so Studio's root cannot be checked.";
  if (!config.folders.includes(root)) return `Studio's root "${root}" is not one of the admin's folders (${config.folders.join(", ")}).`;
  wire(root);
  await refreshSnippets(root);
  return null;
};
