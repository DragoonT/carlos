import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { videoTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").VideoSource} VideoSource */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @returns {{ signal: AbortSignal }} */
const call = () => ({ signal: new AbortController().signal });

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @param {Partial<VideoSource>} [patch] @returns {{ created: Array<Record<string, unknown>>, rendered: Array<Record<string, unknown>>, source: VideoSource }} */
const source = (patch = {}) => {
  /** @type {Array<Record<string, unknown>>} */
  const created = [];
  /** @type {Array<Record<string, unknown>>} */
  const rendered = [];
  /** @type {Map<string, { id: string }>} */
  const jobs = new Map();
  return {
    created,
    rendered,
    source: /** @type {VideoSource} */ ({
      listProjects: async ({ kinds } = {}) => [
        { slug: "intro", name: "Intro", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" },
        { slug: "image", name: "Image", kind: "image", updatedAt: "2026-12-13T10:00:00.000Z" },
      ].filter((project) => !kinds || kinds.includes(project.kind)),
      readProject: async ({ slug }) => ({
        slug,
        project: { slug, name: "Intro", kind: "video" },
        timeline: {
          format: "studio/0.1",
          meta: { width: 1080, height: 1920, fps: 30, duration: 5000 },
          layers: [{ id: "title", type: "text", text: "Hello", start: 0, duration: 5000 }],
        },
      }),
      createProject: async (options) => {
        created.push(options);
        return { slug: "made", kind: "video", ok: true };
      },
      startProjectRender: (options) => {
        rendered.push(options);
        const id = "render-1";
        jobs.set(options.slug, { id });
        return { id, slug: options.slug, started: true };
      },
      renderStatus: async (slug) => ({ rendering: jobs.get(slug)?.id ?? null, renders: slug === "intro" ? [{ id: "render-1", size: 10 }] : [] }),
      ...patch,
    }),
  };
};

describe("Video's tools", () => {
  it("lists only video projects and describes a project's layers and size", async () => {
    const { source: video } = source();
    const list = tool(videoTools(video), "list_projects");
    assert.deepEqual(list.annotations, { readOnly: true });
    const listed = fields(await list.execute({}, call()));
    assert.deepEqual(listed.projects, [{ slug: "intro", name: "Intro", kind: "video", updatedAt: "2026-12-14T10:00:00.000Z" }]);

    const describe = tool(videoTools(video), "describe_project");
    assert.deepEqual(describe.annotations, { readOnly: true });
    const answer = fields(await describe.execute({ slug: "intro" }, call()));
    assert.equal(answer.duration, 5000);
    assert.deepEqual(answer.size, { width: 1080, height: 1920 });
    assert.deepEqual(answer.layers, [{ id: "title", type: "text", start: 0, duration: 5000, text: "Hello" }]);
  });

  it("makes a project with a template and format", async () => {
    const { created, source: video } = source();
    const make = tool(videoTools(video), "make_project");
    assert.deepEqual(make.annotations, { readOnly: false, consequential: false });
    const answer = fields(await make.execute({ name: "Recipe", template: "recipe-reel", format: "portrait" }, call()));
    assert.deepEqual(answer, { slug: "made", kind: "video", ok: true });
    assert.deepEqual(created, [{ name: "Recipe", kind: "video", templateId: "recipe-reel", format: "portrait" }]);
  });

  it("renders by slug and reports the render by id", async () => {
    const { rendered, source: video } = source();
    const tools = videoTools(video);
    const render = tool(tools, "render");
    assert.deepEqual(render.annotations, { readOnly: false, consequential: false });
    const started = fields(await render.execute({ slug: "intro" }, call()));
    assert.deepEqual(started, { id: "render-1", slug: "intro", started: true });
    assert.deepEqual(rendered, [{ slug: "intro" }]);

    const status = tool(tools, "render_status");
    assert.deepEqual(status.annotations, { readOnly: true });
    const running = fields(await status.execute({ id: "render-1" }, call()));
    assert.deepEqual(running, { id: "render-1", slug: "intro", rendering: true, render: { id: "render-1", size: 10 } });

    const missing = fields(await status.execute({ id: "nope" }, call()));
    assert.deepEqual(missing, { id: "nope", slug: null, rendering: false, render: null });
  });
});
