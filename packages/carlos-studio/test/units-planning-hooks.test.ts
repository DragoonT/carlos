// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";
import { bestHook, formatHookLibrary, formatRatio, hookKey, hookStats, parseHookLibrary, writeHookLine } from "../units/planning/lib/hooks.js";
import { getStrategyDoc, listStrategyDocs, refreshIndex, saveStrategyDoc } from "../units/planning/lib/strategy.js";

/** @import { Post } from "../social/types.ts" */

const json = (/** @type {unknown} */ value) => JSON.stringify(value);
const latestSnapshot = (/** @type {{ metrics?: Array<{ at: string, reach?: number, views?: number }> }} */ post) => (post.metrics?.length ? post.metrics[post.metrics.length - 1] : null);

const main = async (): Promise<void> => {
  const rows = parseHookLibrary(`# Hooks Library

- "The 3 beaches locals go to" | posts: 3 | reach: 1.4x | keep
- "What a Friday costs" | kill
- not a hook line

## From posts

- "Arriving at GIG at 2am" (from Night arrival, 1200 views)
- "The 3 beaches locals go to" (from Beaches, 900 views)
`);
  eq("the library reads its own lines and the appended ones", json(rows), json([
    { hook: "The 3 beaches locals go to", posts: 4, reach: 1.4, verdict: "keep" },
    { hook: "What a Friday costs", posts: 0, reach: null, verdict: "kill" },
    { hook: "Arriving at GIG at 2am", posts: 1, reach: null, verdict: "" },
  ]));
  eq("an empty library is empty", json(parseHookLibrary("")), json([]));

  const sample = [
    { hook: "The 3 beaches locals go to", posts: 3, reach: 2, verdict: /** @type {const} */ ("scale") },
    { hook: "Sunrise run", posts: 0, reach: null, verdict: /** @type {const} */ ("") },
  ];
  const text = formatHookLibrary(sample);
  eq("formatting round-trips", text, `- "The 3 beaches locals go to" | posts: 3 | reach: 2x | scale\n- "Sunrise run" | posts: 0`);
  eq("and parses back", json(parseHookLibrary(text)), json(sample));

  const body = `# Hooks Library

- "The 3 beaches locals go to" | posts: 3 | reach: 1.4x
Some prose between the lines.

## From posts

- "the 3 beaches LOCALS go to" (from Beaches, 900 views)
- "What a Friday costs" | kill
`;
  const written = writeHookLine(body, { hook: "The 3 beaches locals go to", posts: 3, reach: 1.4, verdict: "scale" });
  eq("writing replaces the lines that hold the hook and keeps the rest", written, `# Hooks Library

- "The 3 beaches locals go to" | posts: 3 | reach: 1.4x | scale
Some prose between the lines.

## From posts

- "What a Friday costs" | kill
`);
  eq("the written row parses", json(parseHookLibrary(written)[0]), json({ hook: "The 3 beaches locals go to", posts: 3, reach: 1.4, verdict: "scale" }));

  const fresh = { hook: "Sunrise run", posts: 0, reach: null, verdict: /** @type {const} */ ("") };
  eq("writing a row the note does not hold appends it", writeHookLine("# Hooks Library\n\n", fresh), `# Hooks Library\n- "Sunrise run" | posts: 0\n`);
  eq("and starts an empty note", writeHookLine("", fresh), `- "Sunrise run" | posts: 0\n`);
  eq("the key is case-insensitive", hookKey("  Sunrise RUN "), "sunrise run");

  const stats = hookStats([
    { hook: "Beaches locals go to", posts: 1, reach: null, verdict: /** @type {const} */ ("") },
    { hook: "Never used", posts: 2, reach: 1.1, verdict: /** @type {const} */ ("keep") },
  ], /** @type {Post[]} */ (/** @type {unknown[]} */ ([
    { hook: "Beaches locals go to", metrics: [{ at: "x", reach: 2000 }] },
    { hook: "beaches locals go to", metrics: [{ at: "x", views: 1000 }] },
    { hook: "Other", metrics: [{ at: "x", reach: 500 }] },
    { hook: "Other", metrics: [] },
  ])), latestSnapshot);
  eq("the stats count the posts that used the hook", stats[0].posts, 2);
  eq("the average reach", stats[0].avgReach, 1500);
  eq("the reach against the account", stats[0].reach, 1.29);
  eq("an unused row keeps the note's figures", json(stats[1]), json({ hook: "Never used", posts: 2, reach: 1.1, verdict: "keep", avgReach: null }));

  eq("no rows means no best hook", String(bestHook([])), "null");
  eq("the best hook is the highest reach not killed", bestHook([
    { hook: "a", posts: 1, reach: 3, verdict: /** @type {const} */ ("kill") },
    { hook: "b", posts: 1, reach: 2, verdict: /** @type {const} */ ("") },
    { hook: "c", posts: 4, reach: 2, verdict: /** @type {const} */ ("keep") },
    { hook: "d", posts: 9, reach: null, verdict: /** @type {const} */ ("keep") },
  ])?.hook ?? "", "c");
  eq("the ratio is one decimal and an x", formatRatio(1.96), "2.0x");
  eq("an unknown ratio is empty", formatRatio(null), "");

  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Planning strategy", folders: ["social"], tools: { studio: { root: "social" } } };
  backend.entries.set("social/strategy/hooks-library.md", `---\nid: hooks-library\ntype: strategy\ntitle: Hooks Library\ntags: ["strategy"]\nmetadata: {"template":"hooks-library"}\n---\n\n- "The 3 beaches locals go to" | posts: 3 | reach: 1.4x | keep\n`);
  await refreshIndex();
  const docs = listStrategyDocs();
  eq("the strategy folder lists its docs", docs.length, 1);
  eq("with its title", docs[0].title, "Hooks Library");
  eq("and its template", docs[0].template, "hooks-library");
  const doc = await getStrategyDoc("strategy/hooks-library");
  ok("the hook library reads as a doc", doc !== null);
  eq("with its body", parseHookLibrary(doc?.body ?? "")[0]?.hook ?? "", "The 3 beaches locals go to");
  const created = await saveStrategyDoc({ id: "niche", slug: "niche", type: "strategy", title: "Niche", tags: ["strategy"], template: "niche-definition", body: "## Who\n\nTravelers." });
  eq("a strategy doc writes as the old layout", created.slug, "strategy/niche");
  await refreshIndex();
  eq("and lists beside the rest", listStrategyDocs().map((entry) => entry.title).join(","), "Hooks Library,Niche");

  done();
};

await main();
