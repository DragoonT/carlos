import { slideTemplate } from "./parts/slide.js";
import { STUDIO_DEFAULTS, studioCopyLayers } from "./parts/studio.js";

export default slideTemplate({
  id: "cta/studio",
  role: "cta",
  name: "Studio (serif)",
  description: "Pure-typography closing slide: a rust serif headline + dark serif body and a small uppercase footer tagline.",
  tags: ["light", "type"],
  defaults: { ...STUDIO_DEFAULTS, footer: "FOLLOW FOR MORE" },
  layers: studioCopyLayers("cta"),
});
