// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";
import { parseMarkdown } from "../lib/markdown.js";
import {
  deriveStage,
  findIdeaForSeries,
  getIdea,
  hookSimilarity,
  ideasReady,
  listIdeas,
  newIdea,
  normalizeIdea,
  refreshIndex,
  saveIdea,
  scoreFromHooks,
} from "../units/planning/lib/ideas.js";

const json = (/** @type {unknown} */ value) => JSON.stringify(value);

const main = async (): Promise<void> => {
  const idea = normalizeIdea({ id: "idea_1", title: "  Sunrise run  ", stage: "nope", format: "tiktok", shotList: ["Wide", { text: "Close", done: true }, { text: " " }], score: "7" });
  eq("the title is trimmed", idea.title, "Sunrise run");
  eq("an unknown stage becomes captured", idea.stage, "captured");
  eq("an unknown format drops", idea.format, "");
  eq("the source defaults", idea.source, "manual");
  eq("the type is idea", idea.type, "idea");
  eq("the shot list normalizes", json(idea.shotList), json([{ text: "Wide", done: false }, { text: "Close", done: true }]));
  eq("the score is a number", idea.score, 7);
  eq("an empty score is null", String(normalizeIdea({}).score), "null");
  eq("the title defaults", normalizeIdea({}).title, "Untitled idea");

  const scripted = normalizeIdea({ id: "a", stage: "scripted" });
  eq("a scripted idea stays scripted", deriveStage(scripted, null), "scripted");
  eq("a project puts it in the studio", deriveStage({ ...scripted, projectSlug: "bloco" }, null), "studio");
  eq("a done idea stays done", deriveStage({ ...scripted, stage: "done", projectSlug: "bloco" }, null), "done");
  eq("a post with no date does not finish it", deriveStage({ ...scripted, projectSlug: "bloco" }, { postedAt: null }), "studio");
  eq("a posted post finishes it", deriveStage(scripted, { postedAt: "2026-09-01T10:00:00Z" }), "done");

  const ideas = [
    normalizeIdea({ id: "a", stage: "scripted" }),
    normalizeIdea({ id: "b", stage: "scripted", projectSlug: "x" }),
    normalizeIdea({ id: "c", stage: "captured" }),
  ];
  eq("the ready ideas are scripted and unstarted", json(ideasReady(ideas).map((entry) => entry.id)), json(["a"]));

  const seriesIdeas = [
    normalizeIdea({ id: "a", seriesId: "top5", editionAt: "2026-09-26T09:00:00Z" }),
    normalizeIdea({ id: "b", seriesId: "top5", editionAt: "2026-10-03T09:00:00Z" }),
  ];
  eq("a series edition finds its day's idea", findIdeaForSeries(seriesIdeas, "top5", "2026-10-03")?.id ?? "", "b");
  eq("a missing day finds none", String(findIdeaForSeries(seriesIdeas, "top5", "2026-10-10")), "null");
  eq("another series finds none", String(findIdeaForSeries(seriesIdeas, "other", "2026-09-26")), "null");

  const rows = [
    { hook: "The 3 beaches locals go to", posts: 3, reach: 2, verdict: /** @type {const} */ ("keep") },
    { hook: "What a Friday costs in Lapa", posts: 1, reach: 0.8, verdict: /** @type {const} */ ("kill") },
  ];
  eq("identical hooks share every word", hookSimilarity("The 3 beaches locals go to", "the 3 beaches LOCALS go to"), 1);
  eq("a kept pattern scores high", scoreFromHooks({ hook: "The 3 beaches locals go to" }, rows), 10);
  eq("a related pattern scales by similarity", scoreFromHooks({ hook: "The 3 beaches locals go to instead of Copacabana" }, rows), 7);
  eq("a killed pattern scores one", scoreFromHooks({ hook: "What a Friday costs in Lapa" }, rows), 1);
  eq("nothing close scores null", String(scoreFromHooks({ hook: "Sunrise run along Leblon" }, rows)), "null");
  eq("no hook scores null", String(scoreFromHooks({ hook: "" }, rows)), "null");

  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Planning ideas", folders: ["social"], tools: { studio: { root: "social" } } };
  await refreshIndex();
  const saved = await saveIdea(newIdea({ title: "Sunrise run", hook: "The first light at Ipanema" }));
  eq("a new idea starts idea_", /^idea_/.test(saved.id) ? "idea_" : saved.id, "idea_");
  eq("it writes under ideas/", saved.slug, "ideas/sunrise-run");
  const record = parseMarkdown(String(backend.entries.get("social/ideas/sunrise-run.md")));
  eq("the record keeps its old type", String(record.type), "idea");
  eq("the record keeps the hook", String(record.hook), "The first light at Ipanema");
  await refreshIndex();
  eq("the list reads it", listIdeas()[0]?.title ?? "", "Sunrise run");
  eq("it reads by id", (await getIdea(saved.id))?.slug ?? "", "ideas/sunrise-run");

  done();
};

await main();
