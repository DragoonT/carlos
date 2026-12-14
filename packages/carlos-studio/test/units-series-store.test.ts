// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles, history } from "../host/index.js";
import { parseMarkdown } from "../lib/markdown.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";
import { deleteSeries, getSeries, listSeries, mutateSeries, newSeries, normalizeCadence, refreshIndex, saveSeries } from "../units/series/lib/store.js";

/** @import { Series } from "../types.ts" */

const main = async (): Promise<void> => {
  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Series store", folders: ["social"], tools: { studio: { root: "social" } } };
  await refreshIndex();

  const first = await saveSeries(newSeries({ title: "Top 5 in Rio" }));
  const second = await saveSeries(newSeries({ title: "Top 5 in Rio" }));
  eq("writes a new series at a free slug under series/ 1", first.slug, "series/top-5-in-rio");
  eq("writes a new series at a free slug under series/ 2", second.slug, "series/top-5-in-rio-2");
  const firstRecord = parseMarkdown(String(backend.entries.get("social/series/top-5-in-rio.md")));
  eq("the record keeps its old type", String(firstRecord.type), "series");
  eq("the slug is the path, not a field", String(firstRecord.slug), "undefined");
  eq("a create is a plain write", String(history.labels().length), "0");

  const series = newSeries({ title: "Weekend agenda" });
  ok("an id starts ser_", /^ser_/.test(series.id));
  eq("mode defaults to review", series.mode, "review");
  eq("lead time defaults", String(series.leadTimeHours), "20");
  eq("enabled defaults", String(series.enabled), "true");
  eq("min items defaults", String(series.minItems), "3");
  eq("source defaults", series.sourceId, "list");
  eq("editions default empty", JSON.stringify(series.editions), "[]");
  eq("cadence defaults weekly", series.cadence.every, "week");
  eq("cadence time defaults", series.cadence.time, "16:00");

  eq("normalizes a cadence", JSON.stringify(normalizeCadence({ every: "month", day: "last", time: "9:30", tz: "UTC", anchor: "nope" })), JSON.stringify({ every: "month", weekday: 5, day: "last", time: "9:30", tz: "UTC", anchor: "" }));
  eq("unknown every becomes weekly", normalizeCadence({ every: "daily" }).every, "week");
  eq("weekday clamps", String(normalizeCadence({ weekday: 9 }).weekday), "6");
  eq("day clamps", String(normalizeCadence({ day: 40 }).day), "31");

  await refreshIndex();
  const b = await saveSeries(newSeries({ title: "B series" }));
  await saveSeries(newSeries({ title: "A series" }));
  await refreshIndex();
  eq("lists series by title", JSON.stringify(listSeries().map((s) => s.title)), JSON.stringify(["A series", "B series", "Top 5 in Rio", "Top 5 in Rio"]));
  const read = await getSeries(b.id);
  eq("reads a series by id", read?.title ?? "", "B series");
  eq("and its slug", read?.slug ?? "", "series/b-series");
  eq("a missing id reads null", String(await getSeries("ser_missing")), "null");

  const recap = await saveSeries(newSeries({ title: "Recap" }));
  await saveSeries({ ...recap, mode: "auto" });
  eq("an edit is one undoable mutation on its tab", JSON.stringify(history.labels().slice(-1)), JSON.stringify(["Edit Recap"]));
  eq("the edit is read back", (await getSeries(recap.id))?.mode ?? "", "auto");

  const listed = /** @type {Series["editions"]} */ ([
    { at: "2026-10-09T19:00:00.000Z", ideaId: null, inputs: {}, projects: [], renders: {}, postId: null, status: "listed", startedAt: null, notifiedAt: null, error: null, updatedAt: "2026-10-01T00:00:00.000Z" },
    { at: "2026-10-02T19:00:00.000Z", ideaId: null, inputs: { title: "x" }, projects: [{ output: "feed", slug: "series/recap/2026-10-02" }], renders: { feed: "r1" }, postId: "post_1", status: "rendered", startedAt: null, notifiedAt: null, error: null, updatedAt: "2026-10-01T00:00:00.000Z" },
  ]);
  const next = await mutateSeries(recap.id, "Add editions", (s) => ({ ...s, editions: listed }));
  eq("mutates editions in time order", JSON.stringify(next.editions.map((e) => e.at)), JSON.stringify(["2026-10-02T19:00:00.000Z", "2026-10-09T19:00:00.000Z"]));
  eq("keeps the post", next.editions[0].postId ?? "", "post_1");
  eq("keeps the projects", JSON.stringify(next.editions[0].projects), JSON.stringify([{ output: "feed", slug: "series/recap/2026-10-02" }]));
  eq("a fresh edition has no post", String(next.editions[1].postId), "null");
  try {
    await mutateSeries("ser_missing", "x", (s) => s);
    ok("mutating an unknown series throws", false);
  } catch (error) {
    ok("mutating an unknown series throws", String(error).includes("unknown series"));
  }

  const gone = await saveSeries(newSeries({ title: "Gone" }));
  await deleteSeries(gone.id);
  eq("deletes a series", String(backend.entries.has(`social/${gone.slug}.md`)), "false");
  await refreshIndex();
  ok("the deleted series is gone from the list", !listSeries().some((item) => item.id === gone.id));

  done();
};

await main();
