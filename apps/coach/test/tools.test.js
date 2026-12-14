import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { coachTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").DeliverySource} DeliverySource */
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

/** @param {string} id @param {string} category @param {string} createdAt @param {number | null} score @param {number} wpm @returns {import("@carlos/studio/units/delivery/types.ts").Take} */
const take = (id, category, createdAt, score, wpm) => /** @type {import("@carlos/studio/units/delivery/types.ts").Take} */ (/** @type {unknown} */ ({
  id,
  drillId: "hook-cold-open",
  category,
  drillTitle: "Cold open",
  script: "A script",
  audioUri: "file:///a.webm",
  audioHash: "h",
  ext: "webm",
  durationSec: 12,
  language: "en",
  transcript: "So we went",
  words: [],
  peaks: [],
  metrics: { wordCount: 10, wpm, articulationWpm: wpm, fillerCount: 1, fillerRate: 4, fillers: [], pauses: [], longestPause: 0, pauseTimePct: 0, leadingSilence: 0, trailingSilence: 0 },
  alignment: null,
  feedback: score === null ? null : { score, headline: "Good", strengths: [], improvements: [], pronunciationNotes: [], rewrite: "" },
  source: "manual",
  status: "analyzed",
  createdAt,
  updatedAt: createdAt,
}));

/** @returns {{ opened: string[], source: DeliverySource }} */
const source = () => {
  /** @type {string[]} */
  const opened = [];
  const takes = [take("t-1", "hook", "2026-12-12T10:00:00.000Z", 6, 120), take("t-2", "hook", "2026-12-13T10:00:00.000Z", 8, 130)];
  return {
    opened,
    source: {
      takes,
      getTake: async (id) => takes.find((entry) => entry.id === id) ?? null,
      drill: async (id) => (id === "hook-cold-open" ? { id, title: "Cold open", category: "hook", description: "", script: "", scriptType: "read", targetDurationSec: 12, difficulty: 1, tips: [] } : null),
    },
  };
};

describe("Coach's tools", () => {
  it("reports progress and lists takes", async () => {
    const { source: delivery } = source();
    const tools = coachTools(delivery, { openDrill: () => {} });
    const progress = tool(tools, "progress");
    assert.deepEqual(progress.annotations, { readOnly: true });
    const answer = fields(await progress.execute({}, call()));
    assert.equal(answer.takes, 2);
    assert.equal(fields(answer.latest)["id"], "t-2");
    assert.equal(fields(fields(answer.best)["hook"])["score"], 8);

    const list = fields(await tool(tools, "list_takes").execute({}, call()));
    assert.deepEqual((/** @type {Array<Record<string, unknown>>} */ (list.takes)).map((entry) => entry["id"]), ["t-1", "t-2"]);
  });

  it("describes a take with its transcript marked untrusted, and opens a drill", async () => {
    const { opened, source: delivery } = source();
    const tools = coachTools(delivery, { openDrill: (id) => { opened.push(id); } });
    const describe = tool(tools, "describe_take");
    assert.deepEqual(describe.annotations, { readOnly: true, untrustedContent: true });
    const answer = fields(await describe.execute({ id: "t-2" }, call()));
    assert.equal(answer.transcript, "So we went");
    assert.equal(fields(answer.metrics)["wpm"], 130);
    await assert.rejects(async () => { await describe.execute({ id: "nope" }, call()); }, /no take/);

    const start = tool(tools, "start_drill");
    assert.deepEqual(start.annotations, { readOnly: false, consequential: false });
    const started = fields(await start.execute({ id: "hook-cold-open" }, call()));
    assert.deepEqual(started, { id: "hook-cold-open", title: "Cold open", opened: true });
    assert.deepEqual(opened, ["hook-cold-open"]);
    await assert.rejects(async () => { await start.execute({ id: "nope" }, call()); }, /no drill/);
  });
});
