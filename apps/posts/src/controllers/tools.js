import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import social from "@carlos/studio/social/controllers/social.js";
import planning from "@carlos/studio/units/planning/controllers/planning.js";
import { postsTools } from "../lib/tools.js";

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(postsTools(
      /** @type {import("../lib/tools.js").SocialSource} */ (/** @type {unknown} */ (social)),
      /** @type {import("../lib/tools.js").PlanningSource} */ (/** @type {unknown} */ (planning)),
    )));
  },
});
