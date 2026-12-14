/**
 * The crm unit's data: the deals and the media kit, each a content record.
 * Views bind `deals` with `sync:` and dispatch here; the deal editor also asks
 * People for a contact through the unit's seams, and the media kit reads Posts'
 * results through them when the app can.
 */
import { defineController } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import { contentChanged, contentIndexChanged, onChange } from "../../../host/signals.js";
import { whenStudioReady } from "../../../ready.js";
import {
  listDeals,
  getDeal,
  newDeal,
  saveDeal,
  deleteDeal,
  dealStats,
  withStage,
  nextStage,
  DEAL_STAGES,
  refreshIndex as refreshDealsIndex,
} from "../lib/deals.js";
import { getMediaKit, ensureMediaKit, mutateMediaKit, normalizeMediaKit, assembleMediaKit } from "../lib/mediakit.js";
import { readPosts } from "../seams.js";

/** @import { Resource } from "@lightstart/light/controller" */
/** @import { AssembledMediaKit, Deal, DealStage, MediaKit } from "../types.ts" */

/** @param {unknown} error */
const warn = (error) => console.warn("[crm]", error instanceof Error ? error.message : String(error));

export const createCrm = defineController({
  name: "crm",

  props: {
    deals: /** @type {Deal[]} */ ([]),
  },
  _list: /** @type {Resource<Deal[]>} */ (/** @type {unknown} */ (null)),
  _kit: /** @type {Resource<AssembledMediaKit>} */ (/** @type {unknown} */ (null)),

  async connected() {
    this._list = resource(async () => {
      await refreshDealsIndex();
      return listDeals();
    }, { name: "crm:deals", ready: false, eager: true });
    this._kit = resource(() => this._assembleKit(), {
      name: "crm:mediakit",
      ready: false,
      invalidateOn: contentChanged,
    });
    this.$own([
      this._list.subscribe(() => {
        this.deals = this._list.peek() || [];
      }),
      onChange(contentIndexChanged, () => this._list.refresh().catch(warn)),
      contentChanged.on(() => this._list.refresh().catch(warn)),
      () => this._list.dispose(),
      () => this._kit.dispose(),
    ]);
    if (!(await whenStudioReady()).ready) return;
    await this._list.ensure();
  },

  refresh() {
    return this._list.refresh();
  },

  listDeals() {
    return listDeals();
  },
  /** @param {string} id */
  getDeal(id) {
    return getDeal(id);
  },
  /** @param {Partial<Deal>} [init] */
  newDeal(init) {
    return newDeal(init);
  },
  /** @param {Deal} deal @returns {Promise<Deal>} */
  async saveDeal(deal) {
    const saved = await saveDeal(deal);
    await this._list.refresh();
    return saved;
  },
  /** @param {string} id */
  async deleteDeal(id) {
    await deleteDeal(id);
    await this._list.refresh();
  },

  /** @param {string} id @returns {Promise<Deal>} */
  async _requireDeal(id) {
    const deal = await getDeal(id);
    if (!deal) throw new Error(`unknown deal "${id}"`);
    return deal;
  },

  /** @param {string} id @param {DealStage} stage @returns {Promise<Deal>} */
  async moveDeal(id, stage) {
    if (!DEAL_STAGES.includes(stage)) throw new Error(`unknown stage "${stage}"`);
    return this.saveDeal(withStage(await this._requireDeal(id), stage));
  },

  /** Move a deal one stage on, answering it unchanged at Done. */
  /** @param {string} id @returns {Promise<Deal>} */
  async advanceDeal(id) {
    const deal = await this._requireDeal(id);
    const stage = nextStage(deal.stage);
    return stage === null ? deal : this.moveDeal(id, stage);
  },

  dealStats() {
    return dealStats(this.deals);
  },

  /** @returns {Promise<AssembledMediaKit>} */
  async _assembleKit() {
    const [kit, posts] = await Promise.all([getMediaKit(), readPosts().catch(() => [])]);
    return assembleMediaKit({ kit, deals: listDeals(), posts });
  },

  /** @returns {Promise<AssembledMediaKit>} */
  mediaKit() {
    return this._kit.ensure();
  },

  /** The kit as a resource, for a view that renders through `loaded()`. @returns {Resource<AssembledMediaKit>} */
  mediaKitResource() {
    return this._kit;
  },

  /** @returns {Promise<MediaKit>} */
  getMediaKit() {
    return ensureMediaKit();
  },

  /**
   * @param {Partial<MediaKit>} patch
   * @returns {Promise<MediaKit>}
   */
  async saveMediaKit(patch) {
    const saved = await mutateMediaKit("Edit media kit", (record) => Object.assign(record, patch));
    await this._kit.refresh();
    return saved;
  },

  /** The kit record with every field filled, for the editor's form. @returns {Promise<MediaKit>} */
  async mediaKitRecord() {
    return normalizeMediaKit(await getMediaKit());
  },
});

export default createCrm;
