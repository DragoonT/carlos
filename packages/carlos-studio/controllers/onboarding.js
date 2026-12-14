/**
 * Progressive onboarding: which steps a new workspace has completed and what
 * that reveals. The person's choices (skipped, dismissed, graduated) are kept
 * in a JSON record under Studio's root through the host's config store. The
 * brand kit and positioning records decide which steps are done, and the
 * three step actions write them through the studio controller.
 */
import { defineController } from "@lightstart/light/controller";
import { toolConfig } from "../host/index.js";
import { workspaceOpened } from "../host/signals.js";
import { contentChanged, contentIndexChanged, onChange } from "../host/signals.js";
import { configProvider } from "./config.js";
import { open } from "../uri.js";
import { run } from "../commands.js";
import { INTRO_PLATFORMS, MAX_NICHES, computeState, inferGraduated, lookById } from "../lib/onboarding.js";
import { whenStudioReady } from "../ready.js";
import studioModule from "./studio.js";

const studio = /** @type {import("./controller-types.d.ts").StudioController} */ (/** @type {unknown} */ (studioModule));

/** @import { BrandKit, OnboardingState, Positioning } from "../types.ts" */
/** @import { SocialProfile } from "../social/types.ts" */

export const ONBOARDING_FILE = "onboarding.json";
const REFRESH_MS = 200;

export default defineController({
  name: "onboarding",

  props: {
    progressive: false,
    app: "",
    state: /** @type {OnboardingState | null} */ (null),
    brandKit: /** @type {BrandKit | null} */ (null),
    positioning: /** @type {Positioning | null} */ (null),
    busy: false,
    dismissed: false,
    skipped: /** @type {Record<string, boolean>} */ ({}),
    graduated: false,
    snapshot: /** @type {{ v: number, graduated: boolean, hiddenTabs: string[] } | null} */ (null),
  },
  _detected: /** @type {Record<string, boolean>} */ ({}),
  _applied: "",
  _refreshTimer: /** @type {ReturnType<typeof setTimeout> | 0} */ (0),

  async connected() {
    this.app = "studio";
    this.$own(workspaceOpened.on(() => this.load()));
    this.$own(contentChanged.on(() => this.scheduleRefresh()));
    this.$own(onChange(contentIndexChanged, () => this.scheduleRefresh()));
    this.$own(() => clearTimeout(this._refreshTimer));
  },

  config() {
    const config = toolConfig("studio").onboarding;
    return config !== null && typeof config === "object" ? /** @type {{ progressive?: boolean, hiddenTabs?: string[] }} */ (config) : {};
  },

  /** @returns {string[]} the tabs the app keeps hidden until they are earned */
  tabs() {
    const tabs = this.config().hiddenTabs;
    return Array.isArray(tabs) ? tabs : [];
  },

  start() {
    this.progressive = !!this.config().progressive;
    if (!this.progressive) return;
    return this.load();
  },

  async load() {
    if (!(await whenStudioReady()).ready) return;
    this.progressive = !!this.config().progressive;
    if (!this.progressive) return;
    const record = /** @type {Record<string, unknown> | null} */ (await configProvider.read(ONBOARDING_FILE));
    this.dismissed = record?.dismissed === true;
    this.skipped = record !== null && typeof record.skipped === "object" && record.skipped !== null ? /** @type {Record<string, boolean>} */ (record.skipped) : {};
    const detected = await this.detect();
    if (record === null || record.graduated === undefined) {
      this.graduated = inferGraduated(detected, this.dismissed);
      await this._save();
    } else this.graduated = record.graduated === true;
    this.apply(detected);
  },

  async _save() {
    await configProvider.write(ONBOARDING_FILE, { dismissed: this.dismissed, skipped: this.skipped, graduated: this.graduated });
    await configProvider.flush();
  },

  /** @returns {Promise<Record<string, boolean>>} */
  async detect() {
    const brand = /** @type {BrandKit | null} */ (await studio.getBrandKit().catch(() => null));
    const positioning = /** @type {Positioning | null} */ (await studio.getPositioning().catch(() => null));
    this.brandKit = brand;
    this.positioning = positioning;
    return {
      brand: !!(brand?.identity?.name || brand?.identity?.handle),
      positioning: (positioning?.niches?.length ?? 0) > 0,
      look: (brand?.colors?.length ?? 0) > 0,
    };
  },

  scheduleRefresh() {
    clearTimeout(this._refreshTimer);
    this._refreshTimer = setTimeout(() => this.refresh(), REFRESH_MS);
  },

  async refresh() {
    if (!this.progressive) return;
    this.apply(await this.detect());
  },

  /** @param {Record<string, boolean>} detected */
  apply(detected) {
    this._detected = detected;
    const next = computeState(detected, { dismissed: this.dismissed, skipped: this.skipped, graduated: this.graduated }, this.tabs());
    this.state = next;
    const signature = JSON.stringify(next);
    if (signature === this._applied) return;
    this._applied = signature;
    this.snapshot = { v: 1, graduated: next.graduated, hiddenTabs: next.hiddenTabs };
  },

  /** The answers the records already hold. */
  answers() {
    const identity = this.brandKit?.identity;
    const platforms = studio
      .socialProfiles()
      .map((/** @type {SocialProfile} */ p) => p.platform)
      .filter((/** @type {string} */ p) => INTRO_PLATFORMS.includes(p));
    return { name: identity?.name || "", handle: identity?.handle || "", platforms, niches: [...(this.positioning?.niches ?? [])] };
  },

  /**
   * Run one step's write and refresh the state from the records.
   * @param {() => Promise<unknown>} write @returns {Promise<boolean>}
   */
  async _complete(write) {
    if (this.busy) return false;
    this.busy = true;
    try {
      await write();
      await this.refresh();
    } finally {
      this.busy = false;
    }
    return true;
  },

  /** @param {{ name?: string, handle?: string, platforms?: string[] }} answer */
  async completeIntro({ name = "", handle = "", platforms = [] }) {
    const cleanName = name.trim();
    let cleanHandle = handle.trim().replace(/\s+/g, "");
    if (cleanHandle && !cleanHandle.startsWith("@")) cleanHandle = `@${cleanHandle}`;
    if (!cleanName && !cleanHandle) return false;
    return this._complete(async () => {
      await studio.mutateBrandKit("Introduce yourself", (r) => {
        r.identity = { ...(r.identity || {}), ...(cleanName ? { name: cleanName } : {}), ...(cleanHandle ? { handle: cleanHandle } : {}) };
      });
      const social = studio.social();
      if (!cleanHandle || social === null) return;
      const profiles = /** @type {SocialProfile[]} */ (social.listProfiles());
      const existing = new Set(profiles.map((p) => p.platform));
      for (const platform of platforms)
        if (!existing.has(platform)) await social.saveProfile(social.newProfile({ platform, handle: cleanHandle }));
    });
  },

  /** @param {string[]} niches */
  async completeNiches(niches) {
    const picked = niches.slice(0, MAX_NICHES);
    if (!picked.length) return false;
    return this._complete(() =>
      studio.mutatePositioning("Pick niches", (r) => {
        r.niches = picked;
      }),
    );
  },

  /** @param {string} id a LOOKS preset */
  async applyLook(id) {
    const look = lookById(id);
    if (!look) return false;
    return this._complete(() =>
      studio.mutateBrandKit("Pick your look", (r) => {
        r.colors = look.colors.map((c) => ({ ...c }));
        r.fonts = look.fonts.map((f) => ({ ...f, weights: [...(f.weights ?? [])] }));
      }),
    );
  },

  /** Graduate, then go where the finale link points. @param {{ uri?: string, command?: string, args?: Record<string, unknown> }} [action] */
  async finish({ uri, command, args } = {}) {
    await this.graduate();
    if (uri) open(uri);
    else if (command) run(command, args);
  },

  /** @param {string} id */
  skip(id) {
    this.skipped = { ...this.skipped, [id]: true };
    this.apply(this._detected);
  },

  dismiss() {
    this.dismissed = true;
    this.apply(this._detected);
  },

  reopen() {
    this.dismissed = false;
    this.apply(this._detected);
  },

  async graduate() {
    this.graduated = true;
    this.apply(this._detected);
    await this._save();
  },
});
