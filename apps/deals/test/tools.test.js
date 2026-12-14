import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dealsTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").CrmSource} CrmSource */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @returns {{ signal: AbortSignal }} */
const call = () => ({ signal: new AbortController().signal });

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @param {string} id @param {string} brand @param {Record<string, unknown>} patch @returns {import("@carlos/studio/units/crm/types.ts").Deal} */
const deal = (id, brand, patch) => /** @type {import("@carlos/studio/units/crm/types.ts").Deal} */ (/** @type {unknown} */ ({
  id,
  type: "deal",
  title: brand,
  brand,
  contact: { id: "", name: "", email: "" },
  stage: "lead",
  value: 0,
  currency: "BRL",
  barter: false,
  format: "reel",
  next: { date: "", text: "" },
  brief: "",
  accountId: "",
  proposalStatus: "",
  closedAt: null,
  paidAt: null,
  createdAt: null,
  updatedAt: null,
  body: "",
  ...patch,
}));

/** @returns {{ saved: Array<import("@carlos/studio/units/crm/types.ts").Deal>, moved: Array<[string, string]>, source: CrmSource }} */
const source = () => {
  /** @type {Array<import("@carlos/studio/units/crm/types.ts").Deal>} */
  const saved = [];
  /** @type {Array<[string, string]>} */
  const moved = [];
  const deals = [deal("d-1", "Surf School", { stage: "negotiating", value: 1200 })];
  return {
    saved,
    moved,
    source: {
      deals,
      newDeal: (init) => deal("d-new", String(init.brand ?? ""), { stage: init.stage ?? "lead", value: init.value ?? 0 }),
      saveDeal: async (value) => {
        saved.push(value);
        return value;
      },
      getDeal: async (id) => deals.find((entry) => entry.id === id) ?? null,
      moveDeal: async (id, stage) => {
        moved.push([id, stage]);
        const found = deals.find((entry) => entry.id === id);
        if (found === undefined) throw new Error("no deal");
        return { ...found, stage };
      },
    },
  };
};

describe("Deals' tools", () => {
  it("lists and describes deals", async () => {
    const { source: crm } = source();
    const tools = dealsTools(crm);
    const list = tool(tools, "list_deals");
    assert.deepEqual(list.annotations, { readOnly: true });
    const listed = fields(await list.execute({}, call()));
    assert.deepEqual(listed.deals, [{ id: "d-1", title: "Surf School", brand: "Surf School", stage: "negotiating", value: 1200, currency: "BRL", next: { date: "", text: "" } }]);

    const describe = tool(tools, "describe_deal");
    const answer = fields(await describe.execute({ id: "d-1" }, call()));
    assert.equal(answer.brand, "Surf School");
    assert.equal(answer.stage, "negotiating");
    await assert.rejects(async () => { await describe.execute({ id: "nope" }, call()); }, /no deal/);
  });

  it("adds a deal, moves it and sets its next step", async () => {
    const { saved, moved, source: crm } = source();
    const tools = dealsTools(crm);
    const add = tool(tools, "add_deal");
    assert.deepEqual(add.annotations, { readOnly: false, consequential: false });
    const made = fields(await add.execute({ brand: "Visit Rio", stage: "contacted", amount: 2000 }, call()));
    assert.equal(made["id"], "d-new");
    assert.equal(made["stage"], "contacted");
    assert.equal(made["value"], 2000);

    const move = tool(tools, "move_deal");
    const after = fields(await move.execute({ id: "d-1", stage: "active" }, call()));
    assert.deepEqual(after, { id: "d-1", stage: "active" });
    assert.deepEqual(moved, [["d-1", "active"]]);

    const next = tool(tools, "set_next_step");
    const step = fields(await next.execute({ id: "d-1", date: "2026-12-20", text: "Send the brief" }, call()));
    assert.deepEqual(step.next, { date: "2026-12-20", text: "Send the brief" });
    assert.equal(saved.length, 2);
  });
});
