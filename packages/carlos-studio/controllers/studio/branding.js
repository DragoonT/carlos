/**
 * The brand kit and positioning records over the host's content records: reading,
 * creating and mutating them as one undo step each, and the last-loaded
 * positioning, kept so the AI skill token and the audience timezone can be
 * read synchronously. Every studio unit reaches them through the studio controller.
 */
import { defineMixin } from "@lightstart/light/controller";
import { readContent, withContentMutation, writeContent } from "../records.js";
import { brandRevision, bump, positioningRevision } from "../../signals.js";
import { BRAND_PATH, LEGACY_BRAND_PATH, blankBrandKit, brandUri, normalizeBrandKit } from "../../lib/brand.js";
import { POSITIONING_PATH, blankPositioning, normalizePositioning, positioningUri } from "../../lib/positioning.js";
import { exportPositioningText } from "../../lib/positioning-ai.js";
import { localTz } from "../../lib/tz.js";

/** @import { StudioController } from "../controller-types.d.ts" */

/** @import { BrandKit, Positioning } from "../../types.ts" */

export const studioBranding = defineMixin(/** @satisfies {ThisType<StudioController>} */ ({
  _positioning: /** @type {Positioning | null} */ (null),

  /**
   * The brand kit at `path`, or the canonical one (then the legacy one) when
   * no path is given; null when there is none.
   * @param {string} [path]
   * @returns {Promise<BrandKit | null>}
   */
  async getBrandKit(path) {
    if (path) return normalizeBrandKit(await readContent(path).catch(() => null));
    const canonical = await readContent(BRAND_PATH).catch(() => null);
    if (canonical) return normalizeBrandKit(canonical);
    return normalizeBrandKit(await readContent(LEGACY_BRAND_PATH).catch(() => null));
  },

  /**
   * The brand kit at `path`, written blank first when there is none.
   * @param {string} [path]
   * @returns {Promise<BrandKit | null>}
   */
  async ensureBrandKit(path = BRAND_PATH) {
    const existing = await readContent(path).catch(() => null);
    if (existing) return normalizeBrandKit(existing);
    await writeContent(path, blankBrandKit(path));
    return this.getBrandKit(path);
  },

  /**
   * @param {string} label
   * @param {(r: BrandKit) => unknown} mutate
   * @param {string} [path]
   * @returns {Promise<BrandKit | null>}
   */
  async mutateBrandKit(label, mutate, path = BRAND_PATH) {
    await this.ensureBrandKit(path);
    const next = await withContentMutation(brandUri(path), path, label, (r) => { mutate(/** @type {BrandKit} */ (r)); });
    bump(brandRevision);
    return normalizeBrandKit(next);
  },

  /**
   * The positioning at `path`, remembered as the last-loaded one; null when
   * there is none.
   * @param {string} [path]
   * @returns {Promise<Positioning | null>}
   */
  async getPositioning(path = POSITIONING_PATH) {
    const norm = normalizePositioning(await readContent(path).catch(() => null));
    if (norm) this._positioning = norm;
    return norm;
  },

  /**
   * The positioning at `path`, written from the defaults first when there is none.
   * @param {string} [path]
   * @returns {Promise<Positioning | null>}
   */
  async ensurePositioning(path = POSITIONING_PATH) {
    const existing = await readContent(path).catch(() => null);
    if (existing) return this.getPositioning(path);
    await writeContent(path, blankPositioning(path));
    return this.getPositioning(path);
  },

  /**
   * @param {string} label
   * @param {(r: Positioning) => unknown} mutate
   * @param {string} [path]
   * @returns {Promise<Positioning | null>}
   */
  async mutatePositioning(label, mutate, path = POSITIONING_PATH) {
    await this.ensurePositioning(path);
    const next = await withContentMutation(positioningUri(path), path, label, (r) => { mutate(/** @type {Positioning} */ (r)); });
    this._positioning = normalizePositioning(next);
    bump(positioningRevision);
    return this._positioning;
  },

  /**
   * The last-loaded positioning, available synchronously; null before any loads.
   * @returns {Positioning | null}
   */
  positioningCached() {
    return this._positioning;
  },

  /**
   * The audience's timezone from the last-loaded positioning, or the runtime's
   * own before positioning loads.
   * @returns {string}
   */
  audienceTz() {
    return this._positioning?.timezone || localTz();
  },

  /**
   * The last-loaded positioning as the AI-context block the studio skill injects.
   * @returns {string}
   */
  positioningGuidance() {
    return exportPositioningText(this._positioning);
  },
}));
