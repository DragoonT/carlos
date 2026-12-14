import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MemoryFilesBackend } from "@carlos/studio/host/memory.js";
import { computeMetrics } from "@carlos/studio/units/delivery/lib/metrics.js";
import { seedDemo, timedWords } from "../src/lib/store.js";

/** @param {string} word @param {number} start @param {number} end */
const w = (word, start, end) => ({ word, start, end, confidence: 0.9 });

describe("metrics from a transcript's word times", () => {
  it("reads pace, pauses and silence", () => {
    const metrics = computeMetrics([w("hello", 0.5, 0.9), w("world", 2, 2.4), w("again", 2.5, 2.9)], 4);
    assert.equal(metrics.wordCount, 3);
    assert.equal(metrics.wpm, 45);
    assert.equal(metrics.pauses.length, 1);
    assert.equal(metrics.pauses[0].dur, 1.1);
    assert.equal(metrics.leadingSilence, 0.5);
    assert.equal(metrics.trailingSilence, 1.1);
  });

  it("finds English fillers", () => {
    const metrics = computeMetrics([w("So", 0, 0.2), w("um", 0.3, 0.5), w("this", 0.6, 0.8), w("is", 0.9, 1), w("you", 1.1, 1.2), w("know", 1.3, 1.5)], 2);
    assert.deepEqual(metrics.fillers.map((filler) => filler.word), ["um", "you know"]);
  });

  it("finds Portuguese fillers", () => {
    const metrics = computeMetrics([w("então", 0, 0.3), w("tipo", 0.4, 0.6), w("vamos", 0.7, 1), w("né", 1.1, 1.2)], 1.5);
    assert.deepEqual(metrics.fillers.map((filler) => filler.word), ["então", "tipo", "né"]);
  });

  it("times a script's words with a pause", () => {
    const { words, duration } = timedWords("one two three", { gaps: { 1: 0.8 } });
    assert.equal(words.length, 3);
    assert.ok(words[2].start - words[1].end > 0.8);
    assert.ok(duration > 1);
  });
});

describe("Coach's demo", () => {
  it("writes a script and two analyzed takes with sound", async () => {
    const backend = new MemoryFilesBackend();
    await seedDemo(backend, { recordRoot: "Documents/Coach", audioRoot: "Music/Coach" });

    const takes = await backend.list("Documents/Coach/takes");
    assert.deepEqual(takes.map((entry) => entry.name).sort(), ["take_cold_open.json", "take_paraty_weekend.json"]);
    const script = JSON.parse(String(await backend.read("Documents/Coach/scripts/script_paraty.json")));
    assert.equal(script.title, "Paraty, in one breath");

    const take = JSON.parse(String(await backend.read("Documents/Coach/takes/take_paraty_weekend.json")));
    assert.equal(take.status, "analyzed");
    assert.ok(take.words.length > 0);
    assert.ok(take.metrics.wpm > 0);
    assert.ok(take.metrics.fillers.some((/** @type {{ word: string }} */ filler) => filler.word === "um"));
    assert.ok(take.alignment !== null);
    assert.ok(await backend.exists("Music/Coach/takes/take_paraty_weekend.wav"), "the demo take has sound");
  });
});
