import { CAROUSEL_PAGE_META } from "../../lib/formats.js";

/** @param {Record<string, unknown>} markup */
const page = (markup) => ({ format: "studio/0.1", meta: CAROUSEL_PAGE_META, layers: [], ...markup });

export default {
  manifest: { id: "tips", kind: "tips", name: "Tips carousel", description: "Advice slides with a flat editorial look.", tags: ["carousel", "light", "type"] },
  files: {
    "feed/project.json": { name: "Tips carousel", kind: "carousel" },
    "feed/pages.json": [
      page({ template: { id: "{coverStyle}", inputs: "cover" } }),
      page({ repeat: { over: "groups" }, template: { id: "{groups.0.design}", inputs: "groups.0.inputs" } }),
      page({ showIf: "cta", template: { id: "{ctaStyle}", inputs: "cta" } }),
    ],
  },
};
