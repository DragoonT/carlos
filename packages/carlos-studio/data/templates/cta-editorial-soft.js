import { EDITORIAL_DEFAULTS, editorialLayers } from "./parts/editorial.js";
import { slideTemplate } from "./parts/slide.js";

export default slideTemplate({
  id: "cta/editorial-soft",
  role: "cta",
  name: "Editorial soft",
  description: "Light pastel closing slide: big navy headline with an italic-serif accent word (e.g. 'Today!'), body paragraph, brand badge. Optional cutout + watermark.",
  tags: ["light", "editorial"],
  defaults: EDITORIAL_DEFAULTS,
  layers: editorialLayers({ headlineSize: 94, top: 0.14 }),
});
