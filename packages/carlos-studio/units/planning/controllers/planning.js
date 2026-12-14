/**
 * The planning unit's data: ideas as content records on their way to a post,
 * the hook library they score against, the strategy docs beside them, and
 * which of the two ideas pages the page shows. Views bind `ideas`, `hooks`,
 * `ideasMode` and `strategyDocs` with `sync:` and dispatch here; other units
 * reach its `ideasReady` and `saveIdea`.
 */
import { defineController } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import { contentChanged, contentIndexChanged, onChange } from "../../../host/signals.js";
import { whenStudioReady } from "../../../ready.js";
import studio from "../../../controllers/studio.js";
import social from "../../../social/controllers/social.js";
import { HOOKS_LIBRARY_PATH } from "../../../lib/promote.js";
import { latestSnapshot } from "../../../lib/social-metrics.js";
import {
  listIdeas,
  getIdea,
  newIdea,
  saveIdea,
  deleteIdea,
  deriveStage,
  ideasReady,
  findIdeaForSeries,
  scoreFromHooks,
  IDEA_STAGES,
  refreshIndex as refreshIdeasIndex,
} from "../lib/ideas.js";
import { parseHookLibrary, hookStats, bestHook, writeHookLine } from "../lib/hooks.js";
import { listStrategyDocs, getStrategyDoc, saveStrategyDoc, mutateStrategyRecord, refreshIndex as refreshStrategyIndex } from "../lib/strategy.js";

/** @import { Resource } from "@lightstart/light/controller" */
/** @import { Idea, IdeaStage, HookRow, HookStat, StrategyDoc } from "../types.ts" */
/** @import { Post } from "../../../social/types.ts" */

const IDEAS_MODES = ["board", "hooks"];

const KIND_FOR_FORMAT = /** @type {const} */ ({ reel: "video", carousel: "carousel", image: "image", story: "image" });

/** @returns {Post[]} */
const socialPosts = () => social.listPosts();

/** @param {unknown} error */
const warn = (error) => console.warn("[planning]", error instanceof Error ? error.message : String(error));

export const createPlanning = defineController({
  name: "planning",

  props: {
    ideas: /** @type {Idea[]} */ ([]),
    ideasMode: "board",
    hooks: /** @type {HookRow[]} */ ([]),
    strategyDocs: /** @type {StrategyDoc[]} */ ([]),
  },
  sync: { ideasMode: { to: "local", key: "planning_ideas_mode" } },
  _list: /** @type {Resource<Idea[]>} */ (/** @type {unknown} */ (null)),
  _hooks: /** @type {Resource<HookRow[]>} */ (/** @type {unknown} */ (null)),
  _docs: /** @type {Resource<StrategyDoc[]>} */ (/** @type {unknown} */ (null)),

  async connected() {
    this._list = resource(() => this._load(), { name: "planning:ideas", ready: false, eager: true });
    this._hooks = resource(() => this.hookLibrary(), {
      name: "planning:hooks",
      ready: false,
      invalidateOn: contentChanged,
      filter: (payload) => /** @type {{ path?: string }} */ (payload).path === HOOKS_LIBRARY_PATH,
    });
    this._docs = resource(async () => {
      await refreshStrategyIndex();
      return listStrategyDocs();
    }, { name: "planning:strategy", ready: false });
    this.$own([
      this._list.subscribe(() => {
        this.ideas = this._list.peek() || [];
      }),
      this._hooks.subscribe(() => {
        this.hooks = this._hooks.peek() || [];
      }),
      this._docs.subscribe(() => {
        this.strategyDocs = this._docs.peek() || [];
      }),
      onChange(contentIndexChanged, () => this._list.refresh().catch(warn)),
      contentChanged.on(() => this._list.refresh().catch(warn)),
      () => this._list.dispose(),
      () => this._hooks.dispose(),
      () => this._docs.dispose(),
    ]);
    if (!(await whenStudioReady()).ready) return;
    await Promise.all([this._list.ensure(), this._hooks.ensure(), this._docs.ensure()]);
  },

  /** @returns {Promise<Idea[]>} */
  async _load() {
    await refreshIdeasIndex();
    const posts = socialPosts();
    const byId = new Map(posts.map((post) => [post.id, post]));
    return listIdeas().map((idea) => ({ ...idea, stage: deriveStage(idea, idea.postId ? byId.get(idea.postId) : null) }));
  },

  refresh() {
    return this._list.refresh();
  },

  listIdeas() {
    return listIdeas();
  },
  /** @param {string} id */
  getIdea(id) {
    return getIdea(id);
  },
  /** @param {Partial<Idea>} [init] */
  newIdea(init) {
    return newIdea(init);
  },
  /** @param {Idea} idea @returns {Promise<Idea>} */
  async saveIdea(idea) {
    const saved = await saveIdea(idea);
    await this._list.refresh();
    return saved;
  },
  /** @param {string} id */
  async deleteIdea(id) {
    await deleteIdea(id);
    await this._list.refresh();
  },

  /** @param {string} id @returns {Promise<Idea>} */
  async _require(id) {
    const idea = await getIdea(id);
    if (!idea) throw new Error(`unknown idea "${id}"`);
    return idea;
  },

  /** @param {string} id @param {IdeaStage} stage @returns {Promise<Idea>} */
  async moveIdea(id, stage) {
    if (!IDEA_STAGES.includes(stage)) throw new Error(`unknown stage "${stage}"`);
    const idea = await this._require(id);
    return this.saveIdea({ ...idea, stage });
  },

  /**
   * Script an idea: it moves to scripted, keeping any script id it had.
   * @param {string} id
   * @returns {Promise<Idea>}
   */
  async scriptIdea(id) {
    const idea = await this._require(id);
    const stage = IDEA_STAGES.indexOf(idea.stage) < IDEA_STAGES.indexOf("scripted") ? "scripted" : idea.stage;
    return this.saveIdea({ ...idea, stage });
  },

  /**
   * A studio project for an idea, from a template when one is named; the idea
   * keeps the project's slug and moves to the studio.
   * @param {string} id
   * @param {{ templateId?: string }} [opts]
   * @returns {Promise<Idea>}
   */
  async startProject(id, { templateId } = {}) {
    const idea = await this._require(id);
    const kind = idea.format ? KIND_FOR_FORMAT[idea.format] : "video";
    const made = await studio.createProject({ name: idea.title, templateId, kind });
    return this.saveIdea({ ...idea, projectSlug: made.slug, stage: "studio" });
  },

  ideasReady() {
    return ideasReady(this.ideas);
  },

  /** @param {string} seriesId @param {string} at */
  ideaForSeries(seriesId, at) {
    return findIdeaForSeries(this.ideas, seriesId, at);
  },

  /** @param {string} mode */
  setIdeasMode(mode) {
    if (!IDEAS_MODES.includes(mode)) throw new Error(`unknown ideas mode "${mode}"`);
    this.ideasMode = mode;
    return mode;
  },

  /**
   * The library's rows into `hooks`, read once and again whenever the note
   * changes.
   * @returns {Promise<HookRow[]>}
   */
  loadHooks() {
    return this._hooks.ensure();
  },

  /**
   * Write one row into the library note over the lines that hold its hook,
   * one undo step; `hooks` follows.
   * @param {string} label
   * @param {HookRow} row
   * @returns {Promise<HookRow[]>}
   */
  async writeHook(label, row) {
    await mutateStrategyRecord(HOOKS_LIBRARY_PATH, label, (record) => {
      record.title ||= "Hooks Library";
      record.type ||= "strategy";
      record.tags ||= ["strategy"];
      record.body = writeHookLine(String(record.body || ""), row);
    });
    return this._hooks.refresh();
  },

  /** @returns {Promise<HookRow[]>} */
  async hookLibrary() {
    const record = await getStrategyDoc(HOOKS_LIBRARY_PATH).catch(() => null);
    return parseHookLibrary(String(record?.body || ""));
  },

  /**
   * Append a post's hook to the library note, one undo step.
   * @param {{ id?: string, title?: string, hook?: unknown }} post
   * @param {{ views?: string | number }} [opts]
   */
  saveHookToLibrary(post, opts) {
    return studio.saveHookToLibrary(post, opts);
  },

  /** @returns {Promise<HookStat[]>} */
  async hookStats() {
    return hookStats(await this.hookLibrary(), socialPosts(), latestSnapshot);
  },

  /** @returns {Promise<HookStat | null>} */
  async bestHook() {
    return bestHook(await this.hookStats());
  },

  /** @param {Idea} idea @returns {Promise<number | null>} */
  async scoreIdea(idea) {
    return scoreFromHooks(idea, await this.hookStats());
  },

  /** @returns {Promise<StrategyDoc[]>} */
  async refreshStrategy() {
    return (await this._docs.refresh()) ?? [];
  },

  /** @param {string} slug @returns {Promise<StrategyDoc | null>} */
  getStrategyDoc(slug) {
    return getStrategyDoc(slug);
  },

  /** @param {StrategyDoc} doc @returns {Promise<StrategyDoc>} */
  async saveStrategyDoc(doc) {
    const saved = await saveStrategyDoc(doc);
    await this._docs.refresh();
    return saved;
  },
});

export default createPlanning;
