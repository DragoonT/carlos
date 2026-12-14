// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { saveStateLabel } from "../lib/save-state.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const now = 1_000_000_000;

{
  const __t = "saving and unsaved come before any age";

  eq(__t + " #1", String(saveStateLabel({ saving: true, dirty: true, savedAt: now - 5000, now })), String("Saving…"));
  eq(__t + " #2", String(saveStateLabel({ saving: false, dirty: true, savedAt: now - 5000, now })), String("Unsaved changes"));

}

{
  const __t = "a document saved this session says how long ago, in the coarsest unit that fits";

  eq(__t + " #1", String(saveStateLabel({ saving: false, dirty: false, savedAt: now - 3000, now })), String("Saved just now"));
  eq(__t + " #2", String(saveStateLabel({ saving: false, dirty: false, savedAt: now - 42_000, now })), String("Saved 42 s ago"));
  eq(__t + " #3", String(saveStateLabel({ saving: false, dirty: false, savedAt: now - 2 * 60_000, now })), String("Saved 2 min ago"));
  eq(__t + " #4", String(saveStateLabel({ saving: false, dirty: false, savedAt: now - 3 * 3_600_000, now })), String("Saved 3 h ago"));
  eq(__t + " #5", String(saveStateLabel({ saving: false, dirty: false, savedAt: now - 2 * 86_400_000, now })), String("Saved earlier"));

}

{
  const __t = "nothing saved yet this session says nothing";

  eq(__t + " #1", String(saveStateLabel({ saving: false, dirty: false, savedAt: 0, now })), String(""));

}

}
await main();
done();
