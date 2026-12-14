/**
 * @file Audio's state: the projects, the one open, its transcript and selected words, its cuts,
 * gain and noise reduction, the transcription of an imported sound, and the export of a render
 * into `renders/<date>.wav`. A word selection and Delete make a cut; the cuts are what the
 * render skips and what the waveform hatches. The pages and the player live in the views.
 */

import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { registerTools } from "@lightstart/webmcp";
import {
  cutsFromSelection,
  effectiveDuration,
  fillerIndexes,
  gainPercent,
  newAudio,
  renderDate,
  renderTime,
  sourcePathOf,
  summaryOf,
  uniqueSlug,
  withCuts,
} from "../lib/audio.js";
import { renderToWav } from "../lib/render.js";
import { connectHost, hearTranscribe, itemByPath, pickMedia, transcribe, transcriptOf, wordsOf } from "../lib/host.js";
import { audioTools } from "../lib/tools.js";

/** @import { Audio, Cut, Word } from "@carlos/studio/format/audio.js" */
/** @import { Repo } from "../lib/repo.js" */

/** A row in the project list. */
/** @typedef {{ slug: string, name: string, duration: number, source: number, cuts: number, updated: number }} Row */
/** @typedef {{ id: string, hash: string, state: string, pct: number, reason?: string }} Job */

class AudioController extends Controller {
  /** @type {import("@lightstart/light/signals").Signal<Row[]>} */
  rows = signal(/** @type {Row[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<Audio | null>} */
  current = signal(/** @type {Audio | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<Word[]>} */
  transcript = signal(/** @type {Word[]} */ ([]));
  /** The indexes of the selected words. @type {import("@lightstart/light/signals").Signal<number[]>} */
  selection = signal(/** @type {number[]} */ ([]));
  /** The transcription job under the waveform, when one runs. @type {import("@lightstart/light/signals").Signal<Job | null>} */
  job = signal(/** @type {Job | null} */ (null));
  /** A line under the bar after an action. @type {import("@lightstart/light/signals").Signal<{ key: string, name?: string, path?: string } | null>} */
  note = signal(/** @type {{ key: string, name?: string, path?: string } | null} */ (null));
  /** Where the last render was written. @type {import("@lightstart/light/signals").Signal<string>} */
  exported = signal("");
  /** Whether a render is running. @type {import("@lightstart/light/signals").Signal<boolean>} */
  exporting = signal(false);
  /** Whether the first read is done. @type {import("@lightstart/light/signals").Signal<boolean>} */
  ready = signal(false);
  /** How many cuts an Undo can restore. @type {import("@lightstart/light/signals").Signal<number>} */
  undoDepth = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);
  /** The first clip, the one the waveform and the chain edit. @type {import("@lightstart/light/signals").Computed<import("@carlos/studio/format/audio.js").Clip | null>} */
  clip = computed(() => this.current.value?.clips[0] ?? null);
  /** The cuts the project keeps. @type {import("@lightstart/light/signals").Computed<Cut[]>} */
  cuts = computed(() => this.current.value?.cuts ?? []);
  /** The duration left after the cuts. @type {import("@lightstart/light/signals").Computed<number>} */
  duration = computed(() => effectiveDuration(this.current.value?.duration ?? 0, this.cuts.value));
  /** The filler words' indexes. @type {import("@lightstart/light/signals").Computed<number[]>} */
  fillers = computed(() => fillerIndexes(this.transcript.value));
  /** The first clip's gain as a percentage. @type {import("@lightstart/light/signals").Computed<number>} */
  gain = computed(() => gainPercent(this.clip.value));
  /** The noise reduction's strength as a percentage. @type {import("@lightstart/light/signals").Computed<number>} */
  noiseStrength = computed(() => Math.round((this.current.value?.noise.strength ?? 0.5) * 100));

  /** @type {Repo | null} */
  _repo = null;
  /** @type {Cut[][]} */
  _undo = [];

  constructor() {
    super("audio");
  }

  connected() {
    this.$own(registerTools(audioTools(this)));
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    this.$own(hearTranscribe((value) => this._heardTranscribe(value)));
    return this.refresh();
  }

  /** @returns {Promise<Repo>} */
  async repo() {
    if (this._repo === null) this._repo = (await connectHost()).repo;
    return this._repo;
  }

  /** Read the list again. @returns {Promise<void>} */
  async refresh() {
    const repo = await this.repo();
    const list = await repo.list();
    this.rows.value = list.map(({ audio }) => summaryOf(audio));
    this.ready.value = true;
    const current = this.current.value;
    if (current !== null && !list.some((entry) => entry.slug === current.slug)) {
      this.current.value = null;
      this.transcript.value = [];
      this.selection.value = [];
    }
  }

  /**
   * Open a project by its slug.
   * @param {string} slug
   * @returns {Promise<Audio | null>}
   */
  async open(slug) {
    const repo = await this.repo();
    const audio = await repo.load(slug);
    this.current.value = audio;
    this.transcript.value = [];
    this.selection.value = [];
    this.job.value = null;
    this.exported.value = "";
    this.note.value = null;
    this._undo = [];
    this.undoDepth.value = 0;
    if (audio === null) return null;
    const words = await repo.transcript(slug);
    if (words !== null && words.length > 0) this.transcript.value = words;
    else await this._loadLibraryTranscript(audio);
    return audio;
  }

  close() {
    this.current.value = null;
    this.transcript.value = [];
    this.selection.value = [];
    this.job.value = null;
    this.exported.value = "";
    this.note.value = null;
    this._undo = [];
    this.undoDepth.value = 0;
  }

  /**
   * Make a new, empty project for a recording.
   * @param {string} [name]
   * @returns {Promise<Audio>}
   */
  async create(name = "Recording " + renderDate() + " " + renderTime().slice(0, 2) + "." + renderTime().slice(2, 4)) {
    const taken = this.rows.value.map((row) => row.slug);
    const audio = newAudio(name, { slug: uniqueSlug(name, taken) });
    const repo = await this.repo();
    await repo.save(audio);
    await this.refresh();
    await this.open(audio.slug);
    return audio;
  }

  /**
   * Import the picker's sounds as projects, copying each into its own folder.
   * @returns {Promise<Audio | null>}
   */
  async importLibrary() {
    const items = await pickMedia();
    if (items.length === 0) {
      this.note.value = { key: "audio.note.noPicker" };
      return null;
    }
    const repo = await this.repo();
    const taken = new Set(this.rows.value.map((row) => row.slug));
    /** @type {Audio | null} */
    let first = null;
    for (const item of items) {
      if (item["kind"] !== undefined && item["kind"] !== "audio" && item["kind"] !== "video") continue;
      const name = String(item["title"] ?? item["name"] ?? "Imported sound");
      const file = String(item["name"] ?? "source");
      const ext = /\.([a-z0-9]+)$/i.exec(file)?.[1]?.toLowerCase() ?? "bin";
      const url = typeof item["url"] === "string" ? item["url"] : "";
      if (url === "") continue;
      const slug = uniqueSlug(name, taken);
      taken.add(slug);
      let blob = null;
      try {
        blob = await (await fetch(url)).blob();
      } catch {
        continue;
      }
      const src = await repo.writeSource(slug, "source." + ext, blob);
      const duration = typeof item["duration"] === "number" && item["duration"] > 0 ? item["duration"] : 3000;
      const hash = typeof item["hash"] === "string" ? item["hash"] : "";
      const audio = newAudio(name, {
        slug,
        duration,
        clips: [{ id: "clip-1", src, start: 0, duration, trimStart: 0, gain: 1, ...(hash.length > 0 ? { extensions: { hash } } : {}) }],
      });
      await repo.save(audio);
      if (first === null) first = audio;
    }
    await this.refresh();
    if (first !== null) await this.open(first.slug);
    return first;
  }

  /**
   * Keep a recording in the open project, replacing its clip, and let the library know through the
   * write.
   * @param {Blob} blob
   * @param {number} duration
   * @param {string} [ext]
   * @returns {Promise<boolean>}
   */
  async addRecording(blob, duration, ext = "webm") {
    const current = this.current.value;
    if (current === null) return false;
    const repo = await this.repo();
    const src = await repo.writeSource(current.slug, "recording." + ext, blob);
    const length = Math.max(1, Math.round(duration));
    current.clips = [{ id: "clip-1", src, start: 0, duration: length, trimStart: 0, gain: 1 }];
    current.duration = length;
    current.cuts = [];
    this.transcript.value = [];
    this.selection.value = [];
    this._undo = [];
    this.undoDepth.value = 0;
    await this._save(current);
    await this._loadLibraryTranscript(current);
    return true;
  }

  /**
   * Read the transcript of the project's source from the library, asking it to transcribe a sound
   * that has none, and showing the job's progress until it is done.
   * @param {Audio} audio
   * @returns {Promise<void>}
   */
  async _loadLibraryTranscript(audio) {
    const clip = audio.clips[0];
    if (clip === undefined) return;
    const repo = await this.repo();
    if (this.transcript.value.length > 0) return;
    const fromProject = await repo.transcript(audio.slug);
    if (fromProject !== null && fromProject.length > 0) {
      this.transcript.value = fromProject;
      return;
    }
    let hash = typeof clip.extensions?.["hash"] === "string" ? String(clip.extensions["hash"]) : "";
    let item = null;
    for (let attempt = 0; attempt < 3 && item === null; attempt += 1) {
      item = await itemByPath(sourcePathOf(clip.src));
      if (item === null) await new Promise((resolve) => setTimeout(resolve, 200));
    }
    if (item !== null && typeof item["hash"] === "string") {
      hash = item["hash"];
      clip.extensions = { ...clip.extensions, hash };
    }
    if (hash === "") return;
    const words = wordsOf(await transcriptOf(hash));
    if (words.length > 0) {
      this.transcript.value = words;
      return;
    }
    const id = await transcribe(hash);
    if (id !== null) this.job.value = { id, hash, state: "queued", pct: 0 };
    else this.note.value = { key: "audio.note.noEngine" };
  }

  /** @param {unknown} value */
  _heardTranscribe(value) {
    const record = typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {};
    const current = this.current.value;
    const job = this.job.value;
    if (current === null || job === null) return;
    if (record["hash"] !== job.hash) return;
    const next = /** @type {Job} */ ({
      id: typeof record["id"] === "string" ? record["id"] : job.id,
      hash: job.hash,
      state: typeof record["state"] === "string" ? record["state"] : job.state,
      pct: typeof record["pct"] === "number" ? record["pct"] : job.pct,
      ...(typeof record["reason"] === "string" ? { reason: record["reason"] } : {}),
    });
    this.job.value = next;
    if (next.state === "done") void this._finishTranscription(next.hash);
    if (next.state === "failed") this.note.value = { key: "audio.note.transcribeFailed" };
  }

  /** @param {string} hash */
  async _finishTranscription(hash) {
    const words = wordsOf(await transcriptOf(hash));
    if (words.length > 0) {
      this.transcript.value = words;
      this.job.value = null;
    }
  }

  /** The open project's source bytes, for the waveform and the player. @returns {Promise<Blob | null>} */
  async sourceBlob() {
    const clip = this.clip.value;
    if (clip === null) return null;
    const repo = await this.repo();
    return await repo.readSource(clip.src);
  }

  /**
   * Select a word, or extend the selection to it.
   * @param {number} index
   * @param {boolean} [extend]
   */
  selectWord(index, extend = false) {
    const selection = this.selection.value;
    if (extend && selection.length > 0) {
      const from = selection[0];
      const start = Math.min(from, index);
      const end = Math.max(from, index);
      this.selection.value = Array.from({ length: end - start + 1 }, (_, offset) => start + offset);
      return;
    }
    this.selection.value = selection.length === 1 && selection[0] === index ? [] : [index];
  }

  clearSelection() {
    this.selection.value = [];
  }

  /**
   * Cut the selected words out. Answers false when nothing was selected.
   * @returns {Promise<boolean>}
   */
  async deleteSelection() {
    const current = this.current.value;
    if (current === null || this.selection.value.length === 0) return false;
    const added = cutsFromSelection(this.transcript.value, this.selection.value);
    if (added.length === 0) return false;
    this._remember(current.cuts);
    current.cuts = withCuts(current.cuts, added);
    this.selection.value = [];
    await this._save(current);
    return true;
  }

  /**
   * Cut every filler word out.
   * @returns {Promise<number>}
   */
  async removeFillers() {
    const current = this.current.value;
    const indexes = this.fillers.value;
    if (current === null || indexes.length === 0) return 0;
    const added = cutsFromSelection(this.transcript.value, indexes);
    if (added.length === 0) return 0;
    this._remember(current.cuts);
    current.cuts = withCuts(current.cuts, added);
    this.selection.value = [];
    await this._save(current);
    return added.length;
  }

  /** Restore the cuts before the last cut. @returns {Promise<boolean>} */
  async undo() {
    const current = this.current.value;
    const previous = this._undo.pop();
    this.undoDepth.value = this._undo.length;
    if (current === null || previous === undefined) return false;
    current.cuts = previous;
    await this._save(current);
    return true;
  }

  /** @param {Cut[]} cuts */
  _remember(cuts) {
    this._undo.push(cuts.map((cut) => ({ ...cut })));
    this.undoDepth.value = this._undo.length;
  }

  /**
   * Set the first clip's gain from a percentage.
   * @param {number} value
   * @returns {Promise<void>}
   */
  async setGain(value) {
    const current = this.current.value;
    if (current === null) return;
    const gain = Math.min(2, Math.max(0, value / 100));
    current.clips = current.clips.map((clip) => ({ ...clip, gain }));
    await this._save(current);
  }

  /**
   * Turn noise reduction on or off.
   * @param {boolean} on
   * @returns {Promise<void>}
   */
  async setNoiseOn(on) {
    const current = this.current.value;
    if (current === null) return;
    current.noise = { ...current.noise, on };
    await this._save(current);
  }

  /**
   * Set noise reduction's strength from a percentage.
   * @param {number} value
   * @returns {Promise<void>}
   */
  async setNoiseStrength(value) {
    const current = this.current.value;
    if (current === null) return;
    current.noise = { ...current.noise, strength: Math.min(1, Math.max(0, value / 100)) };
    await this._save(current);
  }

  /**
   * Render the project to WAV in `renders/<date>.wav` and answer its path.
   * @returns {Promise<string>}
   */
  async export() {
    const current = this.current.value;
    if (current === null || this.exporting.value) return "";
    this.exporting.value = true;
    this.exported.value = "";
    try {
      const repo = await this.repo();
      /** @type {Map<string, Blob>} */
      const sources = new Map();
      for (const clip of current.clips) {
        const blob = await repo.readSource(clip.src);
        if (blob !== null) sources.set(clip.src, blob);
      }
      if (sources.size === 0) {
        this.note.value = { key: "audio.note.noSource" };
        return "";
      }
      const name = renderDate() + "-" + renderTime() + ".wav";
      const { bytes } = await renderToWav(current, { sources });
      const path = await repo.writeRender(current.slug, name, bytes);
      this.exported.value = path;
      this.note.value = { key: "audio.note.exported", path };
      return path;
    } finally {
      this.exporting.value = false;
    }
  }

  /**
   * Write the render and answer its path, for Video to pick up from the library.
   * @returns {Promise<string>}
   */
  async sendToVideo() {
    const path = await this.export();
    if (path !== "") this.note.value = { key: "audio.note.sent", path };
    return path;
  }

  /** @param {Audio} audio */
  async _save(audio) {
    audio.updated = Date.now();
    const repo = await this.repo();
    await repo.save(audio);
    this.current.value = { ...audio };
    await this.refresh();
  }
}

export default new AudioController();
