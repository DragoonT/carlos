import { slideTemplate } from "./parts/slide.js";
import { STUDIO_DEFAULTS, studioCopyLayers } from "./parts/studio.js";

export default slideTemplate({
  id: "item/studio",
  role: "item",
  name: "Studio (serif)",
  description: "Pure-typography feature slide: a rust serif lead statement + dark serif body, sans eyebrow, footer page number + NEXT. Generous whitespace.",
  tags: ["light", "type"],
  defaults: STUDIO_DEFAULTS,
  layers: studioCopyLayers("item"),
});
