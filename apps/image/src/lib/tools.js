/**
 * @file Image's WebMCP tools: the projects, one project's layers and size, making a project,
 * setting a text layer and exporting an image, over the studio and document controllers' live
 * paths.
 */
import T from "@lightstart/light/types";

/** @import { StudioProject, Timeline } from "@carlos/studio/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ listProjects: (options?: { kinds?: string[] }) => Promise<StudioProject[]>, readProject: (options: { slug: string }) => Promise<{ slug: string, project: StudioProject, timeline: Timeline | null }>, createProject: (options: { name: string, kind: string, templateId?: string, format?: string }) => Promise<{ slug: string, kind?: string, ok?: boolean }>, edit: (options: { slug: string, ops: Array<Record<string, unknown>>, label?: string }) => Promise<{ ok?: boolean, errors?: string[] }> }} ImageSource */
/** @typedef {{ projectUri: (slug: string) => string }} ImageDocHandle */
/** @typedef {{ open: (uri: string) => Promise<void>, exportImage: (options: { format: string }) => Promise<{ path?: string | null, renderId?: string | null } | null | undefined> }} ImageDoc */

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {Timeline | null} timeline @returns {Array<{ id: string, type: string, start: number, duration: number, text?: string }>} */
const layersOf = (timeline) =>
  (timeline?.layers ?? []).map((layer) => ({
    id: layer.id,
    type: layer.type,
    start: layer.start ?? 0,
    duration: layer.duration ?? 0,
    ...(typeof /** @type {{ text?: unknown }} */ (layer).text === "string" ? { text: /** @type {{ text: string }} */ (layer).text } : {}),
  }));

/** @param {StudioProject} project @returns {{ slug: string, name: string, kind: string, updatedAt: string | null }} */
const rowOf = (project) => ({
  slug: project.slug,
  name: project.name,
  kind: project.kind || "image",
  updatedAt: project.updatedAt ?? null,
});

/**
 * Image's tools: list, describe, make, set a text and export.
 * @param {ImageSource} image
 * @param {ImageDocHandle} studio
 * @param {ImageDoc} doc
 * @returns {Tool[]}
 */
export const imageTools = (image, studio, doc) => [
  {
    name: "list_projects",
    title: "List image projects",
    description: "List the person's image projects, newest first.",
    input: {},
    annotations: { readOnly: true },
    execute: async () => ({ projects: (await image.listProjects({ kinds: ["image"] })).map(rowOf) }),
  },
  {
    name: "describe_project",
    title: "Describe an image project",
    description: "Read an image project's layers and canvas size by its slug.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: true },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const data = await image.readProject({ slug });
      const meta = data.timeline?.meta;
      return {
        slug: data.slug,
        name: data.project.name,
        kind: data.project.kind || "image",
        size: { width: meta?.width ?? 0, height: meta?.height ?? 0 },
        layers: layersOf(data.timeline),
      };
    },
  },
  {
    name: "make_project",
    title: "Make an image project",
    description: "Create an image project, blank or from a template, and answer its slug.",
    input: { name: T.string({ required: true }), template: T.string() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const template = stringAt(fields, "template").trim();
      const made = await image.createProject({
        name: stringAt(fields, "name").trim(),
        kind: "image",
        ...(template.length > 0 ? { templateId: template } : {}),
      });
      return { slug: made.slug, kind: made.kind || "image", ok: made.ok !== false };
    },
  },
  {
    name: "set_text",
    title: "Set a layer's text",
    description: "Replace the text of one text layer in an image project, by the layer's id.",
    input: { slug: T.string({ required: true }), layer: T.string({ required: true }), text: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const slug = stringAt(fields, "slug").trim();
      const layer = stringAt(fields, "layer").trim();
      const data = await image.readProject({ slug });
      const found = (data.timeline?.layers ?? []).find((entry) => entry.id === layer);
      if (found === undefined) throw new Error(`Image's project "${slug}" has no layer "${layer}".`);
      if (found.type !== "text") throw new Error(`Image's layer "${layer}" is a ${found.type}, not text.`);
      const result = await image.edit({ slug, ops: [{ op: "patch_layer", id: layer, patch: { text: stringAt(fields, "text") } }], label: "Set text" });
      return { slug, layer, ok: result.ok !== false };
    },
  },
  {
    name: "export",
    title: "Export an image",
    description: "Export an image project to a PNG, JPG or WebP file in its renders folder.",
    input: { slug: T.string({ required: true }), format: T.string({ enum: ["png", "jpg", "webp"], defaultValue: "png" }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const slug = stringAt(fields, "slug").trim();
      const format = stringAt(fields, "format").trim() || "png";
      await doc.open(studio.projectUri(slug));
      const made = await doc.exportImage({ format });
      return { slug, format, path: made?.path ?? null, id: made?.renderId ?? null };
    },
  },
];
