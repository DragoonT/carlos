// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";
import { parseMarkdown } from "../lib/markdown.js";
import { assembleMediaKit, getMediaKit, mutateMediaKit, normalizeMediaKit, numbersFromPosts } from "../units/crm/lib/mediakit.js";
import { normalizeDeal } from "../units/crm/lib/deals.js";

const json = (/** @type {unknown} */ value) => JSON.stringify(value);

const main = async (): Promise<void> => {
  const kit = normalizeMediaKit({ rates: [{ label: "Reel", price: "1200" }, { label: " ", price: 1 }, null], collaborations: [{ name: "Surf school", what: "Reel" }, { what: "no name" }] });
  eq("drops rates without a label", json(kit.rates), json([{ id: "rate-1", label: "Reel", price: 1200 }]));
  eq("drops collaborations without a name", json(kit.collaborations), json([{ name: "Surf school", what: "Reel", when: "" }]));
  eq("the currency defaults", kit.currency, "BRL");
  eq("collaborations default to auto", json(normalizeMediaKit(null).collaborations), json("auto"));
  eq("the type is media-kit", normalizeMediaKit(null).type, "media-kit");
  eq("the numbers start at zero", json(normalizeMediaKit(null).numbers), json({ followers: 0, reach: 0, engagement: 0, best: 0 }));
  eq("the handle loses its @", normalizeMediaKit({ handle: "@meetup.rio" }).handle, "meetup.rio");

  eq("no results make no numbers", json(numbersFromPosts([])), json({ numbers: { followers: 0, reach: 0, engagement: 0, best: 0 }, count: 0, pulledAt: null }));
  const fromPosts = numbersFromPosts([
    { metrics: [{ at: "2026-09-20", views: 800, reach: 1000, likes: 90, comments: 10, saves: 20 }] },
    { metrics: [{ at: "2026-09-25", views: 1204, reach: 2000, likes: 180, comments: 20, saves: 40 }] },
    { metrics: [] },
  ]);
  eq("Posts' numbers add up", json(fromPosts.numbers), json({ followers: 0, reach: 3000, engagement: 0.12, best: 1204 }));
  eq("only posts with a result count", fromPosts.count, 2);
  eq("the latest result stamps the pull", fromPosts.pulledAt, "2026-09-25");

  const now = Date.parse("2026-09-26T12:00:00Z");
  const deals = [
    normalizeDeal({ id: "a", brand: "Surf school", stage: "done", format: "reel", value: 1200, closedAt: "2026-08-02T00:00:00Z" }),
    normalizeDeal({ id: "b", brand: "Visit Rio", stage: "lead", proposalStatus: "sent" }),
    normalizeDeal({ id: "c", brand: "Sunscreen", stage: "lead", proposalStatus: "draft" }),
  ];
  const assembled = assembleMediaKit({
    kit: normalizeMediaKit({ name: "Meetup Rio", handle: "@meetup.rio", tagline: "Traveler's community", rates: [{ id: "reel", label: "Reel", price: 1200 }] }),
    deals,
    posts: [{ metrics: [{ at: "2026-09-25", views: 1204, reach: 2000, likes: 180, comments: 20, saves: 40 }] }],
    now,
  });
  eq("the name is the kit's", assembled.name, "Meetup Rio");
  eq("the handle loses its @", assembled.handle, "meetup.rio");
  eq("the tagline is the kit's", assembled.tagline, "Traveler's community");
  eq("the numbers come from Posts", json(assembled.numbers), json({ followers: 0, reach: 2000, engagement: 0.12, best: 1204 }));
  eq("the source is Posts", assembled.source, "posts");
  eq("the post count", assembled.postsCount, 1);
  eq("the rates", json(assembled.rates), json([{ id: "reel", label: "Reel", price: 1200 }]));
  eq("the collaborations come from the closed deals", json(assembled.collaborations), json([{ name: "Surf school", what: "Reel", when: "2026-08" }]));
  eq("the sent proposals", json(assembled.proposals), json([{ dealId: "b", brand: "Visit Rio", status: "sent" }]));
  eq("the average per reel", assembled.avgPerReel, 1200);

  const typed = assembleMediaKit({
    kit: normalizeMediaKit({ name: "Maya", numbers: { followers: 1974, reach: 9000, engagement: 0.034, best: 2400 } }),
    now,
  });
  eq("with no posts the kit's own numbers show", json(typed.numbers), json({ followers: 1974, reach: 9000, engagement: 0.034, best: 2400 }));
  eq("and the source is the kit", typed.source, "kit");

  const empty = assembleMediaKit({});
  eq("a kit with nothing still assembles", empty.name, "");
  eq("and no collaborations", json(empty.collaborations), json([]));

  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Deals", folders: ["Deals"], tools: { studio: { root: "Deals" } } };
  eq("a missing kit reads null", String(await getMediaKit()), "null");
  const saved = await mutateMediaKit("Edit media kit", (record) => { record.tagline = "Traveler's community"; });
  eq("saving creates the record", saved.tagline, "Traveler's community");
  const record = parseMarkdown(String(backend.entries.get("Deals/branding/media-kit.md")));
  eq("the record keeps its type", String(record.type), "media-kit");
  eq("and reads back", (await getMediaKit())?.tagline ?? "", "Traveler's community");

  done();
};

await main();
