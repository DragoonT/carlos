import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { phoneTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/phone.js").CallEntry} CallEntry */
/** @typedef {import("../src/lib/phone.js").PersonEntry} PersonEntry */
/** @typedef {import("../src/lib/phone.js").RecordEntry} RecordEntry */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @type {PersonEntry} */
const ana = { id: "p-ana", name: "Ana Souza", sortName: "ana souza", favorite: true, picture: "" };
/** @type {RecordEntry} */
const anaRecord = { id: "r-ana", person: "p-ana", name: "Ana Souza", handles: [{ kind: "tel", value: "+552155500142", label: "mobile" }] };

/** @param {string} id @param {Partial<CallEntry>} patch @returns {CallEntry} */
const call = (id, patch) => ({
  id,
  provider: "modem",
  handle: "tel:+552155500142",
  person: "p-ana",
  number: "+55 21 5550-0142",
  name: "Ana Souza",
  direction: "out",
  missed: false,
  at: 1700000000000,
  seconds: 0,
  ...patch,
});

/** @param {CallEntry[]} [calls] @param {PersonEntry[]} [people] @param {RecordEntry[]} [records] @returns {{ placed: string[], source: import("../src/lib/tools.js").PhoneSource }} */
const source = (calls = [], people = [ana], records = [anaRecord]) => {
  /** @type {string[]} */
  const placed = [];
  return {
    placed,
    source: {
      calls: { value: calls },
      people: { value: people },
      records: { value: records },
      place: async (number) => {
        placed.push(number);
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
const options = () => ({ signal: new AbortController().signal });

describe("Phone's tools", () => {
  it("answers the recent calls with who, number, direction, missed and when", async () => {
    const calls = [call("c1", { at: 1700000000000 }), call("c2", { person: "", name: "", number: "+55 21 5550-0164", handle: "tel:+552155500164", direction: "in", missed: true, at: 1700000100000 })];
    const recent = tool(phoneTools(source(calls).source), "recent_calls");
    assert.deepEqual(recent.annotations, { readOnly: true });

    const answer = /** @type {{ calls: unknown[] }} */ (await recent.execute({}, options()));
    assert.equal(answer.calls.length, 2);
    assert.deepEqual(fields(answer.calls[0]), { name: "Ana Souza", number: "+55 21 5550-0142", direction: "out", missed: false, at: new Date(1700000000000).toISOString(), count: 1 });
    assert.deepEqual(fields(answer.calls[1]), { name: "+55 21 5550-0164", number: "+55 21 5550-0164", direction: "in", missed: true, at: new Date(1700000100000).toISOString(), count: 1 });

    const limited = /** @type {{ calls: unknown[] }} */ (await recent.execute({ limit: 1 }, options()));
    assert.equal(limited.calls.length, 1);
  });

  it("places a call through the controller's place path", async () => {
    const { placed, source: controller } = source();
    const place = tool(phoneTools(controller), "place_call");
    assert.deepEqual(place.annotations, { readOnly: false, consequential: true });

    const answer = fields(await place.execute({ number: " +55 21 5550-0177 " }, options()));
    assert.deepEqual(answer, { number: "+55 21 5550-0177" });
    assert.deepEqual(placed, ["+55 21 5550-0177"]);
  });
});
