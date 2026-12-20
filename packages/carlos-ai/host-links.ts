/**
 * @file The phone's links client over the paired AI host: listing links, adding one, updating
 * one, removing one and reading a cover, each sealed inside the same Noise KK session. Answers are
 * checked and every row is parsed defensively; a malformed row is dropped and an `{ ok: false }`
 * answer throws its message.
 */
import { decodeBase64 } from "@carlos/pair";
import { PairedSession } from "./session.ts";
import type { PairedSessionOptions } from "./session.ts";

/** A link's state in lightcode's hub. */
export type HostLinkState = "unread" | "read" | "archived";

/** One note on a link. */
export interface HostLinkNote {
  id: string;
  text: string;
  createdMs: number;
  updatedMs: number;
}

/** One link, as the host's hub keeps it. */
export interface HostLink {
  id: string;
  url: string;
  title: string;
  description: string;
  image: string;
  siteName: string;
  hasCover: boolean;
  fetchedMs: number;
  notes: HostLinkNote[];
  tags: string[];
  list: string;
  state: HostLinkState;
  source: string;
  createdMs: number;
  updatedMs: number;
}

/** The fields needed to add a link. */
export interface HostLinkAdd {
  url: string;
  title?: string;
  note?: string;
  tags?: string[];
  list?: string;
}

/** The fields that may be changed on a link. */
export interface HostLinkUpdate {
  id: string;
  url?: string;
  title?: string;
  tags?: string[];
  list?: string;
  state?: HostLinkState;
  addNote?: string;
  editNote?: { id: string; text: string };
  removeNote?: string;
}

/** A link cover: its content type and bytes. */
export interface HostLinkCover {
  type: string;
  data: Uint8Array;
}

/** The links client: every call runs over one paired session. */
export interface HostLinks {
  links(): Promise<HostLink[]>;
  add(change: HostLinkAdd): Promise<HostLink>;
  update(change: HostLinkUpdate): Promise<HostLink>;
  remove(id: string): Promise<void>;
  cover(id: string): Promise<HostLinkCover | null>;
  close(): Promise<void>;
}

const STATES: readonly HostLinkState[] = ["unread", "read", "archived"];

const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringOf = (value: unknown): string => (typeof value === "string" ? value : "");

const numberOf = (value: unknown): number =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const stateOf = (value: unknown): HostLinkState =>
  typeof value === "string" && (STATES as readonly string[]).includes(value) ? (value as HostLinkState) : "unread";

const tagsOf = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((tag): tag is string => typeof tag === "string") : [];

const parseNote = (value: unknown): HostLinkNote | null => {
  const record = recordOf(value);
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  return {
    id,
    text: stringOf(record["text"]),
    createdMs: numberOf(record["createdMs"]),
    updatedMs: numberOf(record["updatedMs"]),
  };
};

const notesOf = (value: unknown): HostLinkNote[] => {
  const notes: HostLinkNote[] = [];
  if (!Array.isArray(value)) return notes;
  for (const row of value) {
    const note = parseNote(row);
    if (note !== null) notes.push(note);
  }
  return notes;
};

const hasCoverOf = (record: Record<string, unknown>): boolean =>
  record["hasCover"] === true ||
  record["cover"] === true ||
  (typeof record["cover"] === "string" && record["cover"].length > 0);

const parseLink = (value: unknown): HostLink | null => {
  const record = recordOf(value);
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  return {
    id,
    url: stringOf(record["url"]),
    title: stringOf(record["title"]),
    description: stringOf(record["description"]),
    image: stringOf(record["image"]),
    siteName: stringOf(record["siteName"]),
    hasCover: hasCoverOf(record),
    fetchedMs: numberOf(record["fetchedMs"]),
    notes: notesOf(record["notes"]),
    tags: tagsOf(record["tags"]),
    list: stringOf(record["list"]),
    state: stateOf(record["state"]),
    source: stringOf(record["source"]),
    createdMs: numberOf(record["createdMs"]),
    updatedMs: numberOf(record["updatedMs"]),
  };
};

const rowsOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const checkAnswer = (value: unknown): Record<string, unknown> => {
  const answer = recordOf(value);
  if (answer["ok"] === false) {
    const message = stringOf(answer["message"]);
    throw new Error(message.length > 0 ? message : "The AI host refused the links request.");
  }
  return answer;
};

/** The phone's links client over a paired AI host, sharing one session for all its calls. */
export const hostLinks = (options: PairedSessionOptions): HostLinks => {
  const session = new PairedSession(options);

  const request = async (value: unknown): Promise<Record<string, unknown>> =>
    checkAnswer(await session.request("/v2/links", value));

  return {
    async links() {
      const answer = await request({ op: "list" });
      const links: HostLink[] = [];
      for (const row of rowsOf(answer["links"])) {
        const link = parseLink(row);
        if (link !== null) links.push(link);
      }
      return links;
    },
    async add(change) {
      const body: Record<string, unknown> = { op: "add", url: change.url };
      if (change.title !== undefined) body["title"] = change.title;
      if (change.note !== undefined) body["note"] = change.note;
      if (change.tags !== undefined) body["tags"] = change.tags;
      if (change.list !== undefined) body["list"] = change.list;
      const answer = await request(body);
      const link = parseLink(answer["link"]);
      if (link === null) throw new Error("The AI host sent no link.");
      return link;
    },
    async update(change) {
      const body: Record<string, unknown> = { op: "update", id: change.id };
      if (change.url !== undefined) body["url"] = change.url;
      if (change.title !== undefined) body["title"] = change.title;
      if (change.tags !== undefined) body["tags"] = change.tags;
      if (change.list !== undefined) body["list"] = change.list;
      if (change.state !== undefined) body["state"] = change.state;
      if (change.addNote !== undefined) body["addNote"] = change.addNote;
      if (change.editNote !== undefined) body["editNote"] = { id: change.editNote.id, text: change.editNote.text };
      if (change.removeNote !== undefined) body["removeNote"] = change.removeNote;
      const answer = await request(body);
      const link = parseLink(answer["link"]);
      if (link === null) throw new Error("The AI host sent no link.");
      return link;
    },
    async remove(id) {
      await request({ op: "remove", id });
    },
    async cover(id) {
      let answer: Record<string, unknown>;
      try {
        answer = await request({ op: "cover", id });
      } catch (error) {
        if (error instanceof Error && /^no cover\b/.test(error.message)) return null;
        throw error;
      }
      const type = stringOf(answer["type"]);
      const data = answer["data"];
      if (type.length === 0 || typeof data !== "string") throw new Error("The AI host sent no cover.");
      return { type, data: decodeBase64(data) };
    },
    close() {
      return session.close();
    },
  };
};
