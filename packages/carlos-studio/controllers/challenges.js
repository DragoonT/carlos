/**
 * Which creative challenges this workspace has started and finished, and what
 * starting one does: scaffold the linked template, drop a brief checklist into
 * the workspace, and record it. The record lives in a JSON file under Studio's
 * root, so it follows the workspace rather than the device.
 */
import { defineController } from "@lightstart/light/controller";
import { files } from "../host/index.js";
import { briefMarkdown } from "../challenges/index.js";
import { configProvider } from "./config.js";
import { root } from "./fs.js";
import studio from "./studio.js";
import { whenStudioReady } from "../ready.js";

/** @import { Challenge } from "../challenges/index.js" */
/** @import { ChallengeProgress } from "../types.ts" */

const PROGRESS_FILE = "challenges.json";

export default defineController({
  name: "studioChallenges",

  props: {
    progress: /** @type {ChallengeProgress} */ ({ started: {}, completed: {} }),
    starting: "",
  },

  async load() {
    if (!(await whenStudioReady()).ready) return;
    const record = /** @type {Record<string, unknown> | null} */ (await configProvider.read(PROGRESS_FILE));
    if (record === null) return;
    this.progress = {
      started: /** @type {Record<string, unknown>} */ (record.started) || {},
      completed: /** @type {Record<string, unknown>} */ (record.completed) || {},
    };
  },

  async _save() {
    await configProvider.write(PROGRESS_FILE, this.progress);
    await configProvider.flush();
  },

  /** @param {string} id */
  isStarted(id) {
    return !!this.progress.started[id];
  },

  /** @param {string} id */
  isCompleted(id) {
    return !!this.progress.completed[id];
  },

  /**
   * Scaffold the challenge's template when it has one, write its brief into the
   * workspace, and record the start.
   * @param {Challenge} challenge
   * @returns {Promise<string>}
   */
  async start(challenge) {
    if (this.starting || !challenge) return "";
    this.starting = challenge.id;
    try {
      let slug = "";
      if (challenge.templateId) {
        const made = await studio.createProject({ name: challenge.title, templateId: challenge.templateId, inputs: challenge.presetInputs || {}, open: true })
          .catch((/** @type {unknown} */ e) => ({ ok: false, slug: "", errors: [e instanceof Error ? e.message : String(e)] }));
        if (!made.ok) return made.errors?.join("; ") || "Could not start.";
        slug = made.slug;
      }
      try {
        await files.write(`${root()}/challenges/${challenge.id}.md`, briefMarkdown(challenge));
      } catch {}
      this.progress = {
        ...this.progress,
        started: { ...this.progress.started, [challenge.id]: { startedAt: new Date().toISOString(), projectSlug: slug } },
      };
      await this._save();
      return "";
    } finally {
      this.starting = "";
    }
  },

  /** @param {string} id */
  async complete(id) {
    this.progress = { ...this.progress, completed: { ...this.progress.completed, [id]: new Date().toISOString() } };
    await this._save();
  },
});
