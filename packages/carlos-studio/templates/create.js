/**
 * Creating a blank studio project on disk, and reading one back through the
 * validator: one place decides what a fresh project.json says and which
 * files a project is made of, so the new-project flows and the agent tools
 * get the same result.
 */

/** @import { StudioFs, StudioProject, Timeline } from "../types.ts" */

import { emptyScene, projectFile, writeCarouselPages, writeProject, writeTimeline } from "../timeline/ops.js";
import { validateEditState } from "../timeline/edit.js";
import { CAROUSEL_PAGE_META, FORMATS } from "../lib/formats.js";

/** The files a project is made of, in read order. */
export const PROJECT_FILES = ["project.json", "timeline.json", "pages.json"];

const DEFAULT_FORMAT = "reel";
const VIDEO_DEFAULTS = { fps: 30, duration: 5000 };
const IMAGE_DEFAULTS = { fps: 1, duration: 1000 };
const BACKGROUND = "#0a0a0a";

/**
 * @template T
 * @param {StudioFs} fs
 * @param {string} slug
 * @param {string} file
 * @returns {Promise<T | null>}
 */
const readProjectJson = async (fs, slug, file) => {
  try {
    const uri = projectFile(slug, file);
    if (!(await fs.exists(uri))) return null;
    const text = await fs.readFile(uri);
    return typeof text === "string" ? JSON.parse(text) : null;
  } catch { return null; }
};

/**
 * An empty project of the given kind and canvas format: project.json plus the
 * one scene file that kind uses.
 *
 * @param {{ fs: StudioFs, slug: string, name: string, kind?: "video" | "image" | "carousel", format?: string }} args
 * @returns {Promise<{ slug: string, files: string[] }>}
 */
export const writeBlankProject = async ({ fs, slug, name, kind = "video", format }) => {
  const now = new Date().toISOString();
  /** @type {StudioProject} */
  const project = { slug, name, kind, createdAt: now, updatedAt: now };
  await writeProject({ slug, fs, project });

  if (kind === "carousel") {
    await writeCarouselPages({ slug, fs, pages: [emptyScene(CAROUSEL_PAGE_META)] });
    return { slug, files: ["project.json", "pages.json"] };
  }

  const fmt = FORMATS.find((f) => f.id === format) || FORMATS.find((f) => f.id === DEFAULT_FORMAT) || FORMATS[0];
  const { fps, duration } = kind === "image" ? IMAGE_DEFAULTS : VIDEO_DEFAULTS;
  const timeline = emptyScene({ width: fmt.w, height: fmt.h, fps, duration, background: BACKGROUND });
  await writeTimeline({ slug, fs, timeline });
  return { slug, files: ["project.json", "timeline.json"] };
};

/**
 * Read a project off disk and run it through the format validator.
 * @param {StudioFs} fs
 * @param {string} slug
 * @returns {Promise<{ files: string[], errors: string[], warnings: string[] }>}
 */
export const validateProjectFiles = async (fs, slug) => {
  const project = await readProjectJson(fs, slug, "project.json");
  const timeline = /** @type {Timeline | null} */ (await readProjectJson(fs, slug, "timeline.json"));
  const raw = await readProjectJson(fs, slug, "pages.json");
  const pages = Array.isArray(raw) ? raw : null;

  const files = [];
  /** @type {import("../types.ts").EditTouched[]} */
  const touched = [];
  if (project) { files.push("project.json"); touched.push("project"); }
  if (timeline) { files.push("timeline.json"); touched.push("timeline"); }
  if (pages) { files.push("pages.json"); touched.push("pages"); }

  const { errors, warnings } = validateEditState({ project, timeline, pages, page: 0 }, touched);
  return { files, errors, warnings };
};

/** A carousel template as a carousel and its Image project cards. */
export { makeProjectsFromTemplate } from "./make-projects.js";
