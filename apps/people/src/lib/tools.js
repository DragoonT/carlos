/**
 * @file People's WebMCP tools: find a person by name, number or email, and add one, over the
 * controller's live rows, its records and its existing create path.
 */
import T from "@lightstart/light/types";
import { contactsOf, numberIn, searchPeople } from "./people.js";

/** @import { Person, PersonCard, RecordRow } from "./people.js" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ rows: { value: Person[] }, records: { value: RecordRow[] }, card: (form: { name: string, tels: { value: string }[], emails: { value: string }[], birthday: string, notes: string }) => PersonCard, create: (card: PersonCard) => Promise<string> }} PeopleSource */

const LIMIT = 20;

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {Person} person @param {RecordRow[]} records @returns {{ id: string, name: string, numbers: string[], emails: string[] }} */
const answerOf = (person, records) => {
  const contacts = contactsOf(person.id, records);
  return {
    id: person.id,
    name: person.name,
    numbers: contacts.handles.map((handle) => numberIn(handle.value)),
    emails: contacts.emails.map((email) => email.value),
  };
};

/**
 * People's tools: search the contacts and add one.
 * @param {PeopleSource} people
 * @returns {Tool[]}
 */
export const peopleTools = (people) => [
  {
    name: "find_person",
    title: "Find a person",
    description: "Search the person's contacts by name, phone number or email address.",
    input: { query: T.string({ required: true }) },
    annotations: { readOnly: true },
    execute: (input) => {
      const query = stringAt(fieldsOf(input), "query");
      const found = searchPeople(people.rows.value, query, people.records.value).slice(0, LIMIT);
      return { people: found.map((person) => answerOf(person, people.records.value)) };
    },
  },
  {
    name: "add_person",
    title: "Add a person",
    description: "Create a contact with a name and, optionally, a phone number and an email address.",
    input: { name: T.string({ required: true }), number: T.string(), email: T.string() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const number = stringAt(fields, "number").trim();
      const email = stringAt(fields, "email").trim();
      const card = people.card({
        name: stringAt(fields, "name").trim(),
        tels: number.length > 0 ? [{ value: number }] : [],
        emails: email.length > 0 ? [{ value: email }] : [],
        birthday: "",
        notes: "",
      });
      const id = await people.create(card);
      return { id, name: card.name };
    },
  },
];
