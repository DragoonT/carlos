/**
 * The template library: documents in the workspace under
 * `media/_templates/`, the built-ins units contribute, and the default
 * template per kind in `media/_templates/defaults.json`. A workspace document
 * with a built-in's id shadows it, and deleting that copy resets it.
 */
import { TEMPLATES_DIR, TEMPLATES_ROOT } from "../../lib/paths.js";
import { serializePages, serializeTimeline } from "../../timeline/ops.js";
import { TEMPLATE_ID_RE } from "./kind.js";

/** @import { StudioFs, StudioProject, TemplateDoc, TemplateEntry, TemplateKind, TemplateManifest, TemplateModule, TemplateOutputDoc, TemplatePage } from "../../types.ts" */

/** Where the default template of each kind is kept. */
export const DEFAULTS_FILE = `${TEMPLATES_ROOT}defaults.json`;

const SCENE_FILES = ["timeline.json", "pages.json"];

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * The project slug of one output of a template.
 * @param {string} id
 * @param {string} output
 */
export const templateSlug = (id, output) => `${TEMPLATES_DIR}/${id}/${output}`;

/**
 * The folder of a template document.
 * @param {string} id
 */
export const templateRoot = (id) => `${TEMPLATES_ROOT}${id}/`;

/**
 * The template and output a project slug opens, or null for an ordinary project.
 * @param {string} slug
 * @returns {{ id: string, output: string } | null}
 */
export const templateFromSlug = (slug) => {
  if (!slug.startsWith(`${TEMPLATES_DIR}/`)) return null;
  const parts = slug.slice(TEMPLATES_DIR.length + 1).split("/").filter(Boolean);
  if (parts.length < 2) return null;
  const id = parts.slice(0, -1).join("/");
  return TEMPLATE_ID_RE.test(id) ? { id, output: /** @type {string} */ (parts.at(-1)) } : null;
};

/**
 * A built-in module as the document it mirrors.
 * @param {TemplateModule} module
 * @returns {TemplateDoc}
 */
export const docFromModule = (module) => {
  /** @type {Record<string, TemplateOutputDoc>} */
  const outputs = {};
  for (const [path, value] of Object.entries(module.files)) {
    const [output, file] = path.split("/");
    const entry = (outputs[output] ??= { pages: [] });
    if (file === "project.json") entry.project = /** @type {Partial<StudioProject>} */ (value);
    else if (file === "timeline.json") entry.pages = [/** @type {TemplatePage} */ (value)];
    else if (file === "pages.json") entry.pages = /** @type {TemplatePage[]} */ (value);
  }
  return { manifest: structuredClone(module.manifest), outputs: structuredClone(outputs) };
};

/**
 * Every file of a document as text, keyed by its path inside the document folder.
 * @param {TemplateDoc} doc
 * @returns {Record<string, string>}
 */
export const docFiles = (doc) => {
  /** @type {Record<string, string>} */
  const files = { "template.json": JSON.stringify(doc.manifest, null, 2) };
  for (const [name, output] of Object.entries(doc.outputs)) {
    const kind = output.project?.kind ?? (output.pages.length > 1 ? "carousel" : "image");
    files[`${name}/project.json`] = JSON.stringify({ ...output.project, slug: templateSlug(doc.manifest.id, name), kind }, null, 2);
    if (kind === "carousel") files[`${name}/pages.json`] = serializePages(/** @type {import("../../types.ts").Timeline[]} */ (/** @type {unknown} */ (output.pages)));
    else files[`${name}/timeline.json`] = serializeTimeline(/** @type {import("../../types.ts").Timeline} */ (/** @type {unknown} */ (output.pages[0])));
  }
  return files;
};

/**
 * The uris a document's files have, or would have, in the workspace: what a
 * snapshot for undo enrolls.
 * @param {string} id
 * @param {string[]} outputs
 */
export const docFileUris = (id, outputs) => [
  `${templateRoot(id)}template.json`,
  ...outputs.flatMap((name) => ["project.json", ...SCENE_FILES].map((file) => `${templateRoot(id)}${name}/${file}`)),
];

/**
 * @param {StudioFs} fs
 * @param {string} uri
 * @returns {Promise<unknown>}
 */
const readJson = async (fs, uri) => {
  try {
    if (!(await fs.exists(uri))) return null;
    const text = await fs.readFile(uri);
    return typeof text === "string" ? JSON.parse(text) : null;
  } catch {
    return null;
  }
};

/**
 * A workspace document as it is on disk, raw: no load-time normalizing.
 * @param {StudioFs} fs
 * @param {string} id
 * @returns {Promise<TemplateDoc | null>}
 */
export const readTemplateDoc = async (fs, id) => {
  const root = templateRoot(id);
  const manifest = await readJson(fs, `${root}template.json`);
  if (!isRecord(manifest)) return null;
  /** @type {Record<string, TemplateOutputDoc>} */
  const outputs = {};
  for (const entry of await fs.list(root).catch(() => [])) {
    if (entry.type !== "folder") continue;
    const dir = `${root}${entry.name}/`;
    const project = await readJson(fs, `${dir}project.json`);
    if (!isRecord(project)) continue;
    const scenes = project.kind === "carousel" ? await readJson(fs, `${dir}pages.json`) : [await readJson(fs, `${dir}timeline.json`)];
    outputs[entry.name] = {
      project: /** @type {Partial<StudioProject>} */ (project),
      pages: /** @type {TemplatePage[]} */ (/** @type {unknown} */ (Array.isArray(scenes) ? scenes.filter(isRecord) : [])),
    };
  }
  return { manifest: /** @type {TemplateManifest} */ ({ ...manifest, id }), outputs };
};

/**
 * Write every file of a document. Files of outputs the document no longer has stay.
 * @param {StudioFs} fs
 * @param {TemplateDoc} doc
 */
export const writeTemplateDoc = async (fs, doc) => {
  const root = templateRoot(doc.manifest.id);
  for (const [path, text] of Object.entries(docFiles(doc))) await fs.writeFile(`${root}${path}`, text);
};

/**
 * The manifests of every workspace document, with ids from their folders.
 * @param {StudioFs} fs
 * @returns {Promise<TemplateManifest[]>}
 */
export const listWorkspaceManifests = async (fs) => {
  /** @type {TemplateManifest[]} */
  const out = [];
  /** @param {string} id */
  const read = async (id) => {
    const manifest = await readJson(fs, `${templateRoot(id)}template.json`);
    if (isRecord(manifest)) out.push(/** @type {TemplateManifest} */ ({ ...manifest, id }));
    return isRecord(manifest);
  };
  for (const entry of await fs.list(TEMPLATES_ROOT).catch(() => [])) {
    if (entry.type !== "folder" || !TEMPLATE_ID_RE.test(entry.name)) continue;
    if (await read(entry.name)) continue;
    for (const inner of await fs.list(`${TEMPLATES_ROOT}${entry.name}/`).catch(() => []))
      if (inner.type === "folder" && TEMPLATE_ID_RE.test(`${entry.name}/${inner.name}`)) await read(`${entry.name}/${inner.name}`);
  }
  return out;
};

/**
 * The slug and label of every workspace template output, for scans that walk projects.
 * @param {StudioFs} fs
 * @returns {Promise<Array<{ slug: string, id: string, output: string, name: string }>>}
 */
export const listTemplateOutputs = async (fs) => {
  const out = [];
  for (const manifest of await listWorkspaceManifests(fs))
    for (const entry of await fs.list(templateRoot(manifest.id)).catch(() => []))
      if (entry.type === "folder" && (await fs.exists(`${templateRoot(manifest.id)}${entry.name}/project.json`)))
        out.push({ slug: templateSlug(manifest.id, entry.name), id: manifest.id, output: entry.name, name: `${manifest.name} (${entry.name})` });
  return out;
};

/**
 * The default template id per kind id.
 * @param {StudioFs} fs
 * @returns {Promise<Record<string, string>>}
 */
export const readDefaults = async (fs) => {
  const raw = await readJson(fs, DEFAULTS_FILE);
  if (!isRecord(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([, v]) => typeof v === "string").map(([k, v]) => [k, String(v)]));
};

/**
 * @param {StudioFs} fs
 * @param {Record<string, string>} defaults
 */
export const writeDefaults = (fs, defaults) => fs.writeFile(DEFAULTS_FILE, `${JSON.stringify(defaults, null, 2)}\n`);

/**
 * The library as one list: every built-in, shadowed by a workspace document
 * of the same id, then every other workspace document. Sorted by kind, then name.
 * @param {Array<TemplateModule & { extensionId?: string }>} builtins
 * @param {TemplateManifest[]} workspace
 * @returns {TemplateEntry[]}
 */
export const mergeLibrary = (builtins, workspace) => {
  const own = new Map(workspace.map((m) => [m.id, m]));
  const builtinIds = new Set(builtins.map((b) => b.manifest.id));
  /** @type {TemplateEntry[]} */
  const entries = [];
  for (const builtin of builtins) {
    const copy = own.get(builtin.manifest.id);
    const manifest = copy ?? builtin.manifest;
    entries.push({
      ...manifest,
      source: copy ? "workspace" : "builtin",
      edited: !!copy,
      builtin: true,
      ...(builtin.extensionId ? { extensionId: builtin.extensionId } : {}),
    });
  }
  for (const manifest of workspace)
    if (!builtinIds.has(manifest.id)) entries.push({ ...manifest, source: "workspace", edited: false, builtin: false });
  return entries.sort((a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
};

/**
 * The template a kind fills by default: the workspace's choice when that
 * template exists, else the kind's own default, else its first template.
 * @param {TemplateKind} kind
 * @param {Record<string, string>} defaults
 * @param {TemplateEntry[]} entries
 * @returns {string | null}
 */
export const resolveDefault = (kind, defaults, entries) => {
  const ofKind = entries.filter((e) => e.kind === kind.id);
  const has = (/** @type {string | undefined} */ id) => !!id && ofKind.some((e) => e.id === id);
  if (has(defaults[kind.id])) return defaults[kind.id];
  if (has(kind.defaultTemplate)) return /** @type {string} */ (kind.defaultTemplate);
  return ofKind[0]?.id ?? null;
};

/**
 * An id no document or built-in has yet: the base, else the base numbered.
 * @param {string} base
 * @param {Set<string>} taken
 */
export const freeTemplateId = (base, taken) => {
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
};

/**
 * A template id from a name: lowercase words joined by dashes.
 * @param {string} name
 */
export const templateIdFromName = (name) =>
  String(name).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "template";

/**
 * A blank document for a kind: one output per kind output, each a plain
 * background of the output's size.
 * @param {TemplateKind} kind
 * @param {{ id: string, name: string }} manifest
 * @returns {TemplateDoc}
 */
export const blankDoc = (kind, { id, name }) => {
  /** @type {Record<string, TemplateOutputDoc>} */
  const outputs = {};
  for (const [output, spec] of Object.entries(kind.outputs)) {
    const meta = { fps: 1, duration: 1000, background: "#0a0a0a", ...spec.meta };
    /** @type {TemplatePage} */
    const page = {
      format: "studio/0.1",
      meta,
      layers: [{ id: "bg", type: "color-bg", start: 0, duration: meta.duration, color: meta.background }],
    };
    outputs[output] = { project: { name: `${name} (${spec.label})`, kind: spec.kind }, pages: [page] };
  }
  return { manifest: { id, kind: kind.id, name }, outputs };
};
