// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { FRAME_COUNT, frameIndexAt, frameTimes } from "../lib/filmstrip.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


{
  const __t = "frame times sit at the centre of equal slices of the source";

  eq(__t + " #1", __json(frameTimes(1200, 4)), __json([150, 450, 750, 1050]));
  eq(__t + " #2", String(frameTimes(10000).length), String(FRAME_COUNT));
  eq(__t + " #3" + ": " + String("an empty source still answers a frame per slot"), __json(frameTimes(0, 3)), __json([0, 0, 0]));

}

{
  const __t = "a source time maps to the frame whose slice holds it, clamped to the strip";

  eq(__t + " #1", String(frameIndexAt(0, 1200, 4)), String(0));
  eq(__t + " #2", String(frameIndexAt(299, 1200, 4)), String(0));
  eq(__t + " #3", String(frameIndexAt(300, 1200, 4)), String(1));
  eq(__t + " #4", String(frameIndexAt(1199, 1200, 4)), String(3));
  eq(__t + " #5" + ": " + String("past the end is the last frame"), String(frameIndexAt(5000, 1200, 4)), String(3));
  eq(__t + " #6" + ": " + String("before the start is the first"), String(frameIndexAt(-5, 1200, 4)), String(0));

}

}
await main();
done();
