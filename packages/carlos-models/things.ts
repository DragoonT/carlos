/**
 * @file What kinds of thing a person can point at, and how each is said: the shared models' types
 * and the words a sentence uses for them. The model named `link` (a person's link to a record) is
 * not one of these: `link` here, as a structure type, means a hyperlink on a page.
 */

/** What a type of thing is, for whoever points at one. */
export interface ThingType {
  /** The type said in a sentence, with its article: "a message". */
  words: string;
  /** The field of the model's row that names it in a few words. */
  label: string;
  /** The type a row of it belongs to, when there is one. */
  partOf?: string;
}

/** The names the page's structure takes where nothing is declared; never a model's. */
export const STRUCTURE_TYPES = ["text", "image", "link", "field", "row", "list", "page"] as const;

/** The models that can be pointed at, by name. */
export const things: Readonly<Record<string, ThingType>> = Object.freeze({
  message: { words: "a message", label: "text", partOf: "conversation" },
  conversation: { words: "a conversation", label: "name" },
  person: { words: "a person", label: "name" },
  contact: { words: "a contact", label: "name" },
  call: { words: "a call", label: "name" },
  photo: { words: "a photo", label: "name" },
  album: { words: "an album", label: "name" },
  track: { words: "a song", label: "title", partOf: "album" },
  task: { words: "a task", label: "title", partOf: "project" },
  project: { words: "a project", label: "name" },
  bookmark: { words: "a bookmark", label: "title" },
});
