import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { peopleTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/people.js").Person} Person */
/** @typedef {import("../src/lib/people.js").PersonCard} PersonCard */
/** @typedef {import("../src/lib/people.js").RecordRow} RecordRow */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @param {string} id @param {string} name @param {Partial<Person>} [patch] @returns {Person} */
const person = (id, name, patch = {}) => ({ id, name, sortName: name, picture: "", favorite: false, birthday: "", notes: "", me: false, createdAt: 0, updatedAt: 0, ...patch });

/** @param {string} personId @param {string} [number] @param {string} [email] @returns {RecordRow} */
const record = (personId, number = "", email = "") => ({
  id: "r-" + personId,
  source: "phone",
  sourceId: personId,
  person: personId,
  name: "",
  handles: number.length > 0 ? [{ kind: "tel", value: number }] : [],
  emails: email.length > 0 ? [{ value: email }] : [],
  picture: "",
  birthday: "",
  notes: "",
  etag: "",
  updatedAt: 0,
});

/** @param {Person[]} [people] @param {RecordRow[]} [records] @returns {{ created: PersonCard[], source: import("../src/lib/tools.js").PeopleSource }} */
const source = (people = [], records = []) => {
  /** @type {PersonCard[]} */
  const created = [];
  return {
    created,
    source: {
      rows: { value: people },
      records: { value: records },
      card: (form) => ({ name: form.name, tels: form.tels, emails: form.emails, birthday: form.birthday, notes: form.notes }),
      create: async (card) => {
        created.push(card);
        return "p-new";
      },
    },
  };
};

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @returns {{ signal: AbortSignal }} */
const call = () => ({ signal: new AbortController().signal });

describe("People's tools", () => {
  it("finds people by name, number and email, capped at 20", async () => {
    const people = [person("a", "Ana Souza"), person("b", "Bruno Lima")];
    const records = [record("a", "+552155500142", "ana@example.com"), record("b", "+552155500177", "bruno@example.com")];
    const find = tool(peopleTools(source(people, records).source), "find_person");
    assert.deepEqual(find.annotations, { readOnly: true });

    const byName = /** @type {{ people: unknown[] }} */ (await find.execute({ query: "ana" }, call()));
    assert.deepEqual(byName.people, [{ id: "a", name: "Ana Souza", numbers: ["+552155500142"], emails: ["ana@example.com"] }]);
    const byNumber = /** @type {{ people: unknown[] }} */ (await find.execute({ query: "5550-0177" }, call()));
    assert.deepEqual(byNumber.people.map((entry) => fields(entry)["id"]), ["b"]);
    const byEmail = /** @type {{ people: unknown[] }} */ (await find.execute({ query: "bruno@example.com" }, call()));
    assert.deepEqual(byEmail.people.map((entry) => fields(entry)["id"]), ["b"]);

    const missing = /** @type {{ people: unknown[] }} */ (await find.execute({ query: "zzz" }, call()));
    assert.deepEqual(missing.people, []);

    const many = Array.from({ length: 25 }, (_, index) => person("p" + String(index), "Person " + String(index)));
    const capped = tool(peopleTools(source(many).source), "find_person");
    const all = /** @type {{ people: unknown[] }} */ (await capped.execute({ query: "" }, call()));
    assert.equal(all.people.length, 20);
  });

  it("adds a person through the controller's create path", async () => {
    const { created, source: controller } = source();
    const add = tool(peopleTools(controller), "add_person");
    assert.deepEqual(add.annotations, { readOnly: false, consequential: false });

    const answer = fields(await add.execute({ name: " Camila Rocha ", number: " +55 21 5550-0199 ", email: " camila@example.com " }, call()));
    assert.deepEqual(answer, { id: "p-new", name: "Camila Rocha" });
    assert.deepEqual(created, [{ name: "Camila Rocha", tels: [{ value: "+55 21 5550-0199" }], emails: [{ value: "camila@example.com" }], birthday: "", notes: "" }]);

    await add.execute({ name: "Dentist" }, call());
    assert.deepEqual(created[1], { name: "Dentist", tels: [], emails: [], birthday: "", notes: "" });
  });
});
