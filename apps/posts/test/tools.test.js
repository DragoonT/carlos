import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { postsTools } from "../src/lib/tools.js";

/** @typedef {import("../src/lib/tools.js").SocialSource} SocialSource */
/** @typedef {import("../src/lib/tools.js").PlanningSource} PlanningSource */
/** @typedef {import("@lightstart/webmcp").Tool} Tool */

/** @param {Tool[]} tools @param {string} name @returns {Tool} */
const tool = (tools, name) => {
  const found = tools.find((entry) => entry.name === name);
  if (found === undefined) throw new Error("no tool " + name);
  return found;
};

/** @returns {{ signal: AbortSignal }} */
const call = () => ({ signal: new AbortController().signal });

/** @param {unknown} value @returns {Record<string, unknown>} */
const fields = (value) => /** @type {Record<string, unknown>} */ (value);

/** @param {string} id @param {string} title @param {Record<string, unknown>} patch @returns {import("@carlos/studio/social/types.ts").Post} */
const post = (id, title, patch) => /** @type {import("@carlos/studio/social/types.ts").Post} */ (/** @type {unknown} */ ({
  id,
  type: "social-post",
  title,
  status: "scheduled",
  format: "single",
  carouselSlug: null,
  scheduledAt: null,
  postedAt: null,
  profileIds: [],
  assets: [],
  coverUri: null,
  postedUrls: {},
  captions: {},
  perSlideCaptions: false,
  slideCaptions: [],
  tags: [],
  series: null,
  hook: null,
  templateId: null,
  experimentId: null,
  variant: null,
  objective: null,
  metrics: [],
  placement: "feed",
  publications: {},
  remoteMedia: null,
  about: [],
  createdAt: null,
  updatedAt: null,
  body: "",
  ...patch,
}));

/** @returns {{ saved: Array<import("@carlos/studio/social/types.ts").Post>, ideas: Array<import("@carlos/studio/units/planning/types.ts").Idea>, social: SocialSource, planning: PlanningSource }} */
const source = () => {
  /** @type {Array<import("@carlos/studio/social/types.ts").Post>} */
  const saved = [];
  /** @type {Array<import("@carlos/studio/units/planning/types.ts").Idea>} */
  const ideas = [];
  const posts = [
    post("p-week", "Week post", { body: "A sunrise run", scheduledAt: "2026-12-16T09:00:00.000Z", tags: ["rio"] }),
    post("p-next", "Next week", { body: "Later", scheduledAt: "2026-12-24T09:00:00.000Z" }),
  ];
  return {
    saved,
    ideas,
    social: {
      posts,
      newPost: (init) => post("p-new", String(init.title ?? "Untitled post"), { status: init.status ?? "draft", body: init.body ?? "", assets: init.assets ?? [], scheduledAt: init.scheduledAt ?? null }),
      savePost: async (value) => {
        saved.push(value);
        return value;
      },
    },
    planning: {
      ideas: [],
      newIdea: (init) => /** @type {import("@carlos/studio/units/planning/types.ts").Idea} */ (/** @type {unknown} */ ({ id: "idea-1", type: "idea", title: init.title ?? "Untitled idea", stage: "captured", body: init.body ?? "" })),
      saveIdea: async (idea) => {
        ideas.push(idea);
        return idea;
      },
    },
  };
};

describe("Posts' tools", () => {
  it("reports the week's posts and open slots", async () => {
    const { social, planning } = source();
    const week = tool(postsTools(social, planning, Date.parse("2026-12-16T12:00:00Z")), "week");
    assert.deepEqual(week.annotations, { readOnly: true });
    const answer = fields(await week.execute({}, call()));
    assert.equal(answer.start, "2026-12-13");
    assert.equal(answer.end, "2026-12-19");
    assert.deepEqual((/** @type {Array<Record<string, unknown>>} */ (answer.posts)).map((entry) => entry["id"]), ["p-week"]);
    assert.ok(Array.isArray(answer.slots));
  });

  it("searches posts and drafts one", async () => {
    const { saved, social, planning } = source();
    const tools = postsTools(social, planning);
    const find = tool(tools, "find_posts");
    const found = fields(await find.execute({ query: "sunrise" }, call()));
    assert.deepEqual((/** @type {Array<Record<string, unknown>>} */ (found.posts)).map((entry) => entry["id"]), ["p-week"]);

    const draft = tool(tools, "draft_post");
    assert.deepEqual(draft.annotations, { readOnly: false, consequential: false });
    const made = fields(await draft.execute({ caption: "Hello there\nSecond", media: ["a.jpg"], at: "2026-12-18T09:00:00.000Z" }, call()));
    assert.deepEqual(made, { id: "p-new", status: "draft", at: "2026-12-18T09:00:00.000Z" });
    const written = saved[0];
    assert.equal(written.title, "Hello there");
    assert.equal(written.body, "Hello there\nSecond");
    assert.deepEqual(written.assets, ["a.jpg"]);
  });

  it("schedules a post and adds an idea", async () => {
    const { saved, ideas, social, planning } = source();
    const tools = postsTools(social, planning);
    const schedule = tool(tools, "schedule_post");
    assert.deepEqual(schedule.annotations, { readOnly: false, consequential: true });
    const answer = fields(await schedule.execute({ id: "p-week", at: "2026-12-17T15:00:00.000Z" }, call()));
    assert.deepEqual(answer, { id: "p-week", status: "scheduled", at: "2026-12-17T15:00:00.000Z" });
    assert.equal(saved[0]["scheduledAt"], "2026-12-17T15:00:00.000Z");
    await assert.rejects(async () => { await schedule.execute({ id: "nope", at: "x" }, call()); }, /no post/);

    const addIdea = tool(tools, "add_idea");
    const idea = fields(await addIdea.execute({ title: "Beach day", note: "Go early" }, call()));
    assert.deepEqual(idea, { id: "idea-1", title: "Beach day", stage: "captured" });
    assert.equal(ideas[0].body, "Go early");
  });
});
