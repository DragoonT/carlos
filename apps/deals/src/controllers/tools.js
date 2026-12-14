import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import crm from "@carlos/studio/units/crm/controllers/crm.js";
import { dealsTools } from "../lib/tools.js";

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(dealsTools(/** @type {import("../lib/tools.js").CrmSource} */ (/** @type {unknown} */ (crm)))));
  },
});
