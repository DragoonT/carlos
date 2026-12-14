// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { computeMetrics, hookWordCount } from "../units/delivery/lib/metrics.js";

import type { Word } from "../units/delivery/types.ts";

const json = (value: unknown): string => JSON.stringify(value);
const w = (word: string, start: number, end: number, confidence = 0.9): Word => ({ word, start, end, confidence });

const main = (): void => {
  const empty = computeMetrics([], 0);
  eq("computeMetrics: no words", empty.wordCount, 0);
  eq("computeMetrics: no pace", empty.wpm, 0);
  eq("computeMetrics: no fillers", json(empty.fillers), "[]");

  const words = Array.from({ length: 30 }, (_, i) => w(`w${i}`, i * 0.4, i * 0.4 + 0.3));
  const paced = computeMetrics(words, 12);
  eq("computeMetrics: word count", paced.wordCount, 30);
  eq("computeMetrics: wpm", paced.wpm, 150);
  ok("computeMetrics: articulation at least overall", paced.articulationWpm >= paced.wpm);

  const pauses = computeMetrics([w("hello", 0.5, 0.9), w("world", 2.0, 2.4), w("again", 2.5, 2.9)], 4);
  eq("computeMetrics: pause count", pauses.pauses.length, 1);
  eq("computeMetrics: pause duration", pauses.pauses[0].dur, 1.1);
  eq("computeMetrics: longest pause", pauses.longestPause, 1.1);
  eq("computeMetrics: leading silence", pauses.leadingSilence, 0.5);
  eq("computeMetrics: trailing silence", pauses.trailingSilence, 1.1);

  const fillers = computeMetrics([
    w("So", 0, 0.2),
    w("um", 0.3, 0.5),
    w("this", 0.6, 0.8),
    w("is,", 0.9, 1.0),
    w("you", 1.1, 1.2),
    w("know,", 1.3, 1.5),
    w("great", 1.6, 1.9),
  ], 2);
  eq("computeMetrics: english fillers", json(fillers.fillers.map((f) => f.word)), json(["um", "you know"]));
  eq("computeMetrics: filler count", fillers.fillerCount, 2);

  const pt = computeMetrics([w("então", 0, 0.3), w("tipo", 0.4, 0.6), w("vamos", 0.7, 1.0), w("né", 1.1, 1.2)], 1.5);
  eq("computeMetrics: portuguese fillers", json(pt.fillers.map((f) => f.word)), json(["então", "tipo", "né"]));

  const hookWords = [w("these", 0, 0.3), w("are", 0.35, 0.5), w("three", 0.55, 0.8), w("beaches", 1.6, 2.0)];
  eq("hookWordCount: before the pause", hookWordCount(hookWords, computeMetrics(hookWords, 2.2)), 3);
  eq("hookWordCount: capped", hookWordCount(hookWords, computeMetrics(hookWords, 2.2), 2), 2);
  eq("hookWordCount: no pause", hookWordCount(hookWords, null), 4);
  eq("hookWordCount: empty", hookWordCount([], null), 0);
};

main();
done();
