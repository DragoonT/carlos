/**
 * Where a project keeps its studio roots: the projects root, the
 * content-addressed library, the social records and the saved snippets.
 *
 * The names come from the caller's settings; this module starts with the
 * defaults a plain workspace uses (`media`, `media/_library`, `media/_social`,
 * `media/_snippets`) and `configurePaths` replaces them. Exports are live
 * bindings, so a module that reads `TEMPLATES_ROOT` at call time follows a
 * later configure; a constant computed at import time (`DEFAULTS_FILE` in
 * `templates/doc/library.js`) keeps the default.
 *
 * Pure string work: no DOM, no host.
 */

export let MEDIA_ROOT_NAME = "media";
export let MEDIA_ROOT = "file:///media/";
export let SOCIAL_ROOT_NAME = "media/_social";
export let SNIPPETS_ROOT_NAME = "media/_snippets";
export let LIBRARY_ROOT_NAME = "media/_library";

/**
 * Point the studio at a project's roots. A root is a folder name
 * (`media/_library`) or a uri (`file:///media/_library/`).
 *
 * @param {{ media?: string, social?: string, snippets?: string, library?: string }} [roots]
 */
export const configurePaths = ({ media = "media", social, snippets, library } = {}) => {
  const name = String(media).replace(/^file:\/\/\//, "").replace(/^\/+|\/+$/g, "");
  MEDIA_ROOT_NAME = name;
  MEDIA_ROOT = `file:///${name}/`;
  SOCIAL_ROOT_NAME = social ? String(social).replace(/^file:\/\/\//, "").replace(/^\/+|\/+$/g, "") : `${name}/_social`;
  SNIPPETS_ROOT_NAME = snippets ? String(snippets).replace(/^file:\/\/\//, "").replace(/^\/+|\/+$/g, "") : `${name}/_snippets`;
  LIBRARY_ROOT_NAME = library ? String(library).replace(/^file:\/\/\//, "").replace(/^\/+|\/+$/g, "") : `${name}/_library`;
  FORMAT_ROOTS = { media: MEDIA_ROOT_NAME, library: LIBRARY_ROOT_NAME, social: SOCIAL_ROOT_NAME };
  TEMPLATES_ROOT = `${MEDIA_ROOT}${TEMPLATES_DIR}/`;
};

/** The root names the scene format's facts are written against (`lib/format-facts.js`). */
export let FORMAT_ROOTS = { media: MEDIA_ROOT_NAME, library: LIBRARY_ROOT_NAME, social: SOCIAL_ROOT_NAME };

/** The folder under the media root that holds template documents; its outputs open as projects `_templates/<id>/<output>`. */
export const TEMPLATES_DIR = "_templates";
/** The root the template library's documents live under. */
export let TEMPLATES_ROOT = `${MEDIA_ROOT}${TEMPLATES_DIR}/`;
/** The resource template-library changes are undone on. */
export const TEMPLATES_URI = "studio://templates";

/** True when a uri/path points inside the snippets root. */
export const isSnippetUri = (/** @type {unknown} */ uri) =>
  typeof uri === "string" && String(uri).replace(/^file:\/\/\//, "").replace(/^\/+/, "").startsWith(`${SNIPPETS_ROOT_NAME}/`);
