// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { isRenderActive, renderProgressPct, renderStatusLabel } from "../lib/render-progress.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


{
  const __t = "renderStatusLabel: idle without progress";

  eq(__t + " #1", String(renderStatusLabel(null)), String("Idle"));
  eq(__t + " #2", String(renderStatusLabel(undefined)), String("Idle"));

}

{
  const __t = "renderStatusLabel: the counting stages show one-based position over total";

  eq(__t + " #1", String(renderStatusLabel({ stage: "decode", index: 0, total: 12 })), String("Decoding (1/12)"));
  eq(__t + " #2", String(renderStatusLabel({ stage: "frame", index: 41, total: 300 })), String("Encoding frame 42/300"));
  eq(__t + " #3", String(renderStatusLabel({ stage: "decode" })), String("Decoding (1/0)"));

}

{
  const __t = "renderStatusLabel: transcode reports its index as a percentage";

  eq(__t + " #1", String(renderStatusLabel({ stage: "transcode", index: 37 })), String("Transcoding audio to AAC (37%)…"));
  eq(__t + " #2", String(renderStatusLabel({ stage: "transcode" })), String("Transcoding audio to AAC (0%)…"));

}

{
  const __t = "renderStatusLabel: the fixed stages";

  eq(__t + " #1", String(renderStatusLabel({ stage: "init" })), String("Starting…"));
  eq(__t + " #2", String(renderStatusLabel({ stage: "mux" })), String("Muxing MP4…"));
  eq(__t + " #3", String(renderStatusLabel({ stage: "done" })), String("Done"));
  eq(__t + " #4", String(renderStatusLabel({ stage: "cancelled" })), String("Cancelled"));

}

{
  const __t = "renderStatusLabel: a failure carries its message, or says it has none";

  eq(__t + " #1", String(renderStatusLabel({ stage: "error", error: "encoder died" })), String("Failed: encoder died"));
  eq(__t + " #2", String(renderStatusLabel({ stage: "error" })), String("Failed: unknown"));

}

{
  const __t = "renderProgressPct: rounds index over total, and is null when either is missing";

  eq(__t + " #1", String(renderProgressPct({ stage: "frame", index: 1, total: 3 })), String(33));
  eq(__t + " #2", String(renderProgressPct({ stage: "frame", index: 2, total: 3 })), String(67));
  eq(__t + " #3", String(renderProgressPct({ stage: "frame", index: 0, total: 3 })), String(0));
  eq(__t + " #4", String(renderProgressPct({ stage: "frame", index: 5 })), String(null));
  eq(__t + " #5", String(renderProgressPct({ stage: "mux", total: 5 })), String(null));
  eq(__t + " #6", String(renderProgressPct(null)), String(null));

}

{
  const __t = "isRenderActive: true through the working stages, false at rest and after the three terminal ones";

  for (const stage of /** @type {const} */ (["init", "decode", "frame", "mux", "transcode"]))
    eq(__t + " #1" + ": " + String(stage), String(isRenderActive({ stage })), String(true));
  for (const stage of /** @type {const} */ (["done", "error", "cancelled"]))
    eq(__t + " #2" + ": " + String(stage), String(isRenderActive({ stage })), String(false));
  eq(__t + " #3", String(isRenderActive(null)), String(false));

}

}
await main();
done();
