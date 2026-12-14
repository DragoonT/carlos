/**
 * The delivery unit's data: practice takes and scripts under the host's root,
 * the drills they belong to and the analysis that turns a recording into a
 * transcript, metrics and script alignment. Views bind `takes` and `scripts`
 * with `sync: "delivery"` and dispatch here.
 */
import { defineController } from "@lightstart/light/controller";
import { contentChanged } from "../../../host/signals.js";
import { DRILLS, byId, userScriptToDrill } from "../drills/index.js";
import { analyzeTake, createTake } from "../lib/pipeline.js";
import { critiqueTake } from "../lib/critique.js";
import {
  getScript,
  getTake,
  listScripts,
  listTakes,
  saveScript as persistScript,
  deleteScript as removeScript,
  saveTake,
} from "../lib/store.js";
import { hearTranscribe, transcribeTake, transcriptOfHash } from "../seams.js";
import { takeAnalyzed, takeSaved } from "../signals.js";

/** @import { Drill, Script, Take } from "../types.ts" */

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {string} */
const textOf = (value) => (typeof value === "string" ? value : "");

export const createDelivery = defineController({
  name: "delivery",

  props: {
    takes: /** @type {Take[]} */ ([]),
    scripts: /** @type {Script[]} */ ([]),
    analyzing: /** @type {Record<string, boolean>} */ ({}),
    note: "",
  },

  /** @type {Map<string, string>} */
  _jobs: new Map(),

  connected() {
    const refresh = () => this.refresh().catch(() => {});
    this.$own([
      takeSaved.on(refresh),
      takeAnalyzed.on(refresh),
      contentChanged.on(refresh),
      hearTranscribe((value) => this._heardTranscribe(value)),
    ]);
    return refresh();
  },

  /** @returns {Promise<Take[]>} */
  async refresh() {
    const [takes, scripts] = await Promise.all([listTakes(), listScripts()]);
    this.takes = takes;
    this.scripts = scripts;
    return takes;
  },

  /** @returns {Take[]} */
  listTakes() {
    return this.takes;
  },

  /** @returns {Take[]} */
  history() {
    return this.takes;
  },

  /** @param {string} id @returns {Promise<Take | null>} */
  getTake(id) {
    return getTake(id);
  },

  /** @param {string} id @returns {Promise<Script | null>} */
  getScript(id) {
    return getScript(id);
  },

  /** @returns {Script[]} */
  listScripts() {
    return this.scripts;
  },

  /** @returns {Drill[]} */
  drills() {
    return [...DRILLS, ...this.scripts.map(userScriptToDrill)];
  },

  /** @returns {Array<{ id: string, label: string, icon: string }>} */
  categories() {
    return DRILLS.reduce((/** @type {Array<{ id: string, label: string, icon: string }>} */ out, drill) => {
      if (!out.some((entry) => entry.id === drill.category)) out.push({ id: drill.category, label: drill.category, icon: "mic" });
      return out;
    }, []);
  },

  /**
   * A drill by id: a built-in or a saved script.
   * @param {string} id
   * @returns {Promise<Drill | null>}
   */
  async drill(id) {
    if (byId[id]) return byId[id];
    if (id.startsWith("script:")) {
      const row = await getScript(id.slice(7));
      return row ? userScriptToDrill(row) : null;
    }
    return null;
  },

  /** The drill to practise today: the first one without a take today. */
  todayDrill() {
    const today = new Date().toDateString();
    const practiced = new Set(
      this.takes.filter((take) => new Date(take.createdAt).toDateString() === today).map((take) => take.drillId),
    );
    return this.drills().find((drill) => !practiced.has(drill.id)) || DRILLS[0];
  },

  /** The last take's drill, so a command records where the creator left off. */
  async currentDrillUri() {
    const last = this.takes[0];
    const drill = last?.drillId ? await this.drill(last.drillId) : null;
    return `delivery://drill/${drill ? drill.id : DRILLS[0].id}`;
  },

  /**
   * Record a take and ask the host to transcribe it.
   * @param {{ blob: Blob, ext: string, drill: Drill, source?: string, durationSec?: number }} args
   * @returns {Promise<string>}
   */
  async record(args) {
    const id = await createTake(args);
    await this.refresh();
    const take = await getTake(id);
    if (take) await this._requestTranscription(take);
    return id;
  },

  /**
   * Ask again for a take's transcript.
   * @param {string} id
   * @returns {Promise<Take | null>}
   */
  async analyze(id) {
    const take = await getTake(id);
    if (!take) return null;
    await this._requestTranscription(take);
    return getTake(id);
  },

  /**
   * @param {Take} take
   * @returns {Promise<void>}
   */
  async _requestTranscription(take) {
    this.note = "";
    this.analyzing = { ...this.analyzing, [take.id]: true };
    try {
      const answer = await transcribeTake({ hash: take.audioHash || "", take });
      const hash = textOf(answer.hash) || take.audioHash || "";
      if (hash !== take.audioHash) {
        await saveTake({ ...take, audioHash: hash });
      }
      if (!answer.id) {
        this.note = textOf(answer.reason) || "Transcription is not available here.";
        this.analyzing = { ...this.analyzing, [take.id]: false };
        return;
      }
      this._jobs.set(hash, take.id);
    } catch (error) {
      this.note = error instanceof Error ? error.message : String(error);
      this.analyzing = { ...this.analyzing, [take.id]: false };
    }
  },

  /** @param {unknown} value */
  async _heardTranscribe(value) {
    const job = objectOf(value);
    const hash = textOf(job["hash"]);
    const id = this._jobs.get(hash);
    if (!id) return;
    const state = textOf(job["state"]);
    if (state === "done") {
      this._jobs.delete(hash);
      const transcript = await transcriptOfHash(hash);
      if (!transcript || !Array.isArray(transcript.words) || transcript.words.length === 0) {
        this.note = "The library did not return a transcript for this take. Transcription or its words are not available to Coach.";
        this.analyzing = { ...this.analyzing, [id]: false };
        return;
      }
      try {
        await analyzeTake(id, transcript);
      } catch (error) {
        this.note = error instanceof Error ? error.message : String(error);
      }
      this.analyzing = { ...this.analyzing, [id]: false };
      return;
    }
    if (state === "failed") {
      this._jobs.delete(hash);
      this.note = textOf(job["reason"]) || "Transcription failed.";
      this.analyzing = { ...this.analyzing, [id]: false };
    }
  },

  /** @param {string} id @param {string} [tone] */
  async critique(id, tone = "coach") {
    const result = await critiqueTake({ takeId: id, tone });
    await this.refresh();
    return result;
  },

  /** @param {Script} script @returns {Promise<Script>} */
  async saveScript(script) {
    const now = new Date().toISOString();
    const record = { ...script, updatedAt: now, createdAt: script.createdAt || now };
    await persistScript(record);
    await this.refresh();
    return record;
  },

  /** @param {string} id */
  async deleteScript(id) {
    await removeScript(id);
    await this.refresh();
  },
});

export default createDelivery;
