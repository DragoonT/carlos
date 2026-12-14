import { CAROUSEL_PAGE_META } from "../../lib/formats.js";

/** @param {Record<string, unknown>} markup */
const page = (markup) => ({ format: "studio/0.1", meta: CAROUSEL_PAGE_META, layers: [], ...markup });

export default {
  manifest: { id: "polaroid", kind: "polaroid", name: "Polaroid places", description: "One polaroid photo card per place.", tags: ["carousel", "photo"] },
  files: {
    "feed/project.json": { name: "Polaroid places", kind: "carousel" },
    "feed/pages.json": [
      page({ template: { id: "{coverStyle}", inputs: "cover" } }),
      page({ repeat: { over: "items" }, template: { id: "{itemStyle}", inputs: "items.0" } }),
      page({ showIf: "cta", template: { id: "{ctaStyle}", inputs: "cta" } }),
    ],
  },
};
