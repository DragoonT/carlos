// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { alignScript, tokenizeScript } from "../units/delivery/lib/alignment.js";

import type { Word } from "../units/delivery/types.ts";

const json = (value: unknown): string => JSON.stringify(value);
const w = (word: string, start: number, end: number, confidence = 0.9): Word => ({ word, start, end, confidence });

const main = (): void => {
  eq("tokenizeScript: contractions", json(tokenizeScript("Don't stop! It's GREAT.")), json(["do", "not", "stop", "it", "is", "great"]));

  const perfect = alignScript("Hello world", [w("Hello,", 0, 0.3), w("world", 0.4, 0.8)]);
  eq("alignScript: perfect read", perfect.accuracy, 1);
  eq("alignScript: no substitutions", json(perfect.substitutions), "[]");
  eq("alignScript: no deletions", json(perfect.deletions), "[]");
  eq("alignScript: no insertions", json(perfect.insertions), "[]");

  const sub = alignScript("this ship sails", [w("this", 0, 0.2), w("sheep", 0.3, 0.6, 0.55), w("sails", 0.7, 1.0)]);
  eq("alignScript: substitution count", sub.substitutions.length, 1);
  eq("alignScript: expected", sub.substitutions[0].expected, "ship");
  eq("alignScript: heard", sub.substitutions[0].heard, "sheep");
  eq("alignScript: start", sub.substitutions[0].start, 0.3);
  eq("alignScript: confidence", sub.substitutions[0].confidence, 0.55);

  const missing = alignScript("the quick fox", [w("the", 0, 0.1), w("um", 0.2, 0.3), w("fox", 0.4, 0.7)]);
  ok("alignScript: skipped or changed", missing.deletions.length + missing.substitutions.length >= 1);
  ok("alignScript: skipped quick", missing.deletions.some((d) => d.expected === "quick") || missing.substitutions.some((s) => s.expected === "quick"));
  ok("alignScript: added um", missing.insertions.some((i) => i.heard === "um") || missing.substitutions.some((s) => s.heard === "um"));

  const low = alignScript("clearly spoken", [w("clearly", 0, 0.4, 0.4), w("spoken", 0.5, 0.9, 0.95)]);
  eq("alignScript: accuracy with low confidence", low.accuracy, 1);
  eq("alignScript: low confidence count", low.lowConfidence.length, 1);
  eq("alignScript: low confidence word", low.lowConfidence[0].word, "clearly");

  const empty = alignScript("", []);
  eq("alignScript: empty accuracy", empty.accuracy, 0);
  eq("alignScript: empty expected", empty.expectedCount, 0);
};

main();
done();
