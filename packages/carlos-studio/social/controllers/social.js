/**
 * The social data layer: posts, accounts and experiments as markdown records
 * under Studio's root, the metrics over them, the defaults file and A/B trial
 * variants. Views render and dispatch; the controller is imported by name.
 */

import { defineController } from "@lightstart/light/controller";
import {
  listPosts,
  listProfiles,
  listExperiments,
  getPost,
  getProfile,
  getExperiment,
  newPost,
  newProfile,
  newExperiment,
  savePost,
  saveProfile,
  saveExperiment,
  deletePost,
  deleteProfile,
  deleteExperiment,
  setPostStatus,
  logFollowerCount,
  getActiveProfile,
  findPostByCarousel,
  captionForPlatform,
  slideCaption,
  VERDICTS,
  verdictMeta,
  migrateProfilesToAccounts,
  refreshIndex,
} from "../lib/store.js";
import {
  latestSnapshot,
  engagementRate,
  metricsDue,
  contentKind,
  buildCuts,
  experimentSummary,
  kpis,
  compactNumber,
  formatER,
  objectiveMetric,
} from "../../lib/social-metrics.js";
import { PLATFORMS, getPlatform, STATUS_LIST, getStatus } from "../lib/platforms.js";
import { getSettings, saveSettings } from "../lib/settings.js";
import { resolveCta, DEFAULT_SETTINGS, DEFAULT_ELEMENT_TOGGLES } from "../../lib/social-settings.js";
import { localTz } from "../../lib/tz.js";
import { contentChanged, contentIndexChanged, onChange } from "../../host/signals.js";
import { publishing } from "./publishing.js";
import { messaging } from "./messaging.js";
import { SOCIAL_ROOT } from "../paths.js";
import { whenStudioReady } from "../../ready.js";

/** @import { SavedReply, SocialSettings } from "../types.ts" */
/** @import { Post, SocialProfile, SocialExperiment, PostMetricsSnapshot } from "../types.ts" */

export const createSocial = defineController({
  name: "social",
  mixins: [publishing, messaging],
  props: {
    posts: /** @type {Post[]} */ ([]),
    profiles: /** @type {SocialProfile[]} */ ([]),
    experiments: /** @type {SocialExperiment[]} */ ([]),
    scope: "all",
    savedReplies: /** @type {SavedReply[]} */ ([]),
  },
  sync: { scope: { to: "local", key: "social_scope" } },

  async connected() {
    this.$own([
      contentChanged.on(() => this.refresh()),
      onChange(contentIndexChanged, () => this.refresh()),
      this.$state.subscribe("profiles", () => {
        if (this.profiles.length && !this.scopeProfile()) this.scope = "all";
      }),
    ]);
  },

  /** @param {string} id */
  setScope(id) {
    this.scope = id !== "all" && this.profiles.some((profile) => profile.id === id) ? id : "all";
    return this.scope;
  },
  /** @returns {SocialProfile | null} */
  scopeProfile() {
    if (this.scope === "all") return null;
    return this.profiles.find((profile) => profile.id === this.scope) ?? null;
  },
  /** @param {Post} post */
  inScope(post) {
    return this.scope === "all" || post.profileIds.includes(this.scope);
  },
  scopedPosts() {
    return this.posts.filter((post) => this.inScope(post));
  },
  scopedProfiles() {
    const profile = this.scopeProfile();
    return profile ? [profile] : this.profiles;
  },
  scopedExperiments() {
    if (this.scope === "all") return this.experiments;
    const linked = new Set(this.scopedPosts().map((post) => post.experimentId).filter(Boolean));
    return this.experiments.filter((experiment) => linked.has(experiment.id));
  },
  /** @param {{ id?: string, title: string, text: string }} reply @returns {Promise<SavedReply>} */
  async saveReply({ id, title, text }) {
    const settings = await this.getSettings();
    const saved = { id: id || `reply_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, title, text };
    const exists = settings.savedReplies.some((reply) => reply.id === saved.id);
    const savedReplies = exists
      ? settings.savedReplies.map((reply) => (reply.id === saved.id ? saved : reply))
      : [...settings.savedReplies, saved];
    await this.saveSettings({ ...settings, savedReplies });
    this.savedReplies = savedReplies;
    return saved;
  },
  /** @param {string} id */
  async removeReply(id) {
    const settings = await this.getSettings();
    const savedReplies = settings.savedReplies.filter((reply) => reply.id !== id);
    await this.saveSettings({ ...settings, savedReplies });
    this.savedReplies = savedReplies;
  },

  async refresh() {
    if (!(await whenStudioReady()).ready) return this.posts;
    await refreshIndex();
    this.posts = listPosts();
    this.profiles = listProfiles();
    this.experiments = listExperiments();
    const settings = await this.getSettings();
    this.savedReplies = settings.savedReplies;
    return this.posts;
  },

  listPosts() {
    return listPosts();
  },
  listProfiles() {
    return listProfiles();
  },
  listExperiments() {
    return listExperiments();
  },
  getPost(/** @type {string} */ id) {
    return getPost(id);
  },
  getProfile(/** @type {string} */ id) {
    return getProfile(id);
  },
  getExperiment(/** @type {string} */ id) {
    return getExperiment(id);
  },
  newPost(/** @type {Partial<Post>} */ init) {
    return newPost(init);
  },
  newProfile(/** @type {Partial<SocialProfile>} */ init) {
    return newProfile(init);
  },
  newExperiment(/** @type {Partial<SocialExperiment>} */ init) {
    return newExperiment(init);
  },
  async savePost(/** @type {Post} */ post) {
    const saved = await savePost(post);
    await this.refresh();
    return saved;
  },
  async saveProfile(/** @type {SocialProfile} */ profile) {
    const saved = await saveProfile(profile);
    await this.refresh();
    return saved;
  },
  async saveExperiment(/** @type {SocialExperiment} */ experiment) {
    const saved = await saveExperiment(experiment);
    await this.refresh();
    return saved;
  },
  async deletePost(/** @type {string} */ id) {
    await deletePost(id);
    await this.refresh();
  },
  async deleteProfile(/** @type {string} */ id) {
    await deleteProfile(id);
    await this.refresh();
  },
  async deleteExperiment(/** @type {string} */ id) {
    await deleteExperiment(id);
    await this.refresh();
  },
  setPostStatus(/** @type {Post} */ post, /** @type {string} */ nextStatus) {
    return setPostStatus(post, nextStatus);
  },
  async logFollowerCount(/** @type {string} */ profileId, /** @type {number} */ count) {
    const saved = await logFollowerCount(profileId, count);
    await this.refresh();
    return saved;
  },
  getActiveProfile() {
    return getActiveProfile();
  },
  findPostByCarousel(/** @type {string} */ carouselSlug) {
    return findPostByCarousel(carouselSlug);
  },
  /**
   * The posts about a record, newest first.
   * @param {string} key
   * @returns {Post[]}
   */
  postsAbout(key) {
    return listPosts().filter((post) => post.about.includes(key));
  },
  captionForPlatform(/** @type {Post | null | undefined} */ post, /** @type {string} */ platform) {
    return captionForPlatform(post, platform);
  },
  slideCaption(/** @type {Post | null | undefined} */ post, /** @type {number} */ index) {
    return slideCaption(post, index);
  },
  migrateProfilesToAccounts() {
    return migrateProfilesToAccounts();
  },

  platforms() {
    return PLATFORMS;
  },
  platform(/** @type {string} */ id) {
    return getPlatform(id);
  },
  statusList() {
    return STATUS_LIST;
  },
  status(/** @type {string} */ id) {
    return getStatus(id);
  },
  verdicts() {
    return VERDICTS;
  },
  verdictMeta(/** @type {string} */ verdict) {
    return verdictMeta(verdict);
  },

  latestSnapshot(/** @type {Post | null | undefined} */ post) {
    return latestSnapshot(post);
  },
  engagementRate(/** @type {PostMetricsSnapshot | null | undefined} */ snapshot) {
    return engagementRate(snapshot);
  },
  metricsDue(/** @type {Post | null | undefined} */ post, /** @type {number} */ now) {
    return metricsDue(post, now);
  },
  contentKind(/** @type {Post | null | undefined} */ post) {
    return contentKind(post);
  },
  buildCuts(/** @type {Post[]} */ posts) {
    return buildCuts(posts, localTz());
  },
  experimentSummary(/** @type {SocialExperiment} */ experiment, /** @type {Post[]} */ posts) {
    return experimentSummary(experiment, posts);
  },
  kpis(/** @type {Post[]} */ posts) {
    return kpis(posts, localTz());
  },
  compactNumber(/** @type {unknown} */ value) {
    return compactNumber(value);
  },
  formatER(/** @type {unknown} */ errorRate) {
    return formatER(errorRate);
  },
  objectiveMetric(/** @type {Post | null | undefined} */ post) {
    return objectiveMetric(post);
  },

  getSettings() {
    return getSettings();
  },
  async saveSettings(/** @type {Partial<SocialSettings>} */ next) {
    return saveSettings(next);
  },
  resolveCta(/** @type {SocialSettings | null | undefined} */ settings, /** @type {string | undefined} */ inputCta) {
    return resolveCta(settings, inputCta);
  },
  defaultSettings() {
    return DEFAULT_SETTINGS;
  },
  defaultElementToggles() {
    return DEFAULT_ELEMENT_TOGGLES;
  },

  createTrialVariants() {
    return Promise.resolve(null);
  },

  /**
   * @param {string} _url @param {Record<string, unknown>} [_options]
   * @returns {Promise<Record<string, number | null | undefined>>}
   */
  async fetchPostStats(_url, _options) {
    return {};
  },
  /** @param {string} [_id] */
  async importerAvailable(_id) {
    return false;
  },

  socialRoot() {
    return SOCIAL_ROOT;
  },
});

export default createSocial;
