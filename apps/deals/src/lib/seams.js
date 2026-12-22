/**
 * Deals' host: the CRM unit over the records this app keeps, with People for a
 * deal's contact and Posts' results for the media kit's numbers.
 *
 * When carlOS serves API level 6 and granted `files:documents`, the workspace
 * is the person's own `Documents/Deals` folder: `files.read`, `files.write`,
 * `files.stat`, `files.list` and `files.remove` are wrapped as the
 * `FilesBackend` the unit reads, its deals at `Documents/Deals/deals/<slug>.md`
 * and the media kit at `Documents/Deals/branding/media-kit.md`. Posts' records
 * are read from `Documents/Posts/posts` for the kit's numbers. Otherwise (a tab,
 * or refused) the app keeps the records itself, in its `file` model, and the
 * kit shows the numbers typed into it.
 *
 * People's picker needs no permission; its rows and save are asked for. A deal
 * keeps the person's id and name, and saving writes the card into Deals' own
 * People source (`app:deals`).
 */

import { whenCarlos } from "@carlos/host";
import { carryOver } from "@carlos/host/carry-over";
import { configureHost } from "@carlos/studio/host/index.js";
import { carlosFiles, granted, objectOf, servedLevel, textOf } from "@carlos/studio/host/carlos.js";
import { ModelFilesBackend, fileRow } from "@carlos/studio/host/model-files.js";
import { parseMarkdown } from "@carlos/studio/lib/markdown.js";
import { registerAddresses } from "@carlos/studio/uri.js";
import crmUnit from "@carlos/studio/units/crm.js";
import { configureCrm } from "@carlos/studio/units/crm/seams.js";
import file from "../models/file.js";
import { seedDemo } from "./store.js";

/** The workspace's name in the unit's vocabulary while the app keeps the records itself. */
export const ROOT = "Deals";

const LIVE_ROOT = "Documents/Deals";
const POSTS_ROOT = "Documents/Posts";
const LEVEL = 6;

registerAddresses(crmUnit.addresses ?? {});

/** @typedef {{ can: (name: string) => boolean, ready: Promise<unknown>, request: (method: string, args?: unknown[]) => Promise<unknown> }} Carlos */

/** @type {{ ready: Promise<void> } | null} */
let state = null;

/**
 * Ask the client on the page, so a dev stand-in can answer People's methods the
 * shell does not inject yet. Falls back to the client `whenCarlos` answered.
 * @param {Carlos} carlos
 * @param {string} method
 * @param {unknown[]} args
 */
const request = (carlos, method, args) => {
  const raw = /** @type {{ request?: (method: string, args?: unknown[]) => Promise<unknown> } | undefined} */ (
    /** @type {unknown} */ (Reflect.get(/** @type {object} */ (globalThis), "carlos"))
  );
  if (raw !== undefined && typeof raw.request === "function") return raw.request(method, args);
  return carlos.request(method, args);
};

/** @param {string} name */
const personId = (name) => `person_${name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "contact"}`;

/**
 * Ask People's picker for a contact: only what the person picked comes back.
 * @param {Carlos} carlos
 * @returns {Promise<Array<{ id: string, name: string, tels: string[], emails: string[] }>>}
 */
const pickPeople = async (carlos) => {
  const answer = objectOf(await request(carlos, "people.pick", [{ fields: ["name", "tels", "emails"], multiple: false }]));
  const rows = Array.isArray(answer["people"]) ? answer["people"] : [];
  return rows.map((value) => {
    const row = objectOf(value);
    const name = textOf(row["name"]);
    const id = textOf(row["id"]) || personId(name);
    const tels = Array.isArray(row["tels"]) ? row["tels"].map(textOf).filter(Boolean) : [];
    const emails = Array.isArray(row["emails"]) ? row["emails"].map(textOf).filter(Boolean) : [];
    return { id, name, tels, emails };
  });
};

/**
 * Save a contact card into Deals' own People source.
 * @param {Carlos} carlos
 * @param {{ id?: string, name: string, tels: string[], emails: string[] }} person
 */
const savePerson = (carlos, person) =>
  request(carlos, "people.save", [{ ...(person.id ? { id: person.id } : {}), name: person.name, tels: person.tels, emails: person.emails }]);

/**
 * Posts' records, for the media kit's numbers: each .md under
 * `Documents/Posts/posts`, cut to its `metrics`.
 * @param {Carlos} carlos
 * @returns {Promise<Array<{ metrics: Array<Record<string, unknown>> }>>}
 */
const readPosts = async (carlos) => {
  const files = carlosFiles(carlos);
  /** @type {Array<{ metrics: Array<Record<string, unknown>> }>} */
  const posts = [];
  /** @type {Array<{ name: string, kind: string }>} */
  let entries = [];
  try {
    entries = /** @type {Array<{ name: string, kind: string }>} */ (await files.list(`${POSTS_ROOT}/posts`));
  } catch {
    return posts;
  }
  for (const entry of entries) {
    if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
    const source = await files.read(`${POSTS_ROOT}/posts/${entry.name}`);
    if (source === null) continue;
    const record = /** @type {Record<string, unknown>} */ (parseMarkdown(source));
    const metrics = Array.isArray(record["metrics"]) ? record["metrics"] : [];
    if (metrics.length > 0) posts.push({ metrics: /** @type {Array<Record<string, unknown>>} */ (metrics) });
  }
  return posts;
};

/** The files Deals keeps itself, starting with what an earlier version left, else the demo. */
export const ownFiles = () =>
  new ModelFilesBackend({
    prepare: async (files) => {
      await carryOver({ database: "deals", store: "files", model: file, toRow: fileRow });
      await seedDemo(files, ROOT);
    },
  });

/** @returns {Promise<void>} */
const connect = async () => {
  const backend = ownFiles();
  configureHost({ files: backend, root: ROOT, config: { title: "Deals", folders: [ROOT] } });

  const carlos = /** @type {Carlos | null} */ (/** @type {unknown} */ (await whenCarlos()));
  if (carlos === null) return;

  configureCrm({
    pickPerson: () => pickPeople(carlos),
    savePerson: (person) => savePerson(carlos, person),
    posts: async () => ((await servedLevel(carlos)) >= LEVEL && granted(carlos, "files:documents") ? readPosts(carlos) : []),
  });

  if ((await servedLevel(carlos)) < LEVEL || !granted(carlos, "files:documents")) return;
  const documents = carlosFiles(carlos);
  configureHost({ files: documents, root: LIVE_ROOT, config: { title: "Deals", folders: [LIVE_ROOT] } });
};

/** Configure Deals' host once and seed the demo. @returns {Promise<void>} */
export const connectDeals = () => {
  if (state !== null) return state.ready;
  state = { ready: Promise.resolve() };
  state.ready = connect();
  return state.ready;
};
