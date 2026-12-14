import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import studio from "@carlos/studio/controllers/studio.js";
import { videoTools } from "../lib/tools.js";

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(videoTools(/** @type {import("../lib/tools.js").VideoSource} */ (/** @type {unknown} */ (studio)))));
  },
});
