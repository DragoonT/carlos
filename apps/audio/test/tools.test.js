import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { audioTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").AudioSource} AudioSource */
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

/** @returns {{ selected: number[][], exported: number, source: AudioSource }} */
const source = () => {
  /** @type {number[][]} */
  const selected = [];
  let exported = 0;
  const words = [
    { text: "So", start: 0, end: 100 },
    { text: "we", start: 100, end: 200 },
    { text: "went", start: 200, end: 300 },
  ];
  /** @type {{ value: import("@carlos/studio/format/audio.js").Audio | null }} */
  const current = { value: null };
  return {
    selected,
    get exported() {
      return exported;
    },
    source: {
      rows: { value: [{ slug: "ep", name: "Episode", duration: 3000, source: 3000, cuts: 0, updated: 1 }] },
      current,
      transcript: { value: words },
      selection: { value: [] },
      open: async (slug) => {
        if (slug !== "ep") return null;
        current.value = { slug: "ep", name: "Episode", duration: 3000, clips: [], cuts: [], noise: { on: false, strength: 0.5 }, created: 1, updated: 1 };
        return current.value;
      },
      async deleteSelection() {
        selected.push([...this.selection.value]);
        return true;
      },
      removeFillers: async () => 2,
      export: async () => {
        exported += 1;
        return "Music/Projects/ep/renders/2026-12-14-120000.wav";
      },
    },
  };
};

describe("Audio's tools", () => {
  it("lists projects and describes one with its transcript", async () => {
    const { source: audio } = source();
    const tools = audioTools(audio);
    const list = tool(tools, "list_projects");
    assert.deepEqual(list.annotations, { readOnly: true });
    assert.deepEqual(fields(await list.execute({}, call())).projects, [{ slug: "ep", name: "Episode", duration: 3000, source: 3000, cuts: 0, updated: 1 }]);

    const describe = tool(tools, "describe_project");
    assert.deepEqual(describe.annotations, { readOnly: true, untrustedContent: true });
    const answer = fields(await describe.execute({ slug: "ep" }, call()));
    assert.equal(fields(answer.transcript).text, "So we went");
    assert.equal(answer.duration, 3000);
  });

  it("cuts a run of words, removes fillers and exports", async () => {
    const { selected, source: audio } = source();
    const tools = audioTools(audio);
    const cut = tool(tools, "cut_words");
    assert.deepEqual(fields(await cut.execute({ slug: "ep", from: 2, to: 1 }, call())), { slug: "ep", from: 1, to: 2, cut: true });
    assert.deepEqual(selected, [[1, 2]]);

    const fillers = tool(tools, "remove_fillers");
    assert.deepEqual(fields(await fillers.execute({ slug: "ep" }, call())), { slug: "ep", removed: 2 });

    const exported = tool(tools, "export");
    assert.deepEqual(fields(await exported.execute({ slug: "ep" }, call())), { slug: "ep", path: "Music/Projects/ep/renders/2026-12-14-120000.wav" });

    await assert.rejects(async () => { await exported.execute({ slug: "missing" }, call()); }, /no project/);
  });
});
