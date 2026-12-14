/**
 * App entry for the studio/0.1 validator: the shared core fed with LIVE
 * registry vocabulary. The dev save path warns on invalid scenes; the
 * skill CLI is the other shell over the same core, fed the generated
 * facts snapshot.
 */
import { createValidator, makeResult } from "./validate-core.js";
import { formatFacts } from "../lib/format-facts.js";
import { FORMAT_ROOTS } from "../lib/paths.js";

let validators = null;
const core = () => (validators ??= createValidator(formatFacts(FORMAT_ROOTS)));

/**
 * @param {unknown} scene
 * @param {string} [label]
 * @param {{ errors: string[], warnings: string[] }} [out]
 */
export const validateScene = (scene, label, out) => core().validateScene(scene, label, out);

/**
 * @param {unknown} project
 * @param {{ errors: string[], warnings: string[] }} [out]
 */
export const validateProject = (project, out) => core().validateProject(project, out);

export { makeResult };
