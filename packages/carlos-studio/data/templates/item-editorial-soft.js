import { EDITORIAL_DEFAULTS, editorialLayers } from "./parts/editorial.js";
import { slideTemplate } from "./parts/slide.js";

export default slideTemplate({
  id: "item/editorial-soft",
  role: "item",
  name: "Editorial soft",
  description: "Light pastel feature slide: optional eyebrow, navy headline with an italic-serif accent word, body paragraph, brand badge. Optional floating cutout + faded watermark word.",
  tags: ["light", "editorial"],
  defaults: EDITORIAL_DEFAULTS,
  layers: editorialLayers({ headlineSize: 80, top: 0.14 }),
});
