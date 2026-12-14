// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { rankPosts } from "../lib/posts.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


{
  const __t = "rankPosts: scheduled soonest first, then drafts, then the rest by recency, cut to the limit";

  const posts = /** @type {any[]} */ ([
    { id: "a", status: "posted", updatedAt: "2026-01-01" },
    { id: "b", status: "scheduled", scheduledAt: "2026-03-01" },
    { id: "c", status: "draft", updatedAt: "2026-02-01" },
    { id: "d", status: "scheduled", scheduledAt: "2026-02-01" },
    { id: "e", status: "posted", updatedAt: "2026-05-01" },
  ]);
  eq(__t + " #1", __json(rankPosts(posts).map((p) => p.id)), __json(["d", "b", "c", "e", "a"]));
  eq(__t + " #2", __json(rankPosts(posts, 2).map((p) => p.id)), __json(["d", "b"]));
  eq(__t + " #3" + ": " + String("the input is left in place"), __json(posts.map((p) => p.id)), __json(["a", "b", "c", "d", "e"]));

}

}
await main();
done();
