import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { imageTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").ImageSource} ImageSource */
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

/** @returns {{ created: Array<Record<string, unknown>>, edits: Array<Record<string, unknown>>, opened: string[], source: ImageSource }} */
const source = () => {
  /** @type {Array<Record<string, unknown>>} */
  const created = [];
  /** @type {Array<Record<string, unknown>>} */
  const edits = [];
  /** @type {string[]} */
  const opened = [];
  return {
    created,
    edits,
    opened,
    source: /** @type {ImageSource} */ ({
      listProjects: async ({ kinds } = {}) => [
        { slug: "card", name: "Card", kind: "image", updatedAt: "2026-12-14T10:00:00.000Z" },
        { slug: "reel", name: "Reel", kind: "video", updatedAt: "2026-12-13T10:00:00.000Z" },
      ].filter((project) => !kinds || kinds.includes(project.kind)),
      readProject: async ({ slug }) => ({
        slug,
        project: { slug, name: "Card", kind: "image" },
        timeline: {
          format: "studio/0.1",
          meta: { width: 1080, height: 1350, fps: 1, duration: 1000 },
          layers: [
            { id: "headline", type: "text", text: "Old", start: 0, duration: 1000 },
            { id: "photo", type: "image", src: "x", start: 0, duration: 1000 },
          ],
        },
      }),
      createProject: async (options) => {
        created.push(options);
        return { slug: "made", kind: "image", ok: true };
      },
      edit: async (options) => {
        edits.push(options);
        return { ok: true };
      },
    }),
  };
};

describe("Image's tools", () => {
  it("lists image projects and describes a project", async () => {
    const { source: image } = source();
    const list = tool(imageTools(image, /** @type {import("../src/lib/tools.js").ImageDocHandle} */ (/** @type {unknown} */ (image)), { open: async () => {}, exportImage: async () => null }), "list_projects");
    assert.deepEqual(list.annotations, { readOnly: true });
    const listed = fields(await list.execute({}, call()));
    assert.deepEqual(listed.projects, [{ slug: "card", name: "Card", kind: "image", updatedAt: "2026-12-14T10:00:00.000Z" }]);

    const describe = tool(imageTools(image, /** @type {import("../src/lib/tools.js").ImageDocHandle} */ (/** @type {unknown} */ (image)), { open: async () => {}, exportImage: async () => null }), "describe_project");
    const answer = fields(await describe.execute({ slug: "card" }, call()));
    assert.deepEqual(answer.size, { width: 1080, height: 1350 });
    assert.deepEqual((/** @type {Array<Record<string, unknown>>} */ (answer.layers)).map((layer) => layer["id"]), ["headline", "photo"]);
  });

  it("makes a project and sets a text layer", async () => {
    const { created, edits, source: image } = source();
    const tools = imageTools(image, /** @type {import("../src/lib/tools.js").ImageDocHandle} */ (/** @type {unknown} */ (image)), { open: async () => {}, exportImage: async () => null });
    const make = tool(tools, "make_project");
    assert.deepEqual(make.annotations, { readOnly: false, consequential: false });
    assert.deepEqual(fields(await make.execute({ name: "Launch", template: "quote-card-image" }, call())), { slug: "made", kind: "image", ok: true });
    assert.deepEqual(created, [{ name: "Launch", kind: "image", templateId: "quote-card-image" }]);

    const set = tool(tools, "set_text");
    assert.deepEqual(fields(await set.execute({ slug: "card", layer: "headline", text: "New" }, call())), { slug: "card", layer: "headline", ok: true });
    assert.deepEqual(edits, [{ slug: "card", ops: [{ op: "patch_layer", id: "headline", patch: { text: "New" } }], label: "Set text" }]);
    await assert.rejects(async () => { await set.execute({ slug: "card", layer: "photo", text: "New" }, call()); }, /not text/);
  });

  it("exports a project through the document", async () => {
    const { source: image } = source();
    /** @type {string[]} */
    const opened = [];
    /** @type {Array<Record<string, unknown>>} */
    const exported = [];
    const doc = {
      open: async (/** @type {string} */ uri) => {
        opened.push(uri);
      },
      exportImage: async (/** @type {{ format: string }} */ options) => {
        exported.push(options);
        return { path: "Pictures/Projects/card/renders/r/output.webp", renderId: "r" };
      },
    };
    const studio = { projectUri: (/** @type {string} */ slug) => `file:///Pictures/Projects/${slug}` };
    const make = tool(imageTools(image, studio, doc), "export");
    assert.deepEqual(make.annotations, { readOnly: false, consequential: false });
    const answer = fields(await make.execute({ slug: "card", format: "webp" }, call()));
    assert.deepEqual(answer, { slug: "card", format: "webp", path: "Pictures/Projects/card/renders/r/output.webp", id: "r" });
    assert.deepEqual(opened, ["file:///Pictures/Projects/card"]);
    assert.deepEqual(exported, [{ format: "webp" }]);
  });
});
