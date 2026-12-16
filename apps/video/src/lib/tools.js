/**
 * @file Video's WebMCP tools: the projects, one project's layers and size, making a project and
 * rendering it, and the edits, transcript reads and history over Studio's core.
 */
import T from "@lightstart/light/types";
import { history as studioHistory } from "@carlos/studio/host/index.js";
import { library as studioLibrary } from "@carlos/studio/controllers/library.js";
import { projectFile as studioProjectFile, projectUri } from "@carlos/studio/timeline/ops.js";
import { fsPath } from "@carlos/studio/controllers/snapshots.js";
import { resourceReverted } from "@carlos/studio/timeline/reverted.js";
import { markEdit } from "@carlos/studio/lib/edit-marks.js";
import {
  addText,
  cutRange,
  cutWords,
  duckUnderVoice,
  findMoments,
  moveClip,
  reframe,
  removeFillers,
  setVolume,
  splitAt,
  tightenPauses,
  trimClip,
  wordsToRanges,
} from "@carlos/studio/lib/edits/index.js";

/** @import { StudioProject, Timeline } from "@carlos/studio/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ listProjects: (options?: { kinds?: string[] }) => Promise<StudioProject[]>, readProject: (options: { slug: string }) => Promise<{ slug: string, project: StudioProject, timeline: Timeline | null }>, createProject: (options: { name: string, kind: string, templateId?: string, format?: string }) => Promise<{ slug: string, kind?: string, ok?: boolean }>, startProjectRender: (options: { slug: string }) => { id: string, slug?: string, started?: boolean }, renderStatus: (slug: string) => Promise<{ rendering?: string | null, renders?: Array<{ id: string, [key: string]: unknown }> }>, writeTimeline: (options: { slug: string, timeline: Timeline }) => Promise<unknown> | unknown, deleteProject: (slug: string) => Promise<unknown> | unknown }} VideoSource */

/** @typedef {{ id: number, label: string, author: string, task: string | null, summary: unknown, time: number }} HistoryStep */
/** @typedef {{ loadHistory: (path: string) => Promise<unknown>, saveHistory: (path: string) => Promise<unknown>, snapshot: (paths: readonly string[], label: string, fn: () => unknown, meta: { author: string, task: string | null, summary: unknown }) => Promise<unknown>, steps: () => HistoryStep[], undo: () => Promise<boolean>, redo: () => Promise<boolean>, undoSince: (id: number) => Promise<number>, undoTask: (task: string) => Promise<number> }} History */
/** @typedef {{ libraryHashFromUri: (uri: string) => string | null, readTranscript: (hashOrUri: string) => Promise<{ words?: Array<{ text: string, start: number, end: number }> } | null> }} Library */
/** @typedef {{ emit: (event: { uri: string }) => void }} Reverted */
/** @typedef {(slug: string, file: string) => string} ProjectFile */
/** @typedef {{ history?: History, library?: Library, projectFile?: ProjectFile, reverted?: Reverted, reload?: (slug: string) => Promise<boolean>, toPath?: (uri: string) => string }} VideoToolsDeps */
/** @typedef {{ words: Array<{ text: string, start: number, end: number }> }} Transcript */

/** @type {string | null} */
let acting = null;

/**
 * Set the Carlos task whose edits the tools record: while set, edits are by "carlos" with that task;
 * null returns them to "tool".
 * @param {string | null} task
 */
export const setActing = (task) => {
  acting = task === null || task === undefined || task === "" ? null : String(task);
};

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const requiredString = (fields, key) => {
  const value = stringAt(fields, key).trim();
  if (value.length === 0) throw new Error(`${key} is required`);
  return value;
};

/** @param {Record<string, unknown>} fields @param {string} key @returns {number} */
const requiredNumber = (fields, key) => {
  const value = fields[key];
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`${key} must be a number`);
  return value;
};

/** @param {Record<string, unknown>} fields @param {string} key @returns {number | undefined} */
const optionalNumber = (fields, key) => {
  const value = fields[key];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`${key} must be a number`);
  return value;
};

/** @param {number} seconds @returns {number} */
const secondsToMs = (seconds) => Math.round(seconds * 1000);

/** @param {number} ms @returns {string} */
const timeLabel = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

/** @param {Timeline | null} timeline @returns {number} */
const durationOf = (timeline) => {
  const duration = timeline?.meta?.duration;
  return typeof duration === "number" && Number.isFinite(duration) ? duration : 0;
};

/** @param {Timeline | null} timeline @returns {Array<{ id: string, type: string, start: number, duration: number, text?: string }>} */
const layersOf = (timeline) =>
  (timeline?.layers ?? []).map((layer) => ({
    id: layer.id,
    type: layer.type,
    start: layer.start ?? 0,
    duration: layer.duration ?? 0,
    ...(typeof /** @type {{ text?: unknown }} */ (layer).text === "string" ? { text: /** @type {{ text: string }} */ (layer).text } : {}),
  }));

/** @param {StudioProject} project @returns {{ slug: string, name: string, kind: string, updatedAt: string | null }} */
const rowOf = (project) => ({
  slug: project.slug,
  name: project.name,
  kind: project.kind || "video",
  updatedAt: project.updatedAt ?? null,
});

/** @param {Timeline} timeline @param {string} id @returns {Timeline["layers"][number] | undefined} */
const layerOf = (timeline, id) => (timeline.layers ?? []).find((layer) => layer && layer.id === id);

/** @typedef {{ startMs: number, endMs: number }} MarkRange */

const PAUSE_MARK_MS = 120;

/** @param {Timeline["layers"][number] | undefined} layer @returns {MarkRange[]} */
const clipSpan = (layer) => {
  if (!layer) return [];
  const startMs = Number(layer.start) || 0;
  const span = layer.type === "audio"
    ? layer.out != null ? Number(layer.out) - (Number(layer.in) || 0) : Number(layer.duration) || 0
    : Number(layer.duration) || 0;
  return span > 0 ? [{ startMs, endMs: startMs + span }] : [];
};

/**
 * The timeline ranges for an edit's marks, from its summary and resulting timeline.
 * @param {string} label @param {unknown} rawSummary @param {Timeline} timeline @returns {MarkRange[]}
 */
const rangesFromSummary = (label, rawSummary, timeline) => {
  const summary = fieldsOf(rawSummary);
  if (label === "tighten_pauses") {
    const pauses = Array.isArray(summary["pauses"]) ? summary["pauses"] : [];
    return pauses.flatMap((raw) => {
      const at = Number(fieldsOf(raw)["at"]);
      return Number.isFinite(at) ? [{ startMs: at, endMs: at + PAUSE_MARK_MS }] : [];
    });
  }
  if (label === "split_at") {
    const clips = Array.isArray(summary["clips"]) ? summary["clips"] : [];
    return clips.flatMap((raw) => {
      const pair = fieldsOf(raw);
      const ids = [pair["clipId"], pair["newClipId"]].filter((id) => typeof id === "string");
      return ids.flatMap((id) => clipSpan(layerOf(timeline, String(id))));
    });
  }
  if (label === "trim_clip" || label === "move_clip" || label === "set_volume" || label === "add_text") {
    const clipId = typeof summary["clipId"] === "string" ? summary["clipId"] : "";
    return clipId ? clipSpan(layerOf(timeline, clipId)) : [];
  }
  return [];
};

/**
 * The relative ranges of transcript word indexes on the timeline, merged.
 * @param {Transcript} transcript @param {Timeline["layers"][number]} clip @param {unknown} rawIndexes @returns {MarkRange[]}
 */
const rangesForIndexes = (transcript, clip, rawIndexes) => {
  const indexes = Array.isArray(rawIndexes) ? rawIndexes.filter((index) => Number.isInteger(index)) : [];
  const sorted = [...new Set(indexes)].sort((a, b) => a - b);
  /** @type {MarkRange[]} */
  const ranges = [];
  for (let index = 0; index < sorted.length;) {
    let end = index;
    while (end + 1 < sorted.length && sorted[end + 1] === sorted[end] + 1) end += 1;
    ranges.push(...wordsToRanges(transcript, clip, { from: sorted[index], to: sorted[end] }));
    index = end + 1;
  }
  ranges.sort((a, b) => a.startMs - b.startMs);
  /** @type {MarkRange[]} */
  const merged = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range.startMs <= last.endMs) last.endMs = Math.max(last.endMs, range.endMs);
    else merged.push({ ...range });
  }
  return merged;
};

/**
 * Video's tools: list, describe, make, render, the transcript and history reads, the edits, the
 * history moves and delete.
 * @param {VideoSource} video
 * @param {VideoToolsDeps} [deps]
 * @returns {Tool[]}
 */
export const videoTools = (video, deps = {}) => {
  const history = deps.history ?? /** @type {History} */ (/** @type {unknown} */ (studioHistory));
  const library = deps.library ?? /** @type {Library} */ (/** @type {unknown} */ (studioLibrary));
  const projectFile = deps.projectFile ?? /** @type {ProjectFile} */ (/** @type {unknown} */ (studioProjectFile));
  const reverted = deps.reverted ?? /** @type {Reverted} */ (/** @type {unknown} */ (resourceReverted));
  const reload = deps.reload ?? (async () => false);
  const toPath = deps.toPath ?? (deps.projectFile === undefined ? fsPath : (/** @type {string} */ uri) => uri);

  /** @type {Map<string, string>} */
  const renders = new Map();
  /** @type {Set<string>} */
  const loaded = new Set();

  /** @param {string} id @returns {Promise<string | null>} */
  const slugOfRender = async (id) => {
    const known = renders.get(id);
    if (known !== undefined) return known;
    for (const project of await video.listProjects({ kinds: ["video"] })) {
      const status = await video.renderStatus(project.slug);
      if (status.rendering === id || (status.renders ?? []).some((render) => render.id === id)) return project.slug;
    }
    return null;
  };

  /** @param {string} slug @returns {Promise<void>} */
  const ready = async (slug) => {
    if (loaded.has(slug)) return;
    loaded.add(slug);
    try {
      await history.loadHistory(toPath(projectFile(slug, "history.json")));
    } catch {}
  };

  /** What a tool wrote reaches an open editor before anything reads the project again; a closed one reloads when opened. @param {string} slug */
  const written = async (slug) => {
    if (!(await reload(slug))) reverted.emit({ uri: projectUri(slug) });
  };

  /** @param {string} slug @returns {string} */
  const timelinePath = (slug) => projectFile(slug, "timeline.json");
  /** @param {string} slug @returns {string} */
  const historyPath = (slug) => toPath(projectFile(slug, "history.json"));

  /** @param {string} slug @returns {Promise<Timeline>} */
  const readTimeline = async (slug) => {
    const data = await video.readProject({ slug });
    if (!data.timeline) throw new Error(`project "${slug}" has no timeline`);
    return data.timeline;
  };

  /**
   * The transcript of a clip's library source, or no words when it has none.
   * @param {Timeline["layers"][number]} layer @returns {Promise<Transcript>}
   */
  const transcriptOf = async (layer) => {
    const src = typeof /** @type {{ src?: unknown }} */ (layer).src === "string" ? /** @type {{ src: string }} */ (layer).src : "";
    const hash = src.length > 0 ? library.libraryHashFromUri(src) : null;
    if (!hash) return { words: [] };
    const transcript = await library.readTranscript(hash);
    return transcript && Array.isArray(transcript.words)
      ? { words: transcript.words.map((word) => ({ text: String(word.text), start: Number(word.start), end: Number(word.end) })) }
      : { words: [] };
  };

  /**
   * Pick the clip named, or the first video or audio layer whose library source has transcript words.
   * @param {Timeline} timeline @param {string} clipId @returns {Promise<{ layer: Timeline["layers"][number], transcript: Transcript }>}
   */
  const pickClip = async (timeline, clipId) => {
    if (clipId.length > 0) {
      const layer = layerOf(timeline, clipId);
      if (!layer) throw new Error(`no clip with id "${clipId}"`);
      return { layer, transcript: await transcriptOf(layer) };
    }
    for (const layer of timeline.layers ?? []) {
      if (!layer || (layer.type !== "video" && layer.type !== "audio")) continue;
      const transcript = await transcriptOf(layer);
      if (transcript.words.length > 0) return { layer, transcript };
    }
    throw new Error("no clip with a transcript in this project");
  };

  /**
   * Run a pure edit on the project's timeline as one history step, save the history and reload any
   * open editor. `build` answers the edit's `{ timeline, summary }`.
   * @param {string} slug @param {string} label @param {(timeline: Timeline) => { timeline: Timeline, summary: unknown, ranges?: MarkRange[] } | Promise<{ timeline: Timeline, summary: unknown, ranges?: MarkRange[] }>} build
   */
  const edit = async (slug, label, build) => {
    await ready(slug);
    const timeline = await readTimeline(slug);
    const beforeMs = durationOf(timeline);
    const result = await build(timeline);
    const afterMs = durationOf(result.timeline);
    const task = acting;
    const author = task !== null ? "carlos" : "tool";
    const path = timelinePath(slug);
    await history.snapshot([toPath(path)], label, () => video.writeTimeline({ slug, timeline: result.timeline }), {
      author,
      task,
      summary: result.summary,
    });
    await history.saveHistory(historyPath(slug));
    await written(slug);
    const ranges = result.ranges ?? rangesFromSummary(label, result.summary, result.timeline);
    markEdit({ ranges, label, by: author });
    const step = history.steps().at(-1);
    const undo = step === undefined ? {} : { undo: { tool: "undo_changes", input: { slug, since: step.id } } };
    return { changed: label, before: timeLabel(beforeMs), after: timeLabel(afterMs), summary: result.summary, ...undo };
  };

  return [
    {
      name: "list_projects",
      title: "List video projects",
      description: "List the person's video projects, newest first.",
      input: {},
      annotations: { readOnly: true },
      execute: async () => ({ projects: (await video.listProjects({ kinds: ["video"] })).map(rowOf) }),
    },
    {
      name: "describe_project",
      title: "Describe a video project",
      description: "Read a video project's layers, duration and canvas size by its slug.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        const data = await video.readProject({ slug });
        const meta = data.timeline?.meta;
        return {
          slug: data.slug,
          name: data.project.name,
          kind: data.project.kind || "video",
          duration: meta?.duration ?? 0,
          size: { width: meta?.width ?? 0, height: meta?.height ?? 0 },
          layers: layersOf(data.timeline),
        };
      },
    },
    {
      name: "make_project",
      title: "Make a video project",
      description: "Create a video project, blank or from a template, and answer its slug.",
      input: { name: T.string({ required: true }), template: T.string(), format: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const template = stringAt(fields, "template").trim();
        const format = stringAt(fields, "format").trim();
        const made = await video.createProject({
          name: stringAt(fields, "name").trim(),
          kind: "video",
          ...(template.length > 0 ? { templateId: template } : {}),
          ...(format.length > 0 ? { format } : {}),
        });
        return { slug: made.slug, kind: made.kind || "video", ok: made.ok !== false };
      },
    },
    {
      name: "render",
      title: "Render a video",
      description: "Start rendering a video project in the app; it runs in the background and takes time. Answer its render id and poll render_status for completion.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        const started = video.startProjectRender({ slug });
        renders.set(started.id, slug);
        return { id: started.id, slug, started: started.started !== false };
      },
    },
    {
      name: "render_status",
      title: "Render status",
      description: "Report whether a render has finished, and its entry once it has, by the id a render call answered.",
      input: { id: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const id = stringAt(fieldsOf(input), "id").trim();
        const slug = await slugOfRender(id);
        if (slug === null) return { id, slug: null, rendering: false, render: null };
        await ready(slug);
        const status = await video.renderStatus(slug);
        return {
          id,
          slug,
          rendering: status.rendering === id,
          render: (status.renders ?? []).find((render) => render.id === id) ?? null,
        };
      },
    },
    {
      name: "read_transcript",
      title: "Read a video's transcript",
      description: "Read the words of a clip's transcript, with their indexes and times in seconds.",
      input: { slug: T.string({ required: true }), clip: T.string() },
      annotations: { readOnly: true },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        await ready(slug);
        const timeline = await readTimeline(slug);
        const { layer, transcript } = await pickClip(timeline, stringAt(fields, "clip").trim());
        return {
          slug,
          clip: layer.id,
          words: transcript.words.map((word, index) => ({
            index,
            text: word.text,
            start: word.start,
            end: word.end,
          })),
        };
      },
    },
    {
      name: "find_moments",
      title: "Find moments in a video",
      description: "Find where a word or phrase is said in the project's transcript, with each match's time and sentence.",
      input: { slug: T.string({ required: true }), words: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const raw = fields.words;
        const words = Array.isArray(raw)
          ? raw.filter((item) => typeof item === "string")
          : typeof raw === "string" ? raw : "";
        if ((Array.isArray(words) && words.length === 0) || (typeof words === "string" && words.trim().length === 0))
          throw new Error("words is required");
        await ready(slug);
        const timeline = await readTimeline(slug);
        const { layer, transcript } = await pickClip(timeline, "");
        const matches = findMoments(transcript, words);
        return {
          slug,
          clip: layer.id,
          moments: matches.map((match) => ({
            start: match.startMs / 1000,
            end: match.endMs / 1000,
            at: match.atMs / 1000,
            startIndex: match.startIndex,
            endIndex: match.endIndex,
            text: match.text,
            sentence: match.sentence,
          })),
        };
      },
    },
    {
      name: "list_changes",
      title: "List a video's changes",
      description: "Read a project's history: each change, its id, label, who made it, its task, time and summary.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: true },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        return {
          slug,
          changes: history.steps().map((step) => ({
            id: step.id,
            label: step.label,
            author: step.author,
            task: step.task,
            time: step.time,
            summary: step.summary,
          })),
        };
      },
    },
    {
      name: "remove_fillers",
      title: "Remove filler words",
      description: "Cut the filler words (um, uh, tipo, né…) from the clip's transcript and the same spans from the timeline.",
      input: { slug: T.string({ required: true }), language: T.string(), clip: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const language = stringAt(fields, "language").trim();
        const clip = stringAt(fields, "clip").trim();
        return edit(slug, "remove_fillers", async (timeline) => {
          const picked = await pickClip(timeline, clip);
          const result = removeFillers(timeline, {
            clipId: String(picked.layer.id),
            transcript: picked.transcript,
            ...(language.length > 0 ? { language } : {}),
          });
          return {
            ...result,
            ranges: rangesForIndexes(picked.transcript, picked.layer, fieldsOf(result.summary).indexes),
          };
        });
      },
    },
    {
      name: "tighten_pauses",
      title: "Tighten long pauses",
      description: "Shorten every pause longer than a length to a kept length, in seconds.",
      input: { slug: T.string({ required: true }), longer_than: T.number({ required: true }), keep: T.number({ required: true }), clip: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const longerThanMs = secondsToMs(requiredNumber(fields, "longer_than"));
        const keepMs = secondsToMs(requiredNumber(fields, "keep"));
        const clip = stringAt(fields, "clip").trim();
        return edit(slug, "tighten_pauses", async (timeline) => {
          const picked = await pickClip(timeline, clip);
          return tightenPauses(timeline, {
            clipId: String(picked.layer.id),
            transcript: picked.transcript,
            longerThanMs,
            keepMs,
          });
        });
      },
    },
    {
      name: "cut_words",
      title: "Cut words",
      description: "Cut the transcript words from one word index to another and their video; captions follow.",
      input: { slug: T.string({ required: true }), from: T.number({ required: true }), to: T.number({ required: true }), clip: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const from = requiredNumber(fields, "from");
        const to = requiredNumber(fields, "to");
        if (!Number.isInteger(from) || !Number.isInteger(to)) throw new Error("from and to must be whole word indexes");
        const clip = stringAt(fields, "clip").trim();
        return edit(slug, "cut_words", async (timeline) => {
          const picked = await pickClip(timeline, clip);
          const result = cutWords(timeline, { clipId: String(picked.layer.id), transcript: picked.transcript, from, to });
          return {
            ...result,
            ranges: wordsToRanges(picked.transcript, picked.layer, { from, to }),
          };
        });
      },
    },
    {
      name: "cut_range",
      title: "Cut a span of time",
      description: "Cut a span of time from every layer and ripple what follows left.",
      input: { slug: T.string({ required: true }), start: T.number({ required: true }), end: T.number({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const startMs = secondsToMs(requiredNumber(fields, "start"));
        const endMs = secondsToMs(requiredNumber(fields, "end"));
        return edit(slug, "cut_range", (timeline) => {
          const result = cutRange(timeline, { startMs, endMs });
          return {
            ...result,
            ranges: [{ startMs, endMs: Math.min(endMs, result.summary.before) }],
          };
        });
      },
    },
    {
      name: "duck_music",
      title: "Duck music under the voice",
      description: "Lower the music bed under the voice's words by decibels, ramping down before and up after each span.",
      input: { slug: T.string({ required: true }), db: T.number(), music: T.string(), clip: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const db = optionalNumber(fields, "db") ?? 12;
        const musicId = stringAt(fields, "music").trim();
        const clip = stringAt(fields, "clip").trim();
        return edit(slug, "duck_music", async (timeline) => {
          const picked = await pickClip(timeline, clip);
          const voiceId = String(picked.layer.id);
          let musicIds;
          if (musicId.length > 0) {
            if (!layerOf(timeline, musicId)) throw new Error(`no clip with id "${musicId}"`);
            musicIds = [musicId];
          } else {
            musicIds = (timeline.layers ?? []).filter((layer) => layer && layer.type === "audio" && String(layer.id) !== voiceId).map((layer) => String(layer.id));
            if (musicIds.length === 0) throw new Error("no music layer in this project; give music");
          }
          let current = timeline;
          /** @type {Array<{ startMs: number, endMs: number }>} */
          const spans = [];
          let keyframes = 0;
          let ducked = 0;
          for (const id of musicIds) {
            const result = duckUnderVoice(current, { musicClipId: id, voiceClipId: voiceId, transcript: picked.transcript, db });
            current = result.timeline;
            const summary = /** @type {{ spans?: Array<{ startMs: number, endMs: number }>, keyframes?: number }} */ (result.summary ?? {});
            spans.push(...(summary.spans ?? []));
            keyframes += summary.keyframes ?? 0;
            if ((summary.keyframes ?? 0) > 0) ducked += 1;
          }
          return {
            timeline: current,
            summary: {
              db,
              spans: spans.sort((a, b) => a.startMs - b.startMs),
              keyframes,
              musicClips: musicIds.length,
              duckedClips: ducked,
              note: ducked < musicIds.length ? `${musicIds.length - ducked} music clip(s) have no speech under them and stay as they were.` : "",
            },
            ranges: musicIds.flatMap((id) => clipSpan(layerOf(current, id))),
          };
        });
      },
    },
    {
      name: "split_at",
      title: "Split at a time",
      description: "Split every clip crossing a time in two, keeping both halves on the same source frames.",
      input: { slug: T.string({ required: true }), time: T.number({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const atMs = secondsToMs(requiredNumber(fields, "time"));
        return edit(slug, "split_at", (timeline) => splitAt(timeline, { atMs }));
      },
    },
    {
      name: "trim_clip",
      title: "Trim a clip",
      description: "Move a clip's start and/or end to new timeline times in seconds.",
      input: { slug: T.string({ required: true }), clip: T.string({ required: true }), start: T.number(), end: T.number() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const clipId = requiredString(fields, "clip");
        const start = optionalNumber(fields, "start");
        const end = optionalNumber(fields, "end");
        if (start === undefined && end === undefined) throw new Error("give start, end, or both");
        const options = {
          clipId,
          ...(start !== undefined ? { startMs: secondsToMs(start) } : {}),
          ...(end !== undefined ? { endMs: secondsToMs(end) } : {}),
        };
        return edit(slug, "trim_clip", (timeline) => trimClip(timeline, options));
      },
    },
    {
      name: "move_clip",
      title: "Move a clip",
      description: "Move a clip to a new start time in seconds.",
      input: { slug: T.string({ required: true }), clip: T.string({ required: true }), to: T.number({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const clipId = requiredString(fields, "clip");
        const toMs = secondsToMs(requiredNumber(fields, "to"));
        return edit(slug, "move_clip", (timeline) => moveClip(timeline, { clipId, toMs }));
      },
    },
    {
      name: "set_volume",
      title: "Set a clip's volume",
      description: "Set a clip's volume in decibels.",
      input: { slug: T.string({ required: true }), clip: T.string({ required: true }), db: T.number({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const clipId = requiredString(fields, "clip");
        const db = requiredNumber(fields, "db");
        return edit(slug, "set_volume", (timeline) => setVolume(timeline, { clipId, db }));
      },
    },
    {
      name: "add_text",
      title: "Add a text layer",
      description: "Add a title or caption of its own at a time in seconds for a length in seconds.",
      input: { slug: T.string({ required: true }), text: T.string({ required: true }), at: T.number({ required: true }), length: T.number({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const text = requiredString(fields, "text");
        const atMs = secondsToMs(requiredNumber(fields, "at"));
        const lengthMs = secondsToMs(requiredNumber(fields, "length"));
        return edit(slug, "add_text", (timeline) => addText(timeline, { text, atMs, lengthMs }));
      },
    },
    {
      name: "reframe",
      title: "Reframe the stage",
      description: "Change the video's format: 9:16, 1:1 or 16:9.",
      input: { slug: T.string({ required: true }), format: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const format = /** @type {"9:16" | "1:1" | "16:9"} */ (requiredString(fields, "format"));
        return edit(slug, "reframe", (timeline) => reframe(timeline, { format }));
      },
    },
    {
      name: "undo",
      title: "Undo a video change",
      description: "Undo the project's last change and answer what was undone.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        const before = history.steps();
        const ok = await history.undo();
        const step = ok ? before[before.length - 1] ?? null : null;
        if (ok) {
          await history.saveHistory(historyPath(slug));
          await written(slug);
        }
        return { slug, undone: step ? step.label : null };
      },
    },
    {
      name: "redo",
      title: "Redo a video change",
      description: "Redo the last undone change of the project and answer what was redone.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        const ok = await history.redo();
        const steps = ok ? history.steps() : [];
        const step = ok ? steps[steps.length - 1] ?? null : null;
        if (ok) {
          await history.saveHistory(historyPath(slug));
          await written(slug);
        }
        return { slug, redone: step ? step.label : null };
      },
    },
    {
      name: "undo_changes",
      title: "Undo several video changes",
      description: "Undo every change since a step id, or every change of Carlos's task, and answer how many were undone.",
      input: { slug: T.string({ required: true }), since: T.number(), task: T.string() },
      annotations: { readOnly: false, consequential: false },
      execute: async (input) => {
        const fields = fieldsOf(input);
        const slug = requiredString(fields, "slug");
        const since = optionalNumber(fields, "since");
        const task = stringAt(fields, "task").trim();
        if (since === undefined && task.length === 0) throw new Error("undo_changes: give since or task");
        if (since !== undefined && task.length > 0) throw new Error("undo_changes: give since or task, not both");
        await ready(slug);
        const count = since !== undefined ? await history.undoSince(since) : await history.undoTask(task);
        if (count > 0) {
          await history.saveHistory(historyPath(slug));
          await written(slug);
        }
        return { slug, undone: count };
      },
    },
    {
      name: "delete_project",
      title: "Delete a video project",
      description: "Delete a video project and its files. This asks the person first.",
      input: { slug: T.string({ required: true }) },
      annotations: { readOnly: false, consequential: true },
      execute: async (input) => {
        const slug = requiredString(fieldsOf(input), "slug");
        await ready(slug);
        await video.deleteProject(slug);
        return { slug, deleted: true };
      },
    },
  ];
};
