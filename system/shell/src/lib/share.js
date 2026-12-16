/**
 * @file The Browser's Share sheet as pure functions: the text a shared page sends, the people the
 * sheet offers (the contacts with a number, favourites first), the colour a name's square takes
 * and the initial and first name written in it. The view and test/share.test.js import them.
 */

/**
 * @typedef {{
 *   name?: string,
 *   numbers?: readonly unknown[],
 *   favorite?: boolean,
 * }} ShareContact
 */

/**
 * @typedef {{ name: string, number: string }} SharePerson
 */

const COLOURS = ["#a20025", "#008a00", "#6a00ff", "#0050ef", "#d80073", "#4d5b70", "#76608a", "#1e2433"];

/**
 * The first phone number a contact carries, trimmed; "" when it has none.
 * @param {ShareContact} contact
 * @returns {string}
 */
const firstNumber = (contact) => {
  for (const entry of contact.numbers ?? []) {
    if (typeof entry === "string") {
      const value = entry.trim();
      if (value.length > 0) return value;
      continue;
    }
    if (typeof entry === "object" && entry !== null) {
      const value = /** @type {{ number?: unknown }} */ (entry).number;
      if (typeof value === "string" && value.trim().length > 0) return value.trim();
    }
  }
  return "";
};

/**
 * The text a shared page sends: its title above its address, or just the one there is.
 * @param {string} title
 * @param {string} url
 * @returns {string}
 */
export const shareMessage = (title, url) => {
  const name = String(title ?? "").trim();
  const address = String(url ?? "").trim();
  if (name.length === 0) return address;
  if (address.length === 0) return name;
  return name + "\n" + address;
};

/**
 * The up-to-four people the Share sheet offers: the contacts with a phone number, favourites first,
 * then by name.
 * @param {readonly ShareContact[]} contacts
 * @returns {SharePerson[]}
 */
export const choosePeople = (contacts) => {
  /** @type {{ name: string, number: string, favorite: boolean }[]} */
  const people = [];
  for (const contact of contacts) {
    const name = typeof contact.name === "string" ? contact.name.trim() : "";
    const number = firstNumber(contact);
    if (name.length === 0 || number.length === 0) continue;
    people.push({ name, number, favorite: contact.favorite === true });
  }
  people.sort((left, right) => Number(right.favorite) - Number(left.favorite) || left.name.localeCompare(right.name));
  return people.slice(0, 4).map((person) => ({ name: person.name, number: person.number }));
};

/**
 * A stable colour for a person's square, from their name.
 * @param {string} name
 * @returns {string}
 */
export const colourForName = (name) => {
  const text = String(name ?? "");
  let hash = 0;
  for (let index = 0; index < text.length; index++) hash = (hash * 31 + text.charCodeAt(index)) >>> 0;
  return COLOURS[hash % COLOURS.length];
};

/**
 * A name's first letter, uppercased; "?" when it has none.
 * @param {string} name
 * @returns {string}
 */
export const initialOf = (name) => {
  const text = String(name ?? "").trim();
  if (text.length === 0) return "?";
  return Array.from(text)[0]?.toUpperCase() ?? "?";
};

/**
 * The first word of a name, for the label under a person's square.
 * @param {string} name
 * @returns {string}
 */
export const firstNameOf = (name) => {
  const text = String(name ?? "").trim();
  if (text.length === 0) return "";
  return text.split(/\s+/)[0] ?? text;
};
