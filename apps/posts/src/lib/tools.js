/**
 * @file Posts' WebMCP tools: the week's posts and open slots, searching, drafting and scheduling a
 * post, and adding an idea, over the social and planning controllers' live records.
 */
import T from "@lightstart/light/types";
import { dayKeyOf, openSlotsFor, timeKeyOf, weekOf } from "@carlos/studio/social/lib/week.js";

/** @import { Post } from "@carlos/studio/social/types.ts" */
/** @import { Idea } from "@carlos/studio/units/planning/types.ts" */
/** @import { Tool } from "@lightstart/webmcp" */

/** @typedef {{ posts: Post[], newPost: (init: Partial<Post>) => Post, savePost: (post: Post) => Promise<Post> }} SocialSource */
/** @typedef {{ ideas: Idea[], newIdea: (init: Partial<Idea>) => Idea, saveIdea: (idea: Idea) => Promise<Idea> }} PlanningSource */

const LIMIT = 20;

/** @param {unknown} value @returns {Record<string, unknown>} */
const fieldsOf = (value) => (value !== null && typeof value === "object" ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {Record<string, unknown>} fields @param {string} key @returns {string} */
const stringAt = (fields, key) => {
  const value = fields[key];
  return typeof value === "string" ? value : "";
};

/** @param {unknown} value @returns {string[]} */
const stringsOf = (value) => (Array.isArray(value) ? value.filter((entry) => typeof entry === "string") : []);

/** @param {Post} post @returns {string | null} */
const dateOf = (post) => (post.status === "posted" ? post.postedAt || post.scheduledAt : post.scheduledAt);

/** @param {Post} post @returns {{ id: string, title: string, status: string, format: string, at: string | null, profileIds: string[] }} */
const rowOf = (post) => ({ id: post.id, title: post.title, status: post.status, format: post.format, at: dateOf(post), profileIds: post.profileIds });

/**
 * Posts' tools: the week, search, draft, schedule and ideas.
 * @param {SocialSource} social
 * @param {PlanningSource} planning
 * @param {number} [now]
 * @returns {Tool[]}
 */
export const postsTools = (social, planning, now = Date.now()) => [
  {
    name: "week",
    title: "The week",
    description: "The current week's posts and its open posting slots.",
    input: {},
    annotations: { readOnly: true },
    execute: () => {
      const week = weekOf(new Date(now).toISOString());
      const from = Date.parse(week.from);
      const to = Date.parse(week.to);
      const inWeek = social.posts.filter((post) => {
        const at = dateOf(post);
        const ms = at === null ? Number.NaN : Date.parse(at);
        return Number.isFinite(ms) && ms >= from && ms < to;
      });
      const events = inWeek.map((post) => {
        const ms = Date.parse(/** @type {string} */ (dateOf(post)));
        return { date: dayKeyOf(ms), time: timeKeyOf(ms) };
      });
      const slots = week.days.flatMap((day) => openSlotsFor(day.date, events, null).map((time) => ({ date: day.date, time })));
      return {
        start: week.start,
        end: week.end,
        days: week.days,
        posts: inWeek.map((post) => {
          const ms = Date.parse(/** @type {string} */ (dateOf(post)));
          return { ...rowOf(post), date: dayKeyOf(ms), time: timeKeyOf(ms) };
        }),
        slots,
      };
    },
  },
  {
    name: "find_posts",
    title: "Find posts",
    description: "Search the person's posts by title, caption or tag.",
    input: { query: T.string({ required: true }) },
    annotations: { readOnly: true },
    execute: (input) => {
      const query = stringAt(fieldsOf(input), "query").trim().toLowerCase();
      const found = social.posts.filter((post) => {
        const text = [post.title, post.body ?? "", ...(post.tags ?? [])].join(" ").toLowerCase();
        return query.length === 0 || text.includes(query);
      });
      return { posts: found.slice(0, LIMIT).map(rowOf) };
    },
  },
  {
    name: "draft_post",
    title: "Draft a post",
    description: "Create a draft post with a caption, optional media and an optional scheduled time.",
    input: { caption: T.string({ required: true }), media: T.array({ itemType: T.string() }), at: T.string() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const caption = stringAt(fields, "caption");
      const at = stringAt(fields, "at").trim();
      const title = caption.split("\n").map((line) => line.trim()).find(Boolean)?.slice(0, 80) || "Untitled post";
      const made = social.newPost({
        title,
        body: caption,
        assets: stringsOf(fields["media"]),
        status: "draft",
        ...(at.length > 0 ? { scheduledAt: at } : {}),
      });
      const saved = await social.savePost(made);
      return { id: saved.id, status: saved.status, at: saved.scheduledAt ?? null };
    },
  },
  {
    name: "schedule_post",
    title: "Schedule a post",
    description: "Schedule an existing post at a time.",
    input: { id: T.string({ required: true }), at: T.string({ required: true }) },
    annotations: { readOnly: false, consequential: true },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const id = stringAt(fields, "id").trim();
      const at = stringAt(fields, "at").trim();
      const post = social.posts.find((entry) => entry.id === id);
      if (post === undefined) throw new Error(`Posts has no post "${id}".`);
      const saved = await social.savePost({ ...post, status: "scheduled", scheduledAt: at });
      return { id: saved.id, status: saved.status, at: saved.scheduledAt ?? at };
    },
  },
  {
    name: "add_idea",
    title: "Add an idea",
    description: "Add an idea to the planning board, with an optional note.",
    input: { title: T.string({ required: true }), note: T.string() },
    annotations: { readOnly: false, consequential: false },
    execute: async (input) => {
      const fields = fieldsOf(input);
      const idea = planning.newIdea({ title: stringAt(fields, "title").trim(), body: stringAt(fields, "note") });
      const saved = await planning.saveIdea(idea);
      return { id: saved.id, title: saved.title, stage: saved.stage };
    },
  },
];
