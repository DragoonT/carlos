// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { carouselOf, defaultCrop, pagesOf, projectOf } from "../format/carousel.js";

/** JSON with object keys sorted, so a deep comparison ignores key order. */
const json = (value) => JSON.stringify(value, (_key, item) => (item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]])) : item));

/** @param {string} hash @param {boolean} [cover] */
const image = (hash, cover = false) => ({
  id: "slide-" + hash,
  source: { library: hash, url: hash + ".jpg", name: hash + ".jpg", kind: /** @type {"image"} */ ("image"), ext: "jpg" },
  crop: defaultCrop(),
  alt: "",
  ...(cover ? { cover: true } : {}),
});

/** @param {string} hash @param {boolean} [cover] */
const carousel = (hash, cover = false) => ({
  slug: "spring",
  name: "Spring",
  shape: /** @type {"1:1"} */ ("1:1"),
  caption: "Hello",
  slides: [image(hash, cover)],
  created: 0,
  updated: 0,
});

async function main() {
  {
    const current = carousel("a", true);
    const project = projectOf(current);
    eq("the project is a carousel", project.kind, "carousel");
    eq("the shape is at the top level", project.shape, "1:1");
    eq("the caption is at the top level", project.caption, "Hello");
    ok("no carousel extension is written", project.extensions === undefined);

    const page = /** @type {Record<string, unknown>} */ (pagesOf(current)[0]);
    const source = /** @type {Record<string, unknown>} */ (page.source);
    eq("the page keeps the library hash", source.library, "a");
    eq("the page has no carousel extension", page.extensions, undefined);
    eq("the page crop is normalized", json(page.crop), json({ x: 0, y: 0, w: 1, h: 1 }));
    eq("the cover is a top-level flag", page.cover, true);
    eq("the page keeps its meta", json(/** @type {Record<string, unknown>} */ (page.meta).width), "1080");
  }

  {
    const current = carousel("a", true);
    const back = carouselOf("spring", projectOf(current), pagesOf(current));
    eq("reads the shape back", back.shape, "1:1");
    eq("reads the caption back", back.caption, "Hello");
    eq("reads the source back", /** @type {{ library?: string }} */ (back.slides[0].source).library, "a");
    eq("reads the cover back", back.slides[0].cover, true);
  }

  {
    const project = { version: "studio/0.1", slug: "old", name: "Old", kind: "carousel", caption: "", extensions: { "carlos:carousel": { shape: "4:5" }, "vendor:other": { keep: true } } };
    const pages = [{ format: "studio/0.1", meta: { width: 1080, height: 1350 }, layers: [], extensions: { "carlos:carousel": { source: { library: "b" }, crop: { x: 0.1, y: 0.2, w: 0.5, h: 0.6 }, alt: "A street", cover: true }, "vendor:other": { keep: true } } }];
    const back = carouselOf("old", project, pages);
    eq("reads the old shape", back.shape, "4:5");
    eq("reads the old source", /** @type {{ library?: string }} */ (back.slides[0].source).library, "b");
    eq("reads the old alt", back.slides[0].alt, "A street");
    eq("keeps another extension", json(back.project?.extensions), json({ "vendor:other": { keep: true } }));

    const written = /** @type {Record<string, unknown>} */ (pagesOf(back)[0]);
    eq("converts the old page to the top level", json(written.source), json({ library: "b" }));
    eq("drops the old carousel extension", json(written.extensions), json({ "vendor:other": { keep: true } }));
  }

  {
    const project = projectOf({ ...carousel("a"), project: { templateId: "pictures/travel", extensions: { "vendor:theme": { accent: "#f00" } } } });
    eq("keeps another project field", project.templateId, "pictures/travel");
    eq("keeps another project extension", json(project.extensions), json({ "vendor:theme": { accent: "#f00" } }));
  }
}

await main();
done();
