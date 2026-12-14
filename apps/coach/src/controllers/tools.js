import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import { navigate } from "@lightstart/app/web";
import delivery from "@carlos/studio/units/delivery/controllers/delivery.js";
import { coachTools } from "../lib/tools.js";

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(coachTools(
      /** @type {import("../lib/tools.js").DeliverySource} */ (/** @type {unknown} */ (delivery)),
      { openDrill: (id) => navigate(`/drill/${encodeURIComponent(id)}`) },
    )));
  },
});
