// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";
import { parseMarkdown } from "../lib/markdown.js";
import { dealStats, getDeal, listDeals, newDeal, normalizeDeal, refreshIndex, saveDeal, withStage, nextStage } from "../units/crm/lib/deals.js";

const deal = (/** @type {Record<string, unknown>} */ fields) => normalizeDeal({ id: fields.id || "d", ...fields });
const json = (/** @type {unknown} */ value) => JSON.stringify(value);

const main = async (): Promise<void> => {
  const normalized = normalizeDeal({ id: "d1", brand: "Visit Rio", value: "2000", stage: "maybe", format: "tiktok", proposalStatus: "lost" });
  eq("the title falls back to the brand", normalized.title, "Visit Rio");
  eq("the value is a number", normalized.value, 2000);
  eq("an unknown stage becomes lead", normalized.stage, "lead");
  eq("an unknown format becomes reel", normalized.format, "reel");
  eq("the currency defaults", normalized.currency, "BRL");
  eq("an unknown proposal status drops", normalized.proposalStatus, "");
  eq("barter defaults false", normalized.barter, false);
  eq("a deal starts with an empty contact", json(normalized.contact), json({ id: "", name: "", email: "" }));
  eq("and an empty next step", json(normalized.next), json({ date: "", text: "" }));

  const legacy = normalizeDeal({ id: "d2", contactId: "person_1", contactName: "Mari", nextAt: "2026-10-01", nextAction: "Send the brief" });
  eq("the old contact id and name are read", json(legacy.contact), json({ id: "person_1", name: "Mari", email: "" }));
  eq("the old next step is read", json(legacy.next), json({ date: "2026-10-01", text: "Send the brief" }));

  eq("the next stage after lead is contacted", nextStage("lead") ?? "", "contacted");
  eq("done has no next stage", String(nextStage("done")), "null");

  const closed = withStage(deal({ stage: "active" }), "done", "2026-09-10T00:00:00Z");
  eq("entering done stamps closedAt", closed.closedAt ?? "", "2026-09-10T00:00:00Z");
  eq("staying done keeps the stamp", withStage(closed, "done", "2026-09-20T00:00:00Z").closedAt ?? "", "2026-09-10T00:00:00Z");
  eq("leaving done clears it", String(withStage(closed, "active").closedAt), "null");

  const now = "2026-09-26T12:00:00Z";
  const stats = dealStats([
    deal({ id: "a", stage: "lead", value: 2000, next: { date: "2026-09-26", text: "Call" } }),
    deal({ id: "b", stage: "negotiating", value: 4000, next: { date: "2026-09-30", text: "Wait" } }),
    deal({ id: "c", stage: "active", value: 1000, next: { date: "2026-09-20T10:00:00Z", text: "Invoice" } }),
    deal({ id: "d", stage: "done", value: 1200, format: "reel", closedAt: "2026-08-02T00:00:00Z" }),
    deal({ id: "e", stage: "done", value: 800, format: "carousel", closedAt: "2026-07-15T00:00:00Z" }),
    deal({ id: "f", stage: "done", value: 1000, format: "reel", closedAt: "2026-05-01T00:00:00Z" }),
  ], now);
  eq("the headline numbers", json(stats), json({ inPlay: 7000, inPlayCount: 3, closedQuarter: 2000, closedQuarterDelta: 1000, avgPerReel: 1100, repliesDue: 2 }));
  eq("an empty board", json(dealStats([], now)), json({ inPlay: 0, inPlayCount: 0, closedQuarter: 0, closedQuarterDelta: 0, avgPerReel: 0, repliesDue: 0 }));

  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Deals", folders: ["Deals"], tools: { studio: { root: "Deals" } } };
  await refreshIndex();
  const saved = await saveDeal(newDeal({ title: "Two reels for Visit Rio", contact: { id: "person_1", name: "Mari", email: "" } }));
  eq("a new deal writes under deals/", saved.slug, "deals/two-reels-for-visit-rio");
  const record = parseMarkdown(String(backend.entries.get("Deals/deals/two-reels-for-visit-rio.md")));
  eq("the record keeps its type", String(record.type), "deal");
  eq("the record keeps the person", String(/** @type {Record<string, unknown>} */ (record.contact).id), "person_1");
  await refreshIndex();
  eq("the list reads the deal", listDeals()[0]?.title ?? "", "Two reels for Visit Rio");
  eq("the record reads by id", (await getDeal(saved.id))?.title ?? "", "Two reels for Visit Rio");

  done();
};

await main();
