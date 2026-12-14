import { CAROUSEL_PAGE_META } from "../../lib/formats.js";

/** @param {Record<string, unknown>} markup */
const page = (markup) => ({ format: "studio/0.1", meta: CAROUSEL_PAGE_META, layers: [], ...markup });

export default {
  manifest: { id: "listicle", kind: "listicle", name: "Top-N listicle", description: "A cover plus one numbered slide per entry.", tags: ["carousel", "numbered"] },
  files: {
    "feed/project.json": { name: "Top-N listicle", kind: "carousel" },
    "feed/pages.json": [
      page({ template: { id: "{coverStyle}", inputs: "cover" } }),
      page({ repeat: { over: "items" }, template: { id: "{itemStyle}", inputs: "items.0" } }),
      page({ showIf: "cta", template: { id: "{ctaStyle}", inputs: "cta" } }),
    ],
  },
};
