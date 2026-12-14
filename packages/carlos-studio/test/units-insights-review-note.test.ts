// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import {
  decisionLine,
  noteWeek,
  readSections,
  weekNumber,
  weekRange,
  weekRows,
  writeSections,
} from "../units/insights/lib/review-note.js";

const BODY = `## This week

- Posts published: 3

## What worked

The 18:00 slot again.

## What did not

-

## One change for next week

- Move beach reels to 18:00
`;

const json = (value: unknown): string => JSON.stringify(value);

const main = (): void => {
  eq("readSections: body", json(readSections(BODY)), json({ worked: "The 18:00 slot again.", didNot: "", change: "- Move beach reels to 18:00" }));
  eq("readSections: empty", json(readSections("")), json({ worked: "", didNot: "", change: "" }));

  const next = writeSections(BODY, { didNot: "The Wednesday noon reel." });
  eq("writeSections: replaces", readSections(next).didNot, "The Wednesday noon reel.");
  eq("writeSections: keeps the others", readSections(next).worked, "The 18:00 slot again.");
  ok("writeSections: keeps the numbers on top", next.startsWith("## This week"));
  const fresh = writeSections("## This week\n\n- 1 post\n", { worked: "a", didNot: "b", change: "c" });
  eq("writeSections: appends all", json(readSections(fresh)), json({ worked: "a", didNot: "b", change: "c" }));
  eq("writeSections: replaces again", readSections(writeSections(fresh, { change: "d" })).change, "d");

  eq("weekNumber: 39", weekNumber("2026-09-20"), 39);
  eq("weekNumber: 2", weekNumber("2026-01-04"), 2);
  eq("weekRange: one month", weekRange("2026-09-20"), "20 to 26 September");
  eq("weekRange: across months", weekRange("2026-09-27"), "27 September to 3 October");

  const startOf = (day: string): string => (day === "2026-09-24" ? "2026-09-20" : day);
  eq("noteWeek: week field", noteWeek({ week: "2026-09-13", path: "reviews/2026-09-24-weekly" }, startOf), "2026-09-13");
  eq("noteWeek: path date", noteWeek({ path: "reviews/2026-09-24-weekly" }, startOf), "2026-09-20");
  eq("noteWeek: none", String(noteWeek({ path: "reviews/untitled" }, startOf)), "null");

  const sections = { worked: "", didNot: "", change: "- Kill trending audio" };
  const rows = weekRows([{ week: "2026-09-13", sections }], "2026-09-20", 3);
  eq("weekRows: starts and states", json(rows.map((row) => [row.start, row.number, row.state])), json([["2026-09-20", 39, "now"], ["2026-09-13", 38, "done"], ["2026-09-06", 37, "skipped"]]));
  eq("decisionLine: now", decisionLine(rows[0]), "Numbers ready");
  eq("decisionLine: done", decisionLine(rows[1]), "Kill trending audio");
  eq("decisionLine: skipped", decisionLine(rows[2]), "No review");
};

main();
done();
