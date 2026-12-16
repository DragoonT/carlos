/**
 * @file Video's WebMCP tools, registered while the app runs. Studio answers `readProject` from the
 * open document, so after each write the tools reload an editor that has the project open, and wait
 * for it: without it a tool's next step read the timeline from before the last write and wrote that
 * back (on the phone, Carlos's cuts were lost to the ducking written after them).
 */
import { defineController } from "@lightstart/light/controller";
import { registerTools } from "@lightstart/webmcp";
import studio from "@carlos/studio/controllers/studio.js";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";
import { videoTools } from "../lib/tools.js";

/** @param {string} slug @returns {Promise<boolean>} */
const reloadOpenEditor = async (slug) => {
  if (studioDoc.activeSlug !== slug) return false;
  await studioDoc.reloadFromDisk();
  return true;
};

export default defineController({
  name: "tools",
  connected() {
    this.$own(registerTools(videoTools(/** @type {import("../lib/tools.js").VideoSource} */ (/** @type {unknown} */ (studio)), { reload: reloadOpenEditor })));
  },
});
