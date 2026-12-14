/**
 * @file Video's WebMCP tools: the projects, one project's layers and size, making a project and
 * rendering it, over the studio controller's live project list, reads, create and render paths.
 */
import T from "@lightstart/light/types";

/** @import { StudioProject, Timeline } from "@carlos/studio/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ listProjects: (options?: { kinds?: string[] }) => Promise<StudioProject[]>, readProject: (options: { slug: string }) => Promise<{ slug: string, project: StudioProject, timeline: Timeline | null }>, createProject: (options: { name: string, kind: string, templateId?: string, format?: string }) => Promise<{ slug: string, kind?: string, ok?: boolean }>, startProjectRender: (options: { slug: string }) => { id: string, slug?: string, started?: boolean }, renderStatus: (slug: string) => Promise<{ rendering?: string | null, renders?: Array<{ id: string, [key: string]: unknown }> }> }} VideoSource */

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
  kind: project.kind || "video",
  updatedAt: project.updatedAt ?? null,
});

/**
 * Video's tools: list, describe, make and render projects.
 * @param {VideoSource} video
 * @returns {Tool[]}
 */
export const videoTools = (video) => {
  /** @type {Map<string, string>} */
  const renders = new Map();

  /** @param {string} id @returns {Promise<string | null>} */
  const slugOfRender = async (id) => {
    const known = renders.get(id);
    if (known !== undefined) return known;
    for (const project of await video.listProjects({ kinds: ["video"] })) {
      const status = await video.renderStatus(project.slug);
      if (status.rendering === id || (status.renders ?? []).some((render) => render.id === id)) return project.slug;
    }
    return null;
  };

  return [
    {
      name: "list_projects",
      title: "List video projects",
      description: "List the person's video projects, newest first.",
      input: {},
      annotations: { readOnly: true },
      execute: async () => ({ projects: (await video.listProjects({ kinds: ["video"] })).map(rowOf) }),
    },
    {
      name: "describe_project",
      title: "Describe a video project",
      description: "Read a video project's layers, duration and canvas size by its slug.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const slug = stringAt(fieldsOf(input), "slug").trim();
        const data = await video.readProject({ slug });
        const meta = data.timeline?.meta;
        return {
          slug: data.slug,
          name: data.project.name,
          kind: data.project.kind || "video",
          duration: meta?.duration ?? 0,
          size: { width: meta?.width ?? 0, height: meta?.height ?? 0 },
          layers: layersOf(data.timeline),
        };
      },
    },
    {
      name: "make_project",
      title: "Make a video project",
      description: "Create a video project, blank or from a template, and answer its slug.",
      input: { name: T.string({ required: true }), template: T.string(), format: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const template = stringAt(fields, "template").trim();
        const format = stringAt(fields, "format").trim();
        const made = await video.createProject({
          name: stringAt(fields, "name").trim(),
          kind: "video",
          ...(template.length > 0 ? { templateId: template } : {}),
          ...(format.length > 0 ? { format } : {}),
        });
        return { slug: made.slug, kind: made.kind || "video", ok: made.ok !== false };
      },
    },
    {
      name: "render",
      title: "Render a video",
      description: "Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: (input) => {
        const slug = stringAt(fieldsOf(input), "slug").trim();
        const started = video.startProjectRender({ slug });
        renders.set(started.id, slug);
        return { id: started.id, slug, started: started.started !== false };
      },
    },
    {
      name: "render_status",
      title: "Render status",
      description: "Report whether a render has finished, and its entry once it has, by the id a render call answered.",
      input: { id: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const id = stringAt(fieldsOf(input), "id").trim();
        const slug = await slugOfRender(id);
        if (slug === null) return { id, slug: null, rendering: false, render: null };
        const status = await video.renderStatus(slug);
        return {
          id,
          slug,
          rendering: status.rendering === id,
          render: (status.renders ?? []).find((render) => render.id === id) ?? null,
        };
      },
    },
  ];
};
