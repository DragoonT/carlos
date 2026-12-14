/**
 * What the renderer needs from its host. The brand kit belongs to the Studio
 * controller, so it is injected here instead of read from a global: the
 * controllers phase calls `configureRender({ brandKit })` with the active kit.
 *
 * @import { BrandKit } from "../types.ts"
 */

/** @type {() => Promise<BrandKit | null>} */
let brandKit = async () => null;

/**
 * @param {{ brandKit?: () => Promise<BrandKit | null> }} [seams]
 */
export const configureRender = (seams = {}) => {
  if (seams.brandKit) brandKit = seams.brandKit;
};

/** The brand kit a render resolves tokens against, or null when none is configured. */
export const currentBrandKit = () => brandKit();
