import { slideTemplate } from "./parts/slide.js";
import { STUDIO_DEFAULTS, studioComboLayers } from "./parts/studio.js";

export default slideTemplate({
  id: "item/studio-combo",
  role: "item",
  name: "Studio combo (two)",
  description: "Two stacked tips on cream paper, each with a Step kicker, rust serif heading and dark serif body. The double beat in a 1,2,1,2 rhythm.",
  tags: ["light", "type", "list"],
  defaults: STUDIO_DEFAULTS,
  layers: studioComboLayers(),
});
