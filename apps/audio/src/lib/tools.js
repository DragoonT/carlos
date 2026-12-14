/**
 * @file Audio's WebMCP tools: the projects, one project's transcript, cutting words by index,
 * removing fillers and exporting, over the controller's live rows, open, cut and export paths.
 */
import T from "@lightstart/light/types";

/** @import { Audio, Word } from "@carlos/studio/format/audio.js" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ rows: { value: Array<{ slug: string, name: string, duration: number, source: number, cuts: number, updated: number }> }, current: { value: Audio | null }, transcript: { value: Word[] }, selection: { value: number[] }, open: (slug: string) => Promise<Audio | null>, deleteSelection: () => Promise<boolean>, removeFillers: () => Promise<number>, export: () => Promise<string> }} AudioSource */

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @returns {number | null} */
const numberOf = (value) => (typeof value === "number" && Number.isFinite(value) ? value : null);

/**
 * Audio's tools: list, describe, cut words, remove fillers and export.
 * @param {AudioSource} audio
 * @returns {Tool[]}
 */
export const audioTools = (audio) => [
  {
    name: "list_projects",
    title: "List audio projects",
    description: "List the person's audio projects with their durations and cuts.",
    input: {},
    annotations: { readOnly: true },
    execute: () => ({ projects: audio.rows.value }),
  },
  {
    name: "describe_project",
    title: "Describe an audio project",
    description: "Read an audio project's transcript, duration and cuts by its slug.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: true, untrustedContent: true },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const opened = await audio.open(slug);
      if (opened === null) throw new Error(`Audio has no project "${slug}".`);
      const words = audio.transcript.value;
      return {
        slug: opened.slug,
        name: opened.name,
        duration: opened.duration,
        cuts: opened.cuts,
        transcript: { text: words.map((word) => word.text).join(" "), words },
      };
    },
  },
  {
    name: "cut_words",
    title: "Cut words",
    description: "Cut a run of transcript words out of a project, by their indexes in the transcript.",
    input: { slug: T.string({ required: true }), from: T.number({ required: true }), to: T.number({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const slug = stringAt(fields, "slug").trim();
      const opened = await audio.open(slug);
      if (opened === null) throw new Error(`Audio has no project "${slug}".`);
      const from = numberOf(fields["from"]);
      const to = numberOf(fields["to"]);
      if (from === null || to === null) throw new Error("from and to must be word indexes.");
      const last = audio.transcript.value.length - 1;
      const start = Math.max(0, Math.min(Math.floor(Math.min(from, to)), last));
      const end = Math.max(0, Math.min(Math.floor(Math.max(from, to)), last));
      if (last < 0) throw new Error(`Audio's project "${slug}" has no transcript to cut.`);
      audio.selection.value = Array.from({ length: end - start + 1 }, (_, offset) => start + offset);
      const cut = await audio.deleteSelection();
      return { slug, from: start, to: end, cut };
    },
  },
  {
    name: "remove_fillers",
    title: "Remove fillers",
    description: "Cut every filler word from an audio project's transcript.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const opened = await audio.open(slug);
      if (opened === null) throw new Error(`Audio has no project "${slug}".`);
      const removed = await audio.removeFillers();
      return { slug, removed };
    },
  },
  {
    name: "export",
    title: "Export audio",
    description: "Render an audio project to a WAV file in its renders folder.",
    input: { slug: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const slug = stringAt(fieldsOf(input), "slug").trim();
      const opened = await audio.open(slug);
      if (opened === null) throw new Error(`Audio has no project "${slug}".`);
      const path = await audio.export();
      return { slug, path };
    },
  },
];
