import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import studio from "@carlos/studio/controllers/studio.js";
import doc from "@carlos/studio/controllers/studio-doc.js";
import { imageTools } from "../lib/tools.js";

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(imageTools(
      /** @type {import("../lib/tools.js").ImageSource} */ (/** @type {unknown} */ (studio)),
      /** @type {import("../lib/tools.js").ImageDocHandle} */ (/** @type {unknown} */ (studio)),
      /** @type {import("../lib/tools.js").ImageDoc} */ (/** @type {unknown} */ (doc)),
    )));
  },
});
