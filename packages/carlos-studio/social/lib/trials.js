/**
 * Reel Trials: the experiment that groups a project and its variants. The
 * project duplication lives in Studio's project controller, which is not
 * wired here yet, so a trial records the experiment and its variant labels
 * and leaves the project copies to that controller.
 */

import { newExperiment, saveExperiment } from "./store.js";

/** @import { SocialExperiment } from "../types.ts" */

/**
 * @param {{ slug: string, variations: Array<{ label: string, overrides?: Record<string, string> }> }} input
 * @returns {Promise<{ experimentId: string, created: Array<{ slug: string, variant: string, swapped: number }> } | null>}
 */
export const createTrialVariants = async ({ slug, variations }) => {
  if (!slug) return null;
  const experiment = /** @type {SocialExperiment} */ (newExperiment({
    title: `${slug} trials`,
    variants: ["A", ...variations.map((variation) => variation.label)],
  }));
  await saveExperiment(experiment);
  return { experimentId: experiment.id, created: [] };
};
