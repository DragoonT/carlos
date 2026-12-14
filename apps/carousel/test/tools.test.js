import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { carouselTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").CarouselSource} CarouselSource */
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

/** @returns {{ shapes: string[], added: string[][], exported: number, source: CarouselSource }} */
const source = () => {
  /** @type {string[]} */
  const shapes = [];
  /** @type {string[][]} */
  const added = [];
  let exported = 0;
  /** @type {{ slug: string, name: string, shape: "1:1" | "4:5", caption: string, slides: Array<{ id: string, cover?: boolean, alt: string, source: Record<string, unknown> }>, created: number, updated: number }} */
  const demo = {
    slug: "demo",
    name: "Demo",
    shape: "4:5",
    caption: "Three stops",
    slides: [{ id: "slide-1", cover: true, alt: "", source: { library: "a", url: "/a.jpg", name: "a.jpg", kind: "image", ext: "jpg" } }],
    created: 1,
    updated: 1,
  };
  /** @type {{ value: typeof demo | null }} */
  const current = { value: null };
  /** @type {{ value: Array<{ slug: string, name: string, shape: "1:1" | "4:5", count: number, cover: string }> }} */
  const rows = { value: [{ slug: "demo", name: "Demo", shape: "4:5", count: 1, cover: "/a.jpg" }] };
  return {
    shapes,
    added,
    get exported() {
      return exported;
    },
    source: /** @type {CarouselSource} */ ({
      rows,
      current,
      open: async (slug) => {
        if (slug !== "demo") return null;
        current.value = demo;
        return demo;
      },
      create: async (name) => {
        current.value = { slug: "made", name, shape: "4:5", caption: "", slides: [], created: 1, updated: 1 };
        return current.value;
      },
      createFromTemplate: async (id) => {
        if (id !== "listicle") return null;
        current.value = { slug: "made", name: "Top 5", shape: "4:5", caption: "", slides: [], created: 1, updated: 1 };
        return current.value;
      },
      setShape: async (shape) => {
        shapes.push(shape);
        if (current.value !== null) current.value.shape = shape;
      },
      addSources: async (sources) => {
        added.push(sources.map((entry) => /** @type {{ library?: string }} */ (entry).library ?? ""));
        if (current.value !== null) current.value.slides.push(...sources.map((entry, index) => ({ id: `slide-${index + 2}`, alt: "", source: /** @type {Record<string, unknown>} */ (entry) })));
        return current.value?.slides.length ?? 0;
      },
      export: async () => {
        exported += 1;
        return ["01.jpg", "02.jpg"];
      },
    }),
  };
};

describe("Carousel's tools", () => {
  it("lists carousels and describes one", async () => {
    const { source: carousel } = source();
    const tools = carouselTools(carousel, { resolve: async () => [] });
    const list = tool(tools, "list_carousels");
    assert.deepEqual(list.annotations, { readOnly: true });
    assert.deepEqual(fields(await list.execute({}, call())).carousels, [{ slug: "demo", name: "Demo", shape: "4:5", count: 1, cover: "/a.jpg" }]);

    const describe = tool(tools, "describe_carousel");
    const answer = fields(await describe.execute({ slug: "demo" }, call()));
    assert.equal(answer.name, "Demo");
    assert.deepEqual(answer.slides, [{ id: "slide-1", cover: true, alt: "", source: { library: "a", url: "/a.jpg", name: "a.jpg", kind: "image", ext: "jpg" } }]);
  });

  it("makes a blank carousel at a shape and one from a template", async () => {
    const { shapes, source: carousel } = source();
    const tools = carouselTools(carousel, { resolve: async () => [] });
    const make = tool(tools, "make_carousel");
    assert.deepEqual(make.annotations, { readOnly: false, consequential: false });
    const blank = fields(await make.execute({ name: "Launch", shape: "1:1" }, call()));
    assert.equal(blank.slug, "made");
    assert.equal(blank.shape, "1:1");
    assert.deepEqual(shapes, ["1:1"]);

    const fromTemplate = fields(await make.execute({ name: "Ignored", shape: "4:5", from_template: "listicle" }, call()));
    assert.equal(fromTemplate.name, "Top 5");
  });

  it("adds library slides by hash and exports a numbered set", async () => {
    const { added, source: carousel } = source();
    /** @type {string[][]} */
    const asked = [];
    const library = {
      resolve: async (/** @type {string[]} */ hashes) => {
        asked.push(hashes);
        return hashes.map((hash) => /** @type {import("../src/lib/carousels.js").LibrarySource} */ ({ library: hash, url: `/${hash}.jpg`, name: `${hash}.jpg`, kind: "image", ext: "jpg" }));
      },
    };
    const tools = carouselTools(carousel, library);
    const add = tool(tools, "add_slides");
    const answer = fields(await add.execute({ slug: "demo", hashes: ["b", "c"] }, call()));
    assert.deepEqual(asked, [["b", "c"]]);
    assert.deepEqual(answer, { slug: "demo", added: 2, count: 3 });
    assert.deepEqual(added, [["b", "c"]]);

    const exported = fields(await tool(tools, "export").execute({ slug: "demo" }, call()));
    assert.deepEqual(exported, { slug: "demo", files: ["01.jpg", "02.jpg"] });
  });
});
