// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { classifyInput, isImportInput } from "../lib/quick-input.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


{
  const __t = "classifyInput: empty, a search, a plain link, a social link";

  eq(__t + " #1", __json(classifyInput("   ")), __json({ kind: "empty" }));
  eq(__t + " #2", __json(classifyInput(null)), __json({ kind: "empty" }));
  eq(__t + " #3", __json(classifyInput("beach sunset")), __json({ kind: "query", text: "beach sunset" }));
  eq(__t + " #4", __json(classifyInput(" https://example.com/a.mp4 ")), __json({ kind: "url", url: "https://example.com/a.mp4" }));
  eq(__t + " #5", __json(classifyInput("https://www.youtube.com/watch?v=x")), __json({ kind: "social-url", url: "https://www.youtube.com/watch?v=x" }));
  eq(__t + " #6", __json(classifyInput("https://vm.tiktok.com/abc")), __json({ kind: "social-url", url: "https://vm.tiktok.com/abc" }));

}

{
  const __t = "isImportInput";

  eq(__t + " #1", String(classifyInput("https://x.com/u/status/1").kind), String("social-url"));
  eq(__t + " #2", String(isImportInput("http://a.b")), String(true));
  eq(__t + " #3", String(isImportInput("ftp://a.b")), String(false));
  eq(__t + " #4", String(isImportInput("a.b")), String(false));

}

}
await main();
done();
