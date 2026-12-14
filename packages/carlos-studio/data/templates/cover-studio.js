import { slideTemplate } from "./parts/slide.js";
import { STUDIO_DEFAULTS, studioCoverLayers } from "./parts/studio.js";

export default slideTemplate({
  id: "cover/studio",
  role: "cover",
  name: "Studio (serif)",
  description: "Pure-typography cover: cream paper, big mixed-weight serif headline, sans uppercase eyebrow, a small italic-serif note and a rust pill CTA. Lots of whitespace.",
  tags: ["light", "type"],
  defaults: { ...STUDIO_DEFAULTS, title: "Your headline\nhere", pillText: "READ MORE  →" },
  layers: studioCoverLayers(),
});
