import { EDITORIAL_DEFAULTS, editorialLayers } from "./parts/editorial.js";
import { slideTemplate } from "./parts/slide.js";

export default slideTemplate({
  id: "cover/editorial-soft",
  role: "cover",
  name: "Editorial soft",
  description: "Light pastel cover: uppercase eyebrow, big navy headline with an italic-serif accent word, body paragraph, brand badge. Optional cutout + watermark.",
  tags: ["light", "editorial"],
  defaults: EDITORIAL_DEFAULTS,
  layers: editorialLayers({ headlineSize: 104, top: 0.13 }),
});
