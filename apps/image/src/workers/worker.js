/**
 * The module worker's own part: the background-removal and inpainting handlers,
 * served beside light's model layer. The heavy runtimes and weights load only
 * when one of these runs.
 */
import { defineWorker } from "@lightstart/app/web/worker-entry";
import { createBgRemovalHandlers } from "./bg-removal-job.js";
import { createInpaintHandlers } from "./inpaint-job.js";

const handlers = { ...createBgRemovalHandlers(), ...createInpaintHandlers() };

export default defineWorker({ serve: /** @type {any} */ (handlers) });
