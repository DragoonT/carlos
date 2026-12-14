// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { rulerTicks, tickLabel } from "../lib/ruler.js";
import { MS_PER_PX, msPerPxAt } from "../timeline/geometry.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


{
  const __t = "a tick label is as short as the time allows";

  eq(__t + " #1", String(tickLabel(0)), String("0s"));
  eq(__t + " #2", String(tickLabel(250)), String("0.25s"));
  eq(__t + " #3", String(tickLabel(500)), String("0.5s"));
  eq(__t + " #4", String(tickLabel(1500)), String("1.5s"));
  eq(__t + " #5", String(tickLabel(12000)), String("12s"));
  eq(__t + " #6", String(tickLabel(65000)), String("1:05"));
  eq(__t + " #7", String(tickLabel(120000)), String("2:00"));

}

{
  const __t = "at the base scale a five second reel labels every second and marks every quarter";

  const ticks = rulerTicks({ durationMs: 5000, msPerPx: MS_PER_PX });
  eq(__t + " #1", String(ticks.step), String(1000));
  eq(__t + " #2", __json(ticks.major.map((t) => t.label)), __json(["0s", "1s", "2s", "3s", "4s", "5s"]));
  eq(__t + " #3", String(ticks.minor.length), String(15));
  ok(__t + " #4" + ": " + String("one second is 60px at zoom 1"), Math.abs(ticks.major[1].px - 60) < 1e-9);

}

{
  const __t = "zooming in refines the steps and zooming out coarsens them, keeping labels apart";

  const fine = rulerTicks({ durationMs: 5000, msPerPx: msPerPxAt(2) });
  eq(__t + " #1", String(fine.step), String(500));
  const coarse = rulerTicks({ durationMs: 60000, msPerPx: msPerPxAt(0.25) });
  eq(__t + " #2", String(coarse.step), String(5000));
  for (const ticks of [fine, coarse])
    for (let i = 1; i < ticks.major.length; i++)
      ok(__t + " #3" + ": " + String("labels keep their distance"), ticks.major[i].px - ticks.major[i - 1].px >= 56);

}

{
  const __t = "a long timeline at a fine scale coarsens its steps so the ruler stays light";

  const ticks = rulerTicks({ durationMs: 600000, msPerPx: msPerPxAt(8) });
  ok(__t + " #1" + ": " + String(`${ticks.major.length + ticks.minor.length} ticks is too many`), ticks.major.length + ticks.minor.length <= 2001);
  ok(__t + " #2", ticks.step >= 1000);

}

{
  const __t = "nothing to draw yields only the origin";

  const ticks = rulerTicks({ durationMs: 0, msPerPx: MS_PER_PX });
  eq(__t + " #1", __json(ticks.major.map((t) => t.ms)), __json([0]));
  eq(__t + " #2", __json(ticks.minor), __json([]));

}

}
await main();
done();
