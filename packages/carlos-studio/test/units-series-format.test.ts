// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { formatDay, formatShort, formatWhen } from "../units/series/lib/format.js";

const main = (): void => {
  eq("an instant in the series' timezone: when", formatWhen("2026-09-28T21:00:00.000Z", "America/Sao_Paulo"), "Monday 28 Sep, 18:00");
  eq("an instant in the series' timezone: day", formatDay("2026-10-03T01:00:00.000Z", "America/Sao_Paulo"), "2 Oct");
  eq("an instant in the series' timezone: short", formatShort("2026-10-03T01:00:00.000Z", "UTC"), "Sat 3 Oct");
};

main();
done();
